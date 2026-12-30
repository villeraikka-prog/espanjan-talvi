import worker from "./canonical-worker.mjs";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const db=new DatabaseSync(":memory:");
for(const file of ["link-events","link-views"])db.exec(readFileSync("scripts/"+file+".sql","utf8"));
const env={CLICKS:{prepare:sql=>({bind:(...args)=>({run:()=>db.prepare(sql).run(...args)})}),batch:list=>list.map(x=>x.run())}};
const site="https://espanjaopas.fi",page="/kohteet/javea-xabia/|";
async function post(body,endpoint="nakyma",extra={}){
  const headers={Origin:site,"Sec-Fetch-Site":"same-origin","Content-Length":String(Buffer.byteLength(body)),"Content-Type":"text/plain","X-Guide-View":"3",...extra};
  return (await worker.fetch(new Request(site+"/mittaus/"+endpoint,{method:"POST",headers,body}),env,{})).status;
}
const stay=page+"Expedia|eo-javea-xabia";
for (const h of [{DNT:"1"},{"Sec-GPC":"1"},{},{}])assert.equal(await post(stay,"nakyma",h),204);
assert.equal(await post(page+"internal|stage-area","linkki"),204);
assert.equal(await post(page+"internal|stage-x","linkki"),400);
assert.equal(await post(page+"internal|stage-area"),400);
assert.equal(await post(stay,"nakyma",{Origin:"https://example.org"}),403);
assert.deepEqual(db.prepare("SELECT hits FROM link_events ORDER BY placement").all().map(r=>r.hits),[1,2,2]);
assert.equal(db.prepare("SELECT sum(hits) AS n FROM link_views").get().n,2);
db.prepare(readFileSync("scripts/guide-stages.sql","utf8")).all();
console.log("PASS SQLite counters, stage validation, privacy and report");
