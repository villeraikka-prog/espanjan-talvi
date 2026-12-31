import assert from "node:assert/strict";
import {quality,partnerRows,resolver} from "./channel-quality.mjs";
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
// Co-occurrence by day and placement is not a user-level match.
const test=run([hit],[],[
  {...redirect,created_at_hour:0},{...redirect,created_at_hour:"0"},
  {...redirect,date:"2026-12-26"},{...redirect,sub_id:"unknown"},
  {...redirect,is_bot:null},{...redirect,is_bot:""},{...redirect,is_bot:"1"},
]);
assert.equal(test.sharedSlots,1);
assert.equal(test.days[0].shared,2);
assert.equal(test.days[0].overlap,1);
assert.equal(run([],[],[redirect]).days[0].noSignal,1);
assert.equal(run([],null,[redirect]).days[0].noSignal,0);
assert.equal(run([],[hit],[redirect]).days[0].viewOnly,1);
assert.equal(run([],[{...hit,page:"/else/"}],[redirect]).days[0].noSignal,1);
assert.equal(run([],[],[{...redirect,date:"2026-12-26"}]).days[0].noSignal,0);
const rooms={"/a/|Expedia|suite":["hotelli","A"],"/b/|Interhome|house":["loma-asunto","B"]};
const sale={day,partner:"Expedia",placement:"suite",openings:4,paidEUR:3.4};
assert.equal(partnerRows([sale],rooms)[0].page,"/a/");
assert.equal(partnerRows([{...sale,partner:"Interhome",placement:"house"}],rooms)[0].page,"/b/");
assert.throws(()=>partnerRows([sale,sale],rooms));
assert.throws(()=>partnerRows([{...sale,page:"/b/"}],rooms));
assert.throws(()=>partnerRows([{...sale,partner:"Interhome"}],rooms));
assert.equal(test.days[0].unmapped,1);
assert.equal(test.days[0].unknown,2);
assert.equal(test.days[0].bots,1);
assert.equal(test.days[0].hours.get(0),2);
assert.equal(test.days[1].onlyNetwork,1);
assert.equal(run([{...hit,page:"/other/"}],[],[redirect]).days[0].onlyNetwork,1);
assert.equal(run([],[],[{...redirect,date:"2026-12-20"}]).days[0].onlyNetwork,0);
const ambiguous=quality("2026-12-21",day,[hit],[],[redirect],{
  ...events,["/other/|"+partner+"|"+placement]:["kenttäkyyti","Saapuminen"]
});
assert.equal(ambiguous.days[0].unmapped,1);
assert.equal(ambiguous.links[0].redirects,0);
console.log("Daily totals, dates, source overlap, missing and ambiguous IDs, opt-outs and bot filters OK");

const calc={"/budjetti/|Expedia|lomamajoitus":[], "/budjetti/|Interhome|budjetti":[]};
const one={...sale,placement:"eo-loma-alicante"};
const two={...sale,placement:"eo-loma-malaga"};
const total={...sale,page:"/budjetti/",placement:"lomamajoitus",openings:8,paidEUR:6.8};
assert.deepEqual(partnerRows([one,two],calc),[total]);
assert.equal(partnerRows([{...sale,partner:"Interhome",placement:"budjetti-malaga"}],calc)[0].placement,"budjetti");
for(const invalid of [[one,one],[one,total],[total,two],[{...one,page:"/a/"}],[{...one,placement:"eo-loma-fake"}]]) {
  assert.throws(()=>partnerRows(invalid,calc));
}
assert.deepEqual(resolver({})("eo_lei_ride_city"),["/kohteet/almeria/","Kiwitaxi","eo_lei_ride_city"]);
assert.deepEqual(resolver({})("eo_lei_car_port"),["/kohteet/almerimar/","EconomyBookings","eo_lei_car_port"]);

