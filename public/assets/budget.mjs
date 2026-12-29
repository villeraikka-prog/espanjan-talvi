import { budgetOffers } from "./budget-offers.mjs";
import { mountQuick } from "./winter-quick.mjs";
import { receivePair } from "./winter-handoff.mjs";
import { mountWinter } from "./winter-cost.mjs";
import { trips } from "./trip-data.mjs";
import { transferKey, validTransfer } from "./offers.mjs";

const MONTHLY_KEYS = new Set(["rent", "utilities", "internet", "food", "transport", "monthlyOther"]);
const ONE_OFF_KEYS = new Set(["travel", "insurance", "airport", "other"]);

function validCostMap(values, label) {
  if (!values || typeof values !== "object" || Array.isArray(values)) {
    throw new TypeError(`${label} must be an object of costs.`);
  }
  for (const [key, rawValue] of Object.entries(values)) {
    const value = Number(rawValue);
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError(`${label}.${key} must be a finite, non-negative number.`);
    }
  }
}

function sumCosts(values) {
  return Object.values(values).reduce((sum, value) => sum + Number(value), 0);
}

export function calculateBudget({ months, travellers = 1, monthly = {}, oneOff = {}, contingencyPercent = 0 }) {
  const period = Number(months);
  const people = Number(travellers);
  const bufferRate = Number(contingencyPercent);

  if (!Number.isInteger(period) || period < 1 || period > 6) {
    throw new RangeError("Stay length must be a whole number from 1 to 6 months.");
  }
  if (people !== 1 && people !== 2) {
    throw new RangeError("Traveller count must be one or two.");
  }
  if (!Number.isFinite(bufferRate) || bufferRate < 0 || bufferRate > 50) {
    throw new RangeError("Contingency must be between 0 and 50 percent.");
  }
  validCostMap(monthly, "monthly");
  validCostMap(oneOff, "oneOff");

  const monthlyTotal = sumCosts(monthly);
  const oneOffTotal = sumCosts(oneOff);
  const baseTotal = monthlyTotal * period + oneOffTotal;
  const contingencyTotal = baseTotal * (bufferRate / 100);
  const total = baseTotal + contingencyTotal;

  return {
    months: period,
    travellers: people,
    monthlyTotal,
    oneOffTotal,
    contingencyPercent: bufferRate,
    contingencyTotal,
    baseTotal,
    total,
    averageMonthly: total / period,
    perTraveller: total / people,
  };
}

export function planRent(totals, rent, deposit, limit) {
  validCostMap({ rent, deposit, limit }, "plan");
  const factor = 100 + totals.contingencyPercent;
  const upfront = totals.monthlyTotal + totals.oneOffTotal + deposit;
  const extra = totals.months * factor;
  // Work in cents before dividing so a whole-cent ceiling stays affordable.
  const available = Math.round(limit * 100) * totals.months * 100;
  const other = Math.round((totals.baseTotal - rent * totals.months) * 100);
  const ceiling = Math.floor((available - other * factor) / (totals.months * factor)) / 100;
  const balance = (Math.round(limit * 100) * totals.months - Math.round(totals.total * 100)) / 100;
  return { upfront, extra, ceiling, balance };
}

