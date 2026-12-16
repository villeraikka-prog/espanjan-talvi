// One-way totals in cents. Example fares reviewed 16 Dec 2026.
export function cents(raw) {
  const match = /^(\d{1,4})(?:[,.](\d{1,2}))?$/.exec(raw.trim());
  return match ? Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0")) : null;
}

export function compareTransfer({people, ticket, onward, quote, night}) {
  const passengers = Number(people);
  const fares = {ticket: cents(ticket), onward: cents(onward), quote: quote.trim() ? cents(quote) : undefined};
  const invalid = Object.keys(fares).filter(key => fares[key] === null || (key !== "onward" && fares[key] === 0));
  if (!Number.isInteger(passengers) || passengers < 1 || passengers > 6) invalid.push("people");
  if (invalid.length) return { invalid };
  const bus = passengers * fares.ticket + fares.onward;
  const pickup = fares.quote ?? (passengers <= 4 ? 6000 : 7500);
  const taxi = passengers <= 4 ? (night ? 7900 : 7200) : null;
  return { bus, taxi, pickup, custom: fares.quote !== undefined, passengers, difference: pickup - bus };
}

const format = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const money = value => format.format(value/100);

export function transferText(result) {
  const { bus, taxi, pickup, custom, passengers, difference } = result;
  const price = total => total === null ? ["Pyydä arvio", "Varmista auton koko"] :
    [money(total), money(Math.round(total/passengers))+" / henkilö"];
  const kind = custom ? "Oma tarjous" : "Ennakkokyyti";
  const verdict = difference === 0 ? "Bussimatka jatkokyyteineen ja ennakkokyyti maksavat saman verran." :
    difference > 0 ? `Bussimatka on yhteensä ${money(difference)} ennakkokyytiä edullisempi.` :
    `${kind} on koko seurueelle ${money(-difference)} bussivaihtoehtoa edullisempi.`;
  return { bus: price(bus), taxi: price(taxi), pickup: price(pickup), kind, verdict };
}

if (typeof document !== "undefined") {
  const box = document.querySelector("#kuljetuslaskuri");
  const field = name => box.querySelector("#fare-"+name);
  const inputs = ["people","ticket","onward","quote"];
  function refresh() {
    const result = compareTransfer({
      ...Object.fromEntries(inputs.map(key=>[key,field(key).value])),
      night: field("time").value === "night",
    });
    for (const key of inputs) field(key).setAttribute("aria-invalid",String(!!result.invalid?.includes(key)));
    const error = field("error");
    field("results").hidden = !!result.invalid;
    error.hidden = !result.invalid;
    if (result.invalid) {
      error.textContent = "Tarkista "+result.invalid.map(key=>field(key).labels[0].textContent).join(", ")+". Käytä enintään kahta desimaalia. Vain jatkokyyti voi olla 0 €.";
      return;
    }
    const text = transferText(result);
    for (const key of ["bus","taxi","pickup"]) {
      const row = box.querySelector('[data-fare="'+key+'"]');
      row.querySelector("strong").textContent = text[key][0];
      row.querySelector("small").textContent = text[key][1];
    }
    field("kind").textContent = text.kind;
    field("verdict").textContent = text.verdict;
  }
  field("inputs").addEventListener("input",refresh);
  field("reset").addEventListener("click",()=>{
    for (const key of [...inputs,"time"]) {
      const input = field(key);
      if (input.tagName === "SELECT") input.selectedIndex = key === "people" ? 1 : 0;
      else input.value = input.defaultValue;
    }
    refresh();
  });
  window.addEventListener("pageshow",refresh);
  refresh();
  field("inputs").hidden = false;
  field("fallback").hidden = true;
}
