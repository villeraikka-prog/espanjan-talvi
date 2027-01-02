const root=document.querySelector("[data-walk]");
const el=id=>document.getElementById(id);
const buttons=[...root.querySelectorAll(".cw-switch button")];
const pins=[...root.querySelectorAll(".cw-pin")];
const steps=[...root.querySelectorAll(".cw-stops details")];
const prices=el("cw-church");
const people=el("cw-people");
const extraTicket=el("cw-extra");
const evening=el("cw-evening");
let route="long";

function calculate(){
  const church=prices.parentElement.hidden?0:Number(prices.value);
  const freeSlot=evening&&extraTicket.checked&&!extraTicket.parentElement.hidden;
  if(evening)evening.parentElement.hidden=!freeSlot;
  const extra=extraTicket.checked&&!extraTicket.parentElement.hidden&&!evening?.checked?Number(extraTicket.value):0;
  const count=Number(people.value);
  const price=church+extra;
  el("cw-total").textContent=count+" × "+price+" € = "+count*price+" €";
  let note=price?"Lisää summa lomabudjetin kohtaan ”Nähtävyydet ja retket”.":"Et tarvitse tälle kävelylle pääsylippuja.";
  if(route==="museum")note="Santa Claran museoon on vapaa pääsy. Katedraalia ja Real Casinoa katsellaan tällä reitillä ulkoa.";
  if(route==="short")note="Kahden tunnin kävelyyn ei sisälly maksullisia käyntejä. Valitse pidempi reitti, jos haluat lisätä pääsylippuja.";
  if(root.dataset.walk==="murcia" && route==="half" && ((church&&extra)||church===12))
    note="Varaa tornille tai kahdelle sisäkäynnille aikaa valitsemalla kuuden tunnin reitti.";
  if(route==="three")note=extra?"Varaa Torre Taviran aika ennen junalippujen ostoa. Tällä reitillä katsot katedraalia ulkoa.":"Kävele tornin ohi Plaza de las Floresille. Aikaa jää pidempään lounastaukoon.";
  if(freeSlot&&evening.checked)note="Real Casino on laskettu maksuttomaksi sunnuntaina klo 19–21. Siirrä käynti iltaan ja tarkista paluubussi. Elokuun sunnuntaisin ovet ovat kiinni.";
  el("cw-advice").textContent=note;
  nightEstimate(count,count*price*100);
}

function select(index){
  steps.forEach((s,i)=>s.open=i===index);
  pins.forEach((pin,i)=>{
    if(i===index)pin.setAttribute("aria-current","step");
    else pin.removeAttribute("aria-current");
  });
}

function setRoute(mode){
  route=mode;
  buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(b.dataset.route===route)));
  for(const item of root.querySelectorAll("[data-version]")){
    item.hidden=!item.dataset.version.split(" ").includes(route);
  }
  if(!steps.some(s=>s.open&&!s.hidden))select(0);
  calculate();
}

for(const [i,step] of steps.entries()){
  const pin=pins[i];
  step.querySelector("summary").addEventListener("click",event=>{
    if(event.defaultPrevented)return;
    event.preventDefault();
    const closing=step.open;
    select(closing?-1:i);
    if(!closing && step.getBoundingClientRect().top<60)
      step.querySelector("summary").scrollIntoView({block:"start",behavior:"instant"});
    history.replaceState(history.state,"",closing?"#kaupunkikartta":pin.hash);
  });
  pin.addEventListener("click",event=>{
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    select(i);
    history.replaceState(history.state,"",pin.hash);
    const target=step.querySelector("summary");
    target.focus({preventScroll:true});
    const box=step.getBoundingClientRect();
    if(box.top<60 || box.bottom>innerHeight) target.scrollIntoView({block:"start"});
  });
}
buttons.forEach((button,i)=>button.addEventListener("click",()=>{
  setRoute(button.dataset.route);
  if(route==="museum")history.replaceState(history.state,"","#santa-clara-kierros");
  else if(["#santa-clara-kierros","#museoreitti"].includes(location.hash))
    history.replaceState(history.state,"","#kaupunkikartta");
  // A shorter route can remove the point named in the current URL.
  if(steps.some(s=>s.hidden&&s.id===location.hash.slice(1)))
    history.replaceState(history.state,"","#kaupunkikartta");
}));
for(const ctrl of [people,prices,extraTicket,evening])ctrl?.addEventListener("change",calculate);
function restore(){
  if(root.dataset.walk==="murcia" && ["#santa-clara-kierros","#museoreitti"].includes(location.hash))
    setRoute("museum");
  const i=steps.findIndex(s=>s.id===location.hash.slice(1));
  if(i>=0){
    if(steps[i].hidden)setRoute("long");
    select(i);
    steps[i].scrollIntoView({block:"start",behavior:"instant"});
  }
  calculate();
}
root.querySelector(".cw-switch").hidden=false;
root.querySelector(".cw-calc").hidden=false;
setRoute("long");
select(0);
restore();
window.addEventListener("pageshow",restore);
window.addEventListener("hashchange",restore);

