import assert from "node:assert/strict";
import {combinations} from "../public/assets/airport-round.mjs";
const prices=[null,101,4999];
let count=0;
for(const a of prices)for(const b of prices)for(const c of prices)for(const d of prices){
  for(const gap of [null,-5,0,1,15])for(const back of [null,-1,0,1,30])for(const car of [null,11230]){
    const rows=combinations([a,b],[c,d],car,gap,back);
    assert.equal(rows.length,car?5:4);
    for(const [i,[out,ret]] of [[a,c],[a,d],[b,c],[b,d]].entries()){
      assert.equal(rows[i].total,[out,ret].includes(null)?null:out+ret);
      const late=t=>typeof t==="number"&&t<=0;
      assert.equal(rows[i].blocked,(i<2&&late(gap))||(i%2===0&&late(back)));
    }
    if(car)assert.deepEqual(rows[4],{i:4,total:car,blocked:false});
    count++;
  }
}
console.log(count,"return combinations, missing prices, airport deadlines and car quotes OK");
