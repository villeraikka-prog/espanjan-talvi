export const transferKey = "espanjaopas.rent.v1";
const fields = ["rent", "utilities", "internet", "cleaning", "fees", "deposit"];
const euros = new Intl.NumberFormat("fi-FI", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });
const money = cents => euros.format(cents / 100);

function cents(text) {
  const match = /^([0-9]+)(?:[,.]([0-9]{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const amount = Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  return amount <= 100000000 ? amount : null;
}

export function quote(values, months) {
  if (!Number.isInteger(months) || months < 1 || months > 6) throw new RangeError("Invalid stay length");
  const parsed = fields.map(key => values[key]?.trim() ? cents(values[key]) : undefined);
  const missing = fields.filter((_, i) => parsed[i] === undefined);
  const invalid = fields.filter((_, i) => parsed[i] === null);
  if (missing.length === fields.length) return null;
  if (missing.length || invalid.length) return { invalid, missing };
  const [rent, utilities, internet, cleaning, fees, deposit] = parsed;
  const monthly = rent + utilities + internet;
  const once = cleaning + fees;
  const total = monthly * months + once;
  return { monthly, once, total, deposit, average: Math.round(total / months), upfront: monthly + once + deposit, withDeposit: total + deposit,
    transfer: { months, rent, utilities, internet, once, deposit } };
}

export function validTransfer(t) {
  return t && Number.isInteger(t.months) && t.months >= 1 && t.months <= 6 &&
    (t.deposit === undefined || (Number.isInteger(t.deposit) && t.deposit >= 0 && t.deposit <= 100000000)) &&
    ["rent", "utilities", "internet", "once"].every(k => Number.isInteger(t[k]) && t[k] >= 0 && t[k] <= (k === "once" ? 2 : 1) * 100000000);
}

function mount(form) {
  const area = form.querySelector("#offer-inputs");
  const duration = form.querySelector("#offer-months");
  const summary = form.querySelector("#offer-summary");
  const results = form.querySelector("#offer-results");
  const example = form.querySelector("#offer-example");
  const warning = form.querySelector("#offer-warning");
  const labels = ["Vuokra / kk", "Sähkö, vesi ja lämmitys /\u00a0kk", "Internet / kk", "Loppusiivous", "Muut kertamaksut", "Palautettava vakuus"];
  const letters = ["A", "B", "C"];
  function make(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }
  const groups = letters.map((letter, i) => {
    const card = document.createElement("fieldset");
    card.append(make("legend", "Asunto " + letter));
    const inputs = fields.map((key, j) => {
      const label = make("label", labels[j]);
      const input = document.createElement("input");
      input.id = `offer-${letter}-${key}`;
      input.inputMode = "decimal";
      input.type = "text";
      input.placeholder = "€";
      input.autocomplete = "off";
      input.setAttribute("aria-label", `Asunto ${letter}, ${labels[j]} euroina`);
      label.append(input);
      card.append(label);
      return input;
    });
    const status = make("p", "");
    status.id = "offer-state-" + i;
    const clear = make("button", "Tyhjennä " + letter);
    clear.type = "button";
    clear.addEventListener("click", () => {
      for (const input of inputs) input.value = "";
      inputs[0].focus();
      render();
    });
    card.append(status, clear);
    area.append(card);
    return { inputs, status };
  });

  function render() {
    const months = Number(duration.value);
    const active = [];
    warning.hidden = true;
    results.replaceChildren();
    const pairs = form.querySelector("#offer-pairs");
    pairs.replaceChildren();
    pairs.hidden = true;
    for (const [i, { inputs, status }] of groups.entries()) {
      const values = Object.fromEntries(fields.map((key, j) => [key, inputs[j].value]));
      const q = quote(values, months);
      inputs.forEach((input, j) => {
        input.setAttribute("aria-invalid", String(!!q?.invalid?.includes(fields[j])));
        input.setAttribute("aria-describedby", status.id);
      });
      status.nextElementSibling.hidden = !q;
      if (q) active.push({ letter: letters[i], ...q });
      status.textContent = !q ? "Ei mukana vertailussa" : q.invalid?.length ? "Tarkista summa. Käytä 0–1 000 000 € ja enintään kahta desimaalia."
        : q.missing?.length ? `Puuttuvia summia ${q.missing.length}/6` : `Koko jakso ${money(q.total)}`;
    }
    example.disabled = active.length > 0;
    const complete = active.every(row => row.total !== undefined);
    const lowest = Math.min(...active.map(row => row.total));
    const winners = active.filter(row => row.total === lowest).map(row => row.letter);
    summary.textContent = !active.length ? "Täytä vähintään yksi tarjous tai kokeile esimerkkiä."
      : !complete ? "Täydennä keskeneräiset tarjoukset ennen hintavertailua. Voit myös tyhjentää ylimääräisen tarjouksen."
      : active.length === 1 ? `Asunto ${winners[0]} · ${months} kk yhteensä ${money(lowest)}. Täytä toinen tarjous nähdäksesi hintaeron.`
      : `${months} kk · ${winners.length > 1 ? "Sama alin hinta" : "Edullisin asunto"} ${winners.join(" ja ")} · ${money(lowest)}`;
    if (!complete) return;
    if (active.length >= 2) {
      pairs.hidden = false;
      pairs.append(make("h3","Mitä talvi maksaisi näissä asunnoissa?"));
      pairs.append(make("p","Valitse pari ja lisää budjettiin matkat, arjen kulut ja Suomessa jatkuvat menot."));
      for (const [i,a] of active.entries()) {
        for (const b of active.slice(i+1)) {
          const button = make("button",`Vie ${a.letter} ja ${b.letter} budjettiin`);
          button.type = "button";
          button.onclick = () => {
            try {
              sessionStorage.setItem(transferKey, JSON.stringify([a,b].map(r=>({...r.transfer,letter:r.letter}))));
              location.assign("/budjetti/#vuokratarjous");
            } catch {
              warning.hidden = false;
              warning.textContent = "Siirto ei onnistu tässä selaimessa. Syötä summat budjettilaskuriin käsin.";
            }
          };
          pairs.append(button);
        }
      }
    }
    for (const row of active) {
      const card = document.createElement("article");
      const best = active.length > 1 && row.total === lowest;
      if (best) card.className = "offer-best";
      card.append(make("h3", "Asunto " + row.letter), make("strong", money(row.total)));
      if (active.length > 1) card.append(make("p", best ? "Alin kokonaishinta" : money(row.total - lowest) + " enemmän"));
      const details = document.createElement("dl");
      for (const [title, amount] of [
        ["Kulut / kk", row.monthly], ["Kertamaksut", row.once], ["Keskimäärin / kk", row.average],
        ["Vakuus", row.deposit], ["Alussa arviolta", row.upfront], ["Kulut ja vakuus", row.withDeposit],
      ]) {
        details.append(make("dt", title), make("dd", money(amount)));
      }
      const transfer = make("button", `Vie ${row.letter} budjettiin`);
      transfer.type = "button";
      transfer.addEventListener("click", () => {
        try {
          sessionStorage.setItem(transferKey, JSON.stringify(row.transfer));
          location.assign("/budjetti/#vuokratarjous");
        } catch {
          warning.textContent = "Väliaikainen tallennus ei onnistu. Kopioi kuukausikulut ja kertamaksut budjettilaskuriin erikseen.";
          warning.hidden = false;
        }
      });
      card.append(details, transfer);
      results.append(card);
    }
  }

  form.addEventListener("input", render);
  form.addEventListener("submit", e => e.preventDefault());
  example.addEventListener("click", () => {
    if (groups.some(g => g.inputs.some(input => input.value.trim()))) return;
    duration.value = "3";
    const examples = [[850, 100, 30, 120, 180, 850], [900, 40, 0, 80, 0, 900], [950, 0, 0, 50, 0, 500]];
    groups.forEach(({ inputs }, i) => inputs.forEach((input, j) => { input.value = examples[i][j]; }));
    render();
    summary.textContent = "Esimerkkihinnat · " + summary.textContent;
    summary.focus();
  });
  form.addEventListener("reset", () => setTimeout(render, 0));
  form.querySelector("#offer-print").addEventListener("click", () => window.print());
  window.addEventListener("pageshow", render);
  render();
  form.hidden = false;
}

if (typeof document !== "undefined") {
  const form = document.getElementById("offer-form");
  if (form) mount(form);
}
