// Aggregate only. A network redirect and a first-party open are not two clicks.
export function quality(from,to,details,visible,tp,events) {
  const links=new Map(), days=new Map();
  const day=date=>{
    if (!days.has(date)) days.set(date,{date,opens:0,views:0,redirects:0,bots:0,ids:new Set()});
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
  const slots=Object.keys(events).map(k=>k.split("|")).filter(([,p])=>p!=="internal");
  for (const r of tp) {
    if(r.date<from || r.date>to) continue;
    if(Number(r.traffic_source)!==617588) throw Error("Tarkista Travelpayouts-projekti");
    if(Number(r.is_bot)!==0) {
      if (r.type==="redirect" && Number(r.is_bot)===1) day(r.date).bots++;
      continue;
    }
    if (r.type==="redirect") {
      const row=day(r.date);
      row.redirects++;
      if (r.sub_id) row.ids.add(r.sub_id);
    }
    const match=slots.filter(([,p,id])=>id===r.sub_id);
    if (match.length!==1 || r.date<start) continue;
    const link=entry(...match[0]);
    if (r.type==="redirect") link.redirects++;
    link.paid+=Math.round(100*Number(r.paid_profit_eur||0));
    link.pending+=Math.round(100*Number(r.processing_profit_eur||0));
  }
  return {start,days:[...days.values()].sort((a,b)=>b.date.localeCompare(a.date)),
    links:[...links.values()].map(l=>({...l,per100:visible && l.views ? 100*l.opens/l.views : null}))
      .sort((a,b)=>b.opens-a.opens||b.views-a.views||b.redirects-a.redirects)};
}
