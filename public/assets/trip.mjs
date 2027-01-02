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
  const nav = document.querySelector(".site-nav");
  const saved = nav.querySelector(".trip-tools a");
  const home = nav.querySelector('a[href="/minne-espanjaan/#valitsin"]');
  const resume = link("Jatka vertailua", "/#comparison-app");
  nav.querySelector('a[href="/"]').after(resume);
  const message = make("span", "", "trip-feedback");
  message.setAttribute("role","status");
  main.prepend(message);
  function reflect() {
    const query = trip.month ? `?kuukausi=${trip.month}` : "";
    home.href = `/minne-espanjaan/${query}#valitsin`;
    saved.href = `/minne-espanjaan/${query}#oma-matka`;
    resume.textContent = trip.month ? `Jatka vertailua · ${months[trip.month - 1].toLowerCase()}` : "Jatka vertailua";
    saved.textContent = `${trip.favorites.length ? "♥" : "♡"} Oma matka (${trip.favorites.length})`;
    resume.hidden = trip.comparison.length < 2;
    resume.href = compareLink(trip.comparison, trip.month ?? new Date().getMonth()+1, trip.stay);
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
