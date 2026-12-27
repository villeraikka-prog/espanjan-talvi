import assert from "node:assert/strict";
import { quickPlan } from "../public/assets/winter-quick.mjs";
import { winterCost } from "../public/assets/winter-cost.mjs";
import { payments } from "../public/assets/winter-pay.mjs";
import { validPair } from "../public/assets/winter-handoff.mjs";
import { towns, results, estimate } from "../public/assets/winter-pair.mjs";
import { winterStay } from "../public/assets/winter-stay.mjs";
import { events } from "./click-pages.mjs";

for (const [months,n,trip] of [[1,1,153000],[1,2,204000],[3,2,520000],[6,2,994000]]) {
  assert.equal(quickPlan(months,n,85000,70000,60000).cost.trip,trip);
}
const sample=quickPlan(3,2,85000,70000,60000).cost;
assert.equal(sample.total,730000);
assert.equal(sample.extra,340000);
assert.deepEqual(payments(sample,85000,false),{start:294000,later:218000,paid:0});
assert.deepEqual(payments(sample,85000,true),{start:464000,later:133000,paid:170000});
let n=0;
for(const months of [1,2,3,4,5,6])for(const people of [1,2])for(const rent of [0,1,85000,90001,1_000_000_000])
for(const saved of [0,60000,200000])for(const fixed of [0,70000])for(const deposit of [0,49555,2*rent])
for(const rate of [0,10,50])for(const upfront of [true,false]){
  const quick=quickPlan(months,people,rent,fixed,saved);
  const x=winterCost({...quick.cost,deposit,fixed,saved,rate});
  const p=payments(x,rent,upfront);
  assert.equal(p.start+p.later*(months-1)-deposit,x.total);
  assert.equal(x.extra,x.total-x.normal);
  assert.equal(x.budget,x.total+x.reserve);
  assert.ok(p.start>=0 && p.later>=0);
  n++;
}
const ids=new Set();
for(const t of towns){
  const html=winterStay(t.id);
  const u=new URL(html.match(/href="([^"]+)"/)[1].replaceAll("&amp;","&"));
  const slot=u.searchParams.get("r")||u.searchParams.get("sid");
  const ad=html.includes("Interhome")?"Interhome":"Expedia";
  assert.ok(slot.endsWith("-"+t.id)&&!ids.has(slot));
  ids.add(slot);
  assert.ok(events["/talvehtiminen-espanjassa/|"+ad+"|"+slot]);
  assert.match(html,/rel="sponsored" target="_blank" referrerpolicy="no-referrer"/);
}
const pair=towns.slice(0,2).map(t=>({id:t.id,rent:1,local:0,airport:null,custom:true}));
assert.ok(validPair({months:3,pair}));
for(const bad of [{id:"x"},{id:pair[1].id},{local:1.45},{airport:-1},{rent:null},{rent:"10"},{custom:1}]){
  assert.ok(!validPair({months:3,pair:[{...pair[0],...bad},pair[1]]}));
}
for (const x of [null,{}, {months:0,pair}, {months:7,pair}, {months:3,pair:[]}, {months:3,pair:[null,null]}])assert.ok(!validPair(x));
const cities=towns.slice(0,2);
assert.match(results(cities.map(t=>estimate(t,12,3,50,[null,0,0])),12,3,50,Object.fromEntries(cities.map(t=>[t.id,["ALC"]]))),/Joulu–helmikuu/);
console.log(n+" payment combinations, four examples, stored transfer validation, cross-year labels and "+ids.size+" winter accommodation searches OK");
