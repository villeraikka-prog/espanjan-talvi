import { DESTINATION_RECORDS_BY_ID, DESTINATION_REGIONS } from "./destinations.mjs";
import { seaTemperatureForMonth } from "./sea-temperature.mjs";

export const MAX_COMPARISON_ITEMS = 4;
const DEFAULT_COMPARISON_IDS = ["torrevieja", "malaga", "aguilas"];
const REGION_ID_BY_HEADING_ID = new Map(DESTINATION_REGIONS.map(({ headingId, id }) => [headingId, id]));

function modernSrcset(srcset, format) {
  return srcset.replace(/\.jpe?g(?=\s|,|$)/gi, `.${format}`);
}

function updatePictureSources(picture, srcset, sizes) {
  if (!picture || !srcset) return;
  for (const format of ["avif", "webp"]) {
    let source = picture.querySelector(`source[type="image/${format}"]`);
    if (!source) {
      source = document.createElement("source");
      source.type = `image/${format}`;
      if (format === "avif") picture.prepend(source);
      else picture.insertBefore(source, picture.querySelector('img'));
    }
    source.srcset = modernSrcset(srcset, format);
    source.sizes = sizes;
  }
}

export function comparisonRegionId(headingId, fallback = headingId) {
  return REGION_ID_BY_HEADING_ID.get(headingId) || fallback;
}

export function filterDestinations(destinations, region) {
  return region === "all" ? [...destinations] : destinations.filter((destination) => destination.regionId === region);
}

export function sortDestinationOptions(destinations, region) {
  if (region !== "all") return [...destinations];
  const collator = new Intl.Collator("fi", { sensitivity: "base" });
  return [...destinations].sort((a, b) => collator.compare(a.name, b.name));
}

export function comparisonMonth(search, today = new Date()) {
  const value = new URLSearchParams(search).get("kuukausi");
  return /^(?:[1-9]|1[0-2])$/.test(value ?? "") ? Number(value) : today.getMonth() + 1;
}

export function comparisonDestinationIds(search, destinationsById) {
  const value = new URLSearchParams(search).get("kohteet");
  if (value === "") return [];
  const ids = [...new Set(value?.split(",") ?? [])].filter((id) => destinationsById.has(id));
  return ids.length ? ids.slice(0, MAX_COMPARISON_ITEMS) : DEFAULT_COMPARISON_IDS.filter((id) => destinationsById.has(id));
}

export function addComparisonItem(currentIds, id, maxItems = MAX_COMPARISON_ITEMS) {
  if (currentIds.includes(id)) return { ids: [...currentIds], result: "duplicate" };
  if (currentIds.length >= maxItems) return { ids: [...currentIds], result: "limit" };
  return { ids: [...currentIds, id], result: "added" };
}

export function removeComparisonItem(currentIds, id) {
  return currentIds.filter((currentId) => currentId !== id);
}

export function calculateIndexedRent(rate, area) {
  const numericRate = typeof rate === "string" ? Number(rate.replace(",", ".")) : Number(rate);
  const numericArea = Number(area);
  if (!Number.isFinite(numericRate) || numericRate < 0 || !Number.isFinite(numericArea) || numericArea <= 0) return null;
  return Math.round(numericRate * numericArea);
}

export function normalizePlaceName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fi")
    .replace(/[^a-z0-9]/g, "");
}

const pilotStation = (id) => {
  const station = DESTINATION_RECORDS_BY_ID.get(id)?.climate.station;
  return { stationId: station.id, role: station.role };
};

const pilotSeaCell = (id) => {
  const sea = DESTINATION_RECORDS_BY_ID.get(id)?.seaSurface;
  return {
    place: sea.place,
    latitude: sea.gridCenter.latitude,
    longitude: sea.gridCenter.longitude,
  };
};

export const DESTINATION_STATIONS = new Map([
  ["alicante", { stationId: "8025", role: "city" }],
  ["torrevieja", pilotStation("torrevieja")],
  ["benidorm", pilotStation("benidorm")],
  ["orihuela-costa", { stationId: "8019", role: "regional" }],
  ["guardamar-del-segura", { stationId: "8019", role: "regional" }],
  ["denia", { stationId: "8416", role: "regional" }],
  ["javea-xabia", { stationId: "8025", role: "regional" }],
  ["calp", { stationId: "8025", role: "regional" }],
  ["malaga", { stationId: "6155A", role: "airport" }],
  ["fuengirola", pilotStation("fuengirola")],
  ["cartagena", { stationId: "7178I", role: "regional" }],
  ["los-alcazares", { stationId: "7178I", role: "regional" }],
  ["san-pedro-del-pinatar", { stationId: "7178I", role: "regional" }],
  ["la-manga-del-mar-menor", { stationId: "7178I", role: "regional" }],
  ["puerto-de-mazarron", { stationId: "7178I", role: "regional" }],
  ["aguilas", { stationId: "6325O", role: "regional" }],
  ["almeria", { stationId: "6325O", role: "airport" }],
  ["roquetas-de-mar", { stationId: "6325O", role: "regional" }],
  ["almerimar", { stationId: "6325O", role: "regional" }],
  ["vera", { stationId: "6325O", role: "regional" }],
  ["valencia", { stationId: "8416", role: "city" }],
  ["murcia", { stationId: "7178I", role: "city" }],
  ["cadiz", { stationId: "5973", role: "city" }],
  ["huelva", { stationId: "4642E", role: "city" }],
]);

