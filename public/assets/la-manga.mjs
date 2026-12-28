const beach=document.getElementById("lm-beach");
const points=[...document.querySelectorAll("[data-lm-point]")];
const pace=document.getElementById("mm-pace");
const cards=[...document.querySelectorAll(".mm-card article")];
const links=[...document.querySelectorAll(".mm-map a")];
const target=()=>location.hash.slice(1);
function showPoint(){
  points.forEach((point,i)=>point.hidden=i!==beach.selectedIndex);
}
function showTime(){
  if(!pace)return;
  for(const card of cards){
    const minutes=Number(card.dataset.metres)*.06/Number(pace.value);
    const line=card.querySelector("[data-mm-time]");
    line.textContent="Kävellen noin "+Math.round(minutes)+" min"+(card.dataset.loop==="true"?"":"\nEdestakaisin noin "+Math.round(2*minutes)+" min");
    line.hidden=false;
  }
}
function select(index){
  cards.forEach((card,i)=>card.hidden=i!==index);
  links.forEach((link,i)=>link.setAttribute("aria-current",String(i===index)));
}
function restore(scroll){
  const area=cards.findIndex(c=>c.id===target());
  if(area>=0){
    select(area);
    if(scroll)document.querySelector(".mm-grid").scrollIntoView();
  }
  const i=points.findIndex(p=>p.id===target());
  if(i>=0)beach.selectedIndex=i;
  showPoint();
  if(i>=0&&scroll)document.getElementById("uimavesi").scrollIntoView();
  showTime();
}
beach.labels[0].hidden=false;
beach.addEventListener("change",()=>{
  showPoint();
  history.replaceState(history.state,"","#"+points[beach.selectedIndex].id);
});
if(pace){
  pace.labels[0].hidden=false;
  pace.addEventListener("change",showTime);
  links.forEach((link,i)=>link.addEventListener("click",event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    select(i);
    history.replaceState(history.state,"",link.hash);
    if(event.detail===0)return;
    const grid=document.querySelector(".mm-grid");
    const card=cards[i].getBoundingClientRect();
    if(card.top>innerHeight*.75)cards[i].scrollIntoView({block:"start"});
    else if(grid.getBoundingClientRect().top>innerHeight*.32)grid.scrollIntoView();
  }));
  select(0);
}
restore(false);
window.addEventListener("hashchange",()=>restore(true));
window.addEventListener("pageshow",e=>restore(!e.persisted));
