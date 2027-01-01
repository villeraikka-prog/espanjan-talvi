import {resolver,cleared} from "./channel-quality.mjs";

// A match is an upper bound per reported day and placement. No visitor IDs.
export function reconcile(from,to,[totals,detail,views],tp,events,partners=[]){
  const origin=resolver(events), rows=new Map(), balance=new Map();
  function entry(day,page,partner,slot){
    const key=JSON.stringify([day,page,partner,slot]);
    if(!rows.has(key))rows.set(key,{day,page,partner,slot,opens:0,seen:0,quick:0,views:0,network:null,bots:0});
    return rows.get(key);
  }
  function delta(r,sign){
    const key=[r.day,r.page,r.partner].join("|");
    balance.set(key,(balance.get(key)||0)+sign*Number(r.hits));
  }
  const include=r=>from<=r.day&&r.day<=to;
  for(const r of totals.filter(include))delta(r,1);
  for(const r of detail.filter(include)){
    if(r.partner!=="internal"){
      delta(r,-1);
      entry(r.day,r.page,r.partner,r.placement).opens+=Number(r.hits);
    }else if(["first-seen","first-unconfirmed"].includes(r.placement)){
      entry(r.day,r.page,r.category,r.section)[r.placement==="first-seen"?"seen":"quick"]+=Number(r.hits);
    }
  }
  for(const r of (views||[]).filter(include))entry(r.day,r.page,r.partner,r.placement).views+=Number(r.hits);
  for(const r of partners.filter(include))entry(r.day,r.page,r.partner,r.placement).network=r.openings;
  for(const r of tp){
    if(String(r.traffic_source)!=="617588") throw Error("Väärä projekti");
    if(r.date<from||r.date>to||r.type!=="redirect")continue;
    const match=origin(r.sub_id);
    const row=entry(r.date,...(match||["",r.campaign_name_en,r.sub_id]));
    if(cleared(r))row.network=(row.network??0)+1;
    else if(String(r.is_bot)==="1")row.bots++;
  }
  const list=[...rows.values()].map(r=>{
    const matched=r.network===null?null:Math.min(r.network,r.opens);
    return {...r,matched,unconfirmed:r.network===null?null:r.network-matched};
  });
  const errors=[...balance].filter(([,n])=>n!==0);
  const violations=list.filter(r=>r.opens<r.seen+r.quick);
  return {list,errors,violations};
}