// NOAA OISST 1991–2020 January normals, sampled at the nearest valid 0.25° ocean grid cell.
// Values are rounded to whole degrees for display; grid coordinates are the cell centers.
export const DESTINATION_SEA_TEMPERATURES = new Map([
  ["alicante", { place: "Alicantesta itään, Välimeri", latitude: 38.375, longitude: -0.375 }],
  ["torrevieja", pilotSeaCell("torrevieja")],
  ["benidorm", pilotSeaCell("benidorm")],
  ["orihuela-costa", { place: "Torreviejan ja Orihuela Costan edusta", latitude: 37.875, longitude: -0.625 }],
  ["guardamar-del-segura", { place: "Guardamarin edusta", latitude: 38.125, longitude: -0.625 }],
  ["denia", { place: "Dénian pohjoisrannikon edusta", latitude: 38.875, longitude: 0.125 }],
  ["javea-xabia", { place: "Dénian ja Xàbian välinen merialue", latitude: 38.875, longitude: 0.125 }],
  ["calp", { place: "Calpin edusta", latitude: 38.625, longitude: 0.125 }],
  ["malaga", { place: "Málagan edusta", latitude: 36.625, longitude: -4.375 }],
  ["fuengirola", pilotSeaCell("fuengirola")],
  ["cartagena", { place: "Cartagenan eteläpuolinen Välimeri", latitude: 37.375, longitude: -0.875 }],
  ["los-alcazares", { place: "Mar Menorin kaakkoispuolinen Välimeri", latitude: 37.625, longitude: -0.625 }],
  ["san-pedro-del-pinatar", { place: "San Pedro del Pinatarin itäpuolinen Välimeri", latitude: 37.875, longitude: -0.625 }],
  ["la-manga-del-mar-menor", { place: "Mar Menorin kaakkoispuolinen Välimeri, ei laguunin sisäosa", latitude: 37.625, longitude: -0.625 }],
  ["puerto-de-mazarron", { place: "Puerto de Mazarrónin rannikon edusta", latitude: 37.375, longitude: -1.375 }],
  ["aguilas", { place: "Águilasin edusta", latitude: 37.375, longitude: -1.625 }],
  ["almeria", { place: "Almerían rannikon edusta", latitude: 36.625, longitude: -2.375 }],
  ["roquetas-de-mar", { place: "Roquetas de Marin edusta", latitude: 36.625, longitude: -2.625 }],
  ["almerimar", { place: "Almerimarin edusta", latitude: 36.625, longitude: -2.875 }],
  ["vera", { place: "Vera Playan rannikon edusta", latitude: 37.125, longitude: -1.875 }],
  ["valencia", { place: "Valencian rannikon merialue", latitude: 39.375, longitude: -0.125 }],
  ["murcia", { place: "Murcian kaupungin lähirannikko, Mar Menorin itäpuoli", latitude: 37.875, longitude: -0.625 }],
  ["cadiz", { place: "Cádizlahden edusta", latitude: 36.625, longitude: -6.375 }],
  ["huelva", { place: "Huelvan edustan Atlantti", latitude: 37.125, longitude: -6.875 }],
].map(([id, cell]) => {
  const january = seaTemperatureForMonth(cell, 1);
  return [id, { ...cell, value: january === null ? null : Math.round(january) }];
}));

export function noaaOisstGridIndices(latitude, longitude) {
  const eastLongitude = longitude < 0 ? longitude + 360 : longitude;
  return {
    latitude: Math.round((latitude + 89.875) / 0.25),
    longitude: Math.round((eastLongitude - 0.125) / 0.25),
  };
}

export function noaaOisstCellUrl(latitude, longitude, month = 1) {
  const indices = noaaOisstGridIndices(latitude, longitude);
  const query = `sst[${month - 1}][${indices.latitude}][${indices.longitude}],valid_yr_count[${month - 1}][${indices.latitude}][${indices.longitude}]`;
  return `https://comet.nefsc.noaa.gov/erddap/griddap/noaa_psl_55a2_880b_1f29.htmlTable?${encodeURIComponent(query)}`;
}

