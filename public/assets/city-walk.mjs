const root=document.querySelector("[data-walk]");
const el=id=>document.getElementById(id);
const buttons=[...root.querySelectorAll(".cw-switch button")];
const pins=[...root.querySelectorAll(".cw-pin")];
const steps=[...root.querySelectorAll(".cw-stops details")];
const prices=el("cw-church");
const people=el("cw-people");
const casino=el("cw-casino");
const tower=el("cw-tower");
let long=true;

function calculate(){
  const church=Number(prices.value), count=Number(people.value);
  const extra=casino ? (casino.checked?Number(casino.value):0) : (long?Number(tower.dataset.price):0);
  if(tower) tower.textContent=long?"Torre Tavira · "+extra+" €":"Ilman tornikäyntiä · 0 €";
  const price=church+extra;
  el("cw-total").textContent=count+" × "+price+" € = "+count*price+" €";
  el("cw-advice").textContent=casino && !long && church && extra
    ? "Kahteen sisäkäyntiin kannattaa valita kuuden tunnin kierros."
    : price ? "Lisää summa lomabudjetin kohtaan ”Nähtävyydet ja retket”." : "Tälle kävelylle et tarvitse pääsylippuja.";
}

function select(index){
  steps.forEach((s,i)=>s.open=i===index);
  pins.forEach((pin,i)=>{
    if(i===index)pin.setAttribute("aria-current","step");
    else pin.removeAttribute("aria-current");
  });
}

function setRoute(extended){
  long=extended;
  buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(Boolean(i)===long)));
  for(const item of root.querySelectorAll("[data-version]")){
    item.hidden=(item.dataset.version==="long")!==long;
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
  setRoute(i===1);
  // A shorter route can remove the point named in the current URL.
  if(steps.some(s=>s.hidden&&s.id===location.hash.slice(1)))
    history.replaceState(history.state,"","#kaupunkikartta");
}));
for(const ctrl of [people,prices,casino])ctrl?.addEventListener("change",calculate);
function restore(){
  const i=steps.findIndex(s=>s.id===location.hash.slice(1));
  if(i>=0){
    if(steps[i].hidden)setRoute(true);
    select(i);
    steps[i].scrollIntoView({block:"start",behavior:"instant"});
  }
  calculate();
}
root.querySelector(".cw-switch").hidden=false;
root.querySelector(".cw-calc").hidden=false;
setRoute(true);
select(0);
window.addEventListener("pageshow",restore);
window.addEventListener("hashchange",restore);
