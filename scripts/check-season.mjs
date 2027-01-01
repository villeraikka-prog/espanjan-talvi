import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {weeks} from "../public/assets/spring-break.mjs";
import {towns,score,stamp} from "../public/assets/week-math.mjs";
import {springReport} from "./spring-report.mjs";
import {events} from "./click-pages.mjs";
import {partnerRows} from "./channel-quality.mjs";
const data=JSON.parse(readFileSync(new URL("../public/assets/week-observations.json",import.meta.url)));
let count=0;
for(const id in towns)for(const slot of ["1","15","last"])for(let low=16;low<=30;low++)for(const rain of [true,false]){
  for(const w of weeks(data,id,slot,low,rain)){
    const day=slot==="last"?new Date(Date.UTC(2027,w.month,0)).getUTCDate()-6:Number(slot);
    const ref=score(data[id],stamp(w.month,day),{length:7,need:4,low,high:60,rain});
    assert.equal(w.hits,ref.hits);
    assert.equal(w.count,ref.count);
    assert.equal(w.sea===null,id==="murcia");
    count++;
  }
}
const date="2026-12-31";
const r={date,traffic_source:617588,is_bot:0,type:"redirect",created_at_hour:"13",sub_id:"eo_week_alc"};
const open={day:date,page:"/lomaviikon-saa/",partner:"Kiwi.com",placement:r.sub_id,hits:1};
const audit=springReport(date,date,[open,{...open,partner:"internal",placement:"stage-season"}],[],[r,r,{...r,is_bot:1},{...r,type:"action"},{...r,sub_id:"missing"}]);
assert.equal(audit.possible,1);
assert.equal(audit.peak[0].n,3);
assert.equal(audit.unresolved,1);
assert.equal(audit.opens,1);
assert.equal(audit.steps[0],1);
assert.throws(()=>springReport(date,date,[],[],[{...r,traffic_source:1}]));
const inventory=JSON.parse(execFileSync(process.execPath,["scripts/check-partners.mjs","--inventory"]));
for(const partner of ["Expedia","Interhome"]){
  const links=inventory.filter(x=>x.partner===partner);
  assert.equal(new Set(links.map(x=>x.slot)).size,links.length);
  for(const {page,slot} of links){
    const row={partner,day:date,placement:slot,openings:1,paidEUR:0};
    assert.equal(partnerRows([row],events)[0].page,page,slot);
    assert.throws(()=>partnerRows([row,row],events));
  }
  console.log(partner,links.length,"unique placements mapped to correct pages");
}
console.log(count,"spring weeks and network reconciliation OK");
