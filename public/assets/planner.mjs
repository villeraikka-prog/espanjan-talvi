import { seasonalPhoto, credit } from "./season-photos.mjs";
import { holidayFit } from "./holiday-fit.mjs";
import { trips } from "./trip-data.mjs";
import { trip, saveTrip, changeMonth, compareLink } from "./trip-state.mjs";
import { months, make, link } from "./trip.mjs";
import { rankDestinations } from "./recommend.mjs";

const el = id => document.getElementById(id);
const form = el("trip-finder");
const month = el("trip-month");
const length = el("trip-length");
const planMonth = el("plan-month");
const remember = el("remember-plan");
const number = n => n.toLocaleString("fi-FI",{maximumFractionDigits:1});
const weatherFields = ["air","heat","water","rain"].map(key=>el("trip-"+key));
const style = form.elements.namedItem("style");
const extras = el("trip-extras");
const options = ["car","cost","air","water","heat","rain"];
const wishes = [...form.querySelectorAll("input[type=checkbox]")];
const monthNow = () => trip.month ?? new Date().getMonth()+1;
const find = id => trips.find(d => d.id === id);
const action = (txt,fn) => {
  const b = make("button",txt,"trip-action");
  b.type="button";
  b.addEventListener("click",fn);
  return b;
};
function forecast(r) {
  const long = Number(length.value)>1;
  const air = long && r.minDay !== r.maxDay ? `${number(r.minDay)}–${number(r.maxDay)}` : number(r.minDay);
  const sea = r.place.id === "murcia" ? "Sisämaakohde" :
    `Meri${long ? " viileimmillään" : ""} ${number(r.minSea)} °C`;
  return `Päivisin ${air} °C · ${sea} · ${long ? "Sateisin kuukausi" : "Sadetta"} ${number(r.maxRain)} mm/kk`;
}
function setWeather(values) {
  weatherFields.forEach((field,i)=>field.value=values[i]);
}
for (const button of form.querySelectorAll("[data-weather]")) {
  button.addEventListener("click",()=>{
    setWeather(button.dataset.weather.split(","));
    form.dispatchEvent(new Event("change"));
  });
}
function weatherStatus(prefs) {
  const count = weatherFields.filter(f => +f.value).length + prefs.interests.length + Number(!!prefs.cost);
  el("extra-count").textContent = count ? `${count} valittu` : "Valinnainen";
  const values = weatherFields.map(field=>field.value).join(",");
  for (const button of form.querySelectorAll("[data-weather]")) {
    button.setAttribute("aria-pressed",String(button.dataset.weather===values));
  }
  const problem = prefs.heat && prefs.air>prefs.heat ? "Päivälämpötilan ylärajan pitää olla vähintään yhtä suuri kuin alarajan." : "";
  el("trip-heat").setCustomValidity(problem);
  el("trip-heat").setAttribute("aria-invalid",String(!!problem));
  const status = el("weather-count");
  if (problem) {
    extras.open = true;
    status.textContent = problem;
    return;
  }
  const {matches} = rankDestinations(trips,prefs);
  status.textContent = dates(prefs.month)+" · "+matches.length+" / "+trips.length+" kohdetta";
}
const dates = m => Number(length.value) > 1
  ? months[m-1]+" – "+months[(m+Number(length.value)-2)%12].toLowerCase() : months[m-1];
