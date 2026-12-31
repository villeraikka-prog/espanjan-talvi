import {trips} from "../public/assets/trip-data.mjs";
import {budgetOffers} from "../public/assets/budget-offers.mjs";

const aliases = new Map();
for (const placement of ["budjetti","lomamajoitus","tarjous"]) {
  for (const {id} of trips) {
    for (const {partner,href} of budgetOffers(id,placement)) {
      const ref = new URL(href).searchParams.get(partner==="Expedia" ? "sid" : "r");
      aliases.set(partner+"|"+ref,placement);
    }
  }
}

// Compare day + placement, not users. Never assign one redirect to multiple links.
export function resolver(events) {
  const slots=new Map();
  for(const key of Object.keys(events)) {
    const row=key.split("|");
    if (row[1]!=="internal") slots.set(row[2],slots.has(row[2])?null:row);
  }
  // Retired in 8747a5f. Keep historical redirects out of the active worker allowlist.
  for(const row of [
    ["/kohteet/almeria/","Kiwitaxi","eo_lei_ride_city"],
    ["/kohteet/almerimar/","EconomyBookings","eo_lei_car_port"]
  ]) {
    if(!slots.has(row[2])) slots.set(row[2],row);
  }
  return id=>slots.get(id);
}

// Normalize the optional CJ / TradeTracker daily export by its unique placement.
export function partnerRows(rows,events) {
  // The same reference may be used independently by CJ and TradeTracker.
  const refs=new Map();
  for(const key of Object.keys(events)){
    const [page,partner,slot]=key.split("|");
    if(!["Expedia","Interhome"].includes(partner))continue;
    const id=partner+"|"+slot;
    refs.set(id,refs.has(id)?null:page);
  }
  const seen=new Set();
  const groups=new Map();
  const result=[];
  for(const r of rows){
    if(!["Expedia","Interhome"].includes(r.partner)){result.push(r);continue;}
    const alias=aliases.get(r.partner+"|"+r.placement);
    const placement=alias || r.placement;
    const page=r.page || (alias ? "/budjetti/" : refs.get(r.partner+"|"+placement));
    const key=[page,r.partner,placement].join("|");
    const id=r.day+"|"+key;
    if(!events[key]||
        !/^\d{4}-\d{2}-\d{2}$/.test(r.day)||seen.has(id+"|"+r.placement)||
        !Number.isSafeInteger(r.openings)||r.openings<0||
        !Number.isFinite(r.paidEUR)) throw Error("Tarkista majoitusraportin päivä, tunniste ja summat: "+id);
    seen.add(id+"|"+r.placement);
    const prior=groups.get(id);
    if(prior){
      // Never combine a daily total with its individual destination rows.
      if(!alias || !prior.detail) throw Error("Päällekkäinen majoitusraportti "+id);
      prior.row.openings+=r.openings;
      prior.row.paidEUR=(Math.round(prior.row.paidEUR*100)+Math.round(r.paidEUR*100))/100;
    } else {
      const row={...r,page,placement};
      groups.set(id,{detail:!!alias,row});
      result.push(row);
    }
  }
  return result;
}

export const cleared = r=>r.is_bot===0 || r.is_bot==="0";

