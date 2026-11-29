const comparison = document.getElementById("kuukausivertailu");

if (comparison) {
  const pickers = [...comparison.querySelectorAll("[data-month-picker]")];
  const headings = comparison.querySelectorAll("[data-compared-month]");
  const metrics = comparison.querySelectorAll("[data-compared-metric]");
  const months = new Map([...comparison.querySelectorAll("[data-climate-month]")].map((row) => [row.dataset.climateMonth, row]));
  const status = comparison.querySelector("[data-month-status]");

  pickers.forEach((picker, column) => {
    picker.disabled = false;
    picker.addEventListener("change", () => {
      const source = months.get(picker.value);
      if (!source) return;
      headings[column].textContent = source.cells[0].textContent;
      for (const row of metrics) {
        const cell = source.querySelector(`[data-climate-metric="${row.dataset.comparedMetric}"]`);
        row.cells[column + 1].textContent = cell.textContent;
      }
      status.textContent = `Vertailussa ${[...headings].map((heading) => heading.textContent.toLocaleLowerCase("fi")).join(" ja ")}.`;
    });
  });
}
