import { trips } from "./trip-data.mjs";
const find=id=>trips.find(d=>d.id===id);
export const winterKey="espanjaopas.talvikohteet.v1";
export function validPair(data){
  const amount=n=>Number.isSafeInteger(n)&&n>=0&&n<=9_999_999;
  return data && Number.isInteger(data.months) && data.months>=1 && data.months<=6 &&
    Array.isArray(data.pair) && data.pair.length===2 &&
    data.pair.every(p=>p && find(p.id) && typeof p.custom==="boolean" && amount(p.rent) &&
      [p.local,p.airport].every(x=>x===null||amount(x))) && data.pair[0].id!==data.pair[1].id;
}
const el=id=>document.getElementById(id);
const money=n=>(n/100).toLocaleString("fi-FI",{maximumFractionDigits:2})+" €";
export function sourceText(data){
  if(!validPair(data))return "";
  return data.pair.map((p,i)=>(i?"B · ":"A · ")+find(p.id).name+" ("+(p.custom?"oma vuokra":"vuokraindeksi 9/2026")+", "+money(p.rent)+"/kk)").join(" · ");
}
export function receivePair(apply){
  if(location.hash!=="#talvikulut")return;
  const panel=el("talvikulut"), preview=el("wc-preview"), button=el("wc-apply");
  let data;
  try {
    const raw=sessionStorage.getItem(winterKey);
    sessionStorage.removeItem(winterKey);
    data=JSON.parse(raw);
  }catch{ /* blocked storage or old data */ }
  const close=()=>{
    panel.hidden=true;
    history.replaceState(history.state,"",location.pathname+location.search+"#budget-form");
    el("budget-form").scrollIntoView();
    el("stay-months").focus({preventScroll:true});
  };
  el("wc-skip").onclick=e=>{e.preventDefault();close()};
  if(!validPair(data)){
    button.hidden=true;
    preview.textContent="Vertailun lukuja ei löytynyt. Voit täyttää hinnat käsin tai tehdä vertailun uudelleen samassa välilehdessä.";
  }else{
    const rows=document.createElement("div");
    rows.className="wc-rows";
    for(const [i,p] of data.pair.entries()){
      const card=document.createElement("div");
      const heading=document.createElement("strong");
      heading.textContent=(i?"B · ":"A · ")+find(p.id).name+" · "+data.months+" kk";
      card.append(heading);
      for(const [name,value] of [
        [p.custom?"Oma vuokra":"Vuokra-arvio (9/2026)",money(p.rent)+"/kk"],
        ["Paikallismatkat",p.local===null?"Ei annettu":money(p.local)+"/kk"],
        ["Kenttäkyydit",p.airport===null?"Ei annettu":money(p.airport)]
      ]){
        const row=document.createElement("div");
        const amount=document.createElement("b");
        amount.textContent=value;
        row.append(name,amount);
        card.append(row);
      }
      rows.append(card);
    }
    preview.append(rows);
    const note=document.createElement("p");
    note.textContent="Täydennä puuttuvat kulut laskurissa. "+
      (data.pair.some(p=>!p.custom)?"Vuokra-arvio perustuu pitkäaikaisten asuntojen pyyntihintoihin. Vaihda tilalle kalustetusta talviasunnosta saamasi tarjous.":"");
    preview.append(note);
    button.onclick=()=>{if(apply(data))close()};
  }
  panel.hidden=false;
  panel.focus();
  panel.scrollIntoView();
}
