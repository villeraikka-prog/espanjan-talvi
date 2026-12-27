import { paymentTable } from "./winter-pay.mjs";
import { validPair, sourceText } from "./winter-handoff.mjs";
import { trips } from "./trip-data.mjs";
// Amounts are cents. A refundable deposit ties up cash but is not an expense.
const divide = (amount,n) => Math.sign(amount) * Math.round(Math.abs(amount) / n);
export function winterCost({months, people, monthly, once, deposit, fixed, saved, rate}) {
  if (![months, people, monthly, once, deposit, fixed, saved, rate].every(n => Number.isSafeInteger(n) && n >= 0)
    || months < 1 || months > 6 || ![1,2].includes(people) || rate > 50) throw new RangeError("Invalid budget");
  const trip = monthly * months + once;
  const home = fixed * months;
  const normal = (fixed + saved) * months;
  const extra = trip - saved * months;
  const reserve = Math.round(trip * rate / 100);
  return {months, people, monthly, once, trip, home, normal, extra, reserve, deposit,
    total: trip + home, budget: trip + home + reserve, upfront: monthly + once + deposit + fixed,
    perPerson: divide(extra,people)};
}

const fmt = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:0,maximumFractionDigits:2});
const money = n => fmt.format(n / 100);
const id = key => document.getElementById(key);
const filled = field => field.value.trim() !== "";
const cents = field => Math.round(Number(field.value.trim().replace(",", ".")) * 100);
const key = "espanjaopas.winter.v1";
const names = {
  "stay-months":"Kesto", rent:"Vuokra / kk", utilities:"Sähkö, vesi ja lämmitys / kk",
  internet:"Internet ja puhelin / kk", deposit:"Palautettava vakuus", "oneoff-other":"Muut kertakulut",
  food:"Ruoka ja ostokset / kk", transport:"Liikkuminen / kk", "monthly-other":"Muut menot / kk",
  travel:"Matkat", airport:"Kenttäkyydit meno–paluu", insurance:"Vakuutus",
};
function node(tag, text, cls) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (cls) el.className = cls;
  return el;
}

