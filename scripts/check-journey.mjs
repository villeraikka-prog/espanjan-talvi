import assert from "node:assert/strict";
import {weekCost} from "../public/assets/car-free-week.mjs";
import {applyWeek,changedJourney,budgetSummary} from "../public/assets/journey.mjs";
import {fares,usable} from "../public/assets/trip-prices.mjs";
import {weekExample} from "../public/assets/week-examples.mjs";
import {payments,balance,amount} from "../public/assets/holiday-comparison.mjs";
import {holiday,examples} from "../public/assets/holiday.mjs";
for(const [city,m,totals] of [
  ["malaga",1,[1212,1814]],["fuengirola",2,[2228,2938]],
  ["alicante",3,[1216,1731]],["fuengirola",4,[1335,1691]],
  ["torrevieja",5,[1325,1803]],["benidorm",6,[1435,1859]]
]){
  for(const [index,total] of totals.entries()){
    const key="viikko-"+m+"-"+(index+1);
    const ex=weekExample(city,key);
    assert.equal(ex.children,m===2?2:0);
    assert.equal(ex.costs.stay,6*ex.night);
    const cents=Object.fromEntries(Object.entries(ex.costs).map(([k,v])=>[k,v*100]));
    const result=holiday(ex.days,ex.adults,ex.children,cents);
    assert.equal(result.total,total*100);
    assert.equal(result.left,result.total);
    assert.equal(weekExample("valencia",key),null);
  }
  assert.equal(weekExample(city,"viikko-"+m+"-3"),null);
}
assert.equal(amount("1 600,50"),160050);
assert.equal(amount("10 000"),1000000);
assert.equal(amount("12 34"),null);
assert.equal(amount(""),null);
const solo=Object.fromEntries(Object.entries(examples.solo).map(([k,v])=>[k,v*100]));
assert.deepEqual(holiday(7,1,0,solo),{total:91000,person:91000,left:24000,food:17500});
assert.deepEqual(payments(91000,67000,25000,42000),{due:0,local:24000});
assert.deepEqual(payments(91000,25000,25000,42000,0),{due:0,local:66000});
assert.deepEqual(payments(91000,25000,25000,42000),{due:42000,local:24000});
assert.deepEqual(payments(91000,80000,25000,42000),{due:0,local:11000});
assert.equal(payments(91000,90000,0,0,1001),null);
assert.equal(payments(91000,91001,0,0),null);
assert.equal(balance(91000,91000,false),"Tasan budjetissa");
assert.match(balance(91000,90999,false),/Yli budjetin 0,01/);
assert.match(balance(91000,100000,true),/tarkentuu/);
assert.match(budgetSummary({days:7,budget:{costs:solo,limit:100000,before:1000}}),/Matkan aikana · 230,00/);
const week=weekCost(4,["walk","local","first","walk","next","local","walk"].map(kind=>({kind,price:kind==="local"?300:1000})),{airport:4000,taxi:1800,rent:17500,fuel:3000,park:2000,extra:0});
const j=applyWeek(null,"fuengirola",4,2,week,"foot",true);
assert.deepEqual(j.budget.costs,{transfer:16200,car:0});
j.budget.costs.flight=40000;
const car=applyWeek(j,j.city,4,2,week,"car",true);
assert.deepEqual(car.budget.costs,{transfer:0,car:22500,flight:40000});
assert.match(budgetSummary(car),/625,00/);
for(const args of [["malaga",2,2,7],[j.city,3,1,7],[j.city,2,2,14]])assert.equal(changedJourney(j,...args).budget,null);
assert.equal(usable(fares.torrevieja[0],"2026-12-21"),false);
assert.equal(usable(fares.torrevieja[0],"2026-12-22"),true);
assert.equal(usable(fares.fuengirola[1],"2027-01-01"),false);
for(const row of Object.values(fares).flat()){
  assert.ok(row[4].startsWith("https://"));
  assert.equal(usable(row,"2027-03-22"),false);
}
console.log("Journey, replacement totals and fare dates OK");
