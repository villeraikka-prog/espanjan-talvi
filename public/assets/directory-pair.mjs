import {showPlace} from "./choice-photo.mjs";
import { trips } from "./trip-data.mjs";
import { trip, compareLink } from "./trip-state.mjs";
import { pairs, cityOffers, linkForBudget } from "./directory-choices.mjs";

const el=id=>document.getElementById(id);
const root=el("kohdepari");
const cities=new Map(trips.map(t=>[t.id,t]));
const [first,second]=[el("pair-first"),el("pair-second")];
const month=el("pair-month"), coast=el("atlas-month");
const stays=el("pair-stays");
const panels=[...root.querySelectorAll(".pair-info")];
const degrees=x=>x.toFixed(1).replace(".",",")+" °C";
const offCoast=new Set(["murcia","huelva"]);
const lagoon=new Set(["los-alcazares","san-pedro-del-pinatar","la-manga-del-mar-menor"]);
const valid=(a,b)=>a!==b&&cities.has(a)&&cities.has(b);

function update() {
  const ids=[first.value,second.value];
  const m=Number(month.value);
  const names=ids.map(id=>cities.get(id).name);
  root.querySelector(".pair-form").classList.toggle("wide-names",names.some(name=>name.length>12));
  const detail=pairs.find(([a,b])=>ids.includes(a)&&ids.includes(b));
  const links=stays.querySelector(".pair-searches");
  // Only render ads for the actual pair. Switching months does not restart view timers.
  if (stays.open && links.dataset.for!==ids.join(",")) {
    links.replaceChildren();
    for(const id of ids){
      const group=document.createElement("div");
      const title=document.createElement("h3");
      title.textContent=cities.get(id).name;
      group.innerHTML=cityOffers(id);
      group.prepend(title);
      links.append(group);
    }
    links.dataset.for=ids.join(",");
  }
  ids.forEach((id,i)=>{
    const t=cities.get(id), panel=panels[i];
    const [day,night,sea,rain]=t.year[m-1];
    const profile="/kohteet/"+id+"/";
    const title=root.querySelectorAll("thead a")[i];
    title.href=profile+"?kuukausi="+m;
    title.textContent=t.name;
    const values=[degrees(day),degrees(night),offCoast.has(id)?"—":degrees(sea),rain+" mm",
      ...["walkability","public-transport"].map(k=>String(t.scores[k]).replace(".",",")+" / 5")];
    root.querySelectorAll("tbody tr").forEach((row,j)=>row.cells[i+1].textContent=values[j]);
    showPlace(panel,t,m);
    panel.querySelector("h3").textContent=t.name;
    panel.querySelector(":scope > p").textContent=t.good;
    panel.querySelector(":scope > a").href=profile+"?kuukausi="+m+"#majoitusalueet";
    panel.querySelector(":scope > a").setAttribute("aria-label",t.name+" – katso majoitusalueet");
    const source=el("pair-sources").children[i];
    source.href=profile+"#"+id+"-sources-title";
    source.textContent=t.name+" · "+t.station+" ("+t.period+")";
  });
  const special=[];
  if(ids.some(id=>lagoon.has(id)))special.push("Mar Menorin kohteissa meriluku kuvaa Välimerta laguunin ulkopuolella.");
  if(ids.some(id=>offCoast.has(id)))special.push("Viiva tarkoittaa, ettei kaupungin kohdalla näytetä merilämpötilaa.");
  if(ids.some(id=>cities.get(id).station==="Murcia"))special.push("Murcian sääasema on sisämaassa. Rannalla voi olla viileämpää.");
  el("pair-note").textContent=special.join(" ");
  el("pair-note").hidden=!special.length;
  el("pair-status").textContent=month.selectedOptions[0].textContent+" · "+names.join(" ja ");
  el("pair-budget").href=linkForBudget(...ids);
  el("pair-weather").href=compareLink(ids,m);
  const guide=el("pair-story");
  guide.hidden=!detail;
  if (detail) {
    guide.href=detail[2];
    guide.textContent=names.join(" vai ")+"? Lue kohdevertailu →";
  }
  for(const [picker,other] of [[first,second],[second,first]]) {
    for(const option of picker.options) option.disabled=option.value===other.value;
  }
}
stays.addEventListener("toggle",()=>{ if (stays.open) update(); });
function select(a,b) {
  if(!valid(a,b))return;
  first.value=a;
  second.value=b;
  update();
}
for(const picker of [first,second])picker.addEventListener("change",update);
for(const link of document.querySelectorAll("a[data-pair]")){
  link.hidden=false;
  link.addEventListener("click",event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.defaultPrevented)return;
    const [a,b]=link.dataset.pair.split(",");
    select(a,b);
    stays.open=false;
    root.focus({preventScroll:true});
  });
}
month.addEventListener("change",()=>{
  coast.value=month.value;
  coast.dispatchEvent(new Event("change"));
});
function reflect() {
  month.value=coast.value;
  update();
}
coast.addEventListener("change",reflect);
document.addEventListener("travel:restore",()=>{
  if(trip.month) {
    coast.value=String(trip.month);
    coast.dispatchEvent(new Event("change"));
  }
});
root.querySelector(".pair-form").hidden=false;
stays.hidden=false;
const [a,b]=trip.comparison;
month.value=coast.value;
if(valid(a,b))select(a,b);
else update();
window.addEventListener("pageshow",reflect);