function setup() {
  month.value = planMonth.value = String(monthNow());
  style.value = trip.preferences.style || "mix";
  if (!style.value) style.value = "mix";
  length.value = trip.duration;
  if (!length.value) length.selectedIndex = 0;
  for (const key of options) {
    const field = el("trip-"+key);
    field.value = trip.preferences[key] ?? "";
    if (!field.value) field.selectedIndex = 0;
  }
  for(const w of wishes) w.checked = Array.isArray(trip.preferences.interests) && trip.preferences.interests.includes(w.value);
  remember.checked = trip.remember;
  weatherStatus(criteria());
}
function criteria() {
  const p = Object.fromEntries(options.map(id=>[id,el("trip-"+id).value]));
  p.style = style.value;
  p.interests = wishes.filter(w=>w.checked).map(w=>w.value);
  return {...p, air:+p.air, water:+p.water, heat:+p.heat, rain:+p.rain, cost:+p.cost, duration:length.value, month:+month.value};
}
function read(submitted = false) {
  const p = criteria();
  weatherStatus(p);
  p.submitted = submitted;
  trip.preferences = p;
  const url = new URL(location.href);
  if (url.searchParams.has("kuukausi") && url.searchParams.get("kuukausi") !== month.value) {
    url.searchParams.set("kuukausi", month.value);
    history.replaceState(null, "", url);
  }
  trip.duration = length.value;
  planMonth.value = month.value;
  changeMonth(month.value);
  return p;
}
function card(result, index, prefs) {
  const {place:d,points,factors} = result;
  const item = make("article", "", "trip-choice");
  const img = new Image(700,315);
  if (index >= 3) img.loading="lazy";
  const photo = seasonalPhoto(d.id,prefs.month);
  img.src = photo ? photo.image.replace(".jpg","-700.jpg") : d.photo;
  img.alt = "";
  const inner = make("div", "", "trip-description");
  const href = `/kohteet/${d.id}/?kuukausi=${prefs.month}`;
  const h3 = make("h3");
  h3.append(link((index+1)+". "+d.name,href));
  const top = make("div","","trip-rank");
  const region = {valencia:"Valencian rannikko",murcia:"Murcian sisämaa",cadiz:"Costa de la Luz",huelva:"Andalusia"}[d.id] ?? d.region;
  top.append(make("span",region),make("strong",points+" / 100"));
  const reasons = make("ul");
  const focus = {mix:["Rannat ja ulkoilu","Kulttuuri ja nähtävyydet"], beach:["Rannat ja ulkoilu"],
    quiet:["Rannat ja ulkoilu","Vähäinen iltatarjonta"],city:["Kulttuuri ja nähtävyydet"],
    food:["Ravintolat ja ostokset"],evening:["Iltaelämä"]}[prefs.style];
  const emphasis = factors.filter(f => focus.includes(f.label)).map(f =>
    f.label==="Vähäinen iltatarjonta" ? f.text : f.label+" "+f.text).join(" · ");
  const [fit, detail] = holidayFit[d.id];
  reasons.append(make("li",forecast(result)));
  reasons.append(make("li",emphasis+(prefs.cost || Number(prefs.duration) >= 1 ? ` · Pitkäaikainen vuokra ${number(d.rent)} €/m²/kk` : "")));
  const more = make("details");
  more.append(make("summary","Pisteet ja lähteet"));
  const breakdown = make("ul");
  for (const f of factors) breakdown.append(make("li",`${f.label} · ${f.text} · paino ${f.weight}`));
  const seaNote = d.id === "murcia" ? "" : ` Merialue ${d.water} (1991–2020).`;
  more.append(breakdown,make("p",`Sääasema ${d.station} (${d.period}).${seaNote} Vuokratason alue ${d.rentArea} (9/2026).`),link("Avaa mittaus- ja vuokralähteet",href+"#"+d.id+"-sources-title"));
  if (photo) {
    const note = make("p","Kuva · ");
    note.append(credit(photo));
    more.append(note);
  }
  const caveat = make("p", "", "trip-tradeoff");
  caveat.append(make("strong","Hyvä tietää ennen varausta"),d.drawback);
  inner.append(top,h3,make("strong",fit,"holiday-fit"),make("p",detail,"fit-detail"),reasons,caveat,more);
  const links = make("div","","trip-actions");
  links.dataset.savePlace = d.id;
  links.append(link("Kohdeopas →",href),link("Laske budjetti","/budjetti/?kohde="+d.id+"#budget-form"));
  item.append(img,inner,links);
  return item;
}

