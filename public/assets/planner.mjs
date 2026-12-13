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
const options = ["style","car","cost","air","water"];
const wishes = [...form.querySelectorAll("input[type=checkbox]")];
const monthNow = () => trip.month ?? new Date().getMonth()+1;
const find = id => trips.find(d => d.id === id);
const action = (txt,fn) => {
  const b = make("button",txt,"trip-action");
  b.type="button";
  b.addEventListener("click",fn);
  return b;
};
const forecast = (r) => `Päivä ${number(r.minDay)} °C · Meri ${number(r.minSea)} °C`;
const dates = m => Number(length.value) > 1
  ? months[m-1]+" – "+months[(m+Number(length.value)-2)%12].toLowerCase() : months[m-1];
function setup() {
  month.value = planMonth.value = String(monthNow());
  length.value = trip.duration;
  if (!length.value) length.selectedIndex = 0;
  for (const key of options) {
    const field = el("trip-"+key);
    field.value = trip.preferences[key] ?? "";
    if (!field.value) field.selectedIndex = 0;
  }
  for(const w of wishes) w.checked = Array.isArray(trip.preferences.interests) && trip.preferences.interests.includes(w.value);
  remember.checked = trip.remember;
}
function read(submitted = false) {
  const p = Object.fromEntries(options.map(id=>[id,el("trip-"+id).value]));
  p.interests = wishes.filter(w=>w.checked).map(w=>w.value);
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
  return {...p, air:+p.air, water:+p.water, cost:+p.cost, duration:length.value, month:+month.value};
}
function card(result, index, prefs) {
  const {place:d,points,factors} = result;
  const item = make("article", "", "trip-choice");
  const img = new Image(700,315);
  img.src = d.photo;
  img.alt = "";
  const inner = make("div", "", "trip-description");
  const href = `/kohteet/${d.id}/?kuukausi=${prefs.month}`;
  const h3 = make("h3");
  h3.append(link((index+1)+". "+d.name,href));
  const top = make("div","","trip-rank");
  top.append(make("span",d.region),make("strong",points+" / 100"));
  const reasons = make("ul");
  const important = factors.filter(f=>f.label!=="Vuokrataso").sort((a,b)=>b.value*b.weight-a.value*a.weight)[0];
  const emphasis = important.label==="Vähäinen iltatarjonta" ? important.text : important.label+" "+important.text;
  reasons.append(make("li",d.good),make("li",forecast(result)+(Number(prefs.duration)>1?" (jakson alimmat kuukausiarvot)":"")));
  reasons.append(make("li",emphasis+` · Vuokrataso ${number(d.rent)} €/m²/kk`));
  const more = make("details");
  more.append(make("summary","Pisteet ja lähteet"));
  const breakdown = make("ul");
  for (const f of factors) breakdown.append(make("li",`${f.label} · ${f.text} · paino ${f.weight}`));
  more.append(breakdown,make("p",`Sääasema ${d.station} (${d.period}). Merialue ${d.water} (1991–2020). Vuokratason alue ${d.rentArea} (9/2026).`),link("Avaa mittaus- ja vuokralähteet",href+"#"+d.id+"-sources-title"));
  const caveat = make("p", "", "trip-tradeoff");
  caveat.append(make("strong","Hyvä tietää ennen varausta"),d.drawback);
  inner.append(top,h3,reasons,caveat,more);
  const links = make("div","","trip-actions");
  links.dataset.savePlace = d.id;
  links.append(link("Kohdeopas →",href));
  item.append(img,inner,links);
  return item;
}

