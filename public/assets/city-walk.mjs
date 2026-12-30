const root=document.querySelector("[data-walk]");
const el=id=>document.getElementById(id);
const buttons=[...root.querySelectorAll(".cw-switch button")];
const pins=[...root.querySelectorAll(".cw-pin")];
const steps=[...root.querySelectorAll(".cw-stops details")];
const prices=el("cw-church");
const people=el("cw-people");
const extraTicket=el("cw-extra");
let route="long";

function calculate(){
  const church=route==="short"?0:Number(prices.value);
  const extra=extraTicket.checked&&!extraTicket.parentElement.hidden?Number(extraTicket.value):0;
  const count=Number(people.value);
  const price=church+extra;
  el("cw-total").textContent=count+" × "+price+" € = "+count*price+" €";
  let note=price?"Lisää summa lomabudjetin kohtaan ”Nähtävyydet ja retket”.":"Et tarvitse tälle kävelylle pääsylippuja.";
  if(route==="short")note="Kahden tunnin reitillä katsot nähtävyydet ulkoa. Valitse pidempi reitti, jos haluat käydä sisällä.";
  if(root.dataset.walk==="murcia" && route==="half" && ((church&&extra)||church===12))
    note="Varaa tornille tai kahdelle sisäkäynnille aikaa valitsemalla kuuden tunnin reitti.";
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
  // A shorter route can remove the point named in the current URL.
  if(steps.some(s=>s.hidden&&s.id===location.hash.slice(1)))
    history.replaceState(history.state,"","#kaupunkikartta");
}));
for(const ctrl of [people,prices,extraTicket])ctrl?.addEventListener("change",calculate);
function restore(){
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
