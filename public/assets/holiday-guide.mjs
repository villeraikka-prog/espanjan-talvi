import { trips } from "./trip-data.mjs";
import { trip, changeMonth } from "./trip-state.mjs";

const root=document.querySelector("#lomatoiveet");
const el=id=>document.getElementById(id);
const buttons=[...root.querySelectorAll("nav a")];
const sections=[...root.querySelectorAll(".pick-topic")];
const month=el("pick-month"), air=el("pick-air"), walk=el("pick-walk");
const coast=el("atlas-month"), stays=el("pick-stays"), compare=el("pick-compare");
const atlas=el("kartta");
const places=new Map(trips.map(t=>[t.id,t]));
const degrees=n=>n.toFixed(1).replace(".",",")+" °C";
// Keep the user's choice across all three comparisons. A themed default is only a suggestion.
let topic=sections[0], fixedMonth=!!trip.month;
if(fixedMonth)month.value=String(trip.month);
function refresh(){
  const m=Number(month.value);
  if(coast.value!==month.value){
    coast.value=month.value;
    coast.dispatchEvent(new Event("change"));
  }
  const ids=[];
  for(const card of topic.querySelectorAll("[data-pick]")){
    const t=places.get(card.dataset.pick);
    const [day,,water]=t.year[m-1];
    const easy=t.scores.walkability>=3 && t.scores["public-transport"]>=3;
    card.hidden=day<Number(air.value) || (walk.checked&&!easy);
    if(card.hidden)continue;
    ids.push(t.id);
    card.querySelector("h4 a").href="/kohteet/"+t.id+"/?kuukausi="+m;
    const weather=card.querySelector(".pick-weather");
    weather.hidden=false;
    const source=document.createElement("a");
    source.href="/kohteet/"+t.id+"/#"+t.id+"-sources-title";
    source.textContent="Sääasema · "+t.station;
    const sea=t.id==="murcia"||t.id==="huelva"?"":" · Meri "+degrees(water);
    weather.replaceChildren("Päivä "+degrees(day)+sea,source);
  }
  const status=el("pick-status");
  status.textContent=month.selectedOptions[0].textContent+" · "+(ids.length
    ? ids.length===3?"Kaikki kolme kohdetta sopivat valintaasi.":ids.length===1?"Yksi kolmesta kohteesta sopii valintaasi.":"Kaksi kolmesta kohteesta sopii valintaasi."
    : "Yksikään näistä kolmesta ei täytä toiveitasi. Poista rajaukset tai hae kaikista 24 kohteesta.");
  compare.hidden=!ids.length;
  compare.href=ids.length===1?"/kohteet/"+ids[0]+"/?kuukausi="+m+"#kuukausivertailu":"/?kuukausi="+m+"&kohteet="+ids.join(",")+"#comparison-results";
  compare.textContent=ids.length===1?"Vertaa kahta kuukautta →":"Vertaa säätä ja vuokria →";
  el("pick-more").href="/minne-espanjaan/?kuukausi="+m+"&air="+air.value+"&heat=0&water=0&rain=0"+(walk.checked?"&auto=ei":"")+"#valitsin";
  stays.hidden=!ids.length;
  stays.querySelector("summary").textContent=ids.length===1?"Katso majoitus · "+places.get(ids[0]).name:"Vertaa majoitusta · "+ids.length+" kohdetta";
  const list=stays.querySelector(".pick-grid");
  for(const ad of list.querySelectorAll("a"))ad.hidden=true;
  for(const id of ids){
    const ad=list.querySelector('[data-stay-city="'+id+'"]');
    ad.hidden=false;
    list.append(ad);
  }
}
function select(index){
  topic=sections[index];
  sections.forEach((s,i)=>s.hidden=i!==index);
  buttons.forEach((b,i)=>b.setAttribute("aria-current",String(i===index)));
  if(!fixedMonth)month.value=topic.dataset.month;
  stays.open=false;
  refresh();
}
buttons.forEach((button,i)=>button.addEventListener("click",event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  select(i);
  history.replaceState(history.state,"",button.hash);
}));
const back=document.createElement("button");
back.type="button";
back.className="pick-back";
back.hidden=true;
atlas.prepend(back);
const search=el("destination-search"), filter=el("destination-region-filter");
let previous, oldSearch, oldRegion;
function unmark(){
  back.hidden=true;
  atlas.querySelectorAll(".pick-pin").forEach(pin=>pin.classList.remove("pick-pin"));
}
back.addEventListener("click",()=>{
  unmark();
  search.value=oldSearch;
  filter.value=oldRegion;
  filter.dispatchEvent(new Event("change"));
  previous.focus({preventScroll:true});
  previous.scrollIntoView({block:"center"});
});
atlas.addEventListener("click",e=>{if(e.target.closest("[data-coast],[data-overview]"))unmark()});
el("destination-region-filter").addEventListener("change",unmark);
el("clear-directory").addEventListener("click",unmark);
for(const card of root.querySelectorAll("[data-pick]")){
  const id=card.dataset.pick;
  const pin=atlas.querySelector('.atlas-pin[data-town-link="'+id+'"]');
  const link=card.querySelector(".pick-links a");
  link.hidden=false;
  link.setAttribute("aria-label",places.get(id).name+" kartalla");
  link.addEventListener("click",e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    previous=link;
    oldSearch=search.value;
    oldRegion=filter.value;
    const region=pin.closest("[data-view]").dataset.view;
    if(region==="all"){
      atlas.querySelector('[data-view]:not([hidden]) [data-overview]')?.click();
    }else atlas.querySelector('.atlas-menu [data-coast="'+region+'"]').click();
    unmark();
    atlas.querySelectorAll('[data-town-link="'+id+'"]').forEach(a=>a.classList.add("pick-pin"));
    back.hidden=false;
    back.textContent="← Takaisin valintaan · "+places.get(id).name;
    back.focus({preventScroll:true});
    atlas.scrollIntoView();
  });
}
month.addEventListener("change",()=>{fixedMonth=true;changeMonth(month.value);refresh()});
coast.addEventListener("change",()=>{
  if(coast.value!==month.value){fixedMonth=true;month.value=coast.value;changeMonth(month.value);refresh()}
});
for(const input of [walk,air])input.addEventListener("change",refresh);
el("pick-clear").addEventListener("click",()=>{air.value="0";walk.checked=false;refresh()});
root.querySelector(".pick-settings").hidden=false;
root.querySelector(".pick-actions").hidden=false;
function restore(){
  const i=buttons.findIndex(b=>b.hash===location.hash);
  if(i>=0)select(i);
  else refresh();
}
select(Math.max(0,buttons.findIndex(b=>b.hash===location.hash)));
window.addEventListener("hashchange",()=>{
  if(buttons.some(b=>b.hash===location.hash)){restore();root.scrollIntoView()}
});
window.addEventListener("pageshow",e=>{
  refresh();
  if(!e.persisted && buttons.some(b=>b.hash===location.hash))root.scrollIntoView();
});
