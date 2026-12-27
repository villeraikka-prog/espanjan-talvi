// The seven-day, six-night Fuengirola example stays in sync with February's guide.
import { weekExample } from "./week-examples.mjs";
const storageKey="eo:fuengirola:week:1";
export const hotelWeek = weekExample("fuengirola","viikko-2-2");
export const extras = hotelWeek.costs.flight + 7*(hotelWeek.costs.meal+hotelWeek.costs.shop) + hotelWeek.costs.visit;
export const fields = ["stay","transfer","other"];

export function sumQuote(quote) {
  if(!fields.every(key=>Number.isSafeInteger(quote?.[key]) && quote[key]>=0 && quote[key]<=9999999)) return null;
  return fields.reduce((sum,key)=>sum+quote[key],0);
}

// A one-time handoff in this tab only. Neither the URL nor analytics contains the quotes.
export function passQuote(quote) {
  if(sumQuote(quote)===null) return false;
  try {
    sessionStorage.setItem(storageKey,JSON.stringify({time:Date.now(),quote}));
    return true;
  } catch {return false;}
}
export function receiveQuote(){
  try {
    const raw=sessionStorage.getItem(storageKey);
    sessionStorage.removeItem(storageKey);
    if(!raw) return null;
    const {time,quote}=JSON.parse(raw);
    const age=Date.now()-time;
    if(!Number.isSafeInteger(time)||age<0||age>120000||sumQuote(quote)===null) return null;
    const costs={...hotelWeek.costs};
    for (const key of fields) costs[key]=(quote[key]/100).toFixed(2).replace(".",",");
    return {...hotelWeek,costs};
  } catch {return null;}
}
