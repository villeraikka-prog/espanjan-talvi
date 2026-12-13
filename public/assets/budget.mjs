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
    const example = document.getElementById("budget-example");
    const hasAmount = input => input.value.trim() !== "";
    const validateAmount = input => {
      const valid = !hasAmount(input) || (/^[0-9]+(?:[.,][0-9]{1,2})?$/.test(input.value.trim()) && readValue(input) <= 10000000);
      input.setCustomValidity(valid ? "" : "Anna summa väliltä 0–10 000 000 € enintään kahden desimaalin tarkkuudella. Esimerkiksi 850,50.");
    };
    const updateExample = () => {
      example.disabled = amounts.some(hasAmount) || Number(form.elements.namedItem("contingency").value) !== 0 || form.elements.namedItem("contingency").validity.badInput;
    };
    function invalidate(event) {
      if (event?.target) event.target.setCustomValidity?.("");
      if (!result.hidden) notice.textContent = "Luvut muuttuivat. Laske budjetti uudelleen.";
      result.hidden = true;
      error.hidden = true;
      updateExample();
    }
    form.addEventListener("input", invalidate);
    form.addEventListener("change", invalidate);
    window.addEventListener("pageshow", updateExample);
    updateExample();
    example.addEventListener("click", () => {
      updateExample();
      if (example.disabled) return;
      const values = { "stay-months": 3, travellers: 2, rent: 850, food: 300, travel: 400, contingency: 10 };
      for (const [id, value] of Object.entries(values)) form.elements.namedItem(id).value = String(value);
      invalidate();
      form.requestSubmit();
      result.focus();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      result.hidden = true;
      error.hidden = true;
      notice.textContent = "";
      amounts.forEach(validateAmount);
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
        result.hidden = false;
      } catch {
        error.textContent = "Tarkista syöttämäsi luvut.";
        error.hidden = false;
      }
    });

    form.addEventListener("reset", () => {
      notice.textContent = "";
      amounts.forEach(input => input.setCustomValidity(""));
      setTimeout(updateExample, 0);
      result.hidden = true;
      error.hidden = true;
    });
    if (calculate) calculate.disabled = false;
  }
}
