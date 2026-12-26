// Private tool. Inputs are local exports for one reporting period. Never serve them from public/.
import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {events} from "./click-pages.mjs";
const [from,to,...files]=process.argv.slice(2);
assert.ok([from,to].every(v=>/^\d{4}-\d\d-\d\d$/.test(v)) && from<=to && files.length>=3,
  "Usage: node scripts/channel-report.mjs FROM TO gsc.json d1.json travelpayouts.json [partners.json]");
const [search,[clicks,detail,visible],tp,others=[]]=files.map(file=>JSON.parse(readFileSync(file,"utf8").replace(/^\uFEFF/,"")));
const rows=new Map();
const page=p=>{
  if(!rows.has(p))rows.set(p,{path:p,views:0,clicks:0,position:null,own:0,seen:0,network:0,paid:0,pending:0,notes:[]});
  return rows.get(p);
};
const inRange=r=>r.day>=from&&r.day<=to;
for(const [p,views,clicks,position] of search)Object.assign(page(p),{views,clicks,position});
for(const r of clicks.filter(inRange)) page(r.page).own+=Number(r.hits);
const placements=new Map();
function entry(path,partner,id) {
  const key=[path,partner,id].join("|");
  if(!placements.has(key))placements.set(key,{path,partner,id,section:events[key]?.[1]||"",opens:0,seen:0,redirects:0});
  return placements.get(key);
}
for(const r of detail.filter(inRange)) if(r.partner!=="internal"){
  const row=entry(r.page,r.partner,r.placement);
  row.opens+=Number(r.hits);
  row.section=r.section;
}
for (const r of (visible||[]).filter(inRange)) {
  page(r.page).seen+=Number(r.hits);
  entry(r.page,r.partner,r.placement).seen+=Number(r.hits);
}
const keys=Object.keys(events).map(k=>k.split("|"));
for(const r of tp){
  if(r.date<from||r.date>to||Number(r.is_bot)!==0)continue;
  if (r.traffic_source!=null && Number(r.traffic_source)!==617588) throw Error("Tarkista Travelpayouts-projekti");
  const matches=keys.filter(([,partner,id])=>id===r.sub_id&&partner!=="internal");
  const item=page(matches.length===1?matches[0][0]:"Kohdistamatta");
  if(r.type==="redirect"){
    item.network++;
    if(matches.length===1)entry(...matches[0]).redirects++;
  }
  item.pending+=Math.round(100*Number(r.processing_profit_eur||0));
  item.paid+=Math.round(100*Number(r.paid_profit_eur||0));
  if(matches.length!==1 || r.type!=="redirect")item.notes.push("TP · "+r.campaign_name_en+" · "+r.sub_id+" · "+r.type);
}
for(const r of others.filter(inRange)){
  const item=page(r.page||"Kohdistamatta");
  item.network+=Number(r.openings);
  item.paid+=Math.round(100*Number(r.paidEUR));
  item.notes.push(r.partner+" · "+r.placement+" × "+r.openings);
}
const hasViews=visible && to>="2026-12-26";
for (const r of placements.values()){
  const counts=["näytöt "+(hasViews?r.seen:"—"),"omat avaukset "+(to>="2026-12-21"?r.opens:"—")];
  if(r.redirects || r.id.startsWith("eo_")) counts.push("TP "+r.redirects);
  page(r.path).notes.push(r.partner+" · "+r.section+" ("+r.id+") · "+counts.join(" / "));
}
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const items=[...rows.values()].sort((a,b)=>b.network-a.network||b.own-a.own||b.views-a.views);
const sum=k=>items.reduce((a,r)=>a+r[k],0);
const own=n=>to<"2026-12-20"?"—":n;
console.log(`<!doctype html><html lang="fi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Espanjaopas · Sisäinen raportti</title>
<style>body{max-width:1180px;margin:4vw auto;padding:1rem;background:#faf8f2;color:#123e3c;font:16px/1.5 system-ui}h1{font:2rem Georgia}section{overflow:auto}table{width:100%;border-collapse:collapse;background:white}td,th{padding:.75rem;text-align:right;border-bottom:1px solid #cdd}td:first-child,th:first-child{text-align:left}th{background:#123e3c;color:white}a{color:#085957}summary{cursor:pointer}details{font-size:.87rem}input{font:inherit;padding:.45rem;margin-bottom:1rem}</style>
<p>ESPANJAOPAS · SISÄINEN RAPORTTI</p><h1>Google ja kumppanit · ${from} – ${to}</h1>
<p>Omat avaukset ${own(sum("own"))} · Verkostoissa ${sum("network")} avausta · TP käsittelyssä ${tp.some(r=>"processing_profit_eur" in r)?money(sum("pending")):"—"} · Maksettu ${money(sum("paid"))} · Mukana Travelpayouts (TP) ilman boteiksi merkittyjä tapahtumia${others.length?" sekä "+esc([...new Set(others.map(r=>r.partner))].join(", ")):""}. Muiden verkostojen myyntiä ei ole mukana. Boteiksi merkittyjä TP-ohjauksia jätettiin pois ${tp.filter(r=>r.date>=from&&r.date<=to&&r.type==="redirect"&&Number(r.is_bot)===1).length}.</p>
<p>GSC:n sivukohtaiset luvut perustuvat Googlen raportointipäiviin. D1:n omat avaukset alkavat 20.12.2026 UTC ja sijoitteluerittely 21.12.2026. Linkkinäytöt alkavat 26.12.2026 kesken päivän. Näyttö vaatii sekunnin, avaus voi tapahtua nopeammin. Toistuvat avaukset lasketaan erikseen. Viiva tarkoittaa, ettei tietoa ole. Verkostojen avausten ajankohta ja suodatus voivat poiketa omasta mittauksesta. Älä laske niitä yhteen. Avauksia ei voi yhdistää yksittäisiin Google-käynteihin.</p>
<label>Hae sivua tai kumppania <input type="search" oninput="for(const row of document.querySelectorAll('tbody tr'))row.hidden=!row.textContent.toLowerCase().includes(this.value.toLowerCase())"></label>
<section><table><thead><tr><th>Sivu ja sijoittelut</th><th>Näytöt</th><th>Klikit</th><th>CTR</th><th>Sija</th><th>Linkkinäytöt</th><th>Omat avaukset</th><th>Verkostot</th><th>Maksettu</th></tr></thead><tbody>${items.map(r=>`<tr><td>${/^\/[a-z0-9/-]*$/.test(r.path)?'<a href="https://espanjaopas.fi'+esc(r.path)+'">'+esc(r.path)+'</a>':esc(r.path)}${r.notes.length?'<details><summary>Näytä erittely</summary>'+r.notes.map(esc).join('<br>')+'</details>':''}</td><td>${r.views||"—"}</td><td>${r.views?r.clicks:"—"}</td><td>${r.views?(100*r.clicks/r.views).toFixed(1).replace(".",",")+" %":"—"}</td><td>${r.position??"—"}</td><td>${hasViews?r.seen:"—"}</td><td>${own(r.own)}</td><td>${r.network}</td><td>${money(r.paid)}</td></tr>`).join("")}</tbody></table></section></html>`);
