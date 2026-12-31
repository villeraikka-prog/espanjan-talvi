import {trips} from "./trip-data.mjs";
export const shores=["torrevieja","alicante","malaga","valencia"].map(id=>trips.find(t=>t.id===id));
export const modes={
  sun:["Rantapäivä",22,0,"Päivän ylin vähintään 22 °C. Meriveden lämpöä ei huomioida."],
  swim:["Uinti meressä",22,20,"Päivän ylin vähintään 22 °C ja merivesi vähintään 20 °C."],
  heat:["Vähintään 25 °C",25,0,"Päivän ylin vähintään 25 °C. Meriveden lämpöä ei huomioida."],
  pool:["Lämmitetty allas",22,0,"Päivän ylin vähintään 22 °C. Varmista altaan lämmitys suoraan hotellilta."]
};
export function compare(id,mode,flex){
  const t=shores.find(s=>s.id===id);
  const [,air,water]=modes[mode];
  const months=[5,6].map(m=>{
    const [day,,sea]=t.year[m-1];
    return {m,day,sea,ok:day>=air&&sea>=water};
  });
  const choice=months.find(x=>x.ok&&(flex||x.m===5));
  return {months,choice};
}
export const degrees=x=>x.toFixed(1).replace(".",",")+"°";
