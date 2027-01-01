import {weekLinks} from "./week-links.mjs";
import { statePrefix, calendarState } from "./calendar-state.mjs";
import { trips } from "./trip-data.mjs";
import { limits, format, seasons } from "./weather-match.mjs";

const el = id => document.getElementById("year-" + id);
const node = (tag,text,cls) => {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
function link(text,href) {
  const a = node("a",text);
  a.href = href;
  return a;
}
const fields = Object.keys(limits);
const controls = document.querySelector(".year-controls");
const presets = [...controls.querySelectorAll("[data-limits]")];
let selected;
const defaults=new Map(["city",...fields].map(key=>[key,el(key).value]));
function readSelection(){
  const raw=location.hash.startsWith(statePrefix) ? location.hash.slice(statePrefix.length) : location.search;
  const params=calendarState(new URLSearchParams(raw));
  for (const [key,initial] of defaults) {
    const value=params.get(key==="city"?"kohde":key);
    el(key).value=[...el(key).options].some(o=>o.value===value)?value:initial;
  }
  el("car").checked=params.get("auto")==="ei";
  selected=Number(params.get("kk"))-1;
}
readSelection();
let year, prefs;
const all = () => prefs.city==="kaikki";
const celsius = n => format(n) + " °C";
const monthButtons = Array.from({length:12},(_,i)=>{
  const button = node("button","");
  button.type = "button";
  button.setAttribute("aria-controls","year-detail");
  button.onclick = () => { selected=i; showMonth(); };
  el("grid").append(button);
  return button;
});

function stats(row) {
  const dl = node("dl","","year-stats");
  for (const [label,value] of [
    ["Päivä",celsius(row.day)],["Yö",celsius(row.night)],
    ["Meri",row.place.id==="murcia" ? "–" : celsius(row.sea)],["Sade",row.rain+" mm"],
  ]) {
    const group = node("div","");
    group.append(node("dt",label),node("dd",value));
    dl.append(group);
  }
  return dl;
}

function showMonth() {
  const {name,rows,matches} = year[selected];
  monthButtons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===selected)));
  el("message").textContent="";
  const detail = el("detail");
  const month = selected+1;
  const title = all() ? matches.length + (matches.length===1 ? " kohde" : " kohdetta") : rows[0].place.name;
  detail.replaceChildren(node("h3",name+" · "+title));
  const guide = ["tammi","helmi","maalis","huhti","touko","kesa",null,null,"syys","loka","marras"][selected];
  if (guide) detail.append(link("Espanja " + name.toLowerCase() + "ssa →", `/artikkelit/espanja-${guide}kuussa/`));
  detail.append(weekLinks(month,name));
  const source = el("source");
  source.replaceChildren();
  if (all()) {
    if (!matches.length) {
      detail.append(node("p","Yksikään kohde ei täytä kaikkia ehtoja tässä kuussa."));
      const near = rows.filter(r=>!prefs.water || r.place.id!=="murcia")
        .sort((a,b)=>a.misses.length-b.misses.length)[0];
      detail.append(node("p","Esimerkiksi " + near.place.name + " · " + near.misses.join(" ")),stats(near));
    }
    else {
      const list = node("div","","year-places");
      for (const row of matches) {
        const d = row.place;
        const item = node("div","");
        const pick = node("button","Katso koko vuosi");
        pick.type = "button";
        pick.setAttribute("aria-label",d.name+" · katso koko vuosi");
        pick.onclick = () => {
          el("city").value = d.id;
          refresh(true);
          monthButtons[selected].focus();
          el("grid").scrollIntoView({block:"center"});
        };
        item.append(link(d.name,`/kohteet/${d.id}/?kuukausi=${month}#kuukausivertailu`),stats(row),pick);
        list.append(item);
      }
      detail.append(list);
      if (matches.length > 4) {
        const extra = [...list.children].slice(4);
        const more = node("button","Näytä kaikki " + matches.length + " kohdetta");
        more.type = "button";
        more.setAttribute("aria-expanded","false");
        for (const item of extra) item.hidden = true;
        more.onclick = () => {
          const open = more.getAttribute("aria-expanded")==="false";
          more.setAttribute("aria-expanded",String(open));
          more.textContent = open ? "Näytä vain neljä" : "Näytä kaikki " + matches.length + " kohdetta";
          for (const item of extra) item.hidden = !open;
          if (open) extra[0].querySelector("a").focus();
          else list.scrollIntoView({block:"start"});
        };
        detail.append(more);
      }
    }
    source.textContent = "AEMET · 8 sääasemaa. NOAA/OISST · 23 rannikkokohdetta. Meriraja sulkee sisämaan Murcian pois. Usea kohde voi jakaa saman mittauspisteen.";
  } else {
    const row = rows[0], d = row.place;
    detail.append(stats(row),node("p",row.misses.length ? row.misses.join(" ") : "Kuukausi täyttää kaikki valitsemasi säätoiveet."));
    if (prefs.car) {
      detail.append(link(`Liikkuminen ilman autoa · käveltävyys ${format(d.scores.walkability)}/5, julkinen liikenne ${format(d.scores["public-transport"])}/5`,`/kohteet/${d.id}/#liikkuminen`));
    }
    detail.append(link("Avaa kohdeopas · "+d.name,`/kohteet/${d.id}/?kuukausi=${month}#yleiskuva`));
    const other = node("button","Näytä kaikki kohteet tässä kuussa");
    other.type = "button";
    other.onclick = () => { el("city").value="kaikki"; refresh(true); monthButtons[selected].focus(); };
    detail.append(other);
    source.textContent = `AEMET · ${d.station}, ${d.period}. ` + (d.id==="murcia" ? "Sisämaakohteella ei ole omaa merilämpötilaa." :
      `NOAA/OISST 1991–2020 · ${d.water}.`);
    source.append(" ",link("Mittauspisteet ja lähteet",`/kohteet/${d.id}/?kuukausi=${month}#kuukausivertailu`));
  }
  const next = node("div","","year-next");
  if ([1,2,3,4,5,9].includes(month)) {
    const when=name.toLowerCase()+"ssa";
    next.append(link("Espanja "+when,`/artikkelit/espanja-${when}/`));
  }
  const query = new URLSearchParams({kuukausi:month});
  for (const k of fields) query.set(k,prefs[k]);
  if (prefs.car) query.set("auto","ei");
  next.append(link("Jatka kohdevalitsimeen",`/minne-espanjaan/?${query}#valitsin`));
  detail.append(next);
}

