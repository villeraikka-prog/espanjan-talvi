import assert from "node:assert/strict";
import {margins} from "../public/assets/airport-backup.mjs";
const t=(...args)=>margins(...args);
assert.equal(t("",45,"14:15",false,"",false),null);
assert.equal(t("23:55",30,"00:45",false,"01:00",true),null);
assert.deepEqual(t("23:55",30,"00:45",true,"01:00",true).rows,[
  {delay:0,first:20,second:35},{delay:30,first:-10,second:5},{delay:60,first:-40,second:-25}
]);
assert.equal(t("19:30",30,"20:00",false,"20:00",false).invalid,true);
assert.equal(t("19:30",30,"20:00",false,"19:50",false).invalid,true);
assert.equal(t("19:30",30,"20:00",false,"",false).rows[0].second,null);
assert.equal(t("22:00",45,"23:00",false,"00:05",true).rows[1].second,50);
assert.equal(t("22:00",45,"23:00",false,"00:05",true).rows[0].first,15);
assert.equal(t("19:30",30,"20:00",false,"",false).rows[0].first,0);
console.log("PASS flight delays, missed connections, invalid order and next day");
