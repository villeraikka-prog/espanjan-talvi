import assert from "node:assert/strict";
import { costs, journeys } from "../public/assets/coast-pairs.mjs";

assert.deepEqual(costs(7,[11000,6000,0,9500,9000,8000]),{a:83000,b:83500,title:"Benidorm on 5\u00a0€ halvempi"});
assert.equal(costs(3,[10001,0,0,10000,0,3]).title,"Sama hinta");
for(let m=0;m<=7;m++){
  for(let f=0;f<=7-m;f++){
    for(const t of [45,60,75,90,105,120]){
      const days=[...Array(m).fill("m"),...Array(f).fill("f"),...Array(7-m-f).fill("free")];
      const result=journeys(days,t);
      assert.equal(result.a,f);
      assert.equal(result.b,m);
      assert.equal(result.diff,(24+2*f*t)-(68+2*m*t));
      assert.ok(result.title.startsWith(result.diff<0?"Málagassa":"Fuengirolassa"));
    }
  }
}
console.log("216 itinerary combinations and price arithmetic OK");
