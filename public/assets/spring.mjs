import { trips } from "./trip-data.mjs";
import { monthNames, format } from "./weather-match.mjs";
import { monthWindow, swimStart } from "./month-window.mjs";
import { calendarPath, statePrefix } from "./calendar-state.mjs";

export const springMonths = [3,4,5,6];
const coast = place => !["murcia","huelva"].includes(place.id);
const when = m => monthNames[m-1].toLowerCase()+"ssa";
const temperature = n => format(n)+" °C";
const offshore = ["la-manga-del-mar-menor","los-alcazares","san-pedro-del-pinatar"];
const trip = id => trips.find(t=>t.id===id);

// The two thresholds are personal preferences. We compare unrounded station and sea-cell averages.
export function springView(place,month,air,water) {
  const inland = !coast(place);
  const city = place.name;
  const rows = springMonths.map(m=>{
    const [day,,sea]=place.year[m-1];
    const hot=day>=air, warm=!inland && sea>=water;
    return {m,day:temperature(day),sea:inland?"–":temperature(sea),hot,warm,
      match:hot && (warm || inland),label:inland ? hot?"Päivä":"–" : hot && warm?"Molemmat":hot?"Päivä":warm?"Meri":"–"};
  });
  const first = rows.find(row=>row.match);
  const later = place.year.findIndex(([day,,sea],i)=>i>=6 && day>=air && (inland || sea>=water));
  const target = first?.m ?? (later<0 ? month : later+1);
  const condition = inland?"Päivän lämpöraja täyttyy":"Molemmat lämpörajat täyttyvät";
  const answer = first ? condition+" ensi kerran "+when(target)+"."
    : later>=0 ? condition+" vasta "+when(target)+"."
    : (inland?"Päivän ylin jää alle toiveesi maaliskuusta vuoden loppuun.":"Maalis–joulukuussa yksikään kuukausi ei täytä molempia toiveita.");
  const [day,,sea]=place.year[month-1];
  const timing=city+" · vertailu maaliskuusta alkaen";
  const current=monthNames[month-1]+"ssa";
  const pool = inland ? "Tämä kaupunki on sisämaassa. Vertaa rannikon uimavettä erikseen."
    : sea<water ? current+" meri jää keskimäärin "+format(Math.round((water-sea)*10)/10)+(Math.round((water-sea)*10)===10?" asteen":" astetta")+" alle toiveesi. Jos haluat uida joka päivä, varmista altaan lämmitys."
    : day<air ? current+" meri on riittävän lämmin, mutta päivän ylin jää alle toiveesi. Etsi tuulelta suojaisa ranta."
    : current+" sekä ilma että meri yltävät toiveisiisi. Jos uintipäivät joustavat, lämmitetty allas ei välttämättä ole lisähinnan arvoinen.";
  const caveat=offshore.includes(place.id)?"Meriveden lämpötila on mitattu Välimeren puolelta. Mar Menorin laguunissa veden lämpötila voi poiketa siitä.":
    inland?"Meriveden lämpötilaa ei verrata tässä kohteessa.":"Lukema kuvaa avomeren lämpötilaa. Matalassa rantavedessä lämpötila voi olla toinen.";
  const related=trips.filter(t=>coast(t) && t.id!==place.id && t.year[month-1][0]>=air && t.year[month-1][2]>=water)
    .sort((a,b)=>b.year[month-1][2]-a.year[month-1][2]||a.name.localeCompare(b.name,"fi"));
  const other=related.filter((t,i,list)=>list.findIndex(a=>a.region===t.region)===i).slice(0,3);
  const params=new URLSearchParams({kohde:place.id,air,heat:0,water:inland?0:water,rain:0,kk:target});
  return {rows,city,inland,answer,timing,pool,caveat,other,calendar:calendarPath+statePrefix+params,
    budget:"/budjetti/?kohde="+place.id+"#matkahaut",
    swim:inland?"":swimStart(place,water), adjacent:monthWindow(place,month)};
}

