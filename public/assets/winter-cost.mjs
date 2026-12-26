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
  travel:"Matkat", insurance:"Vakuutus",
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
  let sources = "";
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
    two.checked = false;
    for (const name of Object.keys(names)) id("alt-" + name).value = "";
    sync();
  }
  form.addEventListener("input",sync);
  form.addEventListener("change",sync);
  form.addEventListener("reset", () => { sources = ""; setTimeout(sync,0); });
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
      if (!data || typeof data.two !== "boolean" || fields.some(f => typeof data[f.id] !== "string"
        || !/^(?:\d+(?:[.,]\d{1,2})?)?$/.test(data[f.id])
        || (f.options && ![...f.options].some(o => o.value === data[f.id])))) throw new Error();
      if (fields.some(f => f.value !== f.defaultValue && !f.options && filled(f)) && !confirm("Korvataanko lomakkeen luvut tallennetulla laskelmalla?")) return;
      sources = /^[ABC]{2}$/.test(data.sources ?? "") ? data.sources : "";
      two.checked = data.two;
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
    const partial = amounts.some(f => !filled(f));
    summary.replaceChildren();
    const title = node("h2",b ? "Kaksi talvisuunnitelmaa" : "Talven todellinen hinta");
    summary.append(title);
    if (b && sources) summary.append(node("p",`Alkuperäiset tarjoukset · A on asunto ${sources[0]}, B on asunto ${sources[1]}.`));
    if (partial) summary.append(node("p","Osittainen arvio. Tarkista tyhjät kulut ennen kuin vertaat hintoja."));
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
    row("Alussa tarvittava raha",p=>money(p.upfront));
    summary.append(table);
    if (compare) summary.append(node("p","Miinusmerkkinen ero tarkoittaa säästöä. Vertailu ei sisällä puskuria eikä vakuutta."));
    summary.append(node("p","Alussa tarvitset ensimmäisen kuukauden menot, kertakulut ja vakuuden. Arvio sisältää myös ilmoittamasi Suomen menot ensimmäiseltä kuukaudelta. Tarkista maksupäivät tarjouksesta."));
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
        const data = {two:two.checked,sources:two.checked ? sources : ""};
        for (const field of fields) data[field.id] = !two.checked && field.id.startsWith("alt-") ? "" : field.value.trim();
        localStorage.setItem(key,JSON.stringify(data));
        restore.hidden = false;
        status.textContent = "Tallennettu. Voit avata tai poistaa laskelman lomakkeen alusta.";
      } catch { status.textContent = fail; }
    };
    summary.append(save,print,status,node("small","Laskurin nollaus ei poista tallennettua budjettia. Jos muutkin käyttävät samaa selainprofiilia, älä tallenna lukuja tähän selaimeen."));
    id("budget-result").querySelector(".eyebrow").textContent = (b ? "A · " : "") + "Matkan erittely ilman Suomen menoja";
  }
  function trackOffers(offers) {
    const letters = offers.map(o => o.letter).join("");
    sources = /^[ABC]{2}$/.test(letters) ? letters : "";
  }
  return {sync, clearAlt, trackOffers, render, inputs:[fixed,saved,...overrides]};
}
