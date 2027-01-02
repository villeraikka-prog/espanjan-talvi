import { season, scene, seasonalPhoto, credit, setFigure } from "./season-photos.mjs";
import { holidayFit } from "./holiday-fit.mjs";
import {weekLinks} from "./week-links.mjs";
import { trip, rememberComparison } from "./trip-state.mjs";
import { travelNotes } from "./travel-notes.mjs";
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
  let month = trip.month ?? comparisonMonth(location.search);
  let showAllCards = false;
  const params = new URLSearchParams(location.search);
  let showAllMobileColumns = params.get("kaikki") === "1";
  let preferredPair = params.get("pari");
  const clear = document.getElementById("comparison-clear");
  const replace = document.getElementById("comparison-replace");
  const oldDestination = document.getElementById("comparison-old");
  const chips = document.getElementById("comparison-selected");

  // Move the existing controls so that changing viewport never resets a selection.
  const narrow = matchMedia("(max-width: 760px)");
  const bar = document.createElement("div");
  bar.className = "compact-compare";
  const edit = createCell("button", "");
  edit.type = "button";
  const names = createCell("span", "");
  const compare = createCell("a", "Vertaa");
  const panel = document.createElement("div");
  panel.id = "comparison-options";
  edit.setAttribute("aria-controls",panel.id);
  edit.append(createCell("strong","Kohteet"),names);
  bar.append(edit,compare);
  const picker = app.querySelector(".comparison-picker");
  const controls = [monthSelect.parentElement, app.querySelector(".comparison-views"),picker,
    app.querySelector(".comparison-selection"),app.querySelector(".comparison-hero__lede")];
  const slots = controls.map(node=>{
    const slot = document.createComment("control");
    node.before(slot);
    return slot;
  });
  function expandChoices(open) {
    panel.hidden = !open;
    edit.setAttribute("aria-expanded",String(open));
  }
  function compactLayout(){
    expandChoices(false);
    if(narrow.matches){
      app.querySelector(".comparison-hero").after(bar,panel);
      bar.prepend(controls[0]);
      panel.append(...controls.slice(1));
      app.classList.add("compact-ready");
    }else{
      controls.forEach((node,i)=>slots[i].after(node));
      bar.remove();
      panel.remove();
      app.classList.remove("compact-ready");
    }
  }
  edit.onclick=()=>expandChoices(panel.hidden);
  panel.addEventListener("keydown",event=>{
    if(event.key==="Escape"){expandChoices(false);edit.focus()}
  });
  compare.onclick=event=>{
    if(!comparisonIds.length){
      event.preventDefault();
      expandChoices(true);
      destinationSelect.focus();
    }else expandChoices(false);
  };
  compactLayout();
  narrow.addEventListener("change",()=>{compactLayout();updateMobileColumns()});

  function updateJump() {
    const practices = app.dataset.view === "practices";
    jumpLink.href = practices ? "#practical-panel" : "#comparison-results";
    jumpLink.firstChild.nodeValue = practices ? "Näytä arjen erot " : "Vertaa kohteita ";
    const go = document.getElementById("comparison-go");
    go.href = jumpLink.hash;
    compare.href = jumpLink.hash;
    compare.textContent = !comparisonIds.length ? "Valitse" : practices ? "Arki" : "Vertaa";
    edit.firstChild.textContent = "Kohteet ("+comparisonIds.length+")";
    names.textContent = comparisonIds.map(id=>byId.get(id).name).join(", ") || "Lisää kohde";
    go.textContent = practices ? "Näytä arjen erot ↓" : "Katso tulokset ↓";
    go.hidden = !comparisonIds.length;
  }

  function updateAddState() {
    const full = comparisonIds.length === MAX_COMPARISON_ITEMS;
    const selected = comparisonIds.includes(selectedId);
    addButton.hidden = full && !selected;
    addButton.disabled = !selectedId || selected || full;
    const label = selected ? "Jo mukana" : "Lisää vertailuun";
    addButton.setAttribute("aria-label", label);
    addButton.querySelector(".add-label").textContent = selected ? "Jo mukana" : "Lisää";
    addButton.querySelector(".add-suffix").hidden = selected;
    replace.hidden = !addButton.hidden;
  }

  function preferPair(id) {
    const other = mobilePair.value.split(",").find(item => item !== id && comparisonIds.includes(item))
      || comparisonIds.find(item => item !== id);
    preferredPair = comparisonIds.filter(item => item === id || item === other).join(",");
    showAllMobileColumns = false;
  }

  function renderSelection(active) {
    const count = active.length;
    const isExample = comparisonIds.join() === DEFAULT_COMPARISON_IDS.join();
    setText("comparison-count", `${isExample ? "Esimerkit" : "Valitut"} ${count} / ${MAX_COMPARISON_ITEMS}`);
    clear.textContent = isExample ? "Aloita oma vertailu" : "Tyhjennä vertailu";
    clear.hidden = !count;
    oldDestination.replaceChildren();
    chips.replaceChildren();
    for (const { id, name } of active) {
      appendOption(oldDestination, id, name);
      const button = createCell("button", `${name} ×`);
      button.type = "button";
      button.setAttribute("aria-label", `Poista ${name} vertailusta`);
      button.addEventListener("click", () => {
        changeComparison(id, true);
        (chips.firstElementChild || destinationSelect).focus({ preventScroll: true });
      });
      chips.append(button);
    }
    updateAddState();
  }

  function renderStationNote(active) {
    const stations = new Map();
    for (const { id, name } of active) {
      const station = DESTINATION_STATIONS.get(id).stationId;
      if (!stations.has(station)) stations.set(station, []);
      stations.get(station).push(name);
    }
    const shared = [...stations.entries()].filter(([, names]) => names.length > 1);
    const stationNote = document.getElementById("shared-station");
    stationNote.hidden = !shared.length;
    stationNote.textContent = shared.map(([stationId, names]) => {
      const station = active.find(item => DESTINATION_STATIONS.get(item.id).stationId === stationId).climate;
      const location = station?.name && station.period ? ` (${station.name}, ${station.period})` : "";
      return `${new Intl.ListFormat("fi").format(names)} käyttävät samaa sääasemaa${location}. Lämpötila ja sademäärä kuvaavat aseman oloja. Rannalla sää voi olla erilainen.`;
    }).join(" ");
  }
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
  document.querySelector(".comparison-month-buttons").replaceChildren(...monthButtons);
  regionSelect.replaceChildren();
  appendOption(regionSelect, "all", "Kaikki alueet");
  for (const region of regions) appendOption(regionSelect, region.id, region.name);

  function filteredItems() {
    return filterDestinations(destinations, regionSelect.value);
  }

  function updateDestinationOptions(preferredId = selectedId) {
    const available = filteredItems();
    destinationSelect.replaceChildren();
    const sorted = sortDestinationOptions(available, regionSelect.value);
    for (const destination of sorted) appendOption(destinationSelect, destination.id, destination.name);
    selectedId = sorted.find(item => item.id === preferredId && !comparisonIds.includes(item.id))?.id
      ?? sorted.find(item => !comparisonIds.includes(item.id))?.id ?? sorted[0]?.id;
    if (selectedId) destinationSelect.value = selectedId;
    renderSelectedDestination();
    updateAddState();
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

  function displayPhoto(destination) {
    return seasonalPhoto(destination.id,month) ?? destination;
  }

  function updateSeason() {
    const period = season(month);
    const hero = app.querySelector(".comparison-hero");
    if (hero.dataset.period === period) return;
    hero.dataset.period = period;
    const [key, title] = {
      winter:["fuengirola-kavely","Fuengirola"],
      spring:["denia-kevat","Les Rotes, Dénia"],
      summer:[null,"Granadella, Jávea"],
      autumn:["xabia-meri","Cala del Tangó, Jávea"]
    }[period];
    const photo = scene(key);
    const image = hero.querySelector("img");
    const place = hero.querySelector(".coast-place");
    const attribution = createCell("a",photo?.author ?? "Diego Delso");
    if (photo) attribution.addEventListener("click", () => { document.getElementById("season-credits").open = true; });
    attribution.href = photo ? "#season-credits" : "#kansikuva";
    place.replaceChildren(title + " · ",attribution);
    const cover = photo ?? {
      image:"/assets/granadella-960.jpg",srcset:"/assets/granadella-960.jpg 960w, /assets/granadella-1920.jpg 1920w",
      imageWidth:1920,imageHeight:467,alt:"Granadellan turkoosi lahti ja rantavarjoja Jáveassa"
    };
    image.alt = cover.alt;
    image.width = cover.imageWidth;
    image.height = cover.imageHeight;
    image.srcset = cover.srcset;
    image.src = cover.image;
    const credits = new Map();
    if (photo) credits.set(key, [title,photo]);
    for (const d of destinations) {
      const current = seasonalPhoto(d.id,month);
      if (!current) continue;
      credits.set(current.key,[d.name,current]);
    }
    const list = document.querySelector("#season-credits ul");
    list.replaceChildren();
    for (const [name,item] of credits.values()) {
      const row = createCell("li",name+" · ");
      row.append(credit(item));
      list.append(row);
    }
    for (const d of destinations) {
      setFigure(document.getElementById(d.id)?.querySelector(".destination-photo"),d.id,month);
    }
  }

  function updateMonthDisplay() {
    updateSeason();
    document.getElementById("comparison-weeks")?.replaceChildren(weekLinks(month,monthName(),true));
    setText("comparison-card-month", monthName());
    monthButtons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === month - 1)));
    document.getElementById("help-choose").href = `/minne-espanjaan/?kuukausi=${month}#valitsin`;
    for (const link of app.querySelectorAll('a[href^="/kohteet/"]:not([href="/kohteet/"])')) {
      const url = new URL(link.href);
      url.searchParams.set("kuukausi", month);
      link.href = url.pathname + url.search + url.hash;
    }
  }

  function updateCardControls() {
    updateJump();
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
      ? (comparisonIds.length ? comparisonIds : DEFAULT_COMPARISON_IDS).map((id) => byId.get(id)).filter(Boolean)
      : sortDestinationOptions(filteredItems(), regionSelect.value);
    const previewTitle = !comparisonIds.length || comparisonIds.join() === DEFAULT_COMPARISON_IDS.join() ? "Tutustu kohteisiin" : "Valittujen kohteiden oppaat";
    const title = allRegions ? (showAllCards ? "Kaikki kohteet" : previewTitle) : regionSelect.selectedOptions[0].textContent;
    setText("comparison-discovery-title", title);
    cardToggle.hidden = !allRegions;
    cardToggle.setAttribute("aria-expanded", String(allRegions && showAllCards));
    cardToggle.textContent = showAllCards ? "Näytä vähemmän" : `Näytä kaikki ${destinations.length} kohdetta`;
    cardList.replaceChildren();
    for (const destination of visible) {
      const article = createCell("article", "", "comparison-place");
      article.dataset.destinationId = destination.id;
      const photo = createCell("div", "", "comparison-place__photo");
      const picture = createCell("picture", "", "responsive-picture");
      const image = document.createElement("img");
      image.loading = "lazy";
      image.decoding = "async";
      const visual = displayPhoto(destination);
      image.alt = visual.alt;
      image.width = visual.imageWidth;
      image.height = visual.imageHeight;
      const sizes = "(max-width: 640px) calc(100vw - 1.4rem), (max-width: 1020px) 44vw, 29vw";
      image.sizes = sizes;
      picture.append(image);
      updatePictureSources(picture, visual.srcset, sizes);
      if (visual.srcset) image.srcset = visual.srcset;
      image.src = visual.image;
      photo.append(picture, createCell("span", destination.regionName, "comparison-place__region"));
      const body = createCell("div", "", "comparison-place__body");
      const actions = createCell("div", "", "comparison-place__actions");
      const toggle = createCell("button", "", "comparison-place__toggle");
      toggle.type = "button";
      toggle.addEventListener("click", () => changeComparison(destination.id, comparisonIds.includes(destination.id)));
      const profile = createCell("a", "Kohdeopas");
      profile.href = destination.profileUrl;
      profile.setAttribute("aria-label", `Kohdeopas: ${destination.name}`);
      actions.append(toggle, profile);
      const [fit, detail] = holidayFit[destination.id];
      body.append(createCell("h3", destination.name), createCell("strong", fit, "holiday-fit"), createCell("p", detail), actions);
      article.append(photo, body);
      cardList.append(article);
    }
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
    const visual = displayPhoto(destination);
    updatePictureSources(selectedPicture, visual.srcset, selectedImageSizes);
    selectedImage.src = visual.image;
    if (visual.srcset) selectedImage.srcset = visual.srcset;
    selectedImage.sizes = selectedImageSizes;
    selectedImage.alt = visual.alt;
    selectedImage.width = visual.imageWidth;
    selectedImage.height = visual.imageHeight;
    const profileLink = document.getElementById("selected-destination-link");
    profileLink.href = destination.profileUrl;
    let slot = document.getElementById("selected-save");
    if (!slot) {
      slot = document.createElement("div");
      slot.id = "selected-save";
      profileLink.after(slot);
    }
    slot.dataset.savePlace = destination.id;
    document.dispatchEvent(new CustomEvent("travel:results"));
    renderPracticalCards();
    updateMonthDisplay();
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
    const firstHeading = createCell("th", "Tieto");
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
      const visual = displayPhoto(destination);
      image.alt = "";
      image.width = visual.imageWidth;
      image.height = visual.imageHeight;
      image.loading = "lazy";
      image.decoding = "async";
      picture.append(image);
      updatePictureSources(picture, visual.srcset, image.sizes);
      if (visual.srcset) image.srcset = visual.srcset;
      image.src = visual.image;
      card.append(picture);
      const label = document.createElement("span");
      label.className = "comparison-destination-head__label";
      const profile = createCell("a", destination.name);
      profile.href = destination.profileUrl;
      label.append(profile, createCell("span", destination.regionName));
      card.append(label);
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "comparison-remove";
      removeButton.textContent = "×";
      removeButton.setAttribute("aria-label", `Poista ${destination.name} vertailusta`);
      removeButton.addEventListener("click", () => {
        changeComparison(destination.id, true);
        const nextControl = [...comparisonHead.querySelectorAll("button")].find((button) => button.getClientRects().length);
        (nextControl || (narrow.matches ? edit : jumpLink)).focus({ preventScroll: true });
      });
      card.append(removeButton);
      header.append(card);
      headerRow.append(header);
    }
    comparisonHead.append(headerRow);
    renderComparisonRows(active);
    setText("comparison-heading", active.length === 0 ? "Valitse kohteet" : active.length === 1
      ? active[0].name : "Näin kohteet eroavat");
    comparisonEmpty.hidden = active.length > 0;
    comparisonWrap.hidden = active.length === 0;
    const fromCard = cardList.contains(document.activeElement);
    const previousIndex = fromCard ? [...cardList.querySelectorAll("button")].indexOf(document.activeElement) : -1;
    if (!showAllCards && regionSelect.value === "all") {
      renderDiscovery();
      if (previousIndex >= 0) {
        const buttons = cardList.querySelectorAll("button");
        (buttons[previousIndex] || buttons[buttons.length - 1] || cardToggle).focus({ preventScroll: true });
      }
    }
    renderSelection(active);
    updateMobilePairs(active);
    updateCardControls();
    renderPracticalCards();
    updateMonthDisplay();
  }

  function updateMobilePairs(active) {
    const previous = preferredPair || mobilePair.value;
    preferredPair = "";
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
    // A hidden destination must not leave a phantom column in the rent header.
    const period = comparisonBody.querySelector(".rent-period");
    if(period) period.colSpan = 1 + (narrow.matches && !showAllMobileColumns ? Math.min(2,comparisonIds.length) : comparisonIds.length);
    mobilePair.disabled = showAllMobileColumns;
    mobileHint.hidden = !showAllMobileColumns;
    mobileToggle.textContent = showAllMobileColumns ? "Näytä kaksi rinnakkain" : "Näytä kaikki kohteet";
    comparisonWrap.scrollLeft = 0;
    const visible = narrow.matches && !showAllMobileColumns && pair.length === 2
      ? pair : comparisonIds;
    renderInsights(visible.map(id => byId.get(id)));
  }

  function renderInsights(places) {
    const advice = document.getElementById("pair-advice");
    renderStationNote(places);
    advice.replaceChildren();
    advice.hidden = places.length < 2;
    comparisonBody.querySelectorAll(".stands-out").forEach(cell => cell.classList.remove("stands-out"));
    if (advice.hidden) return;
    const stationCount = new Set(places.map(d => DESTINATION_STATIONS.get(d.id).stationId)).size;
    const values = places.map(d => {
      const sea = seaTemperatureForMonth(d.sea, month);
      return {
        name: d.name, id: d.id, high: climateValue(d,"high"), low: climateValue(d,"low"),
        rain: climateValue(d,"rain"), sea: Number.isFinite(sea) ? Math.round(sea) : null,
      };
    });
    const lines = [];
    for (const [key, threshold, direction, label] of [
      ["high", 1.5, -1, "Lämpimimmät päivät"],
      ["rain", 15, 1, "Vähiten sadetta"],
      ["sea", 2, -1, "Lämpimin merivesi"],
      ["low", 1.5, -1, "Leudoimmat yöt"]
    ]) {
      if (values.some(d => !Number.isFinite(d[key]))) continue;
      if (stationCount === 1 && ["high", "low", "rain"].includes(key)) continue;
      const sorted = [...values].sort((a,b) => direction * (a[key] - b[key]));
      const first = sorted[0], last = sorted.at(-1);
      const delta = Math.abs(first[key] - last[key]);
      if (delta + 1e-8 < threshold) {
        if (key === "high" && stationCount > 1) {
          const range = delta ? `${formatTemperature(last.high).split(" ")[0]}–${formatTemperature(first.high)}` : formatTemperature(first.high);
          lines.push([delta ? "Päivälämpötiloissa on vain pieni ero" : "Sama päivälämpötila", `Päivän ylin lämpötila on keskimäärin ${range}.`]);
        }
        continue;
      }
      const leaders = sorted.filter(d => d[key] === first[key]);
      for (const cell of comparisonBody.querySelectorAll(`tr[data-metric="${key}"] td`)) {
        if (leaders.some(d => d.id === cell.dataset.destinationId)) cell.classList.add("stands-out");
      }
      if (lines.length >= 2) continue;
      const format = d => key === "rain" ? formatRainfall(d.rain) : key === "sea" ? formatSeaTemperature(d.sea) : formatTemperature(d[key]);
      const group = value => new Intl.ListFormat("fi").format(sorted.filter(d => d[key] === value).map(d => d.name));
      lines.push([label,
        `${group(first[key])} ${format(first)}, ${group(last[key])} ${format(last)}.`]);
    }
    // Weather follows the visible pair. Rent always covers the entire selection.
    const priced = comparisonIds.map(id => byId.get(id)).filter(d => Number.isFinite(d.rent?.value));
    if (priced.length >= 2) {
      const amount = d => calculateIndexedRent(d.rent.value, 60);
      const rates = priced.map(amount);
      const min = Math.min(...rates), max = Math.max(...rates);
      const names = price => new Intl.ListFormat("fi").format(priced.filter(d => amount(d) === price).map(d => d.name));
      const scope = priced.length === comparisonIds.length ? "kaikki " + priced.length : priced.length + "/" + comparisonIds.length;
      const label = `Pitkäaikainen vuokra · ${scope} kohdetta`;
      const euros = n => n.toLocaleString("fi-FI") + " €/kk";
      lines.push([label, min === max ? `60 m²:n arvio on kaikissa sama, ${euros(min)}.` :
        `Edullisin arvio (60 m²) on ${euros(min)} (${names(min)}), kallein ${euros(max)} (${names(max)}).`]);
      if (max - min >= 0.1 * max) {
        for (const cell of comparisonBody.querySelectorAll('tr[data-metric="rent"] td')) {
          const place = priced.find(d => d.id === cell.dataset.destinationId);
          if (place && amount(place) === min) cell.classList.add("stands-out");
        }
      }
    }
    if (!lines.length) lines.push(["Säävertailu", "Katso mittaustiedot taulukosta."]);
    for (const [label, detail] of lines) {
      const line = createCell("p", "");
      line.append(createCell("strong", label), document.createTextNode(detail));
      advice.append(line);
    }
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
      tr.dataset.metric = row.key || "rent";
      const heading = document.createElement("th");
      heading.scope = "row";
      const compact = {high:"Päivän ylin",low:"Yön alin",rain:"Sade",sea:"Merivesi"}[row.key]
        || (row.label.includes("40 m²") ? "40 m²" : row.label.includes("60 m²") ? "60 m²" : "Indeksi");
      const shortLabel = createCell("span", compact, "metric-short");
      shortLabel.setAttribute("aria-hidden","true");
      heading.append(createIcon(row.icon), createCell("span", row.label, "metric-long"),shortLabel);
      if (row === rows[climateMetrics.length]) {
        const divider = document.createElement("tr");
        const label = createCell("th", "Pitkäaikainen vuokra · syyskuu 2026", "rent-period");
        label.colSpan = active.length + 1;
        divider.append(label);
        comparisonBody.append(divider);
      }
      tr.append(heading);
      const shared = active.length === 2 && ["high", "low", "rain"].includes(row.key)
        && DESTINATION_STATIONS.get(active[0].id).stationId === DESTINATION_STATIONS.get(active[1].id).stationId;
      for (const destination of shared ? active.slice(0, 1) : active) {
        const td = document.createElement("td");
        if (shared) {
          td.colSpan = 2;
          td.className = "shared-value";
        } else {
          td.dataset.destinationId = destination.id;
        }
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
    const ids = comparisonIds;
    if (!ids.length) practicalCards.append(createCell("p", "Lisää ensin kohde valikosta."));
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
      const note = travelNotes[id];
      article.append(heading, createCell("p", note.day));
      if (note.map) {
        const map = createCell("a", "Katso pysäkit kartalla");
        map.href = note.map;
        article.append(map);
      }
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
    updateJump();
    setStatus("");
  }

  function saveComparisonUrl() {
    rememberComparison(comparisonIds, month);
    const url = new URL(location.href);
    url.searchParams.set("kuukausi", String(month));
    url.searchParams.set("kohteet", comparisonIds.join(","));
    for (const [key, value] of [
      ["nakyma", app.dataset.view === "practices" ? "arki" : ""],
      ["pari", comparisonIds.length > 2 ? mobilePair.value : ""],
      ["kaikki", showAllMobileColumns ? "1" : ""],
    ]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (["#comparison-results", "#practical-panel"].includes(url.hash)) url.hash = jumpLink.hash;
    history.replaceState(history.state, "", url);
  }

  function changeMonth() {
    const previousSeason = season(month);
    month = Number(monthSelect.value);
    saveComparisonUrl();
    const selected = byId.get(selectedId);
    if (previousSeason !== season(month)) {
      renderSelectedDestination();
      renderDiscovery();
      renderComparison();
      return;
    }
    if (selected) renderSelectedClimate(selected);
    renderComparisonRows(comparisonIds.map((id) => byId.get(id)).filter(Boolean));
    updateMobileColumns();
    updateMonthDisplay();
  }
  monthSelect.addEventListener("change", changeMonth);
  regionSelect.addEventListener("change", () => {
    updateDestinationOptions();
    setStatus("");
    renderDiscovery();
    updateMonthDisplay();
  });
  destinationSelect.addEventListener("change", () => {
    selectedId = destinationSelect.value;
    renderSelectedDestination();
    updateAddState();
    setStatus("");
  });
  function changeComparison(id, remove = false) {
    const destination = byId.get(id);
    if (!destination) return;
    if (remove) {
      comparisonIds = removeComparisonItem(comparisonIds, id);

      setStatus(`${destination.name} poistettu vertailusta.`);
      renderComparison();
      saveComparisonUrl();
      return;
    }
    const updated = addComparisonItem(comparisonIds, id);
    comparisonIds = updated.ids;
    if (updated.result === "added") {
      preferPair(id);
      if (comparisonIds.length < MAX_COMPARISON_ITEMS) updateDestinationOptions(travelNotes[id].alternative);
    }
    const messages = {
      added: comparisonIds.length >= MAX_COMPARISON_ITEMS
        ? `${destination.name} lisätty. Valitse uusi kohde valikosta, jos haluat vaihtaa jonkin neljästä.`
        : `${destination?.name || "Kohde"} lisätty vertailuun.`,
      duplicate: `${destination?.name || "Kohde"} on jo vertailussa.`,
      limit: "Vertailussa voi olla enintään neljä kohdetta. Poista ensin yksi kohde.",
    };
    setStatus(messages[updated.result]);
    renderComparison();
    saveComparisonUrl();
  }
  addButton.addEventListener("click", () => {
    changeComparison(selectedId);
    destinationSelect.focus({ preventScroll: true });
  });
  cardToggle.addEventListener("click", () => {
    showAllCards = !showAllCards;
    renderDiscovery();
    updateMonthDisplay();
    if (showAllCards) cardList.querySelector("a")?.focus();
    else cardToggle.scrollIntoView({ block: "nearest" });
  });
  mobilePair.addEventListener("change", () => { updateMobileColumns(); saveComparisonUrl(); });
  mobileToggle.addEventListener("click", () => {
    showAllMobileColumns = !showAllMobileColumns;
    updateMobileColumns();
    saveComparisonUrl();
  });
  clear.addEventListener("click", () => {
    comparisonIds = [];
    regionSelect.value = "all";
    showAllCards = false;
    updateDestinationOptions();
    renderComparison();
    saveComparisonUrl();
    setStatus("Valitse ensimmäinen kohde.");
    destinationSelect.focus();
  });
  document.getElementById("comparison-switch").addEventListener("click", () => {
    const index = comparisonIds.indexOf(oldDestination.value);
    if (index < 0 || !selectedId || comparisonIds.includes(selectedId)) return;
    const previous = byId.get(comparisonIds[index]);
    comparisonIds[index] = selectedId;
    preferPair(selectedId);
    renderComparison();
    saveComparisonUrl();
    setStatus(`${previous.name} poistettu. ${byId.get(selectedId).name} lisätty vertailuun.`);
    document.getElementById("comparison-go").focus();
  });
  for (const button of viewButtons) button.addEventListener("click", () => {
    setView(button.dataset.view);
    saveComparisonUrl();
  });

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
  renderComparison();
  setView(location.hash === "#practical-panel" || (location.hash !== "#comparison-results" && params.get("nakyma") === "arki") ? "practices" : "comparison");
  source.open = Boolean(hashTarget && source.contains(hashTarget));
  if (params.has("kohteet")) rememberComparison(comparisonIds, month);
  document.addEventListener("travel:restore", () => {
    if (!trip.month || month === trip.month) return;
    monthSelect.value = String(trip.month);
    changeMonth();
  });
  app.hidden = false;
}

if (typeof document !== "undefined") initializeComparison();
