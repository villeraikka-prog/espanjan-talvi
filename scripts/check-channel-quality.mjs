import assert from "node:assert/strict";
import {quality} from "./channel-quality.mjs";
const page="/kohteet/alicante/",partner="Kiwitaxi",placement="eo_via";
const events={[page+"|"+partner+"|"+placement]:["kenttäkyyti","Saapuminen"]};
const day="2026-12-27",hit={page,partner,placement,day,hits:1};
const redirect={traffic_source:617588,is_bot:0,date:day,type:"redirect",sub_id:placement};
const run=(details,visible,tp)=>quality("2026-12-20",day,details,visible,tp,events);
const sample=run([hit,{...hit,day:"2026-12-24"},{...hit,partner:"internal"}],
  [{...hit,hits:4},{...hit,day:"2026-12-26"}],
  [redirect,{...redirect,is_bot:1},{...redirect,type:"sale",paid_profit_eur:"1.50"},{...redirect,date:"2026-12-28"}]);
assert.equal(sample.links.length,1);
assert.deepEqual(sample.links[0],{page,partner,id:placement,opens:1,views:4,per100:25,redirects:1,paid:150,pending:0});
assert.equal(sample.days[0].bots,1);
assert.equal(sample.days[0].ids.size,1);
assert.equal(run([hit],[],[]).links[0].per100,null);
assert.equal(run([],undefined,[redirect]).links[0].per100,null);
assert.throws(()=>run([],[],[{...redirect,traffic_source:1}]));
console.log("Daily totals, reporting windows, unknown denominators, project and bot filters OK");
