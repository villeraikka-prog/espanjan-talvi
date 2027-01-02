import { hotelRates, airports } from "./stay-data.mjs";
import { routes } from "./airport-routes.mjs";

const euro = cents => (cents/100).toLocaleString("fi-FI",{maximumFractionDigits:2})+" €";
const el = id => document.getElementById(id);
const inputValue = text => {
  const clean = text.trim().replace(",",".");
  if (!clean) return null;
  return /^\d{1,6}(\.\d{1,2})?$/.test(clean) ? Math.round(Number(clean)*100) : NaN;
};

export function stayMode(params, duration, refresh) {
  const nights = el("stay-nights"), months = el("stay-months"), size = el("stay-size");
  const controls = el("stay-controls"), quotes = el("stay-quotes");
  const buttons = controls.querySelectorAll("button");
  const offers = new Map();
  let holiday = params.get("matka") === "loma";
  let month, active, lastKey;
  function select(field, name, fallback) {
    field.value = params.get(name);
    if (!field.value) field.value = fallback;
  }
  select(nights,"yot",duration==="fortnight" ? 14 : 7);
  select(months,"kk",Number(duration) || 1);
  select(size,"ala",60);
  for (const button of buttons) button.onclick = () => {
    holiday = button.dataset.stay === "loma";
    refresh();
  };
  for (const field of [nights,months,size]) field.onchange = () => refresh();
  const key = d => [d.id,month,nights.value].join("/");
  const rate = d => hotelRates[d.id]?.[month-1] ?? null;
  const offer = d => inputValue(offers.get(key(d)) ?? "");
  const total = d => {
    if (!holiday) return Number.isFinite(d.rent?.value) ? Math.round(d.rent.value*size.value)*months.value*100 : null;
    return offer(d) ?? (rate(d) === null ? null : rate(d)*nights.value);
  };
  const time = () => holiday ? nights.selectedOptions[0].textContent : months.value+" kk";
  function query() {
    return holiday ? {matka:"loma",yot:nights.value} : {matka:"pitka",kk:months.value,ala:size.value};
  }
  function update(destinations, currentMonth) {
    active = destinations;
    month = currentMonth;
    controls.hidden = false;
    buttons.forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.stay==="loma")===holiday)));
    nights.parentElement.hidden = !holiday;
    size.parentElement.hidden = months.parentElement.hidden = holiday;
    quotes.hidden = !holiday || !active.length;
    el("stay-holiday").hidden = !holiday;
    el("stay-long").hidden = holiday;
    el("comparison-weeks").hidden = !holiday;
    const id = active.map(key).join(",");
    if (holiday && id !== lastKey) {
      lastKey = id;
      el("quote-help").textContent = `Anna majoituksen kokonaishinta euroina (${time()}). Tyhjä kenttä käyttää tilastohintaa, jos se on saatavilla. Hinnat säilyvät vain tällä sivulla valitulle kuukaudelle ja kestolle.`;
      el("quote-inputs").replaceChildren(...active.map(d=>{
        const label = document.createElement("label");
        const field = document.createElement("input");
        label.textContent = d.name;
        field.inputMode = "decimal";
        field.autocomplete = "off";
        field.placeholder = rate(d) === null ? "Oma hinta" : euro(rate(d)*nights.value);
        field.value = offers.get(key(d)) ?? "";
        field.setAttribute("aria-describedby","quote-help quote-error");
        field.oninput = () => {
          offers.set(key(d),field.value);
          refresh(true);
        };
        label.append(field);
        return label;
      }));
    }
    if (holiday) {
      const fields = el("quote-inputs").querySelectorAll("input");
      let invalid = false;
      fields.forEach((f,i)=>{
        const error = Number.isNaN(offer(active[i]));
        f.setAttribute("aria-invalid",String(error));
        invalid ||= error;
      });
      el("quote-error").textContent = invalid ? "Anna hinta väliltä 0–999 999,99 ilman euromerkkiä." : "";
      const own = active.filter(d=>Number.isFinite(offer(d))).length;
      quotes.querySelector("summary").textContent = own ? `Omat majoitushinnat (${own})` : "Lisää omat majoitushinnat";
    }
  }

  function handoff(visible) {
    const hotels = el("stay-hotels"), winter = el("stay-winter");
    const pair = visible.slice(0,2);
    const ids = pair.map(d=>d.id).join(",");
    const winterPair = pair.length === 2 && (month<=3 || month>=10);
    const hotelPair = pair.length === 2 && pair.every(d=>hotelRates[d.id]);
    hotels.href = `/espanjan-halvimmat-lomakohteet/?kuukausi=${month}&yot=${nights.value}`+
      (hotelPair ? `&kohteet=${ids}#tarjoukset` : "#vertailu");
    hotels.textContent = hotelPair ? `Vertaa matkatarjouksia · ${pair[0].name} ja ${pair[1].name}` : "Vertaa 12 kohteen hotellihintoja";
    winter.href = "/talvehtiminen-espanjassa/"+(winterPair ?
      `?kuukausi=${month}&kk=${months.value}&ala=${size.value}&kohteet=${ids}` : "")+"#talvikohteet";
    winter.textContent = winterPair ? `Laske talven kulut · ${pair[0].name} ja ${pair[1].name}` : "Laske talven kulut (aloitus loka–maaliskuussa)";
  }

  function insight(lines, body) {
    const priced = active.filter(d=>Number.isFinite(total(d)));
    const full = priced.length === active.length;
    const scope = full ? `kaikki ${active.length} kohdetta` : `${priced.length}/${active.length} kohdetta`;
    const label = (holiday ? `Majoitus, ${time()}` : "Pitkäaikainen vuokra")+" · "+scope;
    const rates = priced.map(total);
    const min = Math.min(...rates), max = Math.max(...rates);
    const names = price => new Intl.ListFormat("fi").format(priced.filter(d=>total(d)===price).map(d=>d.name));
    const own = holiday && priced.some(d=>Number.isFinite(offer(d)));
    if (!priced.length) {
      lines.push([label,"Vertailukelpoisia hintoja ei ole. Tarkista omat majoitushinnat tai lisää ne yllä."]);
      return;
    }
    const unit = !holiday && +months.value===1 ? "/kk" : "";
    const context = holiday ? (own ? "Omat hinnat mukana" : "Huoneen tilastohinta") : `${size.value} m² · ${time()}`;
    let detail = min===max ? `${names(min)} ${euro(min)}${unit}.` :
      `${names(min)} ${euro(min)}${unit}, ${names(max)} ${euro(max)}${unit}. Ero ${euro(max-min)}.`;
    if (!full) detail += " Muiden kohteiden hinnat puuttuvat.";
    lines.push([label,context+" · "+detail]);
    if (max>min && (holiday || max-min >= 0.1*max)) {
      for (const cell of body.querySelectorAll('tr[data-metric="total"] td, tr[data-metric="rent"] td')) {
        const d = priced.find(place=>place.id===cell.dataset.destinationId);
        if (d && total(d)===min) cell.classList.add("stands-out");
      }
    }
  }

  const profile = (d,anchor) => d.profileUrl+"?kuukausi="+month+"#"+anchor;
  function rows(rentRows) {
    const price = {key:"total",icon:"home",type:"stay",short:time(),
      label: holiday ? `Majoitus · ${time()}` : `Vuokra · ${size.value} m² · ${time()}`,
      value:d=>Number.isFinite(total(d)) ? euro(total(d))+(holiday && offer(d)!==null ? " (oma)" : "") : "—"};
    const items = holiday ? [
      {key:"night",type:"stay",icon:"home",short:"Huoneyö",label:"Huoneyön keskihinta",value:d=>rate(d)===null?"—":euro(rate(d))},
      price,
      {key:"airport",type:"stay",icon:"home",short:"Kenttä",label:"Lentokenttä ja yhteydet",
       value:d=>airports[d.id].join(" / "),source:d=>routes[d.id]?"/artikkelit/"+routes[d.id][2]+"/":profile(d,"liikkuminen")},
      {key:"area",type:"stay",icon:"home",short:"Majoitus",label:"Majoitusalueet",value:()=>"Katso alueet",source:d=>profile(d,"majoitusalueet")},
      {key:"budget",type:"stay",icon:"home",short:"Budjetti",label:"Loman muut kulut",value:()=>"Laske kulut",source:d=>"/budjetti/?kohde="+d.id+"#budget-form"}
    ] : [...rentRows,...(+months.value>1?[price]:[]),
      {key:"daily",type:"stay",icon:"home",short:"Arki",label:"Liikkuminen ja palvelut",value:()=>"Katso opas",source:d=>profile(d,"liikkuminen")}];
    return items;
  }
  return {query,update,rows,handoff,insight,heading:()=>holiday ?
    `Hotellihuone · ${el("comparison-month").selectedOptions[0].textContent.toLowerCase()} ${month===12?2025:2026}` :
    "Pitkäaikainen vuokra · syyskuu 2026"};
}
