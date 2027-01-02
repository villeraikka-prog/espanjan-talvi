import {setFigure} from "./season-photos.mjs";
import { trips } from "./trip-data.mjs";
const controls = document.getElementById("destination-directory-controls");
const search = document.getElementById("destination-search");
const regionFilter = document.getElementById("destination-region-filter");
const status = document.getElementById("destination-directory-status");
const reset = document.getElementById("clear-directory");
const suggestion = document.getElementById("directory-suggestion");
const cards = [...document.querySelectorAll("[data-destination-card]")];
const groups = [...document.querySelectorAll("[data-destination-group]")];

const searchNames = {
  "javea-xabia":"xabia javea", "la-manga-del-mar-menor":"mar menor la manga",
  "los-alcazares":"mar menor", "san-pedro-del-pinatar":"mar menor lo pagan",
  "calp":"calpe", "vera":"vera playa vera pueblo", "orihuela-costa":"la zenia",
};

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLocaleLowerCase("fi")
    .replace(/\balikante\b/g, "alicante").replace(/[-/ ]+/g, " ");
}

if (controls && search && status && cards.length) {
  const countText = count => `${count} ${count === 1 ? "kohde" : "kohdetta"}`;
  function filterDirectory() {
    const term = normalize(search.value);
    const region = regionFilter?.value || "all";
    let visibleCount = 0;
    for (const card of cards) {
      const { name, region: area } = card.dataset;
      const aliases=searchNames[card.dataset.savePlace] || (/^(Los Alcázares|San Pedro del Pinatar|La Manga)/.test(name) ? "mar menor" : "");
      const coast=area==="costa-del-sol"?"aurinkorannikko":"";
      const matchesName = [name,aliases,area||"",coast].some(label=>normalize(label).includes(term));
      card.hidden = !matchesName || (region !== "all" && area !== region);
      if (!card.hidden) visibleCount++;
    }
    for (const group of groups) {
      const total = group.querySelectorAll("[data-destination-card]:not([hidden])").length;
      group.hidden = total === 0;
      group.querySelector(".section-heading .eyebrow").textContent = countText(total);
    }
    const map = document.getElementById("menor-map");
    if (map) map.hidden = !visibleCount || !term.includes("mar menor");
    reset.hidden = !term && region === "all";
    status.textContent = visibleCount ? `Näytetään ${countText(visibleCount)}.` : "Ei osumia.";
    suggestion.hidden = visibleCount > 0;
    suggestion.textContent = region === "all" ? "Kokeile toista nimeä, esimerkiksi Alicante tai Mar Menor." : "Poista aluerajaus tai kokeile toista nimeä.";
    const outing = /^(altea|villajoyosa|la vila joiosa|vila joiosa|la vila|villajo)$/.exec(term);
    if (!visibleCount && outing && ["all","costa-blanca"].includes(region)) {
      const link = document.createElement("a");
      const altea = term === "altea";
      link.href = altea ? "/artikkelit/altea/" : "/artikkelit/villajoyosa/";
      link.textContent = altea ? "Altean vanhakaupunki ja rannat" : "Villajoyosa eli La Vila Joiosa";
      status.textContent = "Päiväretki Costa Blancalla";
      suggestion.replaceChildren(link);
    }
    if (!visibleCount && /^ali/.test(term)) {
      const link = document.createElement("a");
      link.href = "/kohteet/alicante/";
      link.textContent = "Tarkoititko Alicantea?";
      suggestion.prepend(link, " ");
    }
  }

  search.addEventListener("input", filterDirectory);
  regionFilter?.addEventListener("change", filterDirectory);
  reset.addEventListener("click", () => {
    search.value = "";
    if (regionFilter) regionFilter.value = "all";
    filterDirectory();
    search.focus();
  });
  window.addEventListener("pageshow",filterDirectory);
  controls.hidden = false;
  filterDirectory();
}


