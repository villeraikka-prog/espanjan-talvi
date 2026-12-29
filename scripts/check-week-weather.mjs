import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {score,stamp,findDates} from "../public/assets/week-math.mjs";
const data=JSON.parse(readFileSync(new URL("../public/assets/week-observations.json",import.meta.url)));
const opts={length:7,need:4,low:25,high:60,rain:false};
for(const [city,first,last,count] of [["alicante",4,18,24],["malaga",4,21,25],["murcia",18,24,25],["valencia",3,15,25]]){
  const source=data[city];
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
