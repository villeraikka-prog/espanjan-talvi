import {readJourney,writeJourney,clearJourney,changedJourney,cityName,budgetSummary} from "./journey.mjs";
import {trip,saveTrip} from "./trip-state.mjs";
import {trips} from "./trip-data.mjs";
const $=id=>document.getElementById(id);
const slot=$("journey");
const moneyWarning="Liikkumistapa vaihtui. Laske myös viikon matkakulut uudelleen.";
const items={place:"Kohde",adults:"Aikuisia",children:"Lapsia",days:"Päiviä",origin:"Lähtökenttä",stay:"Majoitustoive"};
const select=(key,choices)=>Object.entries(choices).map(([v,n])=>new Option(n,v));
const range=(start,end)=>Object.fromEntries(Array.from({length:end-start+1},(_,i)=>[start+i,start+i]));
const options={
  place:Object.fromEntries([...trips].sort((a,b)=>a.name.localeCompare(b.name,"fi")).map(d=>[d.id,d.name])),
  adults:range(1,12),children:range(0,12),days:range(1,90),
  origin:["Avoin","Helsinki","Tampere","Turku","Oulu","Rovaniemi","Muu"],
  stay:["Avoin","Hotelli","Loma-asunto","Huoneistohotelli"]
};
for(const [id,label] of Object.entries(items)){
  const s=document.createElement("select"),l=document.createElement("label");
  s.id="my-"+id;l.htmlFor=s.id;l.textContent=label;
  s.append(...select(id,options[id]));l.append(s);$("my-fields").append(l);
}
const val=id=>$("my-"+id).value;
let current;
function render(){
  const place=val("place"),m=Number($("plan-month").value);
  const j=changedJourney(current,place,+val("adults"),+val("children"),+val("days"));
  const p={...trip.preferences,car:$("trip-car").value};
  const details=[cityName(place),$("plan-month").selectedOptions[0].textContent,j.days+" pv",j.adults+" aik. + "+j.children+(j.children===1?" lapsi":" lasta")].join(" · ");
  const wish=[+val("origin")?"Lähtö "+options.origin[val("origin")]:"",+val("stay")?options.stay[val("stay")]:"",p.car==="no"?"Ilman autoa":p.car==="yes"?"Auto käytössä":"",p.air>0?"Päivä vähintään "+p.air+" °C":"",p.heat>0?"Enintään "+p.heat+" °C":"",p.water>0?"Meri vähintään "+p.water+" °C":"",p.rain>0?"Sade enintään "+p.rain+" mm/kk":""].filter(Boolean);
  $("my-text").hidden=true;
  $("my-summary").textContent=[details,wish.join(" · "),budgetSummary(j)].filter(Boolean).join("\n");
  $("my-profile").href="/kohteet/"+place+"/?kuukausi="+m;
  $("my-week").href="/espanja-ilman-autoa/?kohde="+place+"#autottomuustesti";
  $("my-money").href="/budjetti/?kohde="+place+"#lomabudjetti";
  $("my-week").hidden=j.adults+j.children>12;
  $("my-warn").textContent=current?.budget&&!j.budget?"Kohde, kesto tai seurue vaihtui. Vanhoja hintoja ei käytetä uudessa suunnitelmassa.":j.adults+j.children>12?"Viikkotesti tukee enintään 12 matkustajaa.":"";
  if(j.week&&p.car!==(j.week.mode==="car"?"yes":"no"))$("my-warn").textContent=moneyWarning;
  $("print-plan").disabled=false;
  return {...j,origin:val("origin"),stay:val("stay"),month:m,preferences:{...p},favorites:[...trip.favorites]};
}
function init(){
  current=readJourney();
  if(current?.week&&!current.week.synced){
    $("trip-car").value=current.week.mode==="car"?"yes":"no";
    current.week.synced=true;
  }
  const data={place:current?.city||trip.favorites[0]||"alicante",adults:current?.adults||2,children:current?.children||0,days:current?.days||({fortnight:14,1:30,2:60,3:90}[trip.duration]||7),origin:current?.origin||0,stay:current?.stay||0};
  for(const [id,v] of Object.entries(data))$("my-"+id).value=v;
  render();
}
function store(permanent){
  const next=render();
  if(current?.budget&&!next.budget&&!confirm("Korvataanko suunnitelma ja poistetaanko siihen liittyvät vanhat kulut tästä välilehdestä?"))return false;
  trip.month=next.month;
  trip.preferences=next.preferences;
  if([7,14,30,60,90].includes(next.days)){
    trip.duration=next.days===7?"week":next.days===14?"fortnight":String(next.days/30);
    $("trip-length").value=trip.duration;
  }
  saveTrip();
  const ok=writeJourney(next,permanent);
  if(ok)current=next;
  $("my-status").textContent=ok?(permanent?"Suunnitelma tallennettu laitteelle.":"Suunnitelma päivittyi tässä välilehdessä."):"Selain esti tallennuksen.";
  render();
  return ok;
}
slot.hidden=false;
init();
$("my-fields").addEventListener("change",()=>{render();$("my-status").textContent="Valinnat siirtyvät, kun avaat oppaan tai laskurin alla olevasta linkistä."});
$("my-use").onclick=()=>store(false);
$("my-save").onclick=()=>store(true);
for(const id of ["my-profile","my-money","my-week"])$(id).onclick=e=>{if(!store(false))e.preventDefault()};
$("my-copy").onclick=async()=>{
  render();
  const text=[$("my-summary").textContent,trip.favorites.length?"Suosikit · "+trip.favorites.map(cityName).join(", "):"",$("my-profile").href].filter(Boolean).join("\n");
  try{await navigator.clipboard.writeText(text);$("my-status").textContent="Suunnitelma kuluineen kopioitu. Voit liittää sen viestiin."}
  catch{$("my-text").hidden=false;$("my-text").value=text;$("my-text").select()}
};
$("trip-length").addEventListener("change",()=>{
  const n=({week:7,fortnight:14,1:30,2:60,3:90})[$("trip-length").value];
  if(n)$("my-days").value=n;
  render();
});
document.addEventListener("travel:state",()=>{render()});
document.addEventListener("travel:restore",init);
$("clear-ok").addEventListener("click",()=>{
  const ok=clearJourney();
  init();$("my-text").hidden=true;$("my-text").value="";
  $("my-status").textContent=ok?"Suunnitelma ja sen kulut poistettu.":"Selain esti poistamisen. Tyhjennä sivustotiedot selaimesta.";
});