export function applyDestinationRecord(fallback, record) {
  if (!record) return fallback;
  const rentLabel = record.rentalIndex.value.toLocaleString("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const sea = record.seaSurface;
  return {
    ...fallback,
    id: record.id,
    name: record.name,
    regionId: record.region.id,
    regionName: record.region.name,
    description: record.summary,
    practical: record.practicalSummary,
    image: record.image.src,
    srcset: record.image.srcset,
    sizes: record.image.sizes,
    alt: record.image.alt,
    imageWidth: record.image.width,
    imageHeight: record.image.height,
    profileUrl: `/kohteet/${record.slug}/`,
    rent: { value: record.rentalIndex.value, label: rentLabel, url: record.rentalIndex.sourceUrl },
    climate: {
      stationId: record.climate.station.id,
      name: record.climate.station.name,
      period: record.climate.station.period,
      role: record.climate.station.role,
      high: record.climate.january.dayHighMeanC,
      low: record.climate.january.nightLowMeanC,
      sourceUrl: record.climate.station.sourceUrl,
    },
    sea: {
      value: sea.valueC,
      place: sea.place,
      latitude: sea.gridCenter.latitude,
      longitude: sea.gridCenter.longitude,
      sourceUrl: noaaOisstCellUrl(sea.gridCenter.latitude, sea.gridCenter.longitude),
    },
  };
}

function readFinnishNumber(value) {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "–" || trimmed === "—") return null;
  const parsed = Number(trimmed.replace(",", "."));
  return Number.isFinite(parsed) ? parsed : null;
}

function formatTemperature(value) {
  return value === null ? "—" : `${value.toLocaleString("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} °C`;
}

function formatRainfall(value) {
  return value === null ? "—" : `${value.toLocaleString("fi-FI")} mm`;
}

function formatSeaTemperature(value) {
  return value === null ? "—" : `noin ${Math.round(value)} °C`;
}

function createIcon(kind) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const paths = {
    sun: ["circle:cx=12,cy=12,r=4", "path:M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"],
    moon: ["path:M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.7 8.7 0 1 0 20.5 15.2Z"],
    wave: ["path:M2 8c2.5-3 5-3 7.5 0s5 3 7.5 0 5-3 7 0M2 15c2.5-3 5-3 7.5 0s5 3 7.5 0 5-3 7 0"],
    rain: ["path:M12 2c4 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2-6 6-11Z"],
    home: ["path:m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1Z"],
  };
  for (const descriptor of paths[kind] || []) {
    const [tagName, ...attributes] = descriptor.split(":");
    const element = document.createElementNS("http://www.w3.org/2000/svg", tagName);
    if (tagName === "circle") {
      for (const [key, value] of attributes.join(":").split(",").map((part) => part.split("="))) element.setAttribute(key, value);
    } else {
      element.setAttribute("d", attributes.join(":"));
    }
    svg.append(element);
  }
  return svg;
}

