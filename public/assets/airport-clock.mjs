import "./ride-plan.mjs";
import { connection } from "./airport-routes.mjs";
const clock=document.querySelector(".air-clock");
const field=id=>document.getElementById("air-"+id);
export function refreshClock() {
  field("ready").textContent=connection(field("time").value,Number(field("delay").value),field("depart").value,
    field("next").checked,field("runtime").value.trim(),field("walk").value.trim());
}
if(clock) {
  clock.addEventListener("input",refreshClock);
  clock.hidden=false;
  refreshClock();
}