function compareTrip(ids,month) {
  const url = new URL(compareLink(ids,month),location.origin);
  const stay = Number(length.value);
  url.searchParams.set("matka",stay?"pitka":"loma");
  url.searchParams.set(stay?"kk":"yot",stay || (length.value==="fortnight"?14:7));
  return url.pathname+url.search+url.hash;
}
function showResults(jump) {
  const prefs = read(true);
  const {matches,alternatives,failAir,failWater,failHeat,failRain} = rankDestinations(trips,prefs);
  const box = el("suositukset"), grid = el("trip-cards"), msg = el("trip-message"), buttons = el("trip-links");
  const best = matches.slice(0,3);
  box.hidden = false;
  el("trip-heading").textContent = dates(prefs.month) + (best.length ? " · Sopivimmat kohteet" : " · Ei osumia");
  msg.replaceChildren();
  grid.replaceChildren();
  buttons.replaceChildren();
  if (best.length) {
    const count = matches.length;
    const filtered = weatherFields.some(f => +f.value);
    const total = filtered ? `Säärajoihin sopii ${count} ${count===1 ? "kohde" : "kohdetta"}.${count>3 ? " Näet ensin kolme parasta." : ""}` : "Tässä ovat kolme parhaiten toiveisiisi sopivaa kohdetta.";
    msg.append(make("p",total));
    best.forEach((result, i)=>grid.append(card(result,i,prefs)));
    if (count > 3) {
      const expand = action(`Näytä kaikki ${count} kohdetta`,()=>{
        const open = grid.children.length > 3;
        if (open) {
          while (grid.children.length>3) grid.lastElementChild.remove();
        } else {
          matches.slice(3).forEach((result,i)=>grid.append(card(result,i+3,prefs)));
          document.dispatchEvent(new CustomEvent("travel:results"));
        }
        expand.textContent = open ? `Näytä kaikki ${count} kohdetta` : "Näytä vain kolme parasta";
        expand.setAttribute("aria-expanded",String(!open));
      });
      expand.setAttribute("aria-expanded","false");
      expand.setAttribute("aria-controls","trip-cards");
      msg.append(expand);
    }
    if (best.length>1) msg.append(link(count>3?"Vertaa kolmea parasta →":"Vertaa kohteita →",compareTrip(best.map(r=>r.place.id),prefs.month),"trip-action trip-primary"));
    buttons.append(link("Avaa Oma matka","#oma-matka","trip-action"));
  } else {
    const limits = [
      [failAir,"Päivisin alle "+prefs.air+" °C"],
      [failHeat,"Päivisin yli "+prefs.heat+" °C"],
      [failWater,"Merivesi alle "+prefs.water+" °C tai sisämaakohde"],
      [failRain,"Sadetta yli "+prefs.rain+" mm/kk"]
    ].filter(([n])=>n);
    const list = make("ul");
    for (const [n,label] of limits) list.append(make("li",label+" · "+n+(n===1?" kohde":" kohdetta")));
    msg.append(list);
    if (limits.length>1) msg.append(make("p","Sama kohde voi jäädä pois useasta syystä."));
    const alt = alternatives[0];
    if (alt) {
      msg.append(make("p",`Seuraava sopiva lähtökuukausi on ${months[alt.start-1].toLowerCase()}. Toiveisiisi sopii parhaiten ${alt.best.place.name}. ${forecast(alt.best)}.`));
      buttons.append(action("Näytä kohteet ("+alt.count+") · "+dates(alt.start),()=>{month.value=alt.start;showResults(true);}));
    } else {
      msg.append(make("p","Mikään lähtökuukausi ei sovi näillä säärajoilla. Kokeile väljempiä rajoja tai lyhyempää matkaa."));
    }
    buttons.append(action("Poista säärajat",()=>{setWeather([0,0,0,0]);showResults(true);}));
  }
  buttons.append(link("Muuta toiveita","#valitsin"));
  document.dispatchEvent(new CustomEvent("travel:results"));
  plan();
  if (jump) {box.focus({preventScroll:true});box.scrollIntoView({block:"start"});}
}

let picked = new Set();
function updateSelected() {
  const button = el("compare-plan");
  button.hidden = picked.size < 2;
  button.textContent = "Vertaa valittuja ("+picked.size+")";
  button.href = compareTrip([...picked],+planMonth.value);
  const list = el("plan-list");
  for (const input of list.querySelectorAll("input")) input.disabled = !input.checked && picked.size >= 4;
  el("plan-summary").textContent = planMonth.selectedOptions[0].textContent+
    (trip.favorites.length ? ` · Suosikkeja ${trip.favorites.length}. Valittu vertailuun ${picked.size}/4.` : " · Et ole vielä lisännyt suosikkeja.");
}
function plan(reset = false) {
  const list = el("plan-list");
  const favorites = trip.favorites.map(find).filter(Boolean);
  if (reset) picked = new Set(favorites.slice(0,4).map(d=>d.id));
  else picked = new Set([...picked].filter(id=>trip.favorites.includes(id)));
  list.replaceChildren();
  const m = +planMonth.value;
  for (const d of favorites) {
    const row = make("article","","trip-saved");
    const box = make("input");
    box.type = "checkbox"; box.checked = picked.has(d.id);
    box.setAttribute("aria-label","Vertaa "+d.name);
    box.addEventListener("change",()=>{ if (box.checked) picked.add(d.id); else picked.delete(d.id); updateSelected(); });
    const details = make("div");
    const href = `/kohteet/${d.id}/?kuukausi=${m}`;
    const [day,night,sea,rain] = d.year[m-1];
    const title = make("h3");
    title.append(link(d.name,href));
    details.append(title,make("p",`${months[m-1]} · Päivä ${number(day)} °C · Yö ${number(night)} °C · Meri ${number(sea)} °C · Sade ${rain} mm`),
      make("p",d.drawback),link("Sää ja meri",href+"#"+d.id+"-context-title")," · ",link("Liikkuminen",href+"#liikkuminen"));
    const remove = action("Poista",()=>{
      trip.favorites = trip.favorites.filter(id=>id!==d.id);
      saveTrip();
      plan();
      el("plan-month").focus();
    });
    remove.setAttribute("aria-label","Poista "+d.name);
    row.append(box,details,remove);
    list.append(row);
  }
  if (!favorites.length) list.append(link("Etsi kohteita valitsimella ↑","#valitsin")," · ",link("Selaa kohdeoppaita","/kohteet/"));
  el("resume-plan").hidden = trip.comparison.length<2;
  el("resume-plan").href = compareLink(trip.comparison,m,trip.stay);
  el("print-plan").disabled = false;
  updateSelected();
}
function updateNotice(state = {}) {
  el("plan-storage").textContent = state.tab === false ? "Selain ei voinut tallentaa valintoja tähän välilehteen. Saatat joutua valitsemaan ne uudelleen seuraavalla sivulla."
    : state.persistent === false && !remember.checked ? "Selaimen asetukset estivät tietojen poistamisen. Voit poistaa sivustotiedot selaimen asetuksista."
    : state.persistent === false && remember.checked ? "Selain esti pysyvän tallennuksen. Valinnat säilyvät tässä välilehdessä."
    : remember.checked ? "Suosikit ja kuukausi säilyvät tällä laitteella. Poista valinta, jos haluat käyttää vain välilehden muistia."
    : "Valinnat säilyvät tämän välilehden ajan. Voit tallentaa koko suunnitelman erikseen.";
}

