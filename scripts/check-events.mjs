import { DatabaseSync } from "node:sqlite";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "./canonical-worker.mjs";
import { events } from "./click-pages.mjs";

// Exercise the Worker's actual upserts without sending test clicks to production.
const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE clicks(day TEXT, page TEXT, partner TEXT, hits INTEGER, PRIMARY KEY(day,page,partner)) WITHOUT ROWID");
db.exec(readFileSync(new URL("./link-events.sql",import.meta.url),"utf8"));
db.exec(readFileSync(new URL("./link-views.sql",import.meta.url),"utf8"));
const CLICKS = {
  prepare: sql => ({ bind: (...args) => ({ run: () => db.prepare(sql).run(...args) }) }),
  batch: statements => statements.map(statement=>statement.run())
};
const origin = "https://espanjaopas.fi";
async function send(body,extra={},endpoint="linkki",cf) {
  const request = new Request(origin+"/mittaus/"+endpoint,{method:"POST",body,headers:{
    Origin:origin,"Sec-Fetch-Site":"same-origin","Content-Length":String(Buffer.byteLength(body)),...extra
  }});
  if (cf) Object.defineProperty(request,"cf",{value:cf});
  return (await worker.fetch(request,{CLICKS})).status;
}
for (const key of Object.keys(events)) {
  assert.equal(await send(key),204,key);
  assert.equal(await send(key),204,key);
}
const sample="/artikkelit/espanja-helmikuussa/|Kiwi.com|eo_week_2";
assert.equal(await send(sample,{"Sec-GPC":"1"}),204);
assert.equal(await send(sample,{DNT:"1"}),204);
for(const endpoint of ["linkki","nakyma"]){
  assert.equal(await send(sample,{},endpoint,{botManagement:{verifiedBot:true}}),204);
  assert.equal(await send(sample,{"Sec-Purpose":"prefetch;prerender"},endpoint),204);
  assert.equal(await send(sample,{Purpose:"prefetch"},endpoint),204);
  assert.equal(await send(sample,{"Sec-Fetch-Site":"cross-site"},endpoint),403);
  assert.equal(await send(sample,{"Content-Type":"application/json"},endpoint),400);
}
assert.equal(await send(sample.replace("week_2","week_3")),400);
assert.equal(await send(sample+"|extra"),400);
assert.equal(await send(sample.replace("Kiwi.com","Expedia")),400);
for(const key of Object.keys(events)) {
  assert.equal(await send(key,{},"nakyma"),key.includes("|internal|") ? 400 : 204);
}
assert.equal(await send(sample,{DNT:"1"},"nakyma"),204);
for(const endpoint of ["linkki","nakyma"]){
  assert.equal(await send(sample,{},endpoint,{botManagement:{verifiedBot:true}}),204);
  assert.equal(await send(sample,{"Sec-Purpose":"prefetch;prerender"},endpoint),204);
  assert.equal(await send(sample,{Purpose:"prefetch"},endpoint),204);
  assert.equal(await send(sample,{"Sec-Fetch-Site":"cross-site"},endpoint),403);
  assert.equal(await send(sample,{"Content-Type":"application/json"},endpoint),400);
}
assert.equal(await send(sample,{"Sec-GPC":"1"},"nakyma"),204);
assert.equal(await send(sample,{Origin:"https://example.org"},"nakyma"),403);
assert.equal(await send(sample+"|extra",{},"nakyma"),400);
assert.equal(await send(sample.split("|").slice(0,2).join("|"),{},"nakyma"),400);
assert.equal(db.prepare("SELECT sum(hits) AS n FROM link_views").get().n,Object.keys(events).filter(k=>!k.includes("|internal|")).length);
const details=db.prepare("SELECT * FROM link_events").all();
assert.equal(details.length,Object.keys(events).length);
let total=0;
for (const {page,partner,placement,category,section,hits} of details) {
  assert.deepEqual(events[[page,partner,placement].join("|")],[category,section]);
  assert.equal(hits,2);
  if (partner!=="internal") total+=hits;
}
assert.equal(db.prepare("SELECT sum(hits) AS n FROM clicks").get().n,total);
assert.equal(db.prepare("SELECT count(*) AS n FROM clicks WHERE partner='internal'").get().n,0);
const first = {"X-Guide-Open":"1"};
assert.equal(await send(sample,first),204);
assert.equal(await send(sample),204);
assert.equal(await send(sample,{...first,DNT:"1"}),204);
assert.equal(await send(sample,first,"nakyma"),204);
assert.equal(await send("/budjetti/|internal|stage-visit",first),204);
assert.equal(db.prepare("SELECT sum(hits) AS n FROM link_events WHERE placement='stage-outbound'").get().n,1);
assert.equal(db.prepare("SELECT sum(hits) AS n FROM clicks").get().n,total+2);
for(const flag of ["1","0","x"]) {
  const headers={...first,"X-Offer-Seen":flag};
  assert.equal(await send(sample,headers),204);
  assert.equal(await send(sample,{...headers,"Sec-GPC":"1"}),204);
  assert.equal(await send("/budjetti/|internal|stage-visit",headers),204);
}
assert.equal(await send(sample,{"X-Offer-Seen":"1"}),204);
for(const slot of ["stage-open-seen","stage-open-unseen"])
  assert.equal(db.prepare("SELECT sum(hits) AS n FROM link_events WHERE placement=?").get(slot).n,1);
assert.equal(db.prepare("SELECT sum(hits) AS n FROM clicks").get().n,total+6);
for(const flag of ["1","0","invalid"]){
  const headers={"X-Placement-Open":"1","X-Offer-Seen":flag};
  assert.equal(await send(sample,headers),204);
  assert.equal(await send(sample,headers,"nakyma"),204);
  assert.equal(await send(sample,{...headers,DNT:"1"}),204);
  assert.equal(await send("/budjetti/|internal|stage-visit",headers),204);
}
for(const type of ["first-seen","first-unconfirmed"]){
  assert.equal(db.prepare("SELECT hits FROM link_events WHERE page=? AND partner='internal' AND placement=? AND category='Kiwi.com' AND section='eo_week_2'").get(sample.split("|")[0],type).hits,1);
}
assert.equal(db.prepare("SELECT sum(hits) AS n FROM clicks").get().n,total+9);
db.close();
console.log(details.length+" placements checked including repeat clicks and privacy opt-outs");
