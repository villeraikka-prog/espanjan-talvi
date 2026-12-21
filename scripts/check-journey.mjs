import assert from "node:assert/strict";
import {weekCost} from "../public/assets/car-free-week.mjs";
import {applyWeek,changedJourney,budgetSummary} from "../public/assets/journey.mjs";
import {fares,usable} from "../public/assets/trip-prices.mjs";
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
