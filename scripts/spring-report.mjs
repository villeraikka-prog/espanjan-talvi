import {resolver,cleared} from "./channel-quality.mjs";
import {events} from "./click-pages.mjs";

// Count each observed opening at most once per daily slot, without matching visitors.
export function springReport(from,to,detail,visible,tp){
  const inside=d=>d>=from&&d<=to;
  const path="/lomaviikon-saa/";
  const total=rows=>rows.reduce((n,r)=>n+Number(r.hits),0);
  const own=detail.filter(r=>inside(r.day));
  const counts=new Map();
  for(const r of own.filter(r=>r.partner!=="internal")){
    const key=[r.day,r.page,r.partner,r.placement].join("|");
    counts.set(key,(counts.get(key)||0)+Number(r.hits));
  }
  const find=resolver(events);
  const hours=new Map(), slots=new Map();
  let possible=0,unresolved=0,missing=0;
  for(const r of tp){
    if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!inside(r.date)||r.type!=="redirect"||!cleared(r))continue;
    if(Number(r.traffic_source)!==617588)throw Error("Väärä Travelpayouts-projekti");
    const placement=find(r.sub_id);
    const key=placement?[r.date,...placement].join("|"):null;
    if(!key)unresolved++;
    else slots.set(key,(slots.get(key)||0)+1);
    if(!/^(?:[01]?\d|2[0-3])$/.test(String(r.created_at_hour))){missing++;continue}
    const h=r.date+" "+String(r.created_at_hour).padStart(2,"0");
    if(!hours.has(h))hours.set(h,{time:h,n:0,ids:new Set(),noOpen:0,unknown:0});
    const item=hours.get(h);
    item.n++;
    if(r.sub_id)item.ids.add(r.sub_id);
    if(!key)item.unknown++;
    else if(!counts.get(key))item.noOpen++;
  }
  for(const [key,n] of slots)possible+=Math.min(n,counts.get(key)||0);
  const peak=[...hours.values()].sort((a,b)=>b.n-a.n||a.time.localeCompare(b.time)).slice(0,5);
  const stage=id=>total(own.filter(r=>r.page===path&&r.partner==="internal"&&r.placement==="stage-"+id));
  const ads=r=>r.page===path&&inside(r.day)&&r.partner!=="internal";
  return {possible,unresolved,missing,peak,steps:["season","seasonquote","seasoncompare","seasonsearch","seasonbudget"].map(stage),views:visible?total(visible.filter(ads)):null,opens:total(own.filter(ads))};
}

export function evidence(outside,...args){
  const s=springReport(...args);
  const hotels=["Expedia","Interhome"].map(name=>{
    const rows=outside.filter(r=>r.partner===name);
    if(!rows.length)return name+" · verkostoraportin rivejä ei ole. Myyntiä ei voi vahvistaa.";
    const paid=rows.reduce((n,r)=>n+Math.round(r.paidEUR*100),0);
    return name+" · "+rows.reduce((n,r)=>n+r.openings,0)+" avausta, maksettu "+(paid/100).toFixed(2).replace(".",",")+" € toimitetuilla riveillä.";
  });
  return `<h2>Majoituskumppaneiden raportit</h2><p>${hotels.join("<br>")}</p><h2>Kevätloman valinta</h2><p>${["Valinta","Hinta syötetty","Kaksi tarjousta","Varaushakuihin","Budjettiin"].map((x,i)=>x+" "+s.steps[i]).join(" · ")}. Kukin vaihe enintään kerran sivulatausta kohti julkaisusta 31.12.2026 alkaen. Koko säätyökalun mainoslinkit yhteensä: ${s.views??"–"} näyttöä ja ${s.opens} avausta. Vaiheista ei voi tunnistaa samaa kävijää.</p>
  <h2>Viisi vilkkainta tuntia · Travelpayouts</h2><p>Koko jakson ohjauksista enintään ${s.possible} vastaa omaa avausta saman päivän ja linkin perusteella. Kohdistamatta jäi ${s.unresolved} ohjausta. Tuntitieto puuttui ${s.missing} ohjauksesta. Mukana vain ohjaukset ilman bottimerkintää. Omien avausten vertailu alkaa 21.12.2026.</p>
  <table><thead><tr><th>Verkoston tunti</th><th>Ohjauksia</th><th>Tunnisteita</th><th>Päivältä puuttuu oma avaus</th><th>Kohdistamatta</th></tr></thead><tbody>${s.peak.map(x=>`<tr><td>${x.time}</td><td>${x.n}</td><td>${x.ids.size}</td><td>${x.time.slice(0,10)<"2026-12-21"?"–":x.noOpen}</td><td>${x.unknown}</td></tr>`).join("")}</tbody></table>`;
}
