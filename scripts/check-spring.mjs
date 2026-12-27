import assert from "node:assert/strict";
import { trips } from "../public/assets/trip-data.mjs";
import { springMonths, springView, poolCost } from "../public/assets/spring.mjs";
import { calendarState, statePrefix } from "../public/assets/calendar-state.mjs";

let cases=0;
for (const place of trips) {
  const inland=["murcia","huelva"].includes(place.id);
  for (const month of springMonths) for (const air of [18,20,22,24,26,28,30]) for (const water of [16,18,20,22,24,26]) {
    const view=springView(place,month,air,water);
    const matches=place.year.map(([high,,sea])=>high>=air && (inland || sea>=water));
    assert.deepEqual(view.rows.map(r=>r.match),matches.slice(2,6));
    assert.equal(view.rows.every(r=>r.sea==="–"),inland);
    const first=matches.findIndex((ok,i)=>i>=2 && ok);
    const params=calendarState(new URLSearchParams(view.calendar.split(statePrefix)[1]));
    assert.equal(params.get("kohde"),place.id);
    assert.equal(params.get("kk"),String(first<0?month:first+1));
    assert.equal(params.get("air"),String(air));
    assert.equal(params.get("heat"),"0");
    assert.equal(params.get("water"),String(inland?0:water));
    for (const other of view.other) {
      assert.ok(!["murcia","huelva",place.id].includes(other.id));
      assert.ok(other.year[month-1][0]>=air && other.year[month-1][2]>=water);
    }
    cases++;
  }
}
assert.match(poolCost("0,00","0.01",1),/0,01/);
assert.match(poolCost("20","30",3),/3,33/);
for (const input of ["1,333","-1","1e3","1.1.1","1000000"]) assert.match(poolCost(input,"10",3),/Tarkista/);
assert.match(poolCost("10","20",0),/Tarkista/);
console.log(cases,"spring weather combinations, calendar links and pool arithmetic OK");
