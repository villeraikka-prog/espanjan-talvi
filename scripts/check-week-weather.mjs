import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {paired,score,stamp,findDates} from "../public/assets/week-math.mjs";
const data=JSON.parse(readFileSync(new URL("../public/assets/week-observations.json",import.meta.url)));
const opts={length:7,need:4,low:25,high:60,rain:false};
for(const [city,first,last,count] of [["alicante",4,18,24],["malaga",4,21,25],["murcia",18,24,25],["valencia",3,15,25]]){
  const source=data[city];
  const both=paired([1,25].map(d=>({data:source,time:stamp(5,d)})),opts);
  assert.deepEqual(both.map(w=>[w.hits,w.count]),[[city==="alicante"?3:first,count],[last,count]]);
  const early=score(source,stamp(5,1),opts), late=score(source,stamp(5,25),opts);
  assert.deepEqual([early.hits,early.count,late.hits,late.count],[first,25,last,count]);
  for(let n=0;n<365;n++){
    const date=stamp(1,n+1);
    const all=score(source,date,opts);
    const dry=score(source,date,{...opts,rain:true,high:30});
    assert.ok(dry.count<=all.count&&dry.hits<=all.hits&&all.count<=25&&all.count>=15);
    const res=findDates(source,date,14,opts);
    assert.ok(res.length<=3 && res[0].ratio>=all.ratio);
    for(const [i,y] of res.entries())assert.ok(res.slice(0,i).every(x=>Math.abs(x.delta-y.delta)>=7&&x.ratio>=y.ratio));
  }
}
console.log("Passed 4 stations × 365 dates, missing data, heat, rain and alternate windows.");

// Missing years must be removed from both alternatives, even when only one station lacks a value.
{
  const a={temp:Array(9500).fill(210)},b={temp:Array(9500).fill(190)};
  const settings={length:7,need:4,low:20,high:60,rain:false};
  const trips=[a,b].map(data=>({data,time:stamp(1,1)}));
  a.temp[0]=null;
  b.temp[365]=null;
  assert.deepEqual(paired(trips,settings),[{count:23,hits:23,days:161},{count:23,hits:0,days:0}]);
  a.temp.fill(null,0,5000);
  assert.equal(paired(trips,settings),null);
}