if (typeof document !== "undefined") {
  const form = document.querySelector("#budget-form");
  const result = document.querySelector("#budget-result");
  const error = document.querySelector("#budget-error");

  if (form && result && error) {
    const calculate = form.querySelector('button[type="submit"]');
    const money = new Intl.NumberFormat("fi-FI", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
    const readValue = input => Number(input.value.trim().replace(",", "."));
    const write = (selector, amount) => {
      const element = document.querySelector(selector);
      if (element) element.textContent = money.format(amount);
    };

    const amounts = [...form.querySelectorAll("[data-cost-key]")];
    const notice = document.getElementById("budget-notice");
    const coverage = document.getElementById("budget-coverage");
    const byId = id => document.getElementById(id);
    const limit = byId("limit"), deposit = byId("deposit"), rent = byId("rent");
    const selected = new URLSearchParams(location.search).get("kohde");
    const place = trips.find(d=>d.id===selected);
    if (place) {
      const note = byId("budget-place");
      note.hidden = false;
      const back = document.createElement("a");
      back.href = "/kohteet/"+place.id+"/";
      back.textContent = place.name;
      note.append(back, ` · Pitkäaikaisten vuokrien pyyntihinta alueella ${place.rentArea} oli ${money.format(place.rent)}/m² kuukaudessa (9/2026). Käytä kalustetun talviasunnon laskelmassa saamaasi tarjousta.`);
      if (location.hash==="#budget-form") form.scrollIntoView();
    }
    const finder = byId("majoitushaku");
    const city = byId("stay-city"), price = byId("stay-price");
    const difference = byId("stay-difference");
    function showLinks() {
      const area = trips.find(d => d.id === city.value);
      const links = byId("stay-links");
      links.replaceChildren();
      const offers = area ? budgetOffers(area.id,"budjetti") : [];
      function link(href, label, commercial = false) {
        const a = document.createElement("a");
        a.href = href;
        a.target = "_blank";
        a.rel = commercial ? "sponsored noopener noreferrer" : "noopener";
        a.textContent = label + " ↗";
        links.append(a);
      }
      if (area) link("/kohteet/" + area.id + "/#majoitusalueet", area.name + " – vertaile alueita");
      for (const {href,partner,label} of offers) link(href, "Mainoslinkki · " + partner + " · " + label, true);
      byId("stay-note").textContent = offers.length === 2
        ? "Tarkista loma-asunnon saatavuus koko ajalle ja pyydä hinta siivouksineen. Jos käyt katsomassa asuntoa, voit etsiä hotellin ensimmäisiksi öiksi. Haut avautuvat uuteen välilehteen."
        : offers.length
        ? "Hotellihaku avautuu uuteen välilehteen. Vertaa ensimmäisiä öitä tai lyhyttä lomaa. Pyydä koko talvesta erillinen kuukausitarjous ennen laskemista."
        : "Pyydä kalustetusta asunnosta kirjallinen hinta koko ajalle. Tarkista erikseen lämmitys, loppusiivous ja vakuus.";
    }
    for (const d of [...trips].sort((a,b) => a.name.localeCompare(b.name, "fi"))) {
      city.add(new Option(d.name, d.id, d === place, d === place));
    }
    city.onchange = () => {
      const hadQuote = price.value.trim() !== "";
      price.value = "";
      price.setCustomValidity("");
      difference.textContent = hadQuote ? "Kohde vaihtui. Syötä uuden kohteen kuukausivuokra. Laskelman vuokra säilyy, kunnes päivität sen." : "";
      showLinks();
    };
    showLinks();
    const prompt = byId("replace-sample");
    const winter = mountWinter(form,amounts);
    const replacing=()=>[...amounts,...winter.inputs,deposit,limit].some(hasAmount)||byId("winter-two").checked||byId("contingency").value!=="0";
    const setEuro=(name,value)=>byId(name).value=value===null?"":String(value/100).replace(".",",");
    mountQuick(({values,cost})=>{
      if(replacing()&&!confirm("Korvataanko laskurin tiedot pika-arvion luvuilla? Tallennettu laskelma säilyy."))return;
      form.reset();
      winter.clearAlt();
      byId("stay-months").value=String(cost.months);
      byId("travellers").value=String(cost.people);
      for(const [name,value] of Object.entries(values))setEuro(name,value);
      byId("airport").value="0";
      winter.sync();
      form.requestSubmit();
    });
    receivePair(data=>{
      if(replacing()&&!confirm("Aloitetaanko uusi laskelma kahdelle talvikohteelle? Tallennettu laskelma säilyy."))return false;
      form.reset();
      winter.clearAlt();
      byId("winter-two").checked=true;
      byId("stay-months").value=String(data.months);
      data.pair.forEach((p,i)=>{
        const prefix=i?"alt-":"";
        setEuro(prefix+"rent",p.rent);
        for(const [name,k] of [["transport","local"],["airport","airport"]]){
          const value=p[k]===null&&i===1&&data.pair[0][k]!==null?0:p[k];
          setEuro(prefix+name,value);
        }
      });
      winter.setPair(data);
      city.value=data.pair[0].id;
      showLinks();
      winter.sync();
      return true;
    });
    let pending;
    function applySample(card) {
      prompt.hidden = true;
      winter.trackOffers([]);
      winter.setPair(null);
      byId("airport").value="0";
      byId("stay-months").value = card.dataset.months;
      byId("travellers").value = card.dataset.people;
      for (const row of card.querySelectorAll("[data-field]")) {
        byId(row.dataset.field).value = row.textContent.replace(/[^0-9,]/g,"");
      }
      byId("contingency").value = "0";
      winter.sync();
      invalidate();
      form.requestSubmit();
    }
    for (const card of document.querySelectorAll(".budget-samples article")) {
      const button = card.querySelector("button");
      button.hidden = false;
      button.addEventListener("click",()=>{
        if (!amounts.some(hasAmount) && byId("contingency").value==="0") return applySample(card);
        pending = card;
        prompt.querySelector("p").textContent = card.querySelector("h3").textContent + " – korvataanko kulut, kesto, matkustajamäärä ja puskuri? Budjettiraja, vakuus, Suomen menot ja B:n omat luvut säilyvät.";
        prompt.hidden = false;
        prompt.querySelector("button").focus();
      });
    }
    prompt.querySelector("button").onclick = ()=>applySample(pending);
    prompt.querySelector("button:last-child").onclick = ()=>{
      prompt.hidden = true;
      pending.querySelector("button").focus();
    };
    function hasAmount(input) { return input.value.trim() !== ""; }
    const validateAmount = input => {
      const valid = !hasAmount(input) || (/^[0-9]+(?:[.,][0-9]{1,2})?$/.test(input.value.trim()) && readValue(input) <= 10000000);
      input.setCustomValidity(valid ? "" : "Anna summa väliltä 0–10 000 000 € enintään kahden desimaalin tarkkuudella. Esimerkiksi 850,50.");
    };
    const stayPlan=byId("stay-plan");
    function showOffer({plans,rents,labels,origin}) {
      finder.hidden=false;
      const previous=stayPlan.value;
      stayPlan.replaceChildren(...labels.map((label,i)=>new Option(label,String(i))));
      stayPlan.value=plans[previous]?previous:"0";
      stayPlan.closest("div").hidden=plans.length===1;
      function choose(){
        price.value="";
        price.setCustomValidity("");
        difference.textContent="";
        const i=Number(stayPlan.value);
        const plan=plans[i];
        if(origin){
          city.value=origin.pair[i].id;
          showLinks();
        }
        const provided=i===1&&hasAmount(byId("alt-rent"))||hasAmount(rent);
        byId("stay-term").textContent=labels[i]+" · "+plan.months+" kk · "+
          (provided?"Vuokra nyt "+money.format(rents[i]/100)+"/kk":"Vuokra puuttuu");
        price.oninput=()=>{
          validateAmount(price);
          difference.textContent="";
          if(!hasAmount(price)||!price.validity.valid)return;
          const trip=plan.trip+(Math.round(readValue(price)*100)-rents[i])*plan.months;
          const next=trip+Math.round(trip*readValue(byId("contingency"))/100);
          const delta=next-plan.trip-plan.reserve;
          difference.textContent="Matka puskureineen ilman Suomen menoja "+money.format(next/100)+
            (delta?" eli "+money.format(Math.abs(delta)/100)+(delta<0?" vähemmän.":" enemmän."):". Hinta pysyy samana.")+
            (plans.length===2&&!i&&!hasAmount(byId("alt-rent"))?" Myös B käyttää tätä vuokraa.":"");
        };
      }
      stayPlan.onchange=choose;
      choose();
    }
    finder.onsubmit=event=>{
      event.preventDefault();
      const field=stayPlan.value==="1"?byId("alt-rent"):rent;
      field.value=price.value.trim();
      field.dispatchEvent(new Event("input",{bubbles:true}));
      form.requestSubmit();
    };
    function invalidate(event) {
      finder.hidden = true;
      if (event?.target) event.target.setCustomValidity?.("");
      if (!result.hidden) notice.textContent = "Luvut muuttuivat. Laske budjetti uudelleen.";
      result.hidden = true;
      error.hidden = true;
      prompt.hidden = true;
    }
    form.addEventListener("input", invalidate);
    form.addEventListener("change", invalidate);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      finder.hidden = true;
      result.hidden = true;
      error.hidden = true;
      notice.textContent = "";
      [...amounts,limit,deposit,...winter.inputs].forEach(validateAmount);
      if (!form.reportValidity()) return;
      const requiredCosts=amounts.filter(f=>f.id!=="airport");
      const missing = requiredCosts.filter(input=>!hasAmount(input));
      if (!amounts.some(hasAmount)) {
        error.textContent = "Anna ainakin yksi kulu ennen laskemista.";
        error.hidden = false;
        amounts[0].focus();
        return;
      }
      coverage.textContent = missing.length
        ? `Osittainen arvio. Täytettyjä kulukenttiä ${requiredCosts.length - missing.length}/${requiredCosts.length}. Tyhjät kentät eivät kasvata summaa.`
        : "Kaikki peruskulut on täytetty. Tarkista myös kenttäkyydit.";

      const monthly = {};
      const oneOff = {};
      for (const input of form.querySelectorAll("[data-cost-type][data-cost-key]")) {
        const key = input.dataset.costKey;
        const amount = readValue(input);
        if (input.dataset.costType === "monthly" && MONTHLY_KEYS.has(key)) monthly[key] = amount;
        if (input.dataset.costType === "one-off" && ONE_OFF_KEYS.has(key)) oneOff[key] = amount;
      }

      try {
        const totals = calculateBudget({
          months: Number(form.elements.namedItem("stay-months").value),
          travellers: Number(form.elements.namedItem("travellers").value),
          monthly,
          oneOff,
          contingencyPercent: readValue(form.elements.namedItem("contingency")),
        });
        write("#monthly-result", totals.monthlyTotal);
        write("#oneoff-result", totals.oneOffTotal);
        write("#contingency-result", totals.contingencyTotal);
        write("#total-result", totals.total);
        write("#average-result", totals.averageMonthly);
        write("#per-traveller-result", totals.perTraveller);
        const plan = planRent(totals, monthly.rent, readValue(deposit), readValue(limit));
        byId("rent-plan").hidden = !hasAmount(limit);
        byId("rent-plan").querySelector("h3").textContent=(byId("winter-two").checked?"A · ":"")+"Paljonko vuokraan jää?";
        byId("rent-room").textContent = plan.ceiling < 0
          ? "Muut kulut ylittävät budjetin jo ilman vuokraa."
          : `Vuokraan jää enintään ${money.format(plan.ceiling)}/kk.`;
        byId("rent-gap").textContent = !hasAmount(rent)
          ? "Vuokra puuttuu. Alla olevat summat on laskettu ilman vuokraa."
          : plan.balance < 0 ? `Ylität koko matkan budjetin ${money.format(-plan.balance)}.`
          : `Koko matkan budjetista jää käyttämättä ${money.format(plan.balance)}.`;
        byId("start-cash").textContent = money.format(plan.upfront) +
          " sisältää ensimmäisen kuukauden menot, kaikki kertakulut ja vakuuden (" + money.format(readValue(deposit)) +
          "). Puskuri ei sisälly summaan. Tarkista maksuaikataulu sopimuksesta.";
        byId("rent-change").textContent = `Jos vuokra nousee 100 €/kk, koko matkan budjetti kasvaa puskurin kanssa ${money.format(plan.extra)}.`;
        result.querySelector(".winter-detail h2").textContent = hasAmount(rent) ? "Matkabudjetin erittely" : "Kulut ilman vuokraa";
        showOffer(winter.render());
        result.hidden = false;
        result.focus({preventScroll:true});
        result.scrollIntoView({block:"start"});
      } catch {
        error.textContent = "Tarkista syöttämäsi luvut.";
        error.hidden = false;
      }
    });

    const transfer = document.getElementById("vuokratarjous");
    if (location.hash === "#vuokratarjous" && transfer) {
      let offer;
      try {
        const raw = sessionStorage.getItem(transferKey);
        sessionStorage.removeItem(transferKey);
        offer = JSON.parse(raw);
      } catch {
        // Storage can be blocked even in the current tab.
      }
      const info = document.getElementById("transfer-info");
      const accept = document.getElementById("transfer-accept");
      const cancel = document.getElementById("transfer-cancel");
      const close = () => {
        transfer.hidden = true;
        history.replaceState(history.state, "", location.pathname + location.search + "#budget-form");
      };
      cancel.addEventListener("click", () => {
        close();
        document.getElementById("stay-months").focus();
      });
      if (Array.isArray(offer) && offer.length === 2 && offer.every(validTransfer) && offer[0].months === offer[1].months) {
        info.textContent = offer.map((o,i) => `${i ? "B" : "A"} · asunto ${["A","B","C"].includes(o.letter) ? o.letter : i+1}, ${money.format((o.rent+o.utilities+o.internet)/100)}/kk, kertamaksut ${money.format(o.once/100)}, vakuus ${money.format((o.deposit ?? 0)/100)}.`).join(" ") +
          ` Kesto ${offer[0].months} kk. Tarjoukset korvaavat asumiskulut, vakuudet ja muut kertakulut. Täytä yhteiset menot kerran.`;
        accept.textContent = "Käytä molempia tarjouksia";
        accept.onclick = () => {
          winter.clearAlt();
          winter.trackOffers(offer);
          byId("winter-two").checked = true;
          byId("stay-months").value = String(offer[0].months);
          offer.forEach((o,i) => {
            for (const [name,n] of Object.entries({rent:o.rent,utilities:o.utilities,internet:o.internet,deposit:o.deposit ?? 0,"oneoff-other":o.once})) {
              byId((i ? "alt-" : "") + name).value = String(n/100).replace(".",",");
            }
          });
          close();
          winter.sync();
          invalidate();
          form.requestSubmit();
        };
      } else if (validTransfer(offer)) {
        const { months, rent, utilities, internet, once } = offer;
        info.textContent = `${months} kk · asuminen ${money.format((rent + utilities + internet) / 100)}/kk ja kertakulut ${money.format(once / 100)}. Vakuus ${money.format((offer.deposit ?? 0)/100)} siirtyy erikseen ja korvaa aiemman vakuuden. Tarjous korvaa keston, vuokran, sähkön, veden ja lämmityksen, internetin ja puhelimen sekä muut kertakulut. Muut kentät säilyvät.`;
        accept.addEventListener("click", () => {
          form.elements.namedItem("stay-months").value = String(months);
          for (const [id, value] of Object.entries({ rent, utilities, internet, deposit: offer.deposit ?? 0, "oneoff-other": once })) {
            form.elements.namedItem(id).value = String(value / 100).replace(".", ",");
          }
          close();
          invalidate();
          form.requestSubmit();
          if (!result.hidden) result.focus();
        }, { once: true });
      } else {
        info.textContent = "Tarjousta ei löytynyt. Voit siirtää sen uudelleen vuokratarjousten vertailusta tai täyttää kulut käsin.";
        accept.hidden = true;
      }
      transfer.hidden = false;
      transfer.focus();
    }

    form.addEventListener("reset", () => {
      finder.hidden = true;
      finder.reset();
      showLinks();
      result.querySelector(".winter-detail").open=false;
      notice.textContent = "";
      [...amounts,limit,deposit,...winter.inputs].forEach(input => input.setCustomValidity(""));
      prompt.hidden = true;
      result.hidden = true;
      error.hidden = true;
    });
    if (calculate) calculate.disabled = false;

  }
}
