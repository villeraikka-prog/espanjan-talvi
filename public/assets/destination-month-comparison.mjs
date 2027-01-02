import {setFigure} from "./season-photos.mjs";
import { trip, changeMonth } from "./trip-state.mjs";
const comparison = document.getElementById("kuukausivertailu");

if (comparison) {
  const pickers = [...comparison.querySelectorAll("[data-month-picker]")];
  const headings = comparison.querySelectorAll("[data-compared-month]");
  const metrics = comparison.querySelectorAll("[data-compared-metric]");
  const months = new Map([...comparison.querySelectorAll("[data-climate-month]")].map((row) => [row.dataset.climateMonth, row]));
  const status = comparison.querySelector("[data-month-status]");

  const query = new URLSearchParams(location.search);
  const requested = [query.get("kuukausi") ?? String(trip.month), query.get("vertaa")];
  const selected = pickers.map(picker => picker.value);
  if (months.has(requested[0])) {
    selected[0] = requested[0];
    if (months.has(requested[1])) selected[1] = requested[1];
    if (selected[1] === selected[0]) selected[1] = selected[0] === "9" ? "6" : "9";
  }

  const quick = document.getElementById("quick-month");
  if (quick) {
    quick.replaceChildren();
    quick.disabled=false;
    for (const option of pickers[0].options) quick.add(option.cloneNode(true));
    quick.addEventListener("change", () => {
      pickers[0].value = quick.value;
      pickers[0].dispatchEvent(new Event("change", { bubbles:true }));
    });
    quick.closest(".month-strip").hidden = false;
  }

  function renderMonths() {
    const id = location.pathname.split("/")[2];
    setFigure(document.querySelector(".destination-profile-photo"),id,Number(selected[0]));
    pickers.forEach((picker, column) => {
      picker.value = selected[column];
      const source = months.get(picker.value);
      headings[column].textContent = source.cells[0].textContent;
      for (const row of metrics) {
        const cell = source.querySelector(`[data-climate-metric="${row.dataset.comparedMetric}"]`);
        row.cells[column + 1].textContent = cell.textContent;
      }
    });
    if (quick) {
      quick.value = selected[0];
      const month = months.get(quick.value);
      for (const item of document.querySelectorAll("[data-reading]")) {
        item.textContent = month.querySelector(`[data-climate-metric="${item.dataset.reading}"]`).textContent;
      }
    }
    status.textContent = `Vertailussa ${[...headings].map(heading => heading.textContent.toLocaleLowerCase("fi")).join(" ja ")}.`;
  }

  pickers.forEach((picker, column) => {
    picker.disabled = false;
    picker.addEventListener("change", () => {
      const other = 1 - column;
      if (picker.value === selected[other]) selected[other] = selected[column];
      selected[column] = picker.value;
      renderMonths();
      changeMonth(selected[0]);
      const url = new URL(location.href);
      url.searchParams.set("kuukausi", selected[0]);
      url.searchParams.set("vertaa", selected[1]);
      history.replaceState(history.state, "", url);
    });
  });
  document.addEventListener("travel:restore", () => {
    if (!trip.month || selected[0] === String(trip.month)) return;
    pickers[0].value = String(trip.month);
    pickers[0].dispatchEvent(new Event("change"));
  });
  renderMonths();
}