function showResults(jump) {
  const prefs = read(true);
  const {all,matches,alternatives,failAir,failWater} = rankDestinations(trips,prefs);
  const box = el("suositukset"), grid = el("trip-cards"), msg = el("trip-message"), buttons = el("trip-links");
  const best = matches.slice(0,3);
  box.hidden = false;
  el("trip-heading").textContent = dates(prefs.month) + (best.length ? " · Sopivimmat kohteet" : " · Ei osumia");
  msg.replaceChildren();
  grid.replaceChildren();
  buttons.replaceChildren();
  if (best.length) {
    const count = matches.length;
    const lead = count === trips.length ? "Kaikki 24 kohdetta ovat mukana." :
      count === 1 ? "Yksi kohde täyttää lämpörajat." : `${count} kohdetta 24:stä täyttää lämpörajat.`;
    const reason = failAir === failWater ? "" : failAir > failWater
      ? " Eniten vaihtoehtoja karsii päivälämpötila." : " Eniten vaihtoehtoja karsii meriveden lämpötila.";
    msg.append(make("p", `${lead}${reason}${count > 3 ? " Näet kolme parasta osumaa." : ""} Pisteet kertovat, miten hyvin kohde vastaa toiveitasi.`));
    best.forEach((result, i)=>grid.append(card(result,i,prefs)));
    if (best.length>1) buttons.append(link("Vertaa näitä kohteita →",compareLink(best.map(r=>r.place.id),prefs.month),"trip-action trip-primary"));
    buttons.append(link("Avaa Oma matka","#oma-matka","trip-action"));
  } else {
    const exclusions = (title,n) => `${title} rajaa pois ${n === 1 ? "yhden kohteen" : n + " kohdetta"}.`;
    msg.append(make("p", [
      failAir && exclusions("Päivälämpötila",failAir),
      failWater && exclusions("Meriveden lämpötila",failWater),
      failAir + failWater > trips.length && "Osa kohteista jää pois molemmista syistä.",
    ].filter(Boolean).join(" ")));
    const alt = alternatives[0];
    if (alt) {
      msg.append(make("p",`Seuraava sopiva aloituskuukausi on ${months[alt.start-1].toLowerCase()}. Esimerkiksi ${alt.best.place.name} sopii silloin. ${forecast(alt.best)}.`));
      buttons.append(action("Kokeile · "+months[alt.start-1],()=>{month.value=alt.start;showResults(true);}));
    } else {
      msg.append(make("p","Mikään aloituskuukausi ei täytä näitä ehtoja koko jaksolle. Lyhennä matkaa tai alenna lämpörajoja."));
    }
    const nearest = all.slice().sort((a,b)=>deficit(a)-deficit(b)||b.points-a.points)[0];
    function deficit(r) { return Math.max(0,prefs.air-r.minDay)+Math.max(0,prefs.water-r.minSea); }
    msg.append(make("p",`Lähimpänä lämpörajojasi on ${nearest.place.name}. ${forecast(nearest)}.`));
    buttons.append(action("Poista lämpörajat",()=>{el("trip-air").value=0;el("trip-water").value=0;showResults(true);}));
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
  button.href = compareLink([...picked],+planMonth.value);
  const list = el("plan-list");
  for (const input of list.querySelectorAll("input")) input.disabled = !input.checked && picked.size >= 4;
  el("plan-summary").textContent = dates(+planMonth.value)+" · "+length.selectedOptions[0].textContent+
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
  el("resume-plan").href = compareLink(trip.comparison,m);
  el("print-plan").disabled = !favorites.length;
  updateSelected();
}
function updateNotice(state = {}) {
  el("plan-storage").textContent = state.tab === false ? "Selain esti välilehtimuistin käytön. Valintoja ei välttämättä voi siirtää sivulta toiselle."
    : state.persistent === false && !remember.checked ? "Selaimen asetukset estivät tietojen poistamisen. Voit poistaa sivustotiedot selaimen asetuksista."
    : state.persistent === false && remember.checked ? "Selain esti pysyvän tallennuksen. Valinnat säilyvät tässä välilehdessä."
    : remember.checked ? "Suosikit ja kuukausi säilyvät tällä laitteella. Poista valinta, jos haluat käyttää vain välilehden muistia."
    : "Valinnat säilyvät tämän välilehden ajan. Rahasummia ei tallenneta matkasuunnitelmaan.";
}

form.addEventListener("submit",e=>{ e.preventDefault();showResults(true); });
form.addEventListener("change",()=>{read();plan();el("suositukset").hidden=true;});
form.addEventListener("reset",()=>{
  setTimeout(()=>{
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
  setup();saveTrip({ forgetDevice:true });plan(true);planMonth.focus();
});
document.addEventListener("travel:favorites",()=>plan(true));
document.addEventListener("travel:state",e=>updateNotice(e.detail));
function restore() {
  setup();
  plan(true);
  updateNotice();
  if (trip.preferences.submitted === true) showResults(false);
  else el("suositukset").hidden = true;
}
document.addEventListener("travel:restore",restore);
form.hidden=false;
el("saved-plan").hidden=false;
restore();
if (location.hash==="#oma-matka") el("oma-matka").scrollIntoView();
