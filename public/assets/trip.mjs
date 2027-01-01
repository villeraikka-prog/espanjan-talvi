import { trip, saveTrip, compareLink, refreshTrip } from "./trip-state.mjs";
import { trips } from "./trip-data.mjs";

export const months = "Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
export function make(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
export function link(text, href, cls) {
  const a = make("a", text, cls);
  a.href = href;
  return a;
}
const names = new Map(trips.map(d => [d.id,d.name]));
function refreshButtons() {
  for (const button of document.querySelectorAll("[data-favorite]")) {
    const id = button.dataset.favorite;
    const active = trip.favorites.includes(id);
    button.setAttribute("aria-pressed", String(active));
    button.textContent = active ? "♥ Suosikki" : "♡ Suosikiksi";
    button.setAttribute("aria-label", (active ? "Poista suosikeista " : "Tallenna suosikiksi ") + names.get(id));
  }
}
function decorate() {
  for (const slot of document.querySelectorAll("[data-save-place]")) {
    if (!names.has(slot.dataset.savePlace)) continue;
    let button = slot.querySelector("[data-favorite]");
    if (!button) {
      button = make("button", "", "trip-action favorite");
      button.type = "button";
      slot.append(button);
    }
    button.dataset.favorite = slot.dataset.savePlace;
  }
  refreshButtons();
}
const main = document.querySelector("main");
if (main && document.querySelector('link[rel="canonical"]')) {
  const bar = make("nav", "", "trip-tools");
  bar.setAttribute("aria-label","Omat matkavalinnat");
  const home = link("Kohdevalitsin", "/minne-espanjaan/#valitsin");
  const resume = link("Jatka vertailua", "/#comparison-app");
  const saved = link("♡ Oma matka", "/minne-espanjaan/#oma-matka");
  const message = make("span", "", "trip-feedback");
  message.setAttribute("role","status");
  const status = make("span", "", "trip-month-label");
  bar.append(status,home,resume,saved);
  main.querySelector("[data-initial-tools]")?.remove();
  main.prepend(bar, message);
  const menu=document.querySelector(".site-header .site-nav");
  let placeTools;
  if(menu){
    const small=matchMedia("(max-width:850px)");
    const wide=matchMedia("(min-width:80rem)");
    placeTools=()=>{
      if(small.matches) { if(bar.parentElement!==menu) menu.append(bar); }
      else if(wide.matches && !trip.month && trip.comparison.length<2) { if(bar.previousElementSibling!==menu) menu.after(bar); }
      else if(bar.nextElementSibling!==message) message.before(bar);
    };
    wide.addEventListener("change",placeTools);

    small.addEventListener("change",placeTools);
  }
  function reflect() {
    placeTools?.();
    saved.textContent = `${trip.favorites.length ? "♥" : "♡"} Oma matka (${trip.favorites.length})`;
    status.textContent = trip.month ? months[trip.month - 1] : "";
    resume.hidden = trip.comparison.length < 2;
    resume.href = compareLink(trip.comparison, trip.month ?? new Date().getMonth()+1);
    refreshButtons();
  }
  let timer;
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-favorite]");
    if (!button) return;
    const id = button.dataset.favorite;
    const remove = trip.favorites.includes(id);
    trip.favorites = remove ? trip.favorites.filter(item=>item!==id) : [...trip.favorites, id];
    const {tab,persistent} = saveTrip();
    const warn = (!tab && !trip.remember) || (!persistent && trip.remember);
    message.textContent = warn ? "Selain esti tallennuksen. Valinta näkyy tällä sivulla." :
      `${names.get(id)} ${remove ? "poistettu suosikeista" : "lisätty suosikkeihin"}.`;
    clearTimeout(timer);
    timer = setTimeout(()=>{message.textContent="";},3500);
    document.dispatchEvent(new CustomEvent("travel:favorites"));
  });
  document.addEventListener("travel:state", reflect);
  document.addEventListener("travel:results", decorate);
  window.addEventListener("pageshow",event=>{
    if (!event.persisted) return;
    refreshTrip();
    reflect();
    document.dispatchEvent(new CustomEvent("travel:restore"));
  });
  decorate();
  reflect();
}
