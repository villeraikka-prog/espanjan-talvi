const labels = {
  "los-alcazares": ["Keskusta", "Los Narejos", "Río Nalón"],
  "san-pedro-del-pinatar": ["Keskusta", "Lo Pagán", "Las Salinas"],
  almeria: ["Keskusta", "El Zapillo", "Asema"],
  almerimar: ["Satama", "Poniente", "Levante"],
  roquetas: ["Aguadulce", "Urba", "Playa Serena"],
  manga: ["Entremares", "Plaza Bohemia", "Satama"],
  cartagena: ["Vanhakaupunki", "Satama", "Asemat"],
  day: ["3 tuntia", "6 tuntia"],
};

// Keep every route readable in print, with no script, and via existing map anchors.
for (const group of document.querySelectorAll("[data-places]")) {
  const key = group.dataset.places;
  const panels = [...group.querySelectorAll(":scope > article")];
  const controls = document.createElement("div");
  controls.className = "area-switch";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", key === "day" ? "Valitse retken kesto" : "Valitse majoitusalue");
  const buttons = panels.map((panel, i) => {
    panel.id ||= "alue-" + (i + 1);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = labels[key][i];
    button.setAttribute("aria-controls", panel.id);
    button.addEventListener("click", () => {
      show(i);
      if (panels.some(p => "#" + p.id === location.hash)) {
        history.replaceState(history.state, "", "#" + panel.id);
      }
    });
    controls.append(button);
    return button;
  });
  function show(index) {
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
      buttons[i].setAttribute("aria-pressed", String(i === index));
    });
  }
  function reveal() {
    const index = panels.findIndex(panel => "#" + panel.id === location.hash);
    if (index < 0) return;
    show(index);
    controls.scrollIntoView({block:"start",behavior:"instant"});
  }
  group.before(controls);
  group.classList.add("area-view");
  group.setAttribute("aria-live","polite");
  show(key === "san-pedro-del-pinatar" || key === "manga" || key === "roquetas" ? 1 : 0);
  reveal();
  window.addEventListener("hashchange", reveal);
  window.addEventListener("beforeprint", () => panels.forEach(panel => panel.hidden = false));
  window.addEventListener("afterprint", () => show(buttons.findIndex(b => b.getAttribute("aria-pressed") === "true")));
}

const rail = document.querySelector(".place-rail");
const stops = [...rail.querySelectorAll('a[href^="#"]')].map(link => ({
  link, section: document.getElementById(link.hash.slice(1)),
})).filter(item => item.section);
let frame;
function highlight() {
  frame = null;
  let active = stops[0], top = -Infinity;
  for (const item of stops) {
    if (!item.section.getClientRects().length) continue;
    const y = item.section.getBoundingClientRect().top;
    if (y < rail.offsetHeight + 110 && y > top) {
      top = y;
      active = item;
    }
  }
  for (const item of stops) {
    if (item === active) item.link.setAttribute("aria-current", "location");
    else item.link.removeAttribute("aria-current");
  }
}
function queue() {
  frame ??= requestAnimationFrame(highlight);
}
window.addEventListener("scroll", queue, {passive:true});
window.addEventListener("resize", queue);
window.addEventListener("load", queue);
queue();

const more=rail.querySelector(".place-more");
if(more){
document.addEventListener("click",event=>{
  if(!more.contains(event.target)||event.target.closest("a"))more.open=false;
});
more.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    more.open=false;
    more.querySelector("summary").focus();
  }
});
more.addEventListener("focusout",event=>{
  if(event.relatedTarget&&!more.contains(event.relatedTarget))more.open=false;
});
}
function revealGuide(){
  const target=document.getElementById(location.hash.slice(1));
  const fold=target?.closest(".guide-fold");
  if(fold&&!fold.open){
    fold.open=true;
    requestAnimationFrame(()=>target.scrollIntoView());
  }
}
window.addEventListener("hashchange",revealGuide);
document.addEventListener("click",event=>{
  const link=event.target.closest('a[href^="#"]');
  if(link&&link.hash===location.hash)revealGuide();
});
for(const fold of document.querySelectorAll(".guide-fold"))fold.addEventListener("toggle",queue);
revealGuide();
const openedForPrint=[];
window.addEventListener("beforeprint",()=>{
  for(const fold of document.querySelectorAll(".guide-fold:not([open]),.booking-check:not([open])")){
    openedForPrint.push(fold);fold.open=true;
  }
});
window.addEventListener("afterprint",()=>{
  for(const fold of openedForPrint.splice(0))fold.open=false;
});

function openBookingNotes(){
  const notes=document.getElementById("ennen-varausta");
  if(notes&&location.hash==="#ennen-varausta") notes.open=true;
}
window.addEventListener("hashchange",openBookingNotes);
openBookingNotes();
document.addEventListener("click",event=>{
  if(event.target.closest('a[href="#ennen-varausta"]'))document.getElementById("ennen-varausta").open=true;
});