el("trip-heat").addEventListener("invalid",()=>{extras.open=true;});
form.addEventListener("submit",e=>{ e.preventDefault();showResults(true); });
form.addEventListener("change",()=>{read();plan();el("suositukset").hidden=true;});
form.addEventListener("reset",()=>{
  setTimeout(()=>{
    extras.open = false;
    month.value = String(new Date().getMonth()+1);
    el("suositukset").hidden = true;read();plan();month.focus();
  },0);
});
planMonth.addEventListener("change",()=>{
  month.value = planMonth.value;
  read();
  el("suositukset").hidden=true;
  plan();
});
remember.addEventListener("change",()=>{
  trip.remember = remember.checked;
  trip.month = Number(planMonth.value);
  saveTrip({ forgetDevice: !trip.remember });
});
document.addEventListener("travel:forget",()=>{remember.checked=false;updateNotice();});
el("print-plan").addEventListener("click",()=>window.print());
el("clear-plan").addEventListener("click",()=>{el("clear-confirm").hidden=false;el("clear-no").focus();});
el("clear-no").addEventListener("click",()=>{el("clear-confirm").hidden=true;el("clear-plan").focus();});
el("clear-ok").addEventListener("click",()=>{
  trip.favorites = []; trip.comparison=[]; trip.preferences={}; trip.duration="week"; trip.month=null;trip.remember=false;
  el("clear-confirm").hidden=true;
  const url = new URL(location.href);
  url.searchParams.delete("kuukausi");
  history.replaceState(null,"",url);
  el("suositukset").hidden=true;
  extras.open=false;setup();saveTrip({ forgetDevice:true });plan(true);planMonth.focus();
});
document.addEventListener("travel:favorites",()=>plan(true));
document.addEventListener("travel:state",e=>updateNotice(e.detail));
function restore() {
  setup();
  extras.open = weatherFields.some(f=>+f.value) || +el("trip-cost").value>0 || wishes.some(w=>w.checked);
  const calendar = new URLSearchParams(location.search);
  if (weatherFields.every(f=>[...f.options].some(o=>o.value===calendar.get(f.id.slice(5))))) {
    for (const field of weatherFields) field.value = calendar.get(field.id.slice(5));
    if (calendar.get("auto")==="ei") el("trip-car").value="no";
    length.value="1";
    extras.open=true;
    weatherStatus(criteria());
    for (const name of ["air","heat","water","rain","auto"]) calendar.delete(name);
    history.replaceState(history.state,"",location.pathname+"?"+calendar+location.hash);
  }
  plan(true);
  updateNotice();
  if (trip.preferences.submitted === true && form.checkValidity()) showResults(false);
  else el("suositukset").hidden = true;
}
document.addEventListener("travel:restore",restore);
form.hidden=false;
el("saved-plan").hidden=false;
restore();
if (location.hash==="#oma-matka") el("oma-matka").scrollIntoView();

import("./my-plan.mjs");