function refresh(keep=false) {
  prefs = Object.fromEntries(fields.map(k=>[k,Number(el(k).value)]));
  prefs.city = el("city").value;
  prefs.car = el("car").checked;
  presets.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.limits===fields.map(k=>prefs[k]).join(","))));
  year = seasons(trips,prefs);
  el("results").hidden = !year;
  el("heat").setAttribute("aria-invalid",String(!year));
  if (!year) {
    el("status").textContent="Päivän enimmäislämpö ei voi olla alarajaa pienempi. Muuta jompaakumpaa rajaa.";
    return;
  }
  const suitable = year.filter(m=>m.matches.length);
  const max = Math.max(...year.map(m=>m.matches.length));
  if (!keep || !year[selected]) {
    const closest = m => Math.min(...m.rows.map(r=>r.misses.length));
    selected = max ? year.find(m=>m.matches.length===max).index :
      year.reduce((a,b)=>closest(a)<=closest(b) ? a : b).index;
  }
  const count = suitable.length;
  const peaks = year.filter(m=>m.matches.length===max).map(m=>m.name.toLowerCase()+"ssa");
  const peakText = peaks.length <= 3 ? " Eniten vaihtoehtoja on " + new Intl.ListFormat("fi").format(peaks) + " (" + max + (max===1 ? " kohde)." : " kohdetta).") : "";
  const seaMode = !all() && prefs.water && prefs.city!=="murcia";
  const rainMode = !all() && prefs.rain && !prefs.air && !prefs.heat && !prefs.water;
  el("status").textContent = !count ? (!all() && prefs.city==="murcia" && prefs.water ?
    "Murcia on sisämaassa. Poista meriveden alaraja tai valitse rannikkokohde." :
    "Yksikään kuukausi ei täytä kaikkia toiveita. Valitse kuukausi ja katso, mikä raja kannattaa tarkistaa.") :
    all() ? `Sopivia kuukausia on ${count}/12.` + peakText :
    `${year[0].rows[0].place.name} · sopivia kuukausia ${count}/12`;
  el("key").textContent = (all() ? "Luku kertoo sopivien kohteiden määrän. Tummempi sävy tarkoittaa useampaa kohdetta." :
    "✓ sopii · × ei sovi. " + (seaMode ? "Luvut kertovat meriveden lämpötilan." : rainMode ? "Luvut kertovat kuukauden sademäärän." : "Luvut kertovat päivän ylimmän lämpötilan keskiarvon.")) +
    " Valitse kuukausi alta." + (prefs.car && all() ? " Autottomuus ei muuta säätietoja. Kohteet järjestetään käveltävyyden ja joukkoliikenteen arvosanojen summan mukaan." : "");
  for (const {name,index,rows,matches} of year) {
    const b = monthButtons[index], ok = matches.length>0;
    const value = all() ? String(matches.length) : rainMode ? rows[0].rain+" mm" : celsius(seaMode ? rows[0].sea : rows[0].day);
    const scale = all() ? matches.length / trips.length : seaMode ? (rows[0].sea-12)/16 : rainMode ? 1-rows[0].rain/100 : (rows[0].day-12)/23;
    b.dataset.level = ok ? String(Math.min(4,Math.max(1,Math.ceil(scale*4)))) : "0";
    const metric = rainMode ? "sade " : seaMode ? "merivesi " : "päivän ylin ";
    b.setAttribute("aria-label",name+" · "+ (all() ? value+(value==="1" ? " sopiva kohde" : " sopivaa kohdetta") : metric+value+(ok ? ", sopii" : ", ei sovi")));
    b.replaceChildren(node("span",name.slice(0,-3)),node("strong",(ok ? "✓ " : "× ")+value));
  }
  showMonth();
}

