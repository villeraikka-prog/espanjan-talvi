// Private reports only. Run with FROM TO D1.json TP.json OUTPUT_PREFIX [CJ-TT.json].
// D1 = [clicks,link_events,link_views]. TP = helper results, including bot flags.
// Optional CJ/TT daily placement rows use the channel-report.mjs format.
import {readFileSync,writeFileSync,realpathSync} from "node:fs";
import {resolve,dirname,relative,isAbsolute} from "node:path";
import {fileURLToPath} from "node:url";
import assert from "node:assert/strict";
import {events} from "./click-pages.mjs";
import {resolver,partnerRows,cleared} from "./channel-quality.mjs";

const [from,to,d1File,tpFile,prefix,extra]=process.argv.slice(2);
const load=f=>JSON.parse(readFileSync(f,"utf8").replace(/^\uFEFF/,""));
const root=fileURLToPath(new URL("../",import.meta.url));
const dir=relative(root,realpathSync(dirname(resolve(prefix))));
assert(!isAbsolute(dir) && /^\.\.([\\/]|$)/.test(dir),"Save outside the repository");
const valid=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&new Date(d).toISOString().slice(0,10)===d;
assert(valid(from)&&valid(to)&&from<=to);
const inside=d=>{assert(valid(d));return d>=from&&d<=to};
const [totals,details,views]=load(d1File);
const tp=load(tpFile),lookup=resolver(events);
const slots=new Map(),pages=new Map(),balance=new Map();
function page(day,path){
  const key=day+"|"+path;
  if(!pages.has(key))pages.set(key,{day,path,visit:0,offer:0,stay:0,outbound:0,clicks:0});
  return pages.get(key);
}
function row(day,path,brand,id){
  const key=[day,path,brand,id].join("|");
  if(!slots.has(key))slots.set(key,{day,path,brand,id,views:0,opens:0,redirects:0,bots:0,unknown:0,actions:0,paid:0,pending:0,source:""});
  return slots.get(key);
}
function adjust(r,sign){
  const k=[r.day,r.page,r.partner].join("|");
  balance.set(k,(balance.get(k)||0)+sign*r.hits);
}
for(const r of totals)if(inside(r.day)){
  page(r.day,r.page).clicks+=r.hits;
  adjust(r,1);
}
for(const r of details)if(inside(r.day)){
  if(r.partner==="internal"){
    const stage=r.placement.replace(/^stage-/,"");
    if(["visit","offer","outbound","stay"].includes(stage))page(r.day,r.page)[stage]+=r.hits;
  }else{
    row(r.day,r.page,r.partner,r.placement).opens+=r.hits;
    adjust(r,-1);
  }
}
for(const [k,n] of balance)if(n){
  const [day,path,brand]=k.split("|");
  assert(n>0,"More detailed clicks than total: "+k);
  row(day,path,brand,"(ei tunnistetta)").opens+=n;
}
for(const r of views)if(inside(r.day))row(r.day,r.page,r.partner,r.placement).views+=r.hits;
function cents(v){
  const n=Math.round(100*Number(v??0));assert(Number.isSafeInteger(n));return n;
}
for(const r of tp){
  assert.equal(Number(r.traffic_source),617588);
  if(!inside(r.date))continue;
  const a=lookup(r.sub_id);
  const x=row(r.date,a?.[0]||"",a?.[1]||r.campaign_name_en,r.sub_id);
  x.source="Travelpayouts";
  if(r.type==="redirect"){
    if(cleared(r))x.redirects++;
    else if(String(r.is_bot)==="1")x.bots++;
    else x.unknown++;
  }else if(r.type==="action")x.actions++;
  else x.unknown++;
  x.pending+=cents(r.processing_profit_eur);
  x.paid+=cents(r.paid_profit_eur);
}
if(extra)for(const r of partnerRows(load(extra).filter(r=>inside(r.day)),events)){
  assert(["Expedia","Interhome"].includes(r.partner));
  const x=row(r.day,r.page,r.partner,r.placement);
  x.source=r.partner==="Expedia"?"CJ":"TradeTracker";
  x.redirects+=r.openings;
  x.paid+=cents(r.paidEUR);
}
function csv(name,header,rows){
  const safe=v=>'"'+(typeof v==="string"&&/^[=+@-]/.test(v)?"'":"")+String(v??"").replaceAll('"','""')+'"';
  const lines=rows.map(r=>r.map(safe).join(";")).sort();
  writeFileSync(prefix+name+".csv","\uFEFF"+[header,...lines].join("\r\n")+"\r\n",{flag:"wx"});
}
const eur=n=>(n/100).toFixed(2).replace(".",",");
csv("-linkit","Päivä;Sivu;Kumppani;Tunniste;D1-linkkinäytöt;D1-klikit;Verkosto;Ohjaukset;Bottimerkintä;Luokittelematon;Toiminnot;Käsittelyssä EUR;Maksettu EUR;Havainto",
  [...slots.values()].map(x=>[x.day,x.path,x.brand,x.id,x.views,x.opens,x.source,
    x.source?x.redirects:"",...["bots","unknown","actions"].map(k=>x.source==="Travelpayouts"?x[k]:""),
    x.source==="Travelpayouts"?eur(x.pending):"",x.source?eur(x.paid):"",
    !x.path?"Tunniste tarkistettava":!x.source?"Ei verkostoriviä":x.redirects&&x.opens?"Molemmissa samana päivänä":x.redirects?"Vain verkosto-ohjaus":"Ei vahvistavaa ohjausta"]));
csv("-sivut","Päivä;Sivu;Sivu näkyvissä;Mainos näkyvissä;Majoitushaku näkyvissä;Sivulataukset joilla klikattiin;Kaikki klikkaukset",
  [...pages.values()].map(x=>[x.day,x.path,x.visit||"",x.offer||"",x.stay||"",x.outbound||"",x.clicks]));
console.log("Daily placement rows:",slots.size,"Page rows:",pages.size);
