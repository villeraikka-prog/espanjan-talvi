const comparison = document.getElementById("kuukausivertailu");

if (comparison) {
  const pickers = [...comparison.querySelectorAll("[data-month-picker]")];
  const headings = comparison.querySelectorAll("[data-compared-month]");
  const metrics = comparison.querySelectorAll("[data-compared-metric]");
  const months = new Map([...comparison.querySelectorAll("[data-climate-month]")].map((row) => [row.dataset.climateMonth, row]));
  const status = comparison.querySelector("[data-month-status]");

  const query = new URLSearchParams(location.search);
  const requested = [query.get("kuukausi"), query.get("vertaa")];
  const selected = pickers.map(picker => picker.value);
  if (requested.every(month => months.has(month)) && requested[0] !== requested[1]) {
    selected.splice(0, 2, ...requested);
  }

  function renderMonths() {
    pickers.forEach((picker, column) => {
      picker.value = selected[column];
      const source = months.get(picker.value);
      headings[column].textContent = source.cells[0].textContent;
      for (const row of metrics) {
        const cell = source.querySelector(`[data-climate-metric="${row.dataset.comparedMetric}"]`);
        row.cells[column + 1].textContent = cell.textContent;
      }
    });
    status.textContent = `Vertailussa ${[...headings].map(heading => heading.textContent.toLocaleLowerCase("fi")).join(" ja ")}.`;
  }

  pickers.forEach((picker, column) => {
    picker.disabled = false;
    picker.addEventListener("change", () => {
      const other = 1 - column;
      if (picker.value === selected[other]) selected[other] = selected[column];
      selected[column] = picker.value;
      renderMonths();
      const url = new URL(location.href);
      url.searchParams.set("kuukausi", selected[0]);
      url.searchParams.set("vertaa", selected[1]);
      history.replaceState(history.state, "", url);
    });
  });
  renderMonths();
}
