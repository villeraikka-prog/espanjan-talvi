import { hotelSearch } from "./hotel-search.mjs";
import { staySearch } from "./stay-search.mjs";
import { mountWinter } from "./winter-cost.mjs";
import { trips } from "./trip-data.mjs";
import { transferKey, validTransfer } from "./offers.mjs";

const MONTHLY_KEYS = new Set(["rent", "utilities", "internet", "food", "transport", "monthlyOther"]);
const ONE_OFF_KEYS = new Set(["travel", "insurance", "other"]);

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
      const stay = area && staySearch(area.id, "budjetti-" + area.id);
      const hotel = area && hotelSearch(area.id,"eo-bud-"+area.id);
      function link(href, label, commercial = false) {
        const a = document.createElement("a");
        a.href = href;
        a.target = "_blank";
        a.rel = commercial ? "sponsored noopener noreferrer" : "noopener";
        a.textContent = label + " ↗";
        links.append(a);
      }
      if (area) link("/kohteet/" + area.id + "/#majoitusalueet", area.name + " – vertaile alueita");
      if (hotel) link(hotel.href, "Mainoslinkki · Expedia · " + hotel.label, true);
      if (stay) link(stay.href, "Mainoslinkki · Interhome · " + stay.label, true);
      byId("stay-note").textContent = hotel && stay
        ? "Haut avautuvat uusiin välilehtiin. Valitse samat päivät ja sama määrä matkustajia. Vertaa koko jakson hintaa, myös loppusiivousta ja muita pakollisia maksuja."
        : hotel
        ? "Hotellihaku avautuu uuteen välilehteen. Vertaa ensimmäisiä öitä tai lyhyttä lomaa. Pyydä koko talvesta erillinen kuukausitarjous ennen laskemista."
        : "Pyydä kalustetusta asunnosta kirjallinen hinta koko ajalle. Tarkista erikseen lämmitys, loppusiivous ja vakuus.";
    }
    for (const d of [...trips].sort((a,b) => a.name.localeCompare(b.name, "fi"))) {
      city.add(new Option(d.name, d.id, d === place, d === place));
    }
    city.onchange = showLinks;
    showLinks();
    const prompt = byId("replace-sample");
    const winter = mountWinter(form,amounts);
    const demo = byId("winter-demo");
    demo.hidden = false;
    demo.onclick = () => {
      if ([...amounts, ...winter.inputs,deposit,limit].some(hasAmount) && !confirm("Korvataanko laskurin tiedot kolmen kuukauden esimerkillä?")) return;
      form.reset();
      winter.clearAlt();
      byId("home-fixed").value = "700";
      byId("home-saved").value = "600";
      applySample(byId("budget-example").closest("article"));
    };
    let pending;
    function applySample(card) {
      prompt.hidden = true;
      winter.trackOffers([]);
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
    function showOffer(totals, monthly, oneOff) {
      const current = monthly.rent;
      finder.hidden = false;
      price.value = "";
      price.setCustomValidity("");
      difference.textContent = "";
      const compare = byId("winter-two").checked;
      byId("stay-term").textContent = (compare ? "Vaihtoehto A · " : "") + totals.months + " kk · " +
        (hasAmount(rent) ? "Vuokra nyt " + money.format(current) + "/kk" : "Vuokra puuttuu");
      price.oninput = () => {
        validateAmount(price);
        difference.textContent = "";
        if (!price.validity.valid) return;
        const next = calculateBudget({
          months: totals.months, travellers: totals.travellers, contingencyPercent: totals.contingencyPercent,
          monthly: { ...monthly, rent: readValue(price) }, oneOff
        }).total;
        const delta = Math.round(next*100) - Math.round(totals.total*100);
        difference.textContent = "Matka ilman Suomen menoja " + money.format(next) +
          (delta ? " eli " + money.format(Math.abs(delta)/100) + (delta < 0 ? " vähemmän." : " enemmän.") : ". Hinta pysyy samana.") +
          (compare && !hasAmount(byId("alt-rent")) ? " Myös B käyttää tätä vuokraa." : "");
      };
    }
    finder.onsubmit = event => {
      event.preventDefault();
      rent.value = price.value.trim();
      rent.dispatchEvent(new Event("input", { bubbles:true }));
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
      const missing = amounts.filter(input => !hasAmount(input));
      if (missing.length === amounts.length) {
        error.textContent = "Anna ainakin yksi kulu ennen laskemista.";
        error.hidden = false;
        amounts[0].focus();
        return;
      }
      coverage.textContent = missing.length
        ? `Osittainen arvio. Täytettyjä kulukenttiä ${amounts.length - missing.length}/${amounts.length}. Tyhjät kentät eivät kasvata summaa.`
        : "Kaikki kuluerät on täytetty.";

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
        byId("budget-result").querySelector("h2").textContent = hasAmount(rent) ? "Matkabudjetin erittely" : "Kulut ilman vuokraa";
        winter.render();
        showOffer(totals, monthly, oneOff);
        result.hidden = false;
        result.focus();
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
      notice.textContent = "";
      [...amounts,limit,deposit,...winter.inputs].forEach(input => input.setCustomValidity(""));
      prompt.hidden = true;
      result.hidden = true;
      error.hidden = true;
    });
    if (calculate) calculate.disabled = false;
  }
}
