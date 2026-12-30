import {updateBackup} from "./airport-backup.mjs";
import {mountMargin} from "./flight-margin.mjs";
import "./ride-plan.mjs";
import { connection, transferMargin } from "./airport-routes.mjs";
const clock=document.querySelector(".air-clock");
const field=id=>document.getElementById("air-"+id);
export function refreshClock() {
  field("ready").textContent=connection(field("time").value,Number(field("delay").value),field("depart").value,
    field("next").checked,field("runtime").value.trim(),field("walk").value.trim());
  updateBackup(field);
  const action=document.getElementById("connection-action");
  if(action){
    const land=field("time").value, departure=field("depart").value,next=field("next").checked;
    const gap=transferMargin(land,Number(field("delay").value),departure,next);
    action.hidden=gap===null||gap>=15||(!next&&departure<land);
    action.querySelector("span").textContent=gap>0?"Jos et ehdi, tarkista myös seuraava vuoro.":"Etsi myöhempi vuoro. Jos tämä oli päivän viimeinen, varaudu jatkamaan autolla.";
  }
}
if(clock) {
  clock.addEventListener("input",refreshClock);
  window.addEventListener("pageshow",refreshClock);
  document.querySelector('#air-backup a[href="#air-quotes"]')?.addEventListener("click",()=>{
    field("quotes").open=true;
  });
  clock.hidden=false;
  refreshClock();
}

mountMargin(document.getElementById("paluulento"));
