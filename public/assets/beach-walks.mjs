const days = document.querySelector("#mn-days");
const panel = days.closest("section");
const format = new Intl.NumberFormat("fi-FI", { maximumFractionDigits: 1 });
function updateWalks() {
  const count = Number(days.value);
  panel.querySelector("h3").textContent = count === 1 ? "Yksi rantapäivä" : count + " rantapäivää yhteensä";
  for (const row of panel.querySelectorAll("[data-roundtrip]")) {
    row.querySelector("strong").textContent = format.format(count * Number(row.dataset.roundtrip)) + " km";
  }
}
days.addEventListener("change", updateWalks);
updateWalks();
days.labels[0].hidden = false;
