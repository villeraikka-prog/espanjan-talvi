import assert from "node:assert/strict";
import {quote} from "../public/assets/fares.mjs";
const offer={flight:"320",stay:"630",bags:"80",airport:"20",local:"30"};
const deal=quote(offer);
assert.equal(deal.total,108000);
assert.equal(deal.due,103000);
assert.equal(deal.local,5000);
assert.equal(quote({...offer,paid:"1 080,00"}).due,0);
assert.equal(quote({...offer,paid:"1080,01"}).error,"paid");
assert.equal(quote({...offer,paid:"100",due:"980,01"}).error,"due");
assert.equal(quote({...offer,due:"0"}).local,108000);
assert.equal(quote({stay:"10"}).missing,true);
assert.equal(quote({flight:"0",stay:"0"}).total,0);
assert.equal(quote({...offer,flight:"99999,99"}).fits,false);
for(const value of ["1.111","-1","1e4","3+5","100000"])assert.equal(quote({...offer,bags:value}).error,"bags");
for(let i=0;i<500;i++){
  const n=(k)=>String((i*k%55001)/100);
  const x=quote({flight:n(17),stay:n(121),clean:n(15),bags:n(3),other:n(4),airport:n(12),local:n(8),flex:n(9)});
  const {flight,stay,transfer,other}=x.costs;
  assert.equal(x.total,flight+stay+transfer+other);
  assert.equal(x.total,x.due+x.local);
}
console.log("Quote arithmetic, limits and payment invariants OK");