export function poolCost(normal,heated,uses) {
  const parse = s => /^\d{1,6}([.,]\d{1,2})?$/.test(s) ? Math.round(Number(s.replace(",","."))*100) : NaN;
  if (!normal.trim() && !heated.trim()) return "Syötä molempien majoitusten kokonaishinnat samoille päiville.";
  if (!normal.trim() || !heated.trim()) return "Lisää vielä puuttuva hinta.";
  const delta=parse(heated.trim())-parse(normal.trim());
  if (!Number.isFinite(delta) || !Number.isInteger(uses) || uses<1 || uses>7) return "Tarkista hinnat. Käytä lukuja 0–999 999,99 ja enintään kahta desimaalia.";
  const euros=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
  if (delta===0) return "Majoitukset maksavat yhtä paljon.";
  if (delta<0) return "Majoitus lämmitetyllä altaalla on "+euros(-delta)+" edullisempi.";
  return "Lisähinta on "+euros(delta)+" eli noin "+euros(delta/uses)+" uintipäivältä koko seurueelle.";
}

function mount(root) {
  const month=Number(root.dataset.monthWindow);
  const $=s=>root.querySelector(s);
  const city=$("#mw-place"), air=$("#spring-day"), water=$("#mw-limit");
  function refresh() {
    const view=springView(trip(city.value),month,Number(air.value),Number(water.value));
    const {adjacent}=view;
    for(const key of ["answer","timing","pool","caveat","city"]) $("[data-sp-"+key+"]").textContent=view[key];
    water.disabled=view.inland;
    root.querySelectorAll(".sp-grid tbody tr").forEach((row,i)=>{
      const entry=view.rows[i];
      row.classList.toggle("sp-match",entry.match);
      row.cells[1].textContent=entry.day;
      row.cells[2].textContent=entry.sea;
      row.cells[3].textContent=entry.label;
    });
    const suggestions=$("[data-sp-places]");
    suggestions.replaceChildren();
    for (const t of view.other) {
      const a=document.createElement("a");
      a.href="/kohteet/"+t.id+"/?kuukausi="+month+"#kuukausivertailu";
      a.textContent=t.name+" · "+temperature(t.year[month-1][2]);
      suggestions.append(a);
    }
    $("[data-sp-elsewhere]").hidden=!view.other.length || view.inland;
    $("[data-sp-calendar]").href=view.calendar;
    $("[data-sp-budget]").href=view.budget;
    $("[data-sp-budget]").textContent=view.city+" · majoitus ja matkan hinta →";
    $(".mw-weather caption").textContent=view.city;
    root.querySelectorAll(".mw-weather tbody tr").forEach((row,i)=>{
      row.hidden=view.inland && i===2;
      adjacent.cells[i].forEach((value,j)=>row.cells[j].textContent=value);
    });
    $("[data-window-change]").textContent=adjacent.change;
    $("[data-window-sea]").textContent=view.inland?"":adjacent.sea;
    $("[data-window-source]").textContent=view.inland ? adjacent.source.split(" Merivesi:")[0] : adjacent.source;
    $("[data-window-link]").href=adjacent.href;
    $("[data-window-link]").textContent=view.city+" · koko vuosi ja lähteet →";
    $("[data-swim-result]").textContent=view.swim;
  }
  for(const field of [city,air,water])field.addEventListener("change",refresh);
  const form=$(".sp-cost");
  const update=()=>form.querySelector("output").textContent=poolCost($("#sp-basic").value,$("#sp-heated").value,Number($("#sp-days").value));
  form.addEventListener("input", update);
  form.addEventListener("submit",e=>e.preventDefault());
  form.addEventListener("reset",()=>setTimeout(update,0));
  window.addEventListener("pageshow",()=>{refresh();update()});
  refresh();
  update();
  $(".sp-controls").hidden=false;
  form.hidden=false;
}

if(typeof document!=="undefined")document.querySelectorAll("[data-spring]").forEach(mount);
