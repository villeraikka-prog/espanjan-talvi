import { ride, stops } from "./vera-line.mjs";

const el=id=>document.getElementById(id);
const atlas=el("vera-map");
const panels=[...atlas.querySelectorAll(".vera-area")];
const pins=[...atlas.querySelectorAll("a[data-area]")];
const from=el("vera-from"), to=el("vera-to");
const output=el("vera-result");

function showArea(id) {
  const hints=[
    "Etsi hotellin kartalta Plaza Mayor ja tarkista reitti linja-autoasemalle.",
    "Katso, onko hotelli El Playazon pohjoisosan naturistialueella vai etelämpänä.",
    "Tarkista kävelyreitti hotellin ovelta Puerto Reyn rannalle ja bussipysäkille.",
    "Etsi rantakatu ja Pueblo Lagunan pysäkki. Vera Pueblon keskusta on sisämaassa."
  ];
  el("vera-locate").hidden=false;
  el("vera-locate").textContent=el(id).querySelector("h3").textContent+" · "+hints[panels.findIndex(p=>p.id===id)];
  for (const article of panels) article.hidden=article.id!==id;
  for (const a of pins) {
    if (a.dataset.area===id) a.setAttribute("aria-current","true");
    else a.removeAttribute("aria-current");
  }
}

function showTimes(){
  const a=from.selectedIndex, b=to.selectedIndex;
  for(const [field,other] of [[from,b],[to,a]]){
    for(const option of field.options) option.disabled=option.index===other;
  }
  const times=ride(a,b);
  if (!times) {
    el("vera-hours").textContent="";
    output.textContent="Valitse kaksi eri pysäkkiä.";
    return;
  }
  const leg=(start,end,min)=>{
    const row=document.createElement("p");
    const duration=document.createElement("strong");
    duration.textContent=min+" min";
    row.append(stops[start][0]+" → "+stops[end][0],duration);
    return row;
  };
  const minutes=Number(el("vera-count").value)*(times[0]+times[1]);
  const duration=[Math.floor(minutes/60)+" h",minutes%60+" min"].filter(t=>!t.startsWith("0 ")).join(" ");
  el("vera-hours").textContent=duration+" viikossa";
  output.replaceChildren(leg(a,b,times[0]),leg(b,a,times[1]));
  el("vera-direction").textContent=a<b?"Menomatka on aikataulussa Ida, paluu Vuelta.":"Menomatka on aikataulussa Vuelta, paluu Ida.";
}
function setTrip(a,b) {
  from.selectedIndex=a;
  to.selectedIndex=b;
  showTimes();
}
function plainClick(event){
  return !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey;
}
for (const pin of pins) pin.addEventListener("click",event=>{
  if (!plainClick(event)) return;
  event.preventDefault();
  showArea(pin.dataset.area);
  history.replaceState(history.state,"",pin.hash);
  // Keep the map and its controls in place when changing the highlighted area.
  if (pin.closest(".vera-pins") && matchMedia("(max-width: 760px)").matches)
    atlas.querySelector(".vera-tabs").scrollIntoView({block:"start"});
});
for(const link of document.querySelectorAll("[data-ride]")) link.addEventListener("click",event=>{
  if (!plainClick(event)) return;
  setTrip(...link.dataset.ride.split(",").map(Number));
});
function restore(){
  const id=location.hash.slice(1);
  if(panels.some(p=>p.id===id)){
    showArea(id);
    atlas.scrollIntoView({block:"start",behavior:"instant"});
  }
}
for(const field of [from,to,el("vera-count")]) field.addEventListener("change",showTimes);
el("vera-swap").addEventListener("click",()=>setTrip(to.selectedIndex,from.selectedIndex));
el("vera-tool").hidden=false;
el("vera-reference").open=false;
// An async module can start after pageshow on a cold load.
const initial=panels.find(p=>p.id===location.hash.slice(1));
if(initial)restore();
else showArea(panels[0].id);
showTimes();
window.addEventListener("hashchange",restore);
window.addEventListener("pageshow",()=>{showTimes();restore()});

const prices=[0,1,2].map(i=>el("vc-stay-"+i)).concat(el("vc-trip"));
const cost=el("vc-cost");
const money=new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
function comparePrices(counts,totals){
  if(prices.some(field=>!field.validity.valid)){
    cost.textContent="Täytä kaikki neljä hintaa. Käytä vähintään nollaa ja enintään kahta desimaalia.";
    return;
  }
  const amounts=prices.map(field=>Math.round(field.valueAsNumber*100));
  const trips=counts.map(n=>counts.reduce((sum,c)=>sum+c,0)-n);
  const sums=trips.map((n,i)=>amounts[i]+n*amounts[3]);
  const low=Math.min(...sums),fast=Math.min(...totals);
  cost.replaceChildren();
  ["Vera Playa","Garrucha","Mojácar Playa"].forEach((name,i)=>{
    const row=document.createElement("div");
    const amount=document.createElement("strong");
    amount.textContent=money.format(sums[i]/100);
    const note=document.createElement("small");
    note.textContent=(trips[i]===1?"1 edestakainen matka":trips[i]+" edestakaista matkaa")+" · "+(sums.every(s=>s===low)?"Sama hinta":sums[i]===low?"Edullisin":money.format((sums[i]-low)/100)+" enemmän")
      +(totals[i]===fast?" · Lyhin matka-aika":" · Bussissa "+(totals[i]-fast)+" min enemmän kuin nopeimmassa vaihtoehdossa");
    row.append(name,amount,note);
    cost.append(row);
  });
}
const bases=[3,5,6];
const days=bases.map((_,i)=>el("vc-"+i));
function compareBases(){
  const answer=el("vc-answer");
  const counts=days.map(field=>Number(field.value));
  if(!counts.some(Boolean)){
    cost.textContent=answer.textContent="Valitse vähintään yksi retki- tai lomapäivä.";
    return;
  }
  const totals=bases.map(base=>bases.reduce((sum,target,i)=>{
    if(base===target)return sum;
    const [out,back]=ride(base,target);
    return sum+counts[i]*(out+back);
  },0));
  comparePrices(counts,totals);
  const shortest=Math.min(...totals);
  answer.replaceChildren();
  bases.forEach((base,i)=>{
    const row=document.createElement("div");
    const time=document.createElement("strong");
    const mins=totals[i];
    time.textContent=mins>=60?Math.floor(mins/60)+" h"+(mins%60?" "+mins%60+" min":""):mins+" min";
    row.append(stops[base][0],time);
    if(mins===shortest){
      row.className="vc-best";
      const label=document.createElement("small");
      label.textContent="Vähiten bussissa";
      row.append(label);
    }
    answer.append(row);
  });
}
prices.forEach(field=>field.addEventListener("input",compareBases));
el("vc-clear").addEventListener("click",()=>{
  prices.forEach(field=>field.value="");
  compareBases();
  prices[0].focus();
});
days.forEach(field=>field.addEventListener("change",compareBases));
window.addEventListener("pageshow",compareBases);
compareBases();
el("vc-tool").hidden=false;
