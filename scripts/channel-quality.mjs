// Compare day + placement, not users. Never assign one redirect to multiple links.
export function resolver(events) {
  const slots=new Map();
  for(const key of Object.keys(events)) {
    const row=key.split("|");
    if (row[1]!=="internal") slots.set(row[2],slots.has(row[2])?null:row);
  }
  return id=>slots.get(id);
}

// Normalize the optional CJ / TradeTracker daily export by its unique placement.
export function partnerRows(rows,events) {
  const find=resolver(events);
  const seen=new Set();
  return rows.map(r=>{
    if(!["Expedia","Interhome"].includes(r.partner))return r;
    const slot=find(r.placement);
    const page=r.page||slot?.[0];
    const key=[page,r.partner,r.placement].join("|");
    const id=r.day+"|"+key;
    if(!events[key]||
        !/^\d{4}-\d{2}-\d{2}$/.test(r.day)||seen.has(id)||
        !Number.isSafeInteger(r.openings)||r.openings<0||
        !Number.isFinite(r.paidEUR)) throw Error("Tarkista majoitusraportin päivä, tunniste ja summat: "+id);
    seen.add(id);
    return {...r,page};
  });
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
