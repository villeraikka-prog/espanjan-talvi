// One indexable calendar. Keep saved preferences out of the server request.
import { limits } from "./weather-match.mjs";
export const calendarPath = "/artikkelit/milloin-espanjaan/";
export const statePrefix = "#saakalenteri?";
export const keys = ["kohde",...Object.keys(limits),"auto","kk"];
export function calendarState(params) {
  const clean=new URLSearchParams();
  for (const key of keys) {
    const value=params.get(key);
    if (!value) continue;
    const valid=key==="kohde" ? /^[a-z][a-z-]{0,60}$/.test(value) :
      key==="auto" ? value==="ei" : key==="kk" ? /^(?:[1-9]|1[0-2])$/.test(value) :
      limits[key].some(n=>String(n)===value);
    if(valid)clean.set(key,value);
  }
  return clean;
}