function initializeComparison() {
  const app = document.getElementById("comparison-app");
  const source = document.getElementById("comparison-source");
  if (!app || !source) return;

  const regions = [...source.querySelectorAll(".destination-region")].map((regionElement) => {
    const headingId = regionElement.getAttribute("aria-labelledby");
    const heading = document.getElementById(headingId);
    return { id: comparisonRegionId(headingId, regionElement.id || headingId), name: heading?.textContent.trim() || "Alue" };
  });
  const destinations = [...source.querySelectorAll(".destination-region .destination-card")].map((card) => {
    const regionElement = card.closest(".destination-region");
    const regionHeadingId = regionElement?.getAttribute("aria-labelledby");
    const title = card.querySelector(".destination-top h3")?.textContent.trim() || card.id;
    const photo = card.querySelector("figure.destination-photo img");
    const practicalParagraph = card.querySelector(".destination-details .destination-columns > div p");
    const destinationFromHtml = {
      id: card.id,
      name: title,
      regionId: comparisonRegionId(regionHeadingId, regionElement?.id || regionHeadingId),
      regionName: document.getElementById(regionHeadingId)?.textContent.trim() || "Espanja",
      description: card.querySelector(".destination-fit")?.textContent.trim() || "",
      practical: practicalParagraph?.textContent.trim() || card.querySelector(".destination-fit")?.textContent.trim() || "",
      image: photo?.getAttribute("src") || "",
      srcset: photo?.getAttribute("srcset") || "",
      sizes: photo?.getAttribute("sizes") || "",
      alt: photo?.getAttribute("alt") || "",
      imageWidth: Number(photo?.getAttribute("width")) || 1400,
      imageHeight: Number(photo?.getAttribute("height")) || 933,
      profileUrl: `/kohteet/${card.id}/`,
      rent: null,
      climate: null,
    };
    return applyDestinationRecord(destinationFromHtml, DESTINATION_RECORDS_BY_ID.get(card.id));
  });

  const byId = new Map(destinations.map((destination) => [destination.id, destination]));
  const rentTable = source.querySelector("#vuokrausdata table");
  const rentRows = new Map();
  if (rentTable) {
    for (const row of rentTable.querySelectorAll("tbody tr")) {
      const cells = row.querySelectorAll("th, td");
      if (cells.length !== 3 || cells[0].getAttribute("scope") !== "row") continue;
      const sourceLink = cells[2].querySelector("a[href]");
      rentRows.set(normalizePlaceName(cells[0].textContent), {
        value: readFinnishNumber(cells[1].textContent),
        label: cells[1].textContent.trim(),
        url: sourceLink?.getAttribute("href") || "",
      });
    }
  }

  const rentNameByDestination = new Map([
    ["alicante", "Alicante / Alacant"],
    ["javea-xabia", "Jávea / Xàbia"],
    ["calp", "Calp / Calpe"],
  ]);
  for (const destination of destinations) {
    if (destination.rent) continue;
    const rentName = rentNameByDestination.get(destination.id) || destination.name;
    destination.rent = rentRows.get(normalizePlaceName(rentName)) || null;
  }

  const stationDetails = new Map();
  for (const details of source.querySelectorAll("details.climate-station")) {
    const summary = details.querySelector("summary");
    const stationId = summary?.textContent.match(/asema\s+([\dA-Z]+)/i)?.[1];
    if (!stationId) continue;
    const table = details.querySelector("table");
    const months = [...(table?.querySelectorAll("tbody tr") || [])].map((row) => {
      const [, high, low, rain] = [...row.querySelectorAll("td")].map((cell) => readFinnishNumber(cell.textContent));
      return { high, low, rain };
    });
    stationDetails.set(stationId, {
      name: summary.textContent.trim().replace(/\s*·\s*asema\s+[\dA-Z]+.*$/i, ""),
      period: summary.textContent.match(/\b(\d{4}–\d{4})\b/)?.[1] || "",
      months,
      sourceUrl: table?.querySelector("caption a[href]")?.getAttribute("href") || "",
    });
  }

  for (const destination of destinations) {
    const station = DESTINATION_STATIONS.get(destination.id);
    const stationData = station ? stationDetails.get(station.stationId) : null;
    if (stationData) destination.climate = { ...stationData, role: station.role };
    const sea = DESTINATION_SEA_TEMPERATURES.get(destination.id);
    if (!destination.sea) destination.sea = sea ? { ...sea, sourceUrl: noaaOisstCellUrl(sea.latitude, sea.longitude) } : null;
  }

  const monthSelect = document.getElementById("comparison-month");
  const regionSelect = document.getElementById("comparison-region");
  const destinationSelect = document.getElementById("comparison-destination");
  const addButton = document.getElementById("comparison-add");
  const status = document.getElementById("comparison-status");
  const selectedImage = document.getElementById("selected-destination-image");
  const selectedPicture = selectedImage.closest("picture");
  const selectedImageSizes = "(max-width: 760px) calc(100vw - 2.1rem), (max-width: 1100px) calc(51.35vw - 45px), (max-width: 1488px) calc(41.86vw - 45px), 578px";
  const selectedStationNote = document.getElementById("selected-station-note");
  const stationSources = selectedStationNote.closest("details") || document.createElement("details");
  stationSources.id = "selected-station-sources";
  stationSources.className = "climate-summary__sources";
  const stationSourcesSummary = stationSources.querySelector("summary") || document.createElement("summary");
  stationSourcesSummary.textContent = "Lähteet ja laskentatapa";
  const stationCaveat = document.getElementById("selected-station-caveat") || document.createElement("p");
  stationCaveat.id = "selected-station-caveat";
  stationCaveat.className = "climate-summary__note climate-summary__caveat";
  if (!stationCaveat.isConnected) selectedStationNote.before(stationCaveat);
  if (!stationSources.contains(selectedStationNote)) {
    selectedStationNote.replaceWith(stationSources);
    stationSources.append(stationSourcesSummary, selectedStationNote);
  }
  const comparisonHead = document.getElementById("comparison-table-head");
  const comparisonBody = document.getElementById("comparison-table-body");
  const comparisonEmpty = document.getElementById("comparison-empty");
  const comparisonWrap = document.getElementById("comparison-table-wrap");
  const discovery = document.querySelector(".comparison-discovery");
  const cardList = document.getElementById("comparison-cards");
  const cardToggle = document.getElementById("comparison-expand");
  const summaryPanel = document.getElementById("selected-destination-panel");
  const jumpLink = document.getElementById("comparison-jump");
  const mobileControls = document.getElementById("comparison-mobile-controls");
  const mobilePair = document.getElementById("comparison-mobile-pair");
  const mobileToggle = document.getElementById("comparison-mobile-toggle");
  const mobileHint = document.getElementById("comparison-mobile-hint");
  comparisonWrap.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const maxScroll = comparisonWrap.scrollWidth - comparisonWrap.clientWidth;
    if (maxScroll <= 0) return;
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextScroll = Math.min(maxScroll, Math.max(0, comparisonWrap.scrollLeft + direction * 48));
    if (nextScroll === comparisonWrap.scrollLeft) return;
    event.preventDefault();
    comparisonWrap.scrollLeft = nextScroll;
  });
  const comparisonResults = document.getElementById("comparison-results");
  const practicalPanel = document.getElementById("practical-panel");
  const practicalCards = document.getElementById("practical-cards");
  const viewButtons = [...app.querySelectorAll("[data-view]")];
  let comparisonIds = comparisonDestinationIds(location.search, byId);
  let selectedId = comparisonIds[0] ?? (byId.has("torrevieja") ? "torrevieja" : destinations[0]?.id);
  let month = comparisonMonth(location.search);
  let showAllCards = false;
  let showAllMobileColumns = false;
  monthSelect.value = String(month);
  monthSelect.disabled = false;

  const appendOption = (select, value, label) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
  };
  const monthButtons = [...monthSelect.options].map((option) => {
    const button = createCell("button", option.textContent);
    button.type = "button";
    button.addEventListener("click", () => {
      monthSelect.value = option.value;
      changeMonth();
    });
    return button;
  });
  document.querySelector(".comparison-month-buttons").append(...monthButtons);
  regionSelect.replaceChildren();
  appendOption(regionSelect, "all", "Kaikki alueet");
  for (const region of regions) appendOption(regionSelect, region.id, region.name);

  function filteredItems() {
    return filterDestinations(destinations, regionSelect.value);
  }

  function updateDestinationOptions(preferredId = selectedId) {
    const available = filteredItems();
    destinationSelect.replaceChildren();
    for (const destination of sortDestinationOptions(available, regionSelect.value)) appendOption(destinationSelect, destination.id, destination.name);
    selectedId = available.some((destination) => destination.id === preferredId) ? preferredId : available[0]?.id;
    if (selectedId) destinationSelect.value = selectedId;
    renderSelectedDestination();
    addButton.disabled = !selectedId || comparisonIds.length >= MAX_COMPARISON_ITEMS;
  }

  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  function monthName() {
    return monthSelect.selectedOptions[0].textContent;
  }

  function climateValue(destination, field) {
    return destination.climate?.months?.[month - 1]?.[field] ?? null;
  }

  function seaSource(destination) {
    const { sea } = destination;
    return sea ? noaaOisstCellUrl(sea.latitude, sea.longitude, month) : "";
  }

  const climateMetrics = [
    { key: "high", icon: "sun", label: "Päivän ylin keskimäärin", short: "Päivällä", value: (destination) => formatTemperature(climateValue(destination, "high")), source: (destination) => destination.climate?.sourceUrl },
    { key: "low", icon: "moon", label: "Yön alin keskimäärin", short: "Yöllä", value: (destination) => formatTemperature(climateValue(destination, "low")), source: (destination) => destination.climate?.sourceUrl },
    { key: "rain", icon: "rain", label: "Kuukauden sademäärä", short: "Sade", value: (destination) => formatRainfall(climateValue(destination, "rain")), source: (destination) => destination.climate?.sourceUrl },
    { key: "sea", icon: "wave", label: "Meriveden pintalämpötila", short: "Merivesi", value: (destination) => formatSeaTemperature(seaTemperatureForMonth(destination.sea, month)), source: seaSource },
  ];

  function updateMonthDisplay() {
    setText("comparison-card-month", monthName());
    monthButtons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === month - 1)));
    for (const card of cardList.children) {
      const destination = byId.get(card.dataset.destinationId);
      for (const metric of climateMetrics) {
        card.querySelector(`[data-metric="${metric.key}"]`).textContent = metric.value(destination);
      }
    }
  }

  function updateCardControls() {
    jumpLink.firstChild.nodeValue = `Vertailu (${comparisonIds.length}) `;
    for (const card of cardList.children) {
      const button = card.querySelector("button");
      const selected = comparisonIds.includes(card.dataset.destinationId);
      const destination = byId.get(card.dataset.destinationId);
      button.textContent = selected ? "Poista vertailusta" : "Lisää vertailuun";
      button.setAttribute("aria-label", `${button.textContent}: ${destination.name}`);
      button.dataset.selected = selected;
      button.disabled = !selected && comparisonIds.length >= MAX_COMPARISON_ITEMS;
    }
  }

  function renderDiscovery() {
    const allRegions = regionSelect.value === "all";
    const visible = allRegions && !showAllCards
      ? DEFAULT_COMPARISON_IDS.map((id) => byId.get(id)).filter(Boolean)
      : sortDestinationOptions(filteredItems(), regionSelect.value);
    const title = allRegions ? (showAllCards ? "Kaikki kohteet" : "Esimerkkikohteet") : regionSelect.selectedOptions[0].textContent;
    setText("comparison-discovery-title", title);
    cardToggle.hidden = !allRegions;
    cardToggle.setAttribute("aria-expanded", String(allRegions && showAllCards));
    cardToggle.textContent = showAllCards ? "Näytä esimerkkikohteet" : `Näytä kaikki ${destinations.length} kohdetta`;
    cardList.replaceChildren();
    for (const destination of visible) {
      const article = createCell("article", "", "comparison-place");
      article.dataset.destinationId = destination.id;
      const photo = createCell("div", "", "comparison-place__photo");
      const picture = createCell("picture", "", "responsive-picture");
      const image = document.createElement("img");
      image.loading = "lazy";
      image.decoding = "async";
      image.alt = destination.alt;
      image.width = destination.imageWidth;
      image.height = destination.imageHeight;
      const sizes = "(max-width: 640px) calc(100vw - 1.4rem), (max-width: 1020px) 44vw, 29vw";
      image.sizes = sizes;
      picture.append(image);
      updatePictureSources(picture, destination.srcset, sizes);
      if (destination.srcset) image.srcset = destination.srcset;
      image.src = destination.image;
      photo.append(picture, createCell("span", destination.regionName, "comparison-place__region"));
      const body = createCell("div", "", "comparison-place__body");
      const metrics = createCell("dl", "", "comparison-place__metrics");
      for (const metric of climateMetrics) {
        const fact = document.createElement("div");
        const value = createCell("dd", metric.value(destination));
        value.dataset.metric = metric.key;
        fact.append(createCell("dt", metric.short), value);
        metrics.append(fact);
      }
      const actions = createCell("div", "", "comparison-place__actions");
      const toggle = createCell("button", "", "comparison-place__toggle");
      toggle.type = "button";
      toggle.addEventListener("click", () => changeComparison(destination.id, comparisonIds.includes(destination.id)));
      const profile = createCell("a", "Kohdeopas");
      profile.href = destination.profileUrl;
      profile.setAttribute("aria-label", `Kohdeopas: ${destination.name}`);
      actions.append(toggle, profile);
      body.append(createCell("h3", destination.name), metrics, createCell("p", destination.description), actions);
      article.append(photo, body);
      cardList.append(article);
    }
    updateMonthDisplay();
    updateCardControls();
  }

  function stationNote(destination) {
    const climate = destination.climate;
    const sea = destination.sea;
    const stationRole = climate?.role === "city"
      ? "Kaupunkiasema ei kuvaa jokaista kaupunginosaa."
      : climate?.role === "airport"
        ? "Lentoasema-asema ei kuvaa jokaista asuinaluetta."
        : "Alueellinen vertailuasema; lukemat eivät ole kohteen paikallinen mittaus.";
    const stationSpecificCaveat = destination.id === "huelva" ? " Ronda Este on Huelvan kaupungissa, ei rannikolla." : "";
    const stationText = `AEMETin historialliset normaalit ${climate?.period || ""}: ${climate?.name || ""}. ${stationRole}${stationSpecificCaveat} Arvot eivät ole ennusteita.`;
    const locationCaveat = destination.id === "murcia"
      ? " Kyse on lähirannikon meriruudusta, ei Murcian kaupungin mittauksesta."
      : destination.id === "la-manga-del-mar-menor" || destination.id === "los-alcazares"
        ? " Ruudukko ei kuvaa Mar Menorin laguunin sisäosaa."
        : "";
    const seaText = sea
      ? ` Merivesi: ${sea.place}. NOAA/OISST 1991–2020 (0,25° ruutu, pyöristetty).${locationCaveat}`
      : "";
    return `${stationText}${seaText}`;
  }

  function visibleStationCaveat(destination) {
    const climate = destination.climate;
    const stationRole = climate?.role === "city"
      ? "Kaupunkiasema ei kuvaa jokaista kaupunginosaa."
      : climate?.role === "airport"
        ? "Lentoasema-asema ei kuvaa jokaista asuinaluetta."
        : "Alueellinen vertailuasema; lukemat eivät ole kohteen paikallinen mittaus.";
    const stationSpecificCaveat = destination.id === "huelva" ? " Ronda Este on Huelvan kaupungissa, ei rannikolla." : "";
    return `Historialliset keskiarvot, eivät sääennusteita. ${stationRole}${stationSpecificCaveat}`;
  }

  function appendSourceLink(parent, href, label) {
    if (!href) return;
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    parent.append(document.createTextNode(" "), link);
  }

  function renderSelectedClimate(destination) {
    setText("climate-summary-title", `Ilmasto · ${monthName().toLocaleLowerCase("fi")}`);
    setText("selected-day-temperature", formatTemperature(climateValue(destination, "high")));
    setText("selected-night-temperature", formatTemperature(climateValue(destination, "low")));
    setText("selected-rainfall", formatRainfall(climateValue(destination, "rain")));
    setText("selected-sea-temperature", formatSeaTemperature(seaTemperatureForMonth(destination.sea, month)));
    setText("selected-station-caveat", visibleStationCaveat(destination));
    selectedStationNote.replaceChildren(document.createTextNode(stationNote(destination)));
    appendSourceLink(selectedStationNote, destination.climate?.sourceUrl, "AEMET-lähde");
    appendSourceLink(selectedStationNote, seaSource(destination), "NOAA/OISST-ruutu");
  }

  function renderSelectedDestination() {
    const destination = byId.get(selectedId);
    if (!destination) return;
    setText("selected-destination-region", destination.regionName);
    setText("selected-destination-name", destination.name);
    setText("selected-destination-summary", `${destination.name}: tiedot ja ilmastolähteet`);
    setText("selected-destination-description", destination.description);
    setText("selected-destination-badge", `${destination.name} · ${destination.regionName}`);
    renderSelectedClimate(destination);
    updatePictureSources(selectedPicture, destination.srcset, selectedImageSizes);
    selectedImage.src = destination.image;
    if (destination.srcset) selectedImage.srcset = destination.srcset;
    selectedImage.sizes = selectedImageSizes;
    selectedImage.alt = destination.alt;
    selectedImage.width = destination.imageWidth;
    selectedImage.height = destination.imageHeight;
    const profileLink = document.getElementById("selected-destination-link");
    profileLink.href = destination.profileUrl;
    renderPracticalCards();
  }

  function createCell(tagName, value, className = "") {
    const cell = document.createElement(tagName);
    if (className) cell.className = className;
    cell.textContent = value;
    return cell;
  }

  function renderComparison() {
    const active = comparisonIds.map((id) => byId.get(id)).filter(Boolean);
    comparisonHead.replaceChildren();
    const headerRow = document.createElement("tr");
    const firstHeading = createCell("th", "Vertailtava tieto");
    firstHeading.scope = "col";
    headerRow.append(firstHeading);
    for (const destination of active) {
      const header = document.createElement("th");
      header.scope = "col";
      header.dataset.destinationId = destination.id;
      const card = document.createElement("div");
      card.className = "comparison-destination-head";
      const picture = document.createElement("picture");
      picture.className = "responsive-picture";
      const image = document.createElement("img");
      image.sizes = "(max-width: 760px) 45vw, 25vw";
      image.alt = "";
      image.width = destination.imageWidth;
      image.height = destination.imageHeight;
      image.loading = "lazy";
      image.decoding = "async";
      picture.append(image);
      updatePictureSources(picture, destination.srcset, image.sizes);
      if (destination.srcset) image.srcset = destination.srcset;
      image.src = destination.image;
      card.append(picture);
      const label = document.createElement("span");
      label.className = "comparison-destination-head__label";
      label.append(createCell("strong", destination.name), createCell("span", destination.regionName));
      card.append(label);
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "comparison-remove";
      removeButton.textContent = "×";
      removeButton.setAttribute("aria-label", `Poista ${destination.name} vertailusta`);
      removeButton.addEventListener("click", () => {
        changeComparison(destination.id, true);
        const nextControl = [...comparisonHead.querySelectorAll("button")].find((button) => button.getClientRects().length);
        (nextControl || jumpLink).focus({ preventScroll: true });
      });
      card.append(removeButton);
      header.append(card);
      headerRow.append(header);
    }
    comparisonHead.append(headerRow);
    renderComparisonRows(active);
    comparisonEmpty.hidden = active.length > 0;
    comparisonWrap.hidden = active.length === 0;
    addButton.disabled = !selectedId || active.length >= MAX_COMPARISON_ITEMS;
    updateMobilePairs(active);
    updateCardControls();
    renderPracticalCards();
  }

  function updateMobilePairs(active) {
    const previous = mobilePair.value;
    mobilePair.replaceChildren();
    for (const [index, first] of active.entries()) {
      for (const second of active.slice(index + 1)) appendOption(mobilePair, `${first.id},${second.id}`, `${first.name} ja ${second.name}`);
    }
    if ([...mobilePair.options].some((option) => option.value === previous)) mobilePair.value = previous;
    mobileControls.hidden = active.length <= 2;
    if (mobileControls.hidden) showAllMobileColumns = false;
    updateMobileColumns();
  }

  function updateMobileColumns() {
    const pair = mobilePair.value.split(",");
    for (const cell of comparisonWrap.querySelectorAll("[data-destination-id]")) {
      cell.classList.toggle("comparison-column-extra", pair.length === 2 && !pair.includes(cell.dataset.destinationId));
    }
    comparisonWrap.classList.toggle("comparison-table-wrap--all", showAllMobileColumns);
    mobilePair.disabled = showAllMobileColumns;
    mobileHint.hidden = !showAllMobileColumns;
    mobileToggle.textContent = showAllMobileColumns ? "Näytä kaksi rinnakkain" : "Näytä kaikki kohteet";
    comparisonWrap.scrollLeft = 0;
  }

  function renderComparisonRows(active) {
    setText("comparison-climate-month", `Ilmasto · ${monthName().toLocaleLowerCase("fi")}`);
    const rows = [
      ...climateMetrics.map((metric) => ({ ...metric, type: "climate" })),
      { type: "rent", icon: "home", label: "Vuokraindeksi (€/m²/kk)", value: (destination) => destination.rent ? `${destination.rent.label} €/m²/kk` : "—", source: (destination) => destination.rent?.url },
      { type: "rent", icon: "home", label: "Laskennallinen kuukausivuokra, 40 m²", value: (destination) => destination.rent?.value === null || !destination.rent ? "—" : `${calculateIndexedRent(destination.rent.value, 40).toLocaleString("fi-FI")} €/kk` },
      { type: "rent", icon: "home", label: "Laskennallinen kuukausivuokra, 60 m²", value: (destination) => destination.rent?.value === null || !destination.rent ? "—" : `${calculateIndexedRent(destination.rent.value, 60).toLocaleString("fi-FI")} €/kk` },
    ];
    const maxRainfall = Math.max(0, ...active.map((destination) => climateValue(destination, "rain") ?? 0));
    comparisonBody.replaceChildren();
    for (const row of rows) {
      const tr = document.createElement("tr");
      tr.dataset.rowType = row.type;
      const heading = document.createElement("th");
      heading.scope = "row";
      heading.append(createIcon(row.icon), createCell("span", row.label));
      tr.append(heading);
      for (const destination of active) {
        const td = document.createElement("td");
        td.dataset.destinationId = destination.id;
        const value = row.value(destination);
        const href = row.source?.(destination);
        if (href && value !== "—") {
          const link = document.createElement("a");
          link.href = href;
          link.textContent = value;
          td.append(link);
        } else {
          td.textContent = value;
        }
        const rainfall = row.key === "rain" ? climateValue(destination, "rain") : null;
        if (Number.isFinite(rainfall)) {
          const track = createCell("span", "", "comparison-rain-track");
          const bar = createCell("span", "", "comparison-rain-bar");
          track.setAttribute("aria-hidden", "true");
          bar.style.width = `${maxRainfall > 0 ? rainfall / maxRainfall * 100 : 0}%`;
          track.append(bar);
          td.append(track);
        }
        tr.append(td);
      }
      comparisonBody.append(tr);
    }
  }

  function setStatus(message) {
    status.textContent = message;
  }

  function renderPracticalCards() {
    if (!practicalCards) return;
    practicalCards.replaceChildren();
    const ids = comparisonIds.length ? comparisonIds : selectedId ? [selectedId] : [];
    for (const id of ids) {
      const destination = byId.get(id);
      if (!destination) continue;
      const article = document.createElement("article");
      article.className = "practical-card";
      const heading = document.createElement("h3");
      const link = document.createElement("a");
      link.href = destination.profileUrl;
      link.textContent = destination.name;
      heading.append(link);
      article.append(heading, createCell("p", destination.practical));
      practicalCards.append(article);
    }
  }

  function setView(view) {
    app.dataset.view = view;
    for (const button of viewButtons) button.setAttribute("aria-pressed", String(button.dataset.view === view));
    const practices = view === "practices";
    practicalPanel.hidden = !practices;
    summaryPanel.hidden = practices;
    discovery.hidden = practices;
    comparisonResults.hidden = practices;
    if (practices) setStatus("Arjen kuvaukset perustuvat kohteiden lähteistettyihin profiileihin.");
    else setStatus("");
  }

  function saveComparisonUrl() {
    const url = new URL(location.href);
    url.searchParams.set("kuukausi", String(month));
    url.searchParams.set("kohteet", comparisonIds.join(","));
    history.replaceState(history.state, "", url);
  }

  function changeMonth() {
    month = Number(monthSelect.value);
    saveComparisonUrl();
    const selected = byId.get(selectedId);
    if (selected) renderSelectedClimate(selected);
    renderComparisonRows(comparisonIds.map((id) => byId.get(id)).filter(Boolean));
    updateMobileColumns();
    updateMonthDisplay();
  }
  monthSelect.addEventListener("change", changeMonth);
  regionSelect.addEventListener("change", () => {
    updateDestinationOptions();
    renderDiscovery();
  });
  destinationSelect.addEventListener("change", () => {
    selectedId = destinationSelect.value;
    renderSelectedDestination();
    addButton.disabled = comparisonIds.length >= MAX_COMPARISON_ITEMS;
  });
  function changeComparison(id, remove = false) {
    const destination = byId.get(id);
    if (!destination) return;
    if (remove) {
      comparisonIds = removeComparisonItem(comparisonIds, id);
      saveComparisonUrl();
      setStatus(`${destination.name} poistettu vertailusta.`);
      renderComparison();
      return;
    }
    const updated = addComparisonItem(comparisonIds, id);
    comparisonIds = updated.ids;
    if (updated.result === "added") saveComparisonUrl();
    const messages = {
      added: comparisonIds.length >= MAX_COMPARISON_ITEMS
        ? `${destination?.name || "Kohde"} lisätty. Vertailussa on enintään neljä kohdetta; poista yksi ennen seuraavaa lisäystä.`
        : `${destination?.name || "Kohde"} lisätty vertailuun.`,
      duplicate: `${destination?.name || "Kohde"} on jo vertailussa.`,
      limit: "Vertailussa voi olla enintään neljä kohdetta. Poista ensin yksi kohde.",
    };
    setStatus(messages[updated.result]);
    renderComparison();
  }
  addButton.addEventListener("click", () => changeComparison(selectedId));
  cardToggle.addEventListener("click", () => {
    showAllCards = !showAllCards;
    renderDiscovery();
    if (showAllCards) cardList.querySelector("a")?.focus();
    else cardToggle.scrollIntoView({ block: "nearest" });
  });
  mobilePair.addEventListener("change", updateMobileColumns);
  mobileToggle.addEventListener("click", () => {
    showAllMobileColumns = !showAllMobileColumns;
    updateMobileColumns();
  });
  jumpLink.addEventListener("click", () => setView("comparison"));
  for (const button of viewButtons) button.addEventListener("click", () => setView(button.dataset.view));

  function fragmentTarget(hash) {
    if (!hash) return null;
    const fragment = hash.slice(1);
    try {
      return document.getElementById(decodeURIComponent(fragment));
    } catch {
      return document.getElementById(fragment);
    }
  }

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = fragmentTarget(anchor.hash);
    if (target && source.contains(target)) source.open = true;
  });

  const hashTarget = fragmentTarget(location.hash);
  if (hashTarget && source.contains(hashTarget)) source.open = true;
  updateDestinationOptions(selectedId);
  renderDiscovery();
  renderComparison();
  setView("comparison");
  source.open = Boolean(hashTarget && source.contains(hashTarget));
  app.hidden = false;
}

if (typeof document !== "undefined") initializeComparison();