controls.addEventListener("change",e=>refresh(e.target===el("car")));
for (const b of presets) b.onclick = () => {
  b.dataset.limits.split(",").forEach((value,i)=>el(fields[i]).value=value);
  refresh();
};
el("share").onclick = async () => {
  const url = new URL(location.pathname,location.origin);
  const state=new URLSearchParams({kohde:prefs.city});
  for (const k of fields) state.set(k,prefs[k]);
  if (prefs.car) state.set("auto","ei");
  state.set("kk",selected+1);
  url.hash=statePrefix+calendarState(state);
  try {
    await navigator.clipboard.writeText(url.href);
    el("message").textContent="Linkki kopioitu.";
  } catch {
    el("message").replaceChildren(link("Avaa vertailu ja kopioi osoite selaimesta",url.href));
  }
};
refresh(true);
window.addEventListener("pageshow",e=>{ if (e.persisted) refresh(true); });
document.getElementById("weather-tool").hidden=false;
el("fallback").hidden=true;
function scrollToCalendar(){
  if(location.hash==="#saakalenteri" || location.hash.startsWith(statePrefix))
    document.getElementById("saakalenteri").scrollIntoView();
}
window.addEventListener("hashchange",()=>{
  if (!location.hash.startsWith(statePrefix))return;
  readSelection();
  refresh(true);
  scrollToCalendar();
});
scrollToCalendar();

// The twelve native disclosures remain usable without scripting.
const sun=document.getElementById("sun-select");
if(sun){
  const cards=[...document.querySelectorAll(".sun-month")];
  const panel=sun.closest(".sun-panel");
  function displayMonth(month){
    sun.value=String(month);
    cards.forEach((card,i)=>{
      card.hidden=i!==month-1;
      card.open=!card.hidden;
      card.querySelector("summary").hidden=true;
    });
  }
  function followMonth(){
    const match=/^#lampokuu-([1-9]|1[0-2])$/.exec(location.hash);
    if(!match)return;
    displayMonth(Number(match[1]));
    panel.scrollIntoView({block:"start",behavior:"instant"});
  }
  sun.addEventListener("change",()=>{
    displayMonth(Number(sun.value));
    history.replaceState(history.state,"","#lampokuu-"+sun.value);
  });
  panel.querySelector(".sun-top").hidden=false;
  displayMonth(Number(sun.value)||1);
  followMonth();
  window.addEventListener("hashchange",followMonth);
  window.addEventListener("pageshow",followMonth);
}