import {summary} from "./network-summary.mjs";
const control={from:day,to:day,site:"espanjaopas.fi",partner:"Interhome",unique:11,sales:0};
const controlTest=checks=>summary(day,day,[],events,[],[],checks);
assert.equal(controlTest([control]).open,0);
for(const wrong of [[control,control],[{...control,from:"2026-01-01"}],[{...control,sales:-1}],[{...control,site:"example.org"}]]) assert.throws(()=>controlTest(wrong));
const example={date:"2026-12-28",traffic_source:617588,sub_id:"one",is_bot:0,type:"redirect"};
const local={day:example.date,page:"/a/",partner:"Kiwitaxi",placement:"one",hits:1};
const split=(a,b)=>summary(example.date,example.date,[example,{...example,is_bot:1}],{"/a/|Kiwitaxi|one":[]},a,b);
assert.equal(split([],[]).absent,1);
assert.equal(split([],[local]).view,1);
assert.equal(split([local],[local]).open,1);
assert.equal(split([],[]).bots,1);

const quoteSale={...sale,placement:"eo-tarj-malaga"};
const quoteEvents={"/budjetti/|Expedia|tarjous":[]};
assert.equal(partnerRows([quoteSale],quoteEvents)[0].placement,"tarjous");
assert.throws(()=>partnerRows([quoteSale],calc));

const cjTotal={...control,partner:"Expedia",unique:null,clicks:25,sales:null};
controlTest([cjTotal,control]);
assert.throws(()=>controlTest([{...cjTotal,unique:25}]));
assert.throws(()=>controlTest([{...cjTotal,clicks:-1}]));

import {reviewDays} from "./channel-quality.mjs";
const spike=run([],[],Array.from({length:10},(_,i)=>({...redirect,created_at_hour:0,sub_id:"id"+i})));
assert.equal(reviewDays(spike,true)[0].peak,10);
assert.deepEqual(reviewDays(spike,false),[]);
assert.deepEqual(reviewDays(run([],[],Array(15).fill(redirect)),true),[]);
assert.deepEqual(reviewDays({...spike,days:[{...spike.days[0],overlap:1}]},true),[]);

import {winterReport} from "./winter-report.mjs";
const wr=(hours,internal=[])=>winterReport("2026-12-27","2026-12-30",internal,[],hours);
const sampleHour=Array.from({length:10},(_,i)=>({date:"2026-12-27",type:"redirect",is_bot:0,created_at_hour:0,sub_id:"eo_wm1_"+i}));
assert.equal(wr(sampleHour).alerts.length,1);
assert.equal(wr(sampleHour,[{day:"2026-12-27",placement:"eo_wm1_1",hits:1}]).alerts.length,0);
assert.equal(wr(sampleHour.map(r=>({...r,is_bot:1}))).alerts.length,0);
assert.deepEqual(wr([],["stage-winter","stage-winterad","eo_wm1_1"].map(placement=>({day:"2026-12-30",page:"/artikkelit/espanja-tammikuussa/",partner:placement.startsWith("stage")?"internal":"Expedia",placement,hits:1}))).rows[0],["tammikuu",1,0,0,0,0,1,0,1]);

import {campaignHours} from "./channel-quality.mjs";
const cluster=["a","b","c","a","b"].map(sub_id=>({...redirect,created_at_hour:0,campaign_name_en:"Demo",sub_id}));
const locations=Object.fromEntries(["a","b","c"].map(k=>[page+"|"+partner+"|"+k,[]]));
const buckets=(r=[],h=[])=>campaignHours(day,day,[...cluster,...r],h,[],locations);
assert.equal(buckets()[0].review,true);
assert.equal(buckets([],[{...hit,placement:"a"}])[0].noOpen,3);
assert.equal(buckets([{...cluster[0],sub_id:"unknown"}])[0].review,false);
assert.equal(buckets([{...cluster[0],is_bot:1},{...cluster[1],created_at_hour:25}])[0].total,5);
assert.equal(buckets([{...cluster[0],campaign_name_en:"Other"}]).length,2);
assert.throws(()=>buckets([{...cluster[0],traffic_source:1}]));