// Aggregate only. A network redirect and a first-party open are not two clicks.
export function quality(from,to,details,visible,tp,events) {
  const links=new Map(), days=new Map();
  const resolve=resolver(events);
  const ownDays=new Map();
  const viewDays=new Set();
  const counted=new Set();
  for(const r of details){
    if(r.partner==="internal" || r.day<from || r.day>to)continue;
    const key=[r.day,r.page,r.partner,r.placement].join("|");
    ownDays.set(key,(ownDays.get(key)||0)+Number(r.hits));
  }
  for(const r of visible||[]){
    if(Number(r.hits)>0)viewDays.add([r.day,r.page,r.partner,r.placement].join("|"));
  }
  const day=date=>{
    if (!days.has(date)) days.set(date,{date,opens:0,views:0,redirects:0,bots:0,ids:new Set(),shared:0,overlap:0,viewOnly:0,noSignal:0,onlyNetwork:0,unmapped:0,unknown:0,hours:new Map()});
    return days.get(date);
  };
  const entry=(page,partner,id)=>{
    const key=[page,partner,id].join("|");
    if (!links.has(key)) links.set(key,{page,partner,id,opens:0,views:0,redirects:0,paid:0,pending:0});
    return links.get(key);
  };
  // Do not divide historical clicks by views from a shorter measurement period.
  const start=from<"2026-12-27"?"2026-12-27":from;
  for (const [source,field] of [[details,"opens"],[visible||[],"views"]]) {
    for (const r of source) {
      if (r.day<from || r.day>to || r.partner==="internal") continue;
      day(r.day)[field]+=Number(r.hits);
      if (r.day>=start) entry(r.page,r.partner,r.placement)[field]+=Number(r.hits);
    }
  }
  for (const r of tp) {
    if(r.date<from || r.date>to) continue;
    if(Number(r.traffic_source)!==617588) throw Error("Tarkista Travelpayouts-projekti");
    if(!cleared(r)) {
      if (r.type==="redirect" && Number(r.is_bot)===1) day(r.date).bots++;
      else if (r.type==="redirect") day(r.date).unknown++;
      continue;
    }
    const match=resolve(r.sub_id);
    if (r.type==="redirect") {
      const row=day(r.date);
      row.redirects++;
      if (r.sub_id) row.ids.add(r.sub_id);
      if(/^(?:[01]?\d|2[0-3])$/.test(String(r.created_at_hour))) {
        const hour=Number(r.created_at_hour);
        row.hours.set(hour,(row.hours.get(hour)||0)+1);
      }
      if (!match) row.unmapped++;
      else if (r.date>="2026-12-21") {
        const key=[r.date,...match].join("|");
        // Cap the possible overlap at the smaller of the two event counts per slot/day.
        if (ownDays.has(key)) {
          row.shared++;
          counted.add(key);
          if (ownDays.get(key)>0) {
            row.overlap++;
            ownDays.set(key,ownDays.get(key)-1);
          }
        } else {
          row.onlyNetwork++;
          if(visible && r.date>=start) {
            if(viewDays.has(key)) row.viewOnly++;
            else row.noSignal++;
          }
        }
      }
    }
    if (!match || r.date<start) continue;
    const link=entry(...match);
    if (r.type==="redirect") link.redirects++;
    link.paid+=Math.round(100*Number(r.paid_profit_eur||0));
    link.pending+=Math.round(100*Number(r.processing_profit_eur||0));
  }
  return {start,sharedSlots:counted.size,days:[...days.values()].sort((a,b)=>b.date.localeCompare(a.date)),
    links:[...links.values()].map(l=>({...l,per100:visible && l.views ? 100*l.opens/l.views : null}))
      .sort((a,b)=>b.opens-a.opens||b.views-a.views||b.redirects-a.redirects)};
}

// A burst is an investigation prompt, never a bot classification or a deduction.
export function reviewDays(audit, hasViews) {
  if (!hasViews) return [];
  return audit.days.filter(d=>d.date>=audit.start && d.redirects>=10 &&
    d.ids.size>=5 && d.overlap*10<d.redirects).map(d=>({
    date:d.date, total:d.redirects, links:d.ids.size, overlap:d.overlap,
    peak:Math.max(0,...d.hours.values()), silent:d.noSignal
  }));
}

// Preserve totals. Flag clusters for review, never infer visits or sales from redirects.
export function campaignHours(from,to,tp,detail,views,events) {
  const match=resolver(events), groups=new Map();
  const counts=rows=>{
    const totals=new Map();
    for(const r of rows||[]){
      const key=[r.day,r.page,r.partner,r.placement].join("|");
      totals.set(key,(totals.get(key)||0)+Number(r.hits));
    }
    return totals;
  };
  const opens=counts(detail), seen=counts(views);
  for(const r of tp){
    if(r.date<from||r.date>to||r.type!=="redirect"||!cleared(r))continue;
    if(Number(r.traffic_source)!==617588)throw Error("Väärä Travelpayouts-projekti");
    const hour=String(r.created_at_hour);
    if(!/^(?:[01]?\d|2[0-3])$/.test(hour))continue;
    const campaign=r.campaign_name_en||"Tuntematon";
    const key=[r.date,hour.padStart(2,"0"),campaign].join("|");
    if(!groups.has(key))groups.set(key,{date:r.date,hour:Number(hour),campaign,total:0,ids:new Set(),unmapped:0,noOpen:0,noView:0});
    const g=groups.get(key);
    g.total++;
    if(r.sub_id)g.ids.add(r.sub_id);
    const slot=match(r.sub_id);
    if(!slot){g.unmapped++;continue;}
    const dayKey=[r.date,...slot].join("|");
    if(!opens.get(dayKey))g.noOpen++;
    if(!seen.get(dayKey))g.noView++;
  }
  return [...groups.values()].map(({ids,...g})=>({...g,links:ids.size,
    review:g.date>="2026-12-21"&&g.total>=5&&ids.size>=3&&g.noOpen===g.total
  })).sort((a,b)=>Number(b.review)-Number(a.review)||b.total-a.total);
}