const atlas = document.getElementById("kartta");
// The car-free guide shares the directory search but has no atlas.
if (atlas && regionFilter) {
  // Keep jumps from the region list reachable even after a previous filter.
  function showLinkedGroup(){
    const target=location.hash.slice(1);
    if(!target.startsWith("region-"))return;
    const group=document.getElementById(target);
    if(!group?.matches("[data-destination-group]")||!group.hidden)return;
    search.value="";
    regionFilter.value="all";
    regionFilter.dispatchEvent(new Event("change"));
    group.scrollIntoView();
  }
  window.addEventListener("hashchange",showLinkedGroup);
  window.addEventListener("pageshow",showLinkedGroup);
  const views = [...atlas.querySelectorAll("[data-view]")];
  const place = document.getElementById("atlas-place");
  const result = document.getElementById("atlas-result");
  const guide = document.getElementById("atlas-guide");
  // Cached HTML from the previous release has a map without a locator.
  const compare = result?.querySelector("[data-pair]");
  function showMap(id) {
    if (place) place.value = "";
    if (result) result.hidden = true;
    for (const mark of atlas.querySelectorAll("[aria-current]")) mark.removeAttribute("aria-current");
    const active = views.find(v => v.dataset.view === id) || views[0];
    for (const view of views) view.hidden = view !== active;
    return active;
  }
  function locate(id) {
    const card = cards.find(c=>c.dataset.savePlace===id);
    const region = card?.dataset.region;
    search.value = "";
    regionFilter.value = region && region !== "other-spain" ? region : "all";
    regionFilter.dispatchEvent(new Event("change"));
    if (!card) return;
    place.value = id;
    const marks = atlas.querySelectorAll(`[data-town-link="${id}"]`);
    for (const mark of marks) mark.setAttribute("aria-current","location");
    const number = marks[0].querySelector("span").textContent;
    const area = region === "other-spain"
      ? {cadiz:"Atlantin rannikko",huelva:"Lounais-Espanja",murcia:"Sisämaa",valencia:"Välimeren rannikko"}[id]
      : regionFilter.selectedOptions[0].textContent + " · numero " + number;
    result.hidden = false;
    result.querySelector("p").textContent = area+" · "+card.querySelector(".destination-directory-type").textContent;
    guide.textContent = card.dataset.name+" – kohdeopas";
    const original = card.querySelector("[data-pair]");
    compare.dataset.pair = original.dataset.pair;
    compare.textContent = original.textContent;
    updateGuide();
  }
  function updateGuide() {
    const url = id => "/kohteet/"+id+"/?kuukausi="+month.value;
    if (place?.value) guide.href = url(place.value);
    for (const link of atlas.querySelectorAll("[data-town-link]")) link.href = url(link.dataset.townLink);
  }
  if (place) place.parentElement.hidden = false;
  place?.addEventListener("change",()=>locate(place.value));
  for (const link of document.querySelectorAll("[data-locate]")) {
    link.hidden = false;
    link.addEventListener("click",event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      locate(link.dataset.locate);
      place.focus({preventScroll:true});
      atlas.scrollIntoView();
    });
  }
  function chooseRegion(id) {
    search.value = "";
    regionFilter.value = id;
    regionFilter.dispatchEvent(new Event("change"));
    const view = views.find(v => !v.hidden);
    if (id === "other-spain") {
      regionFilter.focus({preventScroll:true});
      document.getElementById("kohdelista").scrollIntoView();
    } else {
      view.querySelector("h2").focus({preventScroll:true});
      atlas.scrollIntoView();
    }
  }
  atlas.querySelectorAll("[data-coast]").forEach(link => link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    chooseRegion(link.dataset.coast);
  }));
  atlas.querySelectorAll("[data-overview]").forEach(button => button.addEventListener("click", () => {
    const id = button.closest("[data-view]").dataset.view;
    chooseRegion("all");
    views[0].querySelector(`.atlas-menu [data-coast="${id}"]`).focus({preventScroll:true});
  }));
  for (const el of atlas.querySelectorAll("[data-town-link],[data-coast]")) {
    const key = el.hasAttribute("data-coast") ? "data-coast" : "data-town-link";
    const pair = el.closest("[data-view]").querySelectorAll(`[${key}="${el.getAttribute(key)}"]`);
    for (const type of ["pointerenter","pointerleave","focus","blur"]) {
      el.addEventListener(type, () => pair.forEach(a=>a.classList.toggle("is-hot",type==="pointerenter"||type==="focus")));
    }
  }
  regionFilter.addEventListener("change",()=>showMap(regionFilter.value));
  reset.addEventListener("click",()=>showMap("all"));
  const month = document.getElementById("atlas-month");
  function refreshClimate() {
    updateGuide();
    for (const card of document.querySelectorAll(".destination-directory-card[data-save-place]")) {
      setFigure(card.querySelector("figure"),card.dataset.savePlace,month.selectedIndex+1);
    }
    for (const panel of document.querySelectorAll("[data-climate]")) {
      const [day,,water] = trips.find(t=>t.id===panel.dataset.climate).year[month.selectedIndex];
      const cells = panel.querySelectorAll("dd");
      [day,water].forEach((value,i)=>cells[i].textContent=value.toFixed(1).replace(".",",")+" °C");
    }
    document.getElementById("atlas-caption").textContent=month.selectedOptions[0].textContent+" · päivän ylimmän lämpötilan ja meriveden keskiarvot";
  }
  updateGuide();
  month.addEventListener("change",refreshClimate);
  month.parentElement.hidden=false;
  window.addEventListener("pageshow",()=>{refreshClimate();if(!place?.value)showMap(regionFilter.value);});
}