export function mountWinter(form, amounts) {
  const two = id("winter-two"), box = id("winter-fields"), summary = id("winter-summary");
  const fixed = id("home-fixed"), saved = id("home-saved");
  let sources = "", pair = null;
  const context=id("winter-context");
  const town=i=>trips.find(t=>t.id===pair.pair[i].id).name;
  function setPair(data){
    pair=validPair(data)?data:null;
    context.replaceChildren();
    context.hidden=!pair;
    if(pair)context.append(node("strong","Talvikohteiden vertailusta"),node("p",sourceText(pair)),
      node("p","Tarkista matkustajamäärä ja lisää koko seurueen kulut. Muokkaa A:n lukuja alla ja B:n lukuja lomakkeen lopussa."+
        (["local","airport"].some(k=>pair.pair[0][k]!==null&&pair.pair[1][k]===null)?
          " Jos annoit matkakulun vain A:lle, merkitsimme B:lle 0 €. Tarkista hinta ennen vertailua.":"")));
  }
  const overrides = [];
  for (const [name, title] of Object.entries(names)) {
    const label = node("label",title);
    const field = name === "stay-months" ? id(name).cloneNode(true) : document.createElement("input");
    field.id = "alt-" + name;
    label.htmlFor = field.id;
    field.setAttribute("aria-label","B · " + title + (name === "stay-months" ? "" : " euroina"));
    if (name === "stay-months") {
      field.querySelector("[selected]")?.removeAttribute("selected");
      field.prepend(new Option("Sama kuin A", "", true, true));
    } else {
      field.type = "text";
      field.inputMode = "decimal";
      overrides.push(field);
    }
    label.append(field);
    box.querySelector(".winter-grid").append(label);
  }
  two.closest(".winter-alt").hidden = false;
  function sync() {
    box.hidden = !two.checked;
    for (const field of overrides) {
      field.disabled = !two.checked;
      const base = id(field.id.slice(4));
      field.placeholder = filled(base) ? "A · " + base.value + " €" : "Sama kuin A";
    }
    id("alt-stay-months").options[0].text = "Sama kuin A · " + id("stay-months").value + " kk";
  }
  function clearAlt() {
    sources = "";
    setPair(null);
    two.checked = false;
    for (const name of Object.keys(names)) id("alt-" + name).value = "";
    sync();
  }
  form.addEventListener("input",sync);
  form.addEventListener("change",sync);
  form.addEventListener("reset", () => { sources = ""; setPair(null); setTimeout(sync,0); });
  sync();

  const fields = [...form.querySelectorAll("input,select")].filter(f => f.id && f !== two);
  const restore = form.querySelector(".winter-restore");
  const feedback = id("winter-feedback");
  const fail = "Selaimen tallennustila ei ole käytettävissä. Voit silti laskea ja tulostaa.";
  try { restore.hidden = !localStorage.getItem(key); } catch { /* Optional storage. */ }
  id("winter-delete").onclick = () => {
    try {
      localStorage.removeItem(key);
      restore.hidden = true;
      feedback.textContent = "Tallennus poistettu. Lomakkeella näkyvät luvut säilyvät nollaukseen asti.";
    } catch { feedback.textContent = fail; }
  };
  id("winter-load").onclick = () => {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      // Older local plans included transfers in other charges.
      if(data && typeof data==="object"){
        data.airport ??= "";
        data["alt-airport"] ??= "";
      }
      if (!data || typeof data.two !== "boolean" || fields.some(f => typeof data[f.id] !== "string"
        || !/^(?:\d+(?:[.,]\d{1,2})?)?$/.test(data[f.id])
        || (f.options && ![...f.options].some(o => o.value === data[f.id])))) throw new Error();
      if (fields.some(f => f.value !== f.defaultValue && !f.options && filled(f)) && !confirm("Korvataanko lomakkeen luvut tallennetulla laskelmalla?")) return;
      sources = /^[ABC]{2}$/.test(data.sources ?? "") ? data.sources : "";
      two.checked = data.two;
      setPair(data.origin);
      if(pair){
        id("stay-city").value=pair.pair[0].id;
        id("stay-city").dispatchEvent(new Event("change"));
      }
      for (const field of fields) {
        field.value = data[field.id];
        field.setCustomValidity("");
      }
      sync();
      feedback.textContent = "Avasit tallennetun laskelman.";
      form.requestSubmit();
    } catch { feedback.textContent = "Tallennuksen avaaminen ei onnistunut. Voit poistaa sen ja tehdä uuden laskelman."; }
  };

  function render() {
    sync();
    const plans = (two.checked ? [false,true] : [false]).map(alt => {
      const field = name => alt && filled(id("alt-" + name)) ? id("alt-" + name) : id(name);
      const sum = type => amounts.filter(f => f.dataset.costType === type).reduce((n,f) => n + cents(field(f.id)),0);
      return winterCost({months:Number(field("stay-months").value), people:Number(id("travellers").value),
        monthly:sum("monthly"), once:sum("one-off"), deposit:cents(field("deposit")),
        fixed:cents(fixed), saved:cents(saved), rate:Number(id("contingency").value)});
    });
    const [a,b] = plans;
    const home = filled(fixed), compare = filled(saved);
    const partial = amounts.some(f => f.id!=="airport"&&!filled(f));
    const labels=plans.map((p,i)=>(b?(i?"B":"A"):"Talvi")+(pair?" · "+town(i):""));
    summary.replaceChildren();
    const title = node("h2",b ? "Kaksi talvisuunnitelmaa" : "Talven todellinen hinta");
    summary.append(title);
    if(pair){
      summary.append(node("p",labels.join("  /  "),"winter-towns"));
      const indexNames=plans.flatMap((p,i)=>{
        const source=pair.pair[i];
        const field=i&&filled(id("alt-rent"))?id("alt-rent"):id("rent");
        return !source.custom && cents(field)===source.rent ? [town(i)] : [];
      });
      if(indexNames.length)summary.append(node("p",indexNames.join(" ja ")+" · Vuokra perustuu pitkäaikaisten asuntojen ilmoitusindeksiin (9/2026). Tarkista kalustetun talviasunnon hinta omalle ajallesi."));
    }
    if (b && sources) summary.append(node("p",`Alkuperäiset tarjoukset · A on asunto ${sources[0]}, B on asunto ${sources[1]}.`));
    if(partial){
      const missing=amounts.filter(f=>f.id!=="airport"&&!filled(f));
      const warning=node("div","","winter-missing");
      warning.append(node("strong",(b?"A · ":"")+"Osittainen arvio · täydennä puuttuvat kulut"));
      for(const field of missing){
        const link=node("a",names[field.id].split(" /")[0]);
        link.href="#"+field.id;
        warning.append(link);
      }
      summary.append(warning);
    }
    if (compare && !home) summary.append(node("p","Suomessa jatkuvat kulut puuttuvat. Lisää ne, jotta näet koko rahantarpeen."));
    if (!compare) summary.append(node("p","Näet eron Suomeen, kun täytät kotona säästyvät menot. Jos säästöä ei tule, merkitse 0."));
    if (b && (compare || a.months === b.months)) {
      const diff = compare ? a.extra - b.extra : a.trip - b.trip;
      const basis = partial ? "Täytetyillä tiedoilla" : compare ? "Suunnitelmien ero" : "Matkakulujen ero";
      summary.append(node("p",basis + " · " + (diff === 0 ? "Sama hinta" :
        `${diff > 0 ? "B" : "A"} on ${money(Math.abs(diff))} edullisempi.`), "winter-verdict"));
    }
    if (b && a.months !== b.months) summary.append(node("p",compare ?
      "Lyhyemmän matkan jälkeen loppuaika kuluu kotona tavalliseen hintaan. Vertaa lisähintoja." :
      "Matkat ovat eripituisia. Täytä kotona säästyvät menot, niin voit verrata niitä samalta ajalta."));
    const table = node("div","","winter-ledger");
    table.classList.toggle("two",!!b);
    function row(label, value, cls) {
      const line = node("div","",cls);
      line.append(node("span",label));
      plans.forEach((plan,i) => {
        const cell = node("strong",value(plan,i));
        if (b) cell.prepend(node("small",i ? "B " : "A "));
        line.append(cell);
      });
      table.append(line);
    }
    row(a.people === 2 ? "Kahdestaan" : "Yksin", p => p.months + " kk","winter-head");
    row("Kuukausikulut Espanjassa",p=>money(p.monthly));
    row("Kertakulut",p=>money(p.once));
    row("Matkan kulut",p=>money(p.trip));
    if (home) {
      row("Suomessa jatkuvat menot",p=>money(p.home));
      row("Menot yhteensä",p=>money(p.total));
      if (compare) row("Kotona yhtä pitkään",p=>money(p.normal));
    }
    if (compare) {
      row("Ero kotona asumiseen",p=>money(p.extra),"winter-delta");
      row("Ero kuukaudessa",p=>money(divide(p.extra,p.months)));
      if (a.people === 2) row("Ero henkilöä kohti",p=>money(p.perPerson));
    }
    row("Puskuri matkan kuluihin",p=>money(p.reserve));
    row(home ? "Budjetti Suomen menoineen" : "Matkabudjetti",p=>money(p.budget),"winter-head");
    row("Palautettava vakuus",p=>money(p.deposit));

    summary.append(table);
    if (compare) summary.append(node("p","Miinusmerkkinen ero tarkoittaa säästöä. Vertailu ei sisällä puskuria eikä vakuutta."));
    const rents=plans.map((_,i)=>cents(i&&filled(id("alt-rent"))?id("alt-rent"):id("rent")));
    summary.append(paymentTable(plans,rents,labels,home,money));
    const sensitivity = node("div","","winter-shift");
    sensitivity.append(node("h3","Entä jos sähkö tai vuokra kallistuu?"));
    const output = node("p","");
    output.setAttribute("role","status");
    for (const increment of [25,50,100]) {
      const button = node("button","+" + increment + " €/kk");
      button.type = "button";
      button.onclick = () => {
        for (const other of sensitivity.querySelectorAll("button")) other.setAttribute("aria-pressed",String(other === button));
        output.textContent = "Budjetti kasvaisi puskurin kanssa " + plans.map((p,i) =>
          (b ? (i ? "B: " : "A: ") : "") + money(increment*p.months*(100+Number(id("contingency").value)))).join(" · ") + ".";
      };
      sensitivity.append(button);
      if (increment === 50) button.click();
    }
    sensitivity.append(output);
    summary.append(sensitivity);
    const save = node("button","Tallenna tähän selaimeen");
    const print = node("button","Tulosta yhteenveto");
    const status = node("p","");
    status.setAttribute("role","status");
    print.type = save.type = "button";
    print.onclick = () => window.print();
    save.onclick = () => {
      try {
        if (localStorage.getItem(key) && !confirm("Korvataanko aiempi tallennus?")) return;
        const data = {two:two.checked,sources:two.checked ? sources : "",origin:pair};
        for (const field of fields) data[field.id] = !two.checked && field.id.startsWith("alt-") ? "" : field.value.trim();
        localStorage.setItem(key,JSON.stringify(data));
        restore.hidden = false;
        status.textContent = "Tallennettu. Voit avata tai poistaa laskelman lomakkeen alusta.";
      } catch { status.textContent = fail; }
    };
    summary.append(save,print,status,node("small","Laskurin nollaus ei poista tallennettua budjettia. Jos muutkin käyttävät samaa selainprofiilia, älä tallenna lukuja tähän selaimeen."));
    id("budget-result").querySelector(".winter-detail summary").textContent = (b ? "A · " : "") + "Matkan erittely ilman Suomen menoja";
    return {plans,rents,labels,origin:pair};
  }
  function trackOffers(offers) {
    const letters = offers.map(o => o.letter).join("");
    sources = /^[ABC]{2}$/.test(letters) ? letters : "";
  }
  return {sync, clearAlt, setPair, trackOffers, render, inputs:[fixed,saved,...overrides]};
}
