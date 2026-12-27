import {trips} from "./trip-data.mjs";
const key="espanjaopas.journey.1", disk=key+".saved";
const ids=new Set(trips.map(t=>t.id));
const valid=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
export function readJourney(){
  try{
    const j=JSON.parse(sessionStorage.getItem(key)||localStorage.getItem(disk));
    if(j&&(!j.budget||j.budget.costs&&Object.values(j.budget.costs).every(v=>v===null||valid(v,0,9999999)))&&ids.has(j.city)&&valid(j.adults,1,12)&&valid(j.children,0,12)&&valid(j.days,1,90))return j;
  }catch{}
  return null;
}
export function writeJourney(j,save=false){
  try{
    sessionStorage.setItem(key,JSON.stringify(j));
    if(save)localStorage.setItem(disk,JSON.stringify(j));
    return true;
  }catch{return false}
}
export function clearJourney(){
  try{sessionStorage.removeItem(key);localStorage.removeItem(disk);return true}catch{return false}
}
export function changedJourney(j,city,adults,children,days){
  const keep=j?.city===city&&j.adults===adults&&j.children===children&&j.days===days;
  return {...j,city,adults,children,days,budget:keep?j.budget:null,week:keep?j.week:null};
}
export function applyWeek(j,city,count,children,week,mode,estimate){
  const next=changedJourney(j,city,count-children,children,7);
  const costs={...next.budget?.costs};
  costs.transfer=mode==="foot"?week.foot:0;
  costs.car=mode==="car"?week.car:0;
  return {...next,week:{mode,estimate},budget:{costs,partial:true,example:estimate||!!next.budget?.example}};
}
export const euros=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
export const cityName=id=>trips.find(t=>t.id===id)?.name||"";
export function budgetSummary(j){
  if(!j?.budget)return "";
  const c=j.budget.costs;
  const labels={flight:"Lennot",stay:"Majoitus",transfer:"Liikkuminen ilman vuokra-autoa",car:"Vuokra-auto",visit:"Pääsyliput ja retket",other:"Muut kulut"};
  const rows=Object.entries(labels).filter(([id])=>Number.isSafeInteger(c[id])).map(([id,name])=>[name,c[id]]);
  if(c.meal!=null||c.shop!=null)rows.push(["Ruoka",(Number(c.meal||0)+Number(c.shop||0))*j.days]);
  if(!rows.length)return "";
  const total=rows.reduce((sum,[,n])=>sum+n,0);
  const limit=j.budget.limit;
  const before=j.budget.before??Math.max(0,(c.flight||0)+(c.stay||0)-(c.paid||0));
  const local=total-(c.paid||0)-before;
  const breakdown=!j.budget.partial&&local>=0&&Number.isSafeInteger(before)&&before>=0
    ? ["Vielä ennen lähtöä · "+euros(before),"Matkan aikana · "+euros(local)] : [];
  if(!j.budget.partial&&Number.isSafeInteger(limit)&&limit>=0)
    breakdown.push((limit>=total?"Budjetista jää · ":"Yli budjetin · ")+euros(Math.abs(limit-total)));
  return [j.budget.example||j.week?.estimate?"Sisältää esimerkkihintoja":"",...rows.map(([k,n])=>k+" · "+euros(n)),(j.budget.partial?"Täytetyt kulut":"Yhteensä")+" · "+euros(total),c.paid?"Jo maksettu · "+euros(c.paid):"",...breakdown].filter(Boolean).join("\n");
}
