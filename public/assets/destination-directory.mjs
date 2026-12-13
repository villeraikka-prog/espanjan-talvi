const controls = document.getElementById("destination-directory-controls");
const search = document.getElementById("destination-search");
const regionFilter = document.getElementById("destination-region-filter");
const status = document.getElementById("destination-directory-status");
const reset = document.getElementById("clear-directory");
const suggestion = document.getElementById("directory-suggestion");
const cards = [...document.querySelectorAll("[data-destination-card]")];
const groups = [...document.querySelectorAll("[data-destination-group]")];

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLocaleLowerCase("fi")
    .replace(/\balikante\b/g, "alicante").replace(/[-/ ]+/g, " ");
}

if (controls && search && status && cards.length) {
  const countText = count => `${count} ${count === 1 ? "kohde" : "kohdetta"}`;
  function filterDirectory() {
    const term = normalize(search.value);
    const region = regionFilter?.value || "all";
    let visibleCount = 0;
    for (const card of cards) {
      const { name, region: area } = card.dataset;
      const aliases = /^(Los Alcázares|San Pedro del Pinatar|La Manga)/.test(name) ? "mar menor" : "";
      const matchesName = normalize(`${name} ${aliases}`).includes(term);
      card.hidden = !matchesName || (region !== "all" && area !== region);
      if (!card.hidden) visibleCount++;
    }
    for (const group of groups) {
      const total = group.querySelectorAll("[data-destination-card]:not([hidden])").length;
      group.hidden = total === 0;
      group.querySelector(".section-heading .eyebrow").textContent = countText(total);
    }
    const map = document.getElementById("menor-map");
    if (map) map.hidden = !term.includes("mar menor");
    reset.hidden = !term && region === "all";
    status.textContent = visibleCount ? `Näytetään ${countText(visibleCount)}.` : "Ei osumia.";
    suggestion.hidden = visibleCount > 0;
    suggestion.textContent = region === "all" ? "Kokeile lyhyempää nimeä, esimerkiksi Ali." : "Poista aluerajaus tai kokeile toista nimeä.";
    if (!visibleCount && /^ali/.test(term)) {
      const link = document.createElement("a");
      link.href = "/kohteet/alicante/";
      link.textContent = "Tarkoititko Alicantea?";
      suggestion.prepend(link, " ");
    }
  }

  search.addEventListener("input", filterDirectory);
  regionFilter?.addEventListener("change", filterDirectory);
  reset.addEventListener("click", () => {
    search.value = "";
    if (regionFilter) regionFilter.value = "all";
    filterDirectory();
    search.focus();
  });
  controls.hidden = false;
  filterDirectory();
}