function nightEstimate(count,tickets){
  const origin=el("trip-origin");
  if(!el("night-party"))return;
  const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
  const inputs=[...document.querySelectorAll(".night-inputs input")];
  const values=inputs.map(field=>{
    const v=field.value.trim();
    const valid=/^\d{1,6}([.,]\d{1,2})?$/.test(v);
    field.setAttribute("aria-invalid",String(!!v&&!valid));
    return valid?Math.round(Number(v.replace(",","."))*100):null;
  });
  const [travel,food,bags,room,extra]=values;
  const common=travel===null||food===null?null:travel+food+tickets;
  const day=common===null||bags===null?null:common+bags;
  const night=common===null||room===null||extra===null?null:common+room+extra;
  el("night-party").textContent=(origin?.value??"Sevilla")+" · "+count+(count===1?" aikuinen":" aikuista")+" · pääsyliput "+money(tickets);
  el("day-amount").textContent=day===null?"–":money(day);
  el("night-amount").textContent=night===null?"–":money(night);
  let note=inputs.some(f=>f.getAttribute("aria-invalid")==="true")
    ?"Tarkista korostettu hinta. Käytä enintään kuutta numeroa ennen pilkkua ja kahta desimaalia, esimerkiksi 12,50."
    :"Täytä molempien vaihtoehtojen kulut, niin näet hintaeron.";
  if(day!==null&&night!==null){
    const delta=night-day;
    note=delta===0?"Molemmat maksavat saman verran.":"Yöpyminen maksaa "+money(Math.abs(delta))+(delta>0?" enemmän":" vähemmän")+" kuin päiväretki.";
    if(delta&&count>1)note+=" Ero aikuista kohti on "+money(Math.round(Math.abs(delta)/count))+".";
  }
  el("night-diff").textContent=note;
}
const estimate=document.querySelector(".night-cost");
if(estimate){
  const origin=el("trip-origin");
  const fares=new Map();
  const travel=el("trip-return");
  if(origin)travel.addEventListener("input",()=>fares.set(origin.value,travel.value));
  origin?.addEventListener("change",()=>{
    travel.value=fares.get(origin.value)??"";
    calculate();
  });
  estimate.addEventListener("input",e=>{if(e.target!==origin)calculate();});
  estimate.hidden=false;
}

const duration=el("night-length");
if(duration){
  const room=el("trip-room"),extra=el("trip-extra");
  const quotes=new Map();
  let active=duration.value;
  function showDuration(){
    const label=active==="1"?"1 yö":"2 yötä";
    el("night-duration").textContent=label+" perillä";
    room.labels[0].firstChild.textContent="Majoitus yhteensä · "+label;
  }
  duration.onchange=()=>{
    quotes.set(active,[room.value,extra.value]);
    active=duration.value;
    [room.value,extra.value]=quotes.get(active)??["",""];
    showDuration();
    calculate();
  };
  showDuration();
}
const clock=el("paluuaika");
const arrive=el("cw-arrive");
// WebKit can fall back to a text field for type=time.
function clockMinutes(field){
  const match=/^([01]?\d|2[0-3])[:.]([0-5]\d)$/.exec(field.value.trim());
  return match ? Number(match[1])*60+Number(match[2]) : NaN;
}
function fitTrain(depart,walk,buffer){
  const fit=el("cw-fit"), apply=el("cw-use");
  apply.hidden=true;
  const span=clockMinutes(depart)-clockMinutes(arrive);
  arrive.setAttribute("aria-invalid",String(!Number.isFinite(span) || span<=0));
  if(!Number.isFinite(span) || span<=0){
    fit.textContent="Anna saapumisaika esimerkiksi muodossa 10.00. Paluujunan pitää lähteä myöhemmin samana päivänä.";
    return;
  }
  const available=span-Number(buffer.value);
  if(available<=Number(walk.value)){
    fit.textContent="Näillä ajoilla kierrokselle ei jää aikaa. Tarkista kävelymatka ja asemalle varaamasi aika.";
    return;
  }
  const hours=[2,3,4,7];
  const index=hours.findLastIndex(h=>h*60<=available);
  const time=Math.floor(available/60)+" h "+available%60+" min";
  const label=["vanhakaupunki","Torre Tavira","La Caleta","torni ja ranta"][index];
  let result="Kierrokselle jää "+time+". ";
  if(index<0) result+="Kahden tunnin reitti ei mahdu tähän väliin. Pysy aseman lähellä.";
  else{
    result+="Pisin sopiva reitti on "+hours[index]+" h ("+label+").";
    if(index===1 || index===3) result+=" Tarkista tornin vapaat ajat ennen lähtöä.";
    apply.hidden=false;
    apply.textContent="Näytä "+hours[index]+" tunnin reitti kartalla";
    apply.onclick=()=>{
      buttons[index].click();
      buttons[index].focus({preventScroll:true});
      el("kaupunkikartta").scrollIntoView({block:"start"});
    };
  }
  fit.textContent=result;
}
function leave(){
  const fields=[el("cw-depart"),el("cw-walk"),el("cw-buffer")];
  const result=el("cw-leave");
  const invalid=f=>!f.validity.valid || (f===fields[0] && !Number.isFinite(clockMinutes(f)));
  for(const f of fields)f.setAttribute("aria-invalid",String(invalid(f)));
  if(fields.some(invalid)){
    if(arrive){el("cw-fit").textContent="";el("cw-use").hidden=true;}
    result.textContent="Anna lähtöaika muodossa 18.00 ja kumpaankin minuuttikenttään arvo väliltä 0–240.";return;
  }
  if(arrive)fitTrain(...fields);
  const [time,walk,buffer]=fields;
  const min=clockMinutes(time)-Number(walk.value)-Number(buffer.value);
  const normalized=(min+1440)%1440;
  const display=[Math.floor(normalized/60),normalized%60].map(n=>String(n).padStart(2,"0")).join(".");
  result.textContent="Lähde viimeiseltä pysähdykseltä "+(min<0?"edellisenä päivänä ":"")+"klo "+display+".";
}
clock.oninput=leave;
clock.hidden=false;
el("cw-clock-link").hidden=false;
window.addEventListener("pageshow",leave);
leave();
