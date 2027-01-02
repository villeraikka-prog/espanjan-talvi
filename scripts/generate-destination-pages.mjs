import { holidayFit } from "../public/assets/holiday-fit.mjs";
import { navigation } from "./navigation.mjs";
import {travelAnswer} from "./travel-answer.mjs";
import {lagoonWalks} from "./lagoon-walks.mjs";
import {coastFit} from "./menor-stays.mjs";
import {withStayFinder} from "./stay-fit.mjs";
import {cities as stayCities,stayMap} from "./stay-map.mjs";
import { cityRoutes } from "./airport-board.mjs";
import { areaChoices } from "./javea.mjs";
import { bookingNotes, beforeBooking } from "./before-booking.mjs";
import { costs as tripSpend } from "./profile-overview.mjs";
import { hotelChoice } from "./expedia-links.mjs";
import { extraRoutes } from "./day-cost.mjs";
import { days } from "./outing-data.mjs";
import { outing } from "./outing.mjs";
import { fuengirolaRide, picassoTickets, vlc_ocean, fue_bioparc, calp_kyyti } from "./travelpayouts-links.mjs";
import { pinatar } from "./pinatar.mjs";
import { fares } from "../public/assets/trip-prices.mjs";
import { leiPages, leiStyle } from "./lei.mjs";
import { fueGuide } from "./fuengirola.mjs";
import { railMap, fuengirolaTips, benidormGuide } from "./coastal-stays.mjs";
import { atlas, coastChoices } from "./directory-atlas.mjs";
import { directoryPair, shortcut } from "./directory-pair.mjs";
import { roquetas } from "./roquetas.mjs";
import { cityDays } from "./city-days.mjs";
import { westernCalida } from "./western-calida.mjs";
import { laManga } from "./la-manga.mjs";
import { marinaGuides } from "./marina-alta.mjs";
import { guardamar } from "./guardamar.mjs";
import { alicanteDay } from "./alicante-day.mjs";
import { itinerary } from "./alicante-week.mjs";
import { areaGuide, areaBill } from "./alicante-areas.mjs";
import { cartagenaDay } from "./cartagena-day.mjs";
import { winterBaseGuide, winterBaseProfiles } from "./costa-almeria-map.mjs";
import { lodging, marMenorStayProfiles, relatedForPlace } from "./holiday-choices.mjs";
import { editorial } from "./editorial.mjs";
import { actions, overview, leads } from "./profile-overview.mjs";
import { travelNotes } from "../public/assets/travel-notes.mjs";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { destinationTravelGuides, travelGuideSourcesCheckedOn } from "./destination-travel-guides.mjs";
import { costaBlancaArticles } from "./travel-guide-expansion.mjs";
import { DESTINATION_ASSESSMENT_METHOD, DESTINATION_CATEGORY_LABELS, DESTINATION_PROFILE_CONTENT_RECORDS, DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID, DESTINATION_RECORDS, DESTINATION_RECORDS_BY_ID, DESTINATION_REGIONS } from "../public/assets/destinations.mjs";
import { DESTINATION_SCORE_CATEGORY_IDS, DESTINATION_SCORE_RECORDS_BY_ID } from "../public/assets/destination-scores.mjs";
import { DESTINATION_SEA_TEMPERATURES, DESTINATION_STATIONS, noaaOisstCellUrl } from "../public/assets/area-comparison.mjs";
import { seaTemperatureForMonth } from "../public/assets/sea-temperature.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = path.join(projectRoot, "public");
const canonicalOrigin = "https://espanjaopas.fi";
const analyticsToken = "3417bf6e12fa4f4cb95039eddd2e5af8";
const regionsByHeading = new Map(DESTINATION_REGIONS.map(({ name, id }) => [name, id]));
const marMenorDestinationIds = new Set(["cartagena", "los-alcazares", "san-pedro-del-pinatar", "la-manga-del-mar-menor"]);

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function modernSrcset(srcset, format) {
  return srcset.replace(/\.jpe?g(?=\s|,|$)/gi, `.${format}`);
}

function renderModernImageSources(srcset, sizes) {
  return ["avif", "webp"].map((format) =>
    `<source type="image/${format}" srcset="${escapeHtml(modernSrcset(srcset, format))}" sizes="${escapeHtml(sizes)}">`,
  ).join("");
}

function textFromHtml(value) {
  return value
    .replace(/<[^>]*>/g, "")
    .replaceAll("&amp;", "&")
    .replaceAll("&nbsp;", "\u00a0")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replace(/\s+/g, " ")
    .trim();
}

function attributesFromTag(tag) {
  return Object.fromEntries([...tag.matchAll(/\b([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value.replaceAll("&amp;", "&")]));
}

function markdownTableCells(line) {
  return line.split("|").slice(1, -1).map((cell) => cell.trim());
}

function getImageCredit(name, sourceUrl, display) {
  const imageSources = readFileSync(path.join(projectRoot, "IMAGE-SOURCES.md"), "utf8");
  const row = imageSources.split(/\r?\n/).find((line) => {
    if (!line.startsWith("|")) return false;
    const cells = markdownTableCells(line);
    return cells[0] === name || cells[0].split(",")[0].trim() === name;
  });
  if (!row) throw new Error(`IMAGE-SOURCES.md has no credit row for ${name}`);
  const cells = markdownTableCells(row);
  const licenseCell = cells[3] || "";
  const recognizedLicense = licenseCell.match(/CC BY-SA 4\.0|CC BY-SA 3\.0|CC BY 2\.0|CC BY 4\.0|CC0 1\.0 Universal Public Domain Dedication|Lähdesivun public domain -dedikaatio \(ei CC0\)|tekijän public domain -dedikaatio[^.]*|Pexels License|Unsplash License/)?.[0];
  const license = recognizedLicense || (/\*\*Public domain\*\*/i.test(licenseCell) && /ei CC0-lisenssimerkintää/i.test(licenseCell)
    ? "tekijän public domain -dedikaatio, ei CC0-lisenssimerkintä"
    : null);
  if (!license) throw new Error(`Image license is not identifiable in IMAGE-SOURCES.md for ${name}`);
  const links = [...licenseCell.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g)].map(([, label, url]) => ({ label, url }));
  const licenseLink = links.find(({ label, url }) => /lisenssi/i.test(label) || /creativecommons\.org|pexels\.com\/legal-pages\/license|unsplash\.com\/license/i.test(url));
  let licenseUrl = license === "Pexels License"
    ? "https://www.pexels.com/legal-pages/license/"
    : licenseLink?.url;
  if (!licenseUrl && license === "CC BY-SA 4.0") licenseUrl = "https://creativecommons.org/licenses/by-sa/4.0/";
  const modification = licenseCell.match(/(?:Koonmuutos|Paikalliset\s+[\d\s]+\/[\d\s]+px|Paikalliset\s+1\s*400\/[\d\s]+px)[^.]*\./)?.[0]?.trim() || "";
  return { display, sourceUrl, license, licenseUrl, modification };
}

export function getClimateStations() {
  const home = readFileSync(path.join(publicRoot, "index.html"), "utf8");
  const stations = new Map();
  for (const [, block] of home.matchAll(/<details class="climate-station">([\s\S]*?)<\/details>/g)) {
    const summary = textFromHtml(block.match(/<summary>([\s\S]*?)<\/summary>/)?.[1] || "");
    const stationMatch = summary.match(/\basema\s+([\dA-Z]+)\s*·\s*([\d–-]+)\s*·/i);
    const stationId = stationMatch?.[1];
    if (!stationId) throw new Error(`Cannot parse AEMET station ID from: ${summary}`);
    const row = block.match(/<tbody>\s*<tr>([\s\S]*?)<\/tr>/i)?.[1] || "";
    const values = [...row.matchAll(/<td>([^<]+)<\/td>/gi)].map(([, value]) => {
      const numeric = value.trim().replace(",", ".");
      return numeric === "–" || numeric === "-" ? null : Number(numeric);
    });
    const sourceUrl = (block.match(/<a href="(https:\/\/www\.aemet\.es\/[^\"]+)"/)?.[1] || "").replaceAll("&amp;", "&");
    if (values.length !== 5 || values.some((value) => !Number.isFinite(value)) || !sourceUrl) {
      throw new Error(`AEMET table is missing a complete January row or source: ${stationId}`);
    }
    stations.set(stationId, {
      id: stationId,
      name: summary.replace(/\s*·\s*asema\s+[\dA-Z]+.*$/i, ""),
      period: stationMatch[2],
      sourceUrl,
      january: { meanC: values[0], dayHighMeanC: values[1], nightLowMeanC: values[2], precipitationMm: values[3], sunshineHours: values[4] },
      monthly: [...block.matchAll(/<tr><th>([^<]+)<\/th>((?:<td>[^<]+<\/td>){5})<\/tr>/g)].map(([, month, cells]) => ({
        month,
        values: [...cells.matchAll(/<td>([^<]+)<\/td>/g)].map(([, value]) => {
          const numeric = value.trim().replace(",", ".");
          return numeric === "–" || numeric === "-" ? null : Number(numeric);
        }),
      })),
    });
  }
  return stations;
}

function getRentalRows() {
  const home = readFileSync(path.join(publicRoot, "index.html"), "utf8");
  const section = home.match(/<section id="vuokrausdata"[\s\S]*?<\/section>/)?.[0] || "";
  if (!section) throw new Error("The dated Idealista source table is missing from the homepage");
  const periodText = textFromHtml(section).match(/syyskuu\s+\d{4}/i)?.[0];
  if (!periodText) throw new Error("The Idealista source table does not disclose its reporting month");
  const rows = new Map();
  for (const match of section.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)) {
    const row = match[0];
    const name = textFromHtml(row.match(/<th scope="row">([\s\S]*?)<\/th>/i)?.[1] || "");
    if (!name) continue;
    const valueText = textFromHtml(row.match(/<td>([^<]+)<\/td>/i)?.[1] || "");
    const value = Number(valueText.replace(",", "."));
    const sourceUrl = (row.match(/<a href="(https:\/\/www\.idealista\.com\/[^\"]+)"/i)?.[1] || "").replaceAll("&amp;", "&");
    if (Number.isFinite(value) && sourceUrl) rows.set(name, { reportArea: name, value, period: "2026-09", unit: "€/m²/kk", sourceUrl, periodText });
  }
  return rows;
}

function getSourceBackedProfileRecord(destination) {
  const editorial = DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID.get(destination.id);
  if (!editorial) throw new Error(`No editorial profile record exists for ${destination.id}`);
  const stationAssignment = DESTINATION_STATIONS.get(destination.id);
  const station = stationAssignment && getClimateStations().get(stationAssignment.stationId);
  const seaCell = DESTINATION_SEA_TEMPERATURES.get(destination.id);
  const rentalName = destination.id === "alicante" ? "Alicante / Alacant" : destination.name;
  const rent = getRentalRows().get(rentalName);
  if (!station || !seaCell || !rent) throw new Error(`AEMET, NOAA or Idealista source data is missing for ${destination.id}`);
  const geographicCoverage = stationAssignment.role === "regional"
    ? `${station.name} on alueellinen vertailuasema, ei paikallinen mittaus kohteessa ${destination.name}.`
    : `${station.name} on kaupunkiasema; yksittäisen asuinalueen olosuhteet voivat poiketa.`;
  return {
    ...destination,
    region: { id: destination.regionId, name: destination.regionName },
    profilePage: editorial.profilePage,
    fitGuidance: editorial.fitGuidance,
    seasonalHighlights: editorial.seasonalHighlights,
    claims: editorial.claims,
    climate: {
      station: { ...station, role: stationAssignment.role, geographicCoverage },
      january: station.january,
    },
    seaSurface: {
      valueC: seaCell.value,
      place: seaCell.place,
      gridCenter: { latitude: seaCell.latitude, longitude: seaCell.longitude },
      dataset: "NOAA/NCEI OISST AVHRR-only v2.1",
      period: "1991–2020",
      month: "January",
      sourceUrl: "https://comet.nefsc.noaa.gov/erddap/griddap/noaa_psl_55a2_880b_1f29.html",
    },
    rentalIndex: {
      ...rent,
      metric: "Idealistan vuokrailmoitusten pyyntihintaindeksi",
      geographicCoverage: `Idealistan ${rent.reportArea}-raporttirivi; ei talvikauden kalustetun vuokrauksen hinta.`,
    },
  };
}

export function getCatalog() {
  const home = readFileSync(path.join(publicRoot, "index.html"), "utf8");
  const groups = [...home.matchAll(/<section class="destination-region" aria-labelledby="([^"]+)">([\s\S]*?)<\/section>/g)].map(([, headingId, contents]) => {
    const heading = textFromHtml(contents.match(new RegExp(`<h2\\s+id="${headingId}"[^>]*>([\\s\\S]*?)<\\/h2>`))?.[1] || "");
    const regionId = regionsByHeading.get(heading);
    if (!regionId) throw new Error(`Unknown destination category heading: ${heading || headingId}`);
    const destinations = [...contents.matchAll(/<article class="destination-card" id="([^"]+)">([\s\S]*?)<\/article>/g)].map(([, id, card]) => {
      const record = DESTINATION_RECORDS_BY_ID.get(id);
      const title = textFromHtml(card.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1] || "");
      const cardLabel = textFromHtml(card.match(/<span class="card-index">([^<]+)<\/span>/)?.[1] || "");
      const placeType = cardLabel.split("·").slice(1).join("·").trim();
      const summary = textFromHtml(card.match(/<p class="destination-fit">([\s\S]*?)<\/p>/)?.[1] || "");
      const figure = card.match(/<figure class="destination-photo">([\s\S]*?)<\/figure>/)?.[1] || "";
      const imageTag = figure.match(/<img\b([^>]*)>/)?.[1] || "";
      const imageAttrs = attributesFromTag(imageTag);
      const sourceAnchor = figure.match(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
      const imageBase = record?.image || {
        src: imageAttrs.src,
        srcset: imageAttrs.srcset,
        sizes: imageAttrs.sizes,
        alt: imageAttrs.alt,
        width: Number(imageAttrs.width),
        height: Number(imageAttrs.height),
        credit: {
          sourceUrl: sourceAnchor?.[1]?.replaceAll("&amp;", "&") || "",
          display: textFromHtml(sourceAnchor?.[2] || "Kuvan lähde").replace(/^Kuvan lähde:\s*/i, ""),
        },
      };
      const image = record?.image || {
        ...imageBase,
        credit: DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID.has(id)
          ? getImageCredit(title, imageBase.credit.sourceUrl, imageBase.credit.display)
          : imageBase.credit,
      };
      if (!title || !placeType || !summary || !image.src || !image.alt || !image.credit?.sourceUrl || !image.credit?.license) {
        throw new Error(`Destination catalog data is incomplete for ${id}`);
      }
      if (/^CC BY(?:-SA)?\b/.test(image.credit.license) && (!image.credit.licenseUrl || !image.credit.modification)) {
        throw new Error(`Creative Commons destination image needs a license link and modification notice: ${id}`);
      }
      return {
        id,
        slug: record?.slug || id,
        name: record?.name || title,
        regionId,
        regionName: record?.region.name || heading,
        placeType: record?.placeType || placeType,
        summary: record?.summary || summary,
        image,
        profileAvailable: Boolean(record || DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID.has(id)),
      };
    });
    return { id: regionId, name: heading, destinations };
  });
  if (groups.length !== 5 || groups.reduce((count, group) => count + group.destinations.length, 0) !== 24) {
    throw new Error("The destination directory source must contain exactly five groups and 24 places");
  }
  const ids = groups.flatMap((group) => group.destinations.map(({ id }) => id));
  if (new Set(ids).size !== 24) throw new Error("Destination IDs in the directory must be unique");
  return groups;
}

function breadcrumbJsonLd(items) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url,
    })),
  }).replaceAll("</script", "<\\/script");
}

function renderHead({ title, description, canonical, breadcrumb, image, monthComparison = false, dayPlan = false }) {
  const ld = breadcrumbJsonLd(breadcrumb);
  const monthAssets = monthComparison ? `
    <link rel="stylesheet" href="/assets/destination-month-comparison.css">
    <script type="module" src="/assets/destination-month-comparison.mjs"></script>
    <script type="module" src="/assets/weather-view.mjs"></script>
    <script type="module" src="/assets/place-guide.mjs"></script>
    <link rel="stylesheet" href="/assets/place-guide.css">` : "";
  return `<!doctype html>
<html lang="fi">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <link rel="canonical" href="${canonical}">
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">
    <meta property="og:image" content="${canonicalOrigin}${escapeHtml(image.src)}">
    <meta property="og:image:alt" content="${escapeHtml(image.alt)}">
    <meta property="og:site_name" content="Espanjaopas">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${canonical}">
    <link rel="preload" href="/assets/fonts/source-sans-3.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/assets/site.css">${monthAssets}${["los-alcazares","san-pedro-del-pinatar"].some(id=>canonical.endsWith("/kohteet/"+id+"/"))?'<link rel="stylesheet" href="/assets/lagoon-walks.css">':""}${Object.keys(stayCities).some(id=>canonical.endsWith("/kohteet/"+id+"/"))?'<link rel="stylesheet" href="/assets/stay-map.css"><script type="module" src="/assets/stay-map.mjs"></script>':""}${/\/kohteet\/(la-manga-del-mar-menor|los-alcazares|san-pedro-del-pinatar)\/$/.test(canonical)?'<link rel="stylesheet" href="/assets/mar-menor.css"><script type="module" src="/assets/la-manga.mjs"></script>':""}${/\/kohteet\/(alicante|malaga)\/$/.test(canonical)?'<link rel="stylesheet" href="/assets/airport-board.css">':""}${/\/kohteet\/(murcia|cadiz)\/$/.test(canonical)?'<link rel="stylesheet" href="/assets/city-walk.css"><script type="module" src="/assets/city-walk.mjs"></script>':""}${canonical.endsWith("/kohteet/vera/")?'<link rel="stylesheet" href="/assets/vera.css"><script type="module" src="/assets/vera.mjs"></script>':""}${dayPlan==="alicante"?'<link rel="stylesheet" href="/assets/alicante.css"><script type="module" src="/assets/alicante.mjs"></script>':""}${canonical.endsWith("/kohteet/javea-xabia/")?'<link rel="stylesheet" href="/assets/javea.css">':""}${/\/kohteet\/(almeria|almerimar)\/$/.test(canonical)?leiStyle+'<link rel="stylesheet" href="/assets/lei-stay.css"><script type="module" src="/assets/lei-stay.mjs"></script>':""}${dayPlan==="fuengirola"?'<link rel="stylesheet" href="/assets/fue.css"><script type="module" src="/assets/fue.mjs"></script>':""}${extraRoutes[dayPlan]?'<link rel="stylesheet" href="/assets/day-cost.css">':""}${dayPlan ? '<link rel="stylesheet" href="/assets/outing.css"><script type="module" src="/assets/outing.mjs"></script>' : ""}${canonical === canonicalOrigin + "/kohteet/" ? '<link rel="stylesheet" href="/assets/directory-atlas.css"><link rel="stylesheet" href="/assets/holiday-guide.css">' : ""}
    <script type="application/ld+json">${ld}</script>
    <script defer src="/assets/site.js"></script>
    <!-- Cloudflare Web Analytics -->
    <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${analyticsToken}"}'></script>
    <!-- End Cloudflare Web Analytics -->
${canonical.endsWith('/kohteet/fuengirola/')?'    <link rel="stylesheet" href="/assets/location-cost.css"><script type="module" src="/assets/location-cost.mjs"></script>\n':""}  </head>`;
}

function renderHeader(activeHref = "") {
  return `<a class="skip-link" href="#sisalto">Siirry sisältöön</a>
    <header class="site-header"><a class="brand" href="/"><span class="brand-mark" aria-hidden="true">E</span><span>Espanjaopas</span></a>${navigation(activeHref)}</header>`;
}

function renderFooter() {
  return `<footer class="site-footer"><a class="footer-brand" href="/">Espanjaopas</a><p>Suomenkielinen opas Espanjan-matkoihin ja pidempään oleskeluun.</p><nav aria-label="Alatunniste"><a href="/toimitusperiaatteet/">Tietoa ja toimitusperiaatteet</a><a href="/tietosuoja/">Tietosuoja</a></nav><p class="footer-meta">Hintojen ja säätietojen lähteet sekä ajankohdat löydät kohdeoppaista.</p></footer>`;
}

function renderBreadcrumbs(items, currentName) {
  return `<nav class="breadcrumbs" aria-label="Murupolku">${items.map(({ name, href }) => `<a href="${href}">${escapeHtml(name)}</a><span aria-hidden="true">/</span>`).join("")}<span aria-current="page">${escapeHtml(currentName)}</span></nav>`;
}

export function renderImage(image, { className = "", eager = false } = {}) {
  const credit = image.credit;
  const sizes = "(max-width: 760px) calc(100vw - 2rem), (max-width: 1100px) 46vw, 620px";
  const licenseText = credit.license
    ? ` Lisenssitieto: ${escapeHtml(credit.license)}${credit.licenseUrl ? ` (<a href="${escapeHtml(credit.licenseUrl)}" rel="noopener">lisenssin ehdot</a>)` : ""}.`
    : "";
  const modification = credit.modification ? ` ${escapeHtml(credit.modification)}` : "";
  const caption = image.caption ? `<span class="guide-photo-caption">${escapeHtml(image.caption)}</span>` : "";
  return `<figure class="destination-profile-photo ${image.caption ? "guide-photo" : className}">
      <picture class="responsive-picture">${renderModernImageSources(image.srcset, sizes)}<img src="${escapeHtml(image.src)}" srcset="${escapeHtml(image.srcset)}" sizes="${sizes}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>
      <figcaption>${caption}<details><summary>Kuvan lähde ja lisenssi</summary><p>${escapeHtml(credit.display)} · <a href="${escapeHtml(credit.sourceUrl)}" rel="noopener">kuvan lähdesivu</a>.${licenseText}${modification}</p></details></figcaption>
    </figure>`;
}

function renderCatalogCard(destination) {
  const credit = destination.image.credit;
  const sizes = "(max-width: 420px) calc(100vw - 2rem), (max-width: 760px) 46vw, (max-width: 1050px) 30vw, 275px";
  const licenseText = credit.license
    ? ` Lisenssitieto: ${escapeHtml(credit.license)}${credit.licenseUrl ? ` (<a href="${escapeHtml(credit.licenseUrl)}" rel="noopener">lisenssin ehdot</a>)` : ""}.`
    : "";
  const modification = credit.modification ? ` ${escapeHtml(credit.modification)}` : "";
  const profileLink = destination.profileAvailable
    ? `<a class="destination-directory-link" href="/kohteet/${escapeHtml(destination.slug)}/">${escapeHtml(destination.name)} <span aria-hidden="true">→</span></a>`
    : `<p class="destination-profile-status">Profiilia ei ole vielä julkaistu.</p>`;
  return `<article class="destination-directory-card" data-destination-card data-save-place="${destination.id}" data-name="${escapeHtml(destination.name)}" data-region="${escapeHtml(destination.regionId)}">
    <figure class="destination-directory-photo"><picture class="responsive-picture">${renderModernImageSources(destination.image.srcset, sizes)}<img src="${escapeHtml(destination.image.src)}" srcset="${escapeHtml(destination.image.srcset)}" sizes="${sizes}" alt="${escapeHtml(destination.image.alt)}" width="${destination.image.width}" height="${destination.image.height}" loading="lazy" decoding="async"></picture><figcaption><details><summary>Kuvan lähde ja lisenssi</summary><p>${escapeHtml(credit.display)} · <a href="${escapeHtml(credit.sourceUrl)}" rel="noopener">kuvan lähdesivu</a>.${licenseText}${modification}</p></details></figcaption></figure>
    <div class="destination-directory-card__body"><div class="catalog-location"><p class="eyebrow">${escapeHtml(destination.regionName)}</p><a hidden href="#kartta" data-locate="${destination.id}" aria-label="${escapeHtml(destination.name)} kartalla">Kartalle</a></div><h3>${profileLink}</h3><p class="destination-directory-type">${escapeHtml(holidayFit[destination.id][0])}</p><p>${escapeHtml(holidayFit[destination.id][1])}</p>${shortcut(destination.id,travelNotes[destination.id].alternative)}</div>
  </article>`;
}

function renderDirectory(groups) {
  const canonical = `${canonicalOrigin}/kohteet/`;
  const publishedCount = groups.flatMap((group) => group.destinations).filter(({ profileAvailable }) => profileAvailable).length;
  const breadcrumb = [
    { name: "Etusivu", url: `${canonicalOrigin}/` },
    { name: "Kohteet", url: canonical },
  ];
  const description = "Minne Espanjaan lomalle? Katso kartalta 24 Manner-Espanjan kohdetta. Vertaa kahden kohteen säätä, rantoja ja liikkumista sekä laske loman hinta.";
  const cover=groups.flatMap(g=>g.destinations).find(d=>d.id==="javea-xabia").image;
  return `${renderHead({ title: "Espanjan lomakohteet kartalla – vertaa 24 kohdetta | Espanjaopas", description, canonical, breadcrumb, image: cover })}
  <body>
    ${renderHeader("/kohteet/")}
    <main id="sisalto" class="article-shell article-shell-wide destination-directory-page">
      ${renderBreadcrumbs([{ name: "Etusivu", href: "/" }], "Kohteet")}
      <header class="destination-directory-heading">
        <div class="directory-lead">
          <p class="eyebrow">${publishedCount} kohdetta Manner-Espanjassa</p>
          <h1>Espanjan lomakohteet kartalla</h1>
          <p class="lede">Idässä Costa Blancalla voit yhdistää rannan ja kaupunkiloman Alicantessa. Etelässä Aurinkorannikolla voit yöpyä Fuengirolassa ja käydä junalla Málagassa.</p>
          <nav class="directory-quick-links" aria-label="Lomakohteiden haku ja vertailu"><a href="#kartta">Avaa kartta</a><a href="#kohdepari">Vertaa kahta</a><a href="#kohdelista">Kohdelista</a><a href="#rannikot">Rannikot</a><a href="#lomatoiveet">Lomatyypit</a><a href="/espanjan-halvimmat-lomakohteet/">Halvimmat hotelliyöt</a></nav>
        </div>
        ${renderImage(cover,{className:"directory-cover",eager:false})}
      </header>
      ${atlas(groups)}
      ${directoryPair(groups)}
      ${coastChoices(groups)}
      <section><h2>Päiväretket Alicantesta ja Benidormista</h2><p><a href="/artikkelit/altea/">Altean vanhakaupunki ja La Rodan ranta</a> · <a href="/artikkelit/villajoyosa/">Villajoyosan värikkäät talot ja suklaamuseo</a></p></section>
      <section id="kohdelista" aria-labelledby="list-title"><h2 id="list-title">Matkakohteet alueittain</h2>
      <div class="destination-directory-filters" id="destination-directory-controls" hidden>
        <label for="destination-search">Hae kohdetta<input id="destination-search" type="search" autocomplete="off" placeholder="Esim. Málaga tai Mar Menor"></label>
        <label for="destination-region-filter">Rajaa alueen mukaan<select id="destination-region-filter"><option value="all">Kaikki alueet</option>${groups.map((group) => `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>`).join("")}</select></label>
        <button type="button" class="reset-filter" id="clear-directory" hidden>Näytä kaikki</button>
        <p id="destination-directory-status" role="status" aria-live="polite">Näytetään kaikki 24 kohdetta.</p>
        <p id="directory-suggestion" hidden></p>
<a id="menor-map" href="/artikkelit/costa-calida-ilman-autoa/#kartta-los-alcazares" hidden>Mar Menorin pysäkit kartalla</a>
      </div>
      <div class="destination-directory-groups">${groups.map((group) => `<section class="destination-directory-region" id="region-${escapeHtml(group.id)}" data-destination-group="${escapeHtml(group.id)}" aria-labelledby="${escapeHtml(group.id)}-heading"><div class="section-heading"><p class="eyebrow">${escapeHtml(group.destinations.length)} kohdetta</p><h2 id="${escapeHtml(group.id)}-heading">${escapeHtml(group.name)}</h2></div><div class="destination-directory-grid">${group.destinations.map(renderCatalogCard).join("")}</div></section>`).join("")}</div>
      </section>
    </main>
    ${renderFooter()}
    <script type="module" src="/assets/destination-directory.mjs"></script>
    <script type="module" src="/assets/holiday-guide.mjs"></script>
    <script type="module" src="/assets/directory-pair.mjs"></script>
  </body>
</html>
`;
}

function renderClaims(record) {
  return record.claims.map((claim) => {
    const sources = claim.sources?.length
      ? `<ul class="destination-source-links">${claim.sources.map((url) => `<li><a href="${escapeHtml(url)}" rel="noopener">${escapeHtml(new URL(url).hostname.replace(/^www\./, ""))}</a></li>`).join("")}</ul>`
      : "";
    return `<article class="destination-profile-claim"><p class="eyebrow">${escapeHtml(DESTINATION_CATEGORY_LABELS[claim.categoryId] || claim.categoryId)}</p><p>${escapeHtml(claim.statement)}</p><details><summary>Lähteet ja alue</summary><p class="small-note">${escapeHtml(claim.geographicScope)} Tarkistettu ${finnishDate(claim.checkedOn)}.</p>${sources}</details></article>`;
  }).join("");
}

function formatEditorialScore(score) {
  return `${score.toLocaleString("fi-FI", { maximumFractionDigits: 1 })}/5`;
}

function renderFiveStars(score) {
  const full = Math.floor(score);
  const half = score - full === 0.5;
  return Array.from({ length: 5 }, (_, index) => {
    const state = index < full ? "full" : index === full && half ? "half" : "empty";
    return `<span class="destination-rating-star destination-rating-star--${state}" aria-hidden="true">★</span>`;
  }).join("");
}

const eventCalendars = new Map([
  ["almerimar", ["Almerimarin tapahtumat", "https://www.culturaelejido.com/eventos-almerimar/"]],
  ["orihuela-costa", ["Orihuela Costan tapahtumat", "https://www.orihuela.es/local/orihuela-costa/"]],
  ["la-manga-del-mar-menor", ["San Javierin ja La Mangan ohjelma", "https://turismo.sanjavier.es/agenda/"]],
  ["puerto-de-mazarron", ["Mazarrónin tapahtumat", "https://www.turismoregiondemurcia.es/es/agenda?accesible=si&buscar=si&localidad=mazarron"]],
]);

export function renderRatingCard(assessment, label, destinationId) {
  if (assessment.score === null) {
    const calendar = eventCalendars.get(destinationId);
    const link = calendar ? `<a href="${escapeHtml(calendar[1])}">${escapeHtml(calendar[0])}</a>` : "";
    return `<article class="destination-rating-card destination-rating-card--unassessed"><h3>${escapeHtml(label)}</h3><p class="destination-rating-unassessed">Tapahtumia emme ole pisteyttäneet. Katso ohjelma omille matkapäivillesi.</p>${link}</article>`;
  }
  if (!assessment.publicDescription || !assessment.scope || !assessment.sources.length || !assessment.checkedOn) {
    throw new Error(`Published destination rating is missing copy or source metadata: ${assessment.categoryId}`);
  }
  const checkedOn = finnishDate(assessment.checkedOn);
  const sources = assessment.sources.map((url) => `<li><a href="${escapeHtml(url)}" rel="noopener">${escapeHtml(new URL(url).hostname.replace(/^www\./, ""))}</a></li>`).join("");
  const categoryScope = assessment.scope === DESTINATION_ASSESSMENT_METHOD.sharedScope
    ? ""
    : `<p class="small-note">${escapeHtml(assessment.scope)}</p>`;
  return `<article class="destination-rating-card"><h3>${escapeHtml(label)}</h3><div class="destination-rating-card__score"><span class="destination-rating-stars" aria-hidden="true">${renderFiveStars(assessment.score)}</span><span class="destination-rating-sr-only">${escapeHtml(assessment.score.toLocaleString("fi-FI", { maximumFractionDigits: 1 }))} tähteä viidestä</span><strong aria-hidden="true">${formatEditorialScore(assessment.score)}</strong></div><p class="destination-rating-description">${escapeHtml(assessment.publicDescription)}</p><details class="destination-rating-details"><summary>Lähteet ja tarkistuspäivä</summary>${categoryScope}<p class="small-note">Tarkistettu ${escapeHtml(checkedOn)}.</p><ul class="destination-source-links">${sources}</ul></details></article>`;
}

function renderAssessments(record) {
  const scoreRecord = DESTINATION_SCORE_RECORDS_BY_ID.get(record.id);
  if (!scoreRecord || scoreRecord.profilePublication.status !== "ready") {
    throw new Error(`Destination profile is not approved for publication: ${record.id}`);
  }
  const cards = DESTINATION_SCORE_CATEGORY_IDS.map((categoryId, index) => {
    const assessment = scoreRecord.assessments[index];
    if (assessment.categoryId !== categoryId) throw new Error(`Wrong score category order for ${record.id}`);
    return renderRatingCard(assessment, DESTINATION_CATEGORY_LABELS[categoryId], record.id);
  }).join("");
  const scale = DESTINATION_ASSESSMENT_METHOD.scale.map(({ score, label }) => `<li><strong>${score}/5</strong><span>${escapeHtml(label)}</span></li>`).join("");

  return `<section class="destination-profile-section destination-assessment" aria-labelledby="${record.id}-assessment-title"><div class="section-heading"><p class="eyebrow">Toimituksen arvio</p><h2 id="${record.id}-assessment-title">Millainen ${escapeHtml(record.name)} on talvella?</h2></div><div class="destination-rating-grid">${cards}</div><details class="destination-method"><summary>Miten arviot tehdään?</summary><p>${escapeHtml(DESTINATION_ASSESSMENT_METHOD.explanation)}</p><p>${escapeHtml(DESTINATION_ASSESSMENT_METHOD.sharedScope)}</p><ol class="destination-rating-scale">${scale}</ol><p><a href="/toimitusperiaatteet/#arviointiperusteet">Mitä kussakin osa-alueessa arvioidaan?</a></p><p>${escapeHtml(DESTINATION_ASSESSMENT_METHOD.limitation)}</p><p>Tähdistä ei lasketa yhteispisteitä.</p></details></section>`;
}

function renderTorreviejaWinterStay(record) {
  if (record.id !== "torrevieja") return "";
  const station = getClimateStations().get(record.climate.station.id);
  const winterMonths = [["Marras", "Marraskuu"], ["Joulu", "Joulukuu"], ["Tammi", "Tammikuu"], ["Helmi", "Helmikuu"], ["Maalis", "Maaliskuu"]];
  const weatherRows = winterMonths.map(([month, label]) => {
    const values = station?.monthly.find((row) => row.month === month)?.values;
    if (!values || values.some((value) => !Number.isFinite(value))) {
      throw new Error(`Missing winter climate values for Torrevieja's comparison station: ${month}`);
    }
    const temperature = (value) => value.toLocaleString("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return `<tr><th scope="row">${label}</th><td>${temperature(values[1])}</td><td>${temperature(values[2])}</td><td>${values[3].toLocaleString("fi-FI")}</td><td>${values[4].toLocaleString("fi-FI")}</td></tr>`;
  }).join("");
  return `<section class="destination-profile-section" aria-labelledby="torrevieja-long-stay-title">
        <div class="section-heading"><p class="eyebrow">1–6 kuukauden talvi</p><h2 id="torrevieja-long-stay-title">Torrevieja talvella: valitse arki ennen näköalaa</h2></div>
        <p>Jos haluat hoitaa ostokset kävellen ja syödä illalla satamassa, aloita asunnonhaku keskustasta. La Matassa pitkälle hiekkarannalle pääsee helposti. Eteläisissä kaupunginosissa tarkista erityisesti iltabussin pysäkki.</p>
        <div class="destination-fit-grid">
          <article><h3>Keskusta ja Playa del Cura</h3><p>Playa del Cura on keskustan kaupunkiranta lähellä Juan Aparicion rantakävelyä. Aloittaisimme asuntohaun täältä, jos haluat yhdistää keskustassa asioinnin ja merenrannan. Tarkista silti oman korttelin ruokakauppa ja pysäkki: rannan läheisyys ei ratkaise kaikkia arkimatkoja.</p><p><a href="https://turismo.torrevieja.es/es/poi/playa-del-cura">Matkailutoimiston kuvaus Playa del Curasta</a></p></article>
          <article><h3>Los Locos</h3><p>Los Locos on kaupunkiranta, jonka rantakadulla on ravintoloita. Jos käyt usein keskustassa, tarkista myös paluumatka illalla. Kaupungin lokakuun 2026 tiedotteessa linjan 8 reittiä muutettiin rantakadun töiden vuoksi, joten tarkista pysäkit kumpaankin suuntaan.</p><p><a href="https://turismo.torrevieja.es/es/poi/playa-de-los-locos">Los Locosin virallinen rantakuvaus</a></p></article>
          <article><h3>La Mata</h3><p>La Matan pitkä hiekkaranta sopii talvisiin kävelyihin. Pohjoispäässä on Torrelamatan kyläkeskus ja etelässä Molino del Aguan dyynit. Linja 8 vie Torreviejan keskustaan. Katso ennen varausta, kuinka kaukana lähin pysäkki on asunnolta ja milloin viimeinen bussi palaa La Mataan.</p><p><a href="https://turismo.torrevieja.es/es/poi/playa-de-la-mata">La Matan rannan pohjois- ja eteläosa</a></p></article>
          <article><h3>Los Balcones ja Lago Jardín</h3><p>Nämä eteläiset asuinalueet ovat eri valinta kuin keskustaranta. Kunnan tiedotteen mukaan linja 2 yhdistää ne sairaalaan ja keskustan Gregorio Marañónille ilman vaihtoa 2.11.2026 alkaen. Jos harkitset asuntoa täältä ilman autoa, varmista kauppareitti ja bussin paluuvuoro. Auto voi olla hyödyllinen, jos viikoittaiset matkat eivät sovi reitin tai aikataulun varaan.</p></article>
        </div>
        <p class="small-note">Aluekuvaukset ja liikennelähteet tarkistettu 11.11.2026. <a href="https://torrevieja.es/es/noticias/2026-10-26-lineas-1-2-autobus-urbano-conectaran-directamente-centro-sin-transbordo">Kaupungin tiedote linjoista 1, 2 ja 8</a> sekä <a href="https://turismo.torrevieja.es/es/planifica/como-desplazarse">virallinen liikkumisohje</a>. Rantasivujen kesäpalvelut eivät vahvista talven aukioloja. Tarkista reitit ja palvelut omalle oleskeluajalle.</p>
        <h3>Marras–maaliskuun päivät ja yöt vertailuasemalla</h3>
        <p>Talven keskellä yöt ovat viileämpiä kuin marraskuussa. Varmista vuokranantajalta lämmitys, sen kulut ja asunnon talvikunto; ulkoilman keskiarvosta ei voi päätellä sisälämpötilaa.</p>
        <p class="small-note">AEMET: ${escapeHtml(station.name)}, asema ${escapeHtml(station.id)}, ${escapeHtml(station.period)}. Elchen kunnassa sijaitseva alueellinen vertailuasema, ei Torreviejan paikallinen mittaus. Historiallisia keskiarvoja, eivät ennusteita.</p>
        <div class="table-wrap" role="region" tabindex="0" aria-label="Torreviejan alueellisen vertailuaseman talvikuukaudet"><table><caption>Marras–maaliskuu · AEMET ${escapeHtml(station.period)}</caption><thead><tr><th scope="col">Kuukausi</th><th scope="col">Päivän ylin keskimäärin (°C)</th><th scope="col">Yön alin keskimäärin (°C)</th><th scope="col">Sadetta (mm/kk)</th><th scope="col">Aurinkoa (h/kk)</th></tr></thead><tbody>${weatherRows}</tbody></table></div>
        <p class="small-note"><a href="${escapeHtml(station.sourceUrl)}">AEMETin kuukausinormaalit ja muuttujien määritelmät</a>. Luvut ovat samasta asemataulukosta kuin etusivun vertailutiedot.</p>
        <h3>Pyydä tarjous koko talvijaksolle</h3><p>Idealistan neliöhinta kuvaa pitkäaikaisten vuokra-asuntojen pyyntihintoja. Kalustettu asunto marraskuusta maaliskuuhun voi maksaa enemmän tai vähemmän. Pyydä kirjallinen kokonaishinta omalle ajanjaksollesi sekä tiedot sähköstä, vedestä, lämmityksestä ja vakuudesta. <a href="/vuokraus/">Talviasunnon tarkistuslista</a> auttaa sopimuksen ja talvikunnon arvioinnissa.</p><p><a href="/espanja-ilman-autoa/">Vertaa Torreviejaa muihin autottoman talven vaihtoehtoihin</a>.</p>
      </section>`;
}

function renderHighlights(record) {
  const groups = ["culture-and-sights", "events", "beaches-and-outdoors", "restaurants-and-shopping"];
  const content = groups.map((categoryId) => {
    const items = record.seasonalHighlights.filter((item) => item.categoryId === categoryId);
    if (!items.length) return "";
    const cards = items.map((item) => {
      const sourceLinks = [
        { label: "virallinen lähde", url: item.source },
        ...(item.additionalSources ?? []),
      ].map(({ label, url }) => `<a href="${escapeHtml(url)}" rel="noopener">${escapeHtml(label)}</a>`).join(" · ");
      return `<article class="destination-highlight"><p class="eyebrow">${escapeHtml(item.period)}</p><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.text)}</p><details class="highlight-sources"><summary>Lähteet · ${finnishDate(item.checkedOn)}</summary><p class="small-note">${sourceLinks}</p></details></article>`;
    }).join("");
    return `<div class="destination-highlight-group"><h3>${escapeHtml(DESTINATION_CATEGORY_LABELS[categoryId])}</h3><div class="destination-highlight-grid">${cards}</div></div>`;
  }).join("");
  return `<section class="destination-profile-section destination-winter-highlights" aria-labelledby="${record.id}-highlights-title"><div class="section-heading"><p class="eyebrow">Paikallista nähtävää</p><h2 id="${record.id}-highlights-title">Mitä täällä voi tehdä?</h2></div>${content}</section>`;
}

function renderTravelSources(sources) {
  return sources.map(([label, url]) => `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>`).join(" · ");
}

function renderMonthComparison(record, stationCoverage) {
  const station = getClimateStations().get(record.climate.station.id);
  const sea = record.seaSurface;
  const months = ["Tammikuu", "Helmikuu", "Maaliskuu", "Huhtikuu", "Toukokuu", "Kesäkuu", "Heinäkuu", "Elokuu", "Syyskuu", "Lokakuu", "Marraskuu", "Joulukuu"];
  const byMonth = new Map(station?.monthly.map(({ month, values }) => [month, values]));
  const fields = [
    ["mean", "Kuukauden keskilämpötila", "°C"],
    ["high", "Päivän ylin keskimäärin", "°C"],
    ["low", "Yön alin keskimäärin", "°C"],
    ["rain", "Sademäärä", "mm"],
    ["sunshine", "Auringonpaistetta", "h"],
    ["sea", "Meriveden pintalämpötila", "°C"],
  ];
  const comparedFields = [1, 2, 3, 5];
  const defaultMonths = destinationTravelGuides.has(record.id) ? [6, 9] : [1, 2];
  const rows = months.map((name, index) => {
    const air = byMonth.get(name.replace(/kuu$/, ""));
    const seaTemperature = seaTemperatureForMonth(sea.gridCenter, index + 1);
    if (!air || !air.slice(0, 4).every(Number.isFinite) || (air[4] !== null && !Number.isFinite(air[4])) || !Number.isFinite(seaTemperature)) {
      throw new Error(`Missing monthly AEMET or NOAA/OISST values for ${record.id}: ${name}`);
    }
    const values = [...air, Math.round(seaTemperature)];
    const formatted = fields.map(([, , unit], column) => {
      const value = values[column];
      return value === null ? "—" : `${value.toLocaleString("fi-FI", { maximumFractionDigits: 1 })} ${unit}`;
    });
    return { name, values: formatted };
  });
  const pickers = defaultMonths.map((initial, index) => {
    const label = index === 0 ? "Ensimmäinen kuukausi" : "Toinen kuukausi";
    const options = months.map((name, month) => `<option value="${month + 1}"${initial === month + 1 ? " selected" : ""}>${name}</option>`).join("");
    return `<label>${label}<select data-month-picker disabled>${options}</select></label>`;
  }).join("");
  const headings = defaultMonths.map((month) => `<th scope="col" data-compared-month>${rows[month - 1].name}</th>`).join("");
  const comparisonRows = comparedFields.map((index) => {
    const [id, label] = fields[index];
    return `<tr data-compared-metric="${id}"><th scope="row">${label}</th>${defaultMonths.map((month) => `<td>${rows[month - 1].values[index]}</td>`).join("")}</tr>`;
  }).join("");
  const annualHeadings = fields.map(([, label]) => `<th scope="col">${label}</th>`).join("");
  const annualRows = rows.map(({ name, values }, index) => `<tr data-climate-month="${index + 1}"><th scope="row">${name}</th>${values.map((value, column) => `<td data-climate-metric="${fields[column][0]}">${value}</td>`).join("")}</tr>`).join("");
  const first=rows[defaultMonths[0]-1];
  const timing={
    benidorm:'Jos valitset hotellia kesäkuulle, <a href="/artikkelit/espanja-kesakuussa/#lomaviikko">katso Benidormin rantaviikon ohjelma</a>. Jos illat kuluvat retkillä, <a href="/artikkelit/fuengirola-vai-benidorm/#laskuri">laske, kannattaako puolihoito</a>.',
    denia:'<a href="/artikkelit/espanja-huhtikuussa/#saa">Vertaa huhtikuun ilman ja meriveden lämpöä</a> ennen kuin maksat lisää rantahotellista.',
    "guardamar-del-segura":'Jos valitset touko- ja kesäkuun välillä, <a href="/artikkelit/espanja-kesakuussa/#rantapaiva">katso, milloin meri lämpenee uintiin</a>.'
  }[record.id];
  return {first,timing,html:`<article id="kuukausivertailu" class="destination-background-card destination-month-comparison" aria-labelledby="${record.id}-climate-title">
          <h3 id="${record.id}-climate-title">Vertaa kahta matkakuukautta</h3>
          <p><a href="/artikkelit/milloin-espanjaan/#saakalenteri?kohde=${record.id}">Etsi sopiva matkakuukausi säätoiveillasi</a></p>
          <p><a href="/meriveden-lampotila-espanjassa/#haku-${record.id}">Hae uintikuukaudet meriveden lämpötilan mukaan</a>${["alicante","malaga","calp","javea-xabia","benidorm","cadiz"].includes(record.id)?` · <a href="/meriveden-lampotila-espanjassa/#rannat-${record.id}">Vertaa rantoja ja uimakautta</a>`:""}</p>
          <div class="destination-month-comparison__controls" role="group" aria-label="Vertailtavat kuukaudet">${pickers}</div>
          <table class="destination-month-comparison__table"><caption class="destination-month-comparison__sr-only">Valittujen kuukausien ilmastokeskiarvot</caption><thead><tr><th scope="col">Mittari</th>${headings}</tr></thead><tbody>${comparisonRows}</tbody></table>
          <p class="destination-month-comparison__sr-only" role="status" data-month-status></p>
          <noscript><p class="small-note">Taulukossa näkyvät kaikki kuukaudet. Voit vertailla kahta kuukautta rinnakkain, kun otat JavaScriptin käyttöön.</p></noscript>
          <p class="small-note">Luvut ovat historiallisia keskiarvoja. <a href="${escapeHtml(station.sourceUrl)}">AEMETin asema ${escapeHtml(station.id)}</a> · ${escapeHtml(station.name)} · ${escapeHtml(station.period)}. ${escapeHtml(stationCoverage)}</p>
          <p class="small-note">Merivesi · ${escapeHtml(sea.place)}, <a href="${escapeHtml(sea.sourceUrl)}">NOAA/OISST ${escapeHtml(sea.period)}</a>. Arvio kuvaa merialueen 0,25° ruutua. Rannan tai Mar Menorin laguunin vesi voi poiketa ruudun arvosta.</p>
          <details><summary>Katso koko vuoden ilmastotaulukko</summary><div class="table-wrap" role="region" tabindex="0" aria-label="Koko vuoden ilmastotaulukko"><table><caption>AEMET ja NOAA/OISST kuukausittain</caption><thead><tr><th scope="col">Kuukausi</th>${annualHeadings}</tr></thead><tbody>${annualRows}</tbody></table></div></details>
        </article>`};
}

const airportLinks = {
  "alicante": [
    "alicanten-lentokentalta-keskustaan",
    "C6-bussilla kentältä Alicanten keskustaan"
  ],
  "malaga": [
    "malagan-lentokentalta-keskustaan",
    "Málagan lentoasemalta keskustaan junalla tai bussilla"
  ],
  "benidorm": [
    "alicanten-lentokentalta-benidormiin",
    "Lentoasemalta Benidormiin ja takaisin"
  ],
  "calp": [
    "alicanten-lentokentalta-calpiin",
    "Calpen bussit ja vaihdot lentoasemalta"
  ]
};

function renderTravelGuide(record, guide) {
  const areas = guide.areas.map(([name, text], index) => `<article id="majoitus-${index + 1}"><h3>${escapeHtml(name)}</h3><p>${escapeHtml(text)}</p></article>`).join("");
  const days = guide.days.map(([name, text], index) => `<li><strong>${index === 2 ? "Lisäpäivä" : `Päivä ${index + 1}`} · ${escapeHtml(name)}</strong><p>${escapeHtml(text)}</p></li>`).join("");
  // Place each planning step alongside the season it concerns, including without JS.
  const nextBySeason = {
    alicante: {
      0: 'Jos lähtöpäivä joustaa, <a href="/lomaviikon-saa/#viikot-3-alicante-0">vertaa maaliskuun lomaviikkoja Alicantessa</a>.',
      1: '<a href="/artikkelit/espanja-kesakuussa/#juhannus">Katso, missä yöpyä juhannuksena</a>, jos haluat nukkua rauhassa.',
      3: 'Lasten kanssa voit poimia sisä- ja ulkopäivät <a href="/artikkelit/hiihtoloma-espanjassa/#viikko">Alicanten hiihtolomaohjelmasta</a>.'
    },
    malaga: {
      0: 'Jos suunnittelet kävelylomaa, <a href="/lomaviikon-saa/#viikot-4-malaga-0">vertaa Málagan huhtikuun viikkoja</a>.',
      3: 'Jos haluat yhdistää kaupunkipäiviin uintia, <a href="/artikkelit/hiihtoloma-espanjassa/#allas">tarkista Fuengirolan hotellien allaslämmitys</a> ennen varausta.'
    },
    fuengirola: {3:'Jos harkitset myös Costa Blancaa, <a href="/artikkelit/fuengirola-vai-benidorm/#talvi">vertaa Fuengirolan ja Benidormin helmikuun säätä</a>.'},
    valencia: {1:'<a href="/lomaviikon-saa/#viikot-6-valencia-0">Vertaa kesäkuun viikkoja Valenciassa</a>, ennen kuin päätät matkan ajankohdan.'},
    torrevieja: {1:'Jos veden lämpö ratkaisee lähtöpäivän, <a href="/artikkelit/espanja-kesakuussa/#rantapaiva">vertaa kesäkuun uimakelejä eri rannikoilla</a>.'}
  };
  const seasons = guide.seasons.map((text,i) => {
    const next=nextBySeason[record.id]?.[i];
    return `<li>${escapeHtml(text)}${next?" "+next:""}</li>`;
  }).join("");
  const arrivalLink = record.id === "alicante"
    ? '<a href="/artikkelit/alicanten-lentokentalta-keskustaan/">Katso C6-bussin pysäkit, liput ja paluumatka</a>.'
    : record.id === "torrevieja"
    ? '<a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#matkaohje">Katso L40-bussin lähtöpaikka ja paluuohje</a> tai <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#kuljetuslaskuri">vertaa kuuden alueen jatkoyhteyksiä ja taksihintoja</a>. <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#meno-paluu">Laske bussin ja taksin yhteishinta mennen tullen</a>. '
    : "";
  return `<section class="destination-profile-section" aria-labelledby="majoitusalueet">
        <div class="section-heading"><h2 id="majoitusalueet">${stayCities[record.id]?.title || (record.id==="alicante"?"Missä päin Alicantea kannattaa yöpyä?":"Missä kannattaa majoittua?")}</h2></div>${stayMap(record.id)}
        ${record.id==="alicante"?areaGuide:record.id === "fuengirola" ? `<div class="sol-layout">${railMap}<div class="sol-areas">${areas}</div></div>` : `<div class="destination-fit-grid">${areas}</div>`}
        <p class="small-note">${record.id==="alicante"?"Tarkistettu 27.12.2026 · ":""}${renderTravelSources(guide.areaSources)}</p>${record.id === "fuengirola" ? fuengirolaTips : lodging(record.id,escapeHtml)}${hotelChoice(record.id)}${record.id==="alicante"?areaBill:""}
        <h3 id="saapuminen">${record.id==="alicante"?"Alicanten lentokentältä keskustaan ja rannalle":"Lentoasemalta perille"}</h3>
        <p>${escapeHtml(guide.arrival)}${fares[record.id]?` <a href="/budjetti/?kohde=${record.id}#lomabudjetti">Katso lippujen hinnat ja laske lomabudjetti</a>.`:""} ${arrivalLink}<a href="/espanja-ilman-autoa/">Vertaa muita kohteita ja yhteyksiä ilman autoa</a>.</p>
        <p class="small-note">${record.id==="alicante"?"Tarkistettu 27.12.2026 · ":""}${renderTravelSources(guide.arrivalSources)}</p>${record.id === "fuengirola" ? fuengirolaRide : ""}
        ${cityRoutes(record.id)}
      </section>
      <section class="destination-profile-section" aria-labelledby="tekemista">
        <div class="section-heading"><h2 id="tekemista">${record.id === "fuengirola" ? "Fuengirolan nähtävyydet ja päiväretket" : record.id==="alicante" ? "Alicante 3, 5 tai 7 päivässä ilman autoa" : "Mitä tehdä 2–3 päivässä?"}</h2></div>
        ${record.id==="alicante"?itinerary:`<ul class="numbered-list">${days}</ul>`}${record.id === "fuengirola" ? `<p><a href="https://siu.ctmam.ctan.es/es/movil/horarios_lineas_tabla.php?linea=10">M-122-bussin aikataulu Mijas Puebloon</a> · <a href="/kohteet/malaga/">Málagan nähtävyydet</a></p><p>Jos tulet keväällä, katso <a href="/artikkelit/espanja-huhtikuussa/#lomaviikko">huhtikuun viikko-ohjelma Fuengirolaan</a>. Siinä rantapäivien lomaan mahtuu kaksi junaretkeä Málagaan.</p>` : ""}${record.id === "alicante" ? `
        <p>Pääsiäisviikolla <a href="/artikkelit/paasiainen-espanjassa/#alicante">Santa Cruzin kulkue</a> täyttää kapeat kujat. Jos liikut lastenrattaiden kanssa, käy korttelissa jo aamulla.</p>` : ""}
        <p class="small-note">${renderTravelSources(guide.daySources)}</p>${record.id === "malaga" ? `
        <p><a href="#linnoitukset">Vertaa Alcazaban ja Gibralfaron lippuja ja kävelyreittejä</a>.</p>
        ${picassoTickets}` : ""}${record.id === "valencia" ? vlc_ocean : record.id === "fuengirola" ? `<div id="bioparc-liput">${fue_bioparc}</div>` : ""}
      </section>
      <section class="destination-profile-section" aria-labelledby="vuodenajat">
        <div class="section-heading"><h2 id="vuodenajat">Milloin kannattaa matkustaa?</h2></div>
        <ul>${seasons}</ul>
        <p><a href="#kuukausivertailu">Vertaa kahden kuukauden lämpöä, sateita ja merivettä</a>.</p>
        <p class="small-note">Matkailu- ja reittilähteet tarkistettu ${travelGuideSourcesCheckedOn}. ${renderTravelSources(guide.seasonSources)}</p>
      </section>`;
}

function finnishDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("fi-FI", { timeZone: "UTC" });
}

function rentMonth(period) {
  return new Intl.DateTimeFormat("fi-FI", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${period}-01T00:00:00Z`));
}

function renderChoice(record) {
  const { id } = record;
  const note = travelNotes[id];
  const pair = [id, note.alternative].join(",");
  return `<div class="compare-nearby">
    <a href="/kohteet/${note.alternative}/">${escapeHtml(note.name)} · kohdeopas</a>
    <a href="/?kohteet=${pair}#comparison-results">Vertaa · ${escapeHtml(record.name)} ja ${escapeHtml(note.name)}</a>
  </div>`;
}

function renderProfile(record) {
  const scoreRecord = DESTINATION_SCORE_RECORDS_BY_ID.get(record.id);
  const canonical = `${canonicalOrigin}/kohteet/${record.slug}/`;
  const regionAnchor = `/kohteet/#region-${record.region.id}`;
  const breadcrumb = [
    { name: "Etusivu", url: `${canonicalOrigin}/` },
    { name: "Kohteet", url: `${canonicalOrigin}/kohteet/` },
    { name: record.region.name, url: `${canonicalOrigin}/kohteet/#region-${record.region.id}` },
    { name: record.name, url: canonical },
  ];
  const climate = record.climate;
  const sea = record.seaSurface;
  const rent = record.rentalIndex;
  const travelGuide = destinationTravelGuides.get(record.id);
  const localGuide = costaBlancaArticles.find(({ destinationId }) => destinationId === record.id);
  const dayGuide = {
    "san-pedro-del-pinatar": pinatar,
    fuengirola: { ...travelGuide, links: '<a class="profile-link" href="#fuengirola-kartta">Nähtävyydet kartalla</a><a href="#aluevalitsin">Valitse alue</a><a href="#tekemista">Nähtävyydet ja retket</a>', html: "" },
    benidorm: { ...record.profilePage, links: '<a class="profile-link" href="#majoitusalueet">Levante vai Poniente?</a><a href="#benidorm-reitti">Nähtävyydet</a><a href="#alicantesta">Alicantesta perille</a>', includesLodging: true, html: lodging("benidorm", escapeHtml) + benidormGuide },
    ...westernCalida, ...cityDays, "roquetas-de-mar": roquetas, malaga: { ...travelGuide, ...cityDays.malaga }, torrevieja: { ...travelGuide, ...cityDays.torrevieja }, alicante: { ...travelGuide, ...alicanteDay }, ...marinaGuides, "la-manga-del-mar-menor": laManga, cartagena: cartagenaDay, "guardamar-del-segura": guardamar }[record.id];
  const page = dayGuide ?? travelGuide ?? record.profilePage;
  const winterBase = winterBaseProfiles[record.id];
  const stayProfile = marMenorStayProfiles[record.id];
  const plan = days[record.id];
  const title = plan ? plan.title + " | Espanjaopas"
    : record.id === "almeria" ? "Almería talvella – nähtävyydet ja majoitus ilman autoa | Espanjaopas"
    : stayProfile ? `${stayProfile.title} | Espanjaopas` : page.title;
  const description = stayCities[record.id]?.description ?? (plan ? plan.description : record.id === "almeria"
    ? "Almería talvella ilman autoa. Katso nähtävyydet, sää ja kävelyreitit kartalta. Vertaa kolmen alueen asumiskuluja sekä matkaa Almerían ja Málagan kentiltä."
    : record.id === "almerimar" ? "Missä asua Almerimarissa talvella? Katso kartalta sataman, Ponienten ja Levanten kävelymatkat sekä vertaa asumiskuluja ja kyytejä kahdelta kentältä."
    : stayProfile?.description ?? page.description);
  const heading = dayGuide?.walkHeading || (record.id === "javea-xabia" ? "Jávea eli Xàbia Espanjan Costa Blancalla" : record.id === "almeria" ? "Almería talvella" : record.id === "alicante" ? "Alicante – kaupunkiloma ja rannat" : record.id === "vera" ? "Vera Playa vai Vera Pueblo?" : record.name);
  const map = travelNotes[record.id].map;
  const areaLinks = record.id === "alicante"
    ? '<ul class="area-links"><li>Ensimmäinen viikonloppu? <a href="#majoitus-1">Keskusta</a></li><li>Uimaan kesken kaupunkipäivän? <a href="#majoitus-2">Postiguet</a></li><li>Loma rannalla? <a href="#majoitus-3">Playa de San Juan</a></li></ul>'
    : "";
  const stationCoverage = travelGuide && climate.station.role === "airport"
    ? "Asema sijaitsee lentoasemalla. Keskustan ja rantojen olosuhteet voivat poiketa sen lukemista."
    : climate.station.geographicCoverage;
  const sourceLinks = [
    { label: `AEMET: ${climate.station.name}, asema ${climate.station.id} (${climate.station.period})`, url: climate.station.sourceUrl },
    { label: `NOAA/NCEI OISST: ${sea.period}, tammikuu, ruudun keskipiste ${sea.gridCenter.latitude}, ${sea.gridCenter.longitude}`, url: noaaOisstCellUrl(sea.gridCenter.latitude, sea.gridCenter.longitude) },
    { label: `Idealista: ${rent.reportArea}, ${rentMonth(rent.period)}`, url: rent.sourceUrl },
  ];
  const checkedDates = [...new Set([
    ...record.claims.map(({ checkedOn }) => checkedOn),
    ...scoreRecord.assessments.map(({ checkedOn }) => checkedOn).filter(Boolean),
    ...record.seasonalHighlights.map(({ checkedOn }) => checkedOn),
  ])].sort();
  const planningLinks={
  "alicante": "<li><a href=\"/artikkelit/altea/\">Altean vanhakaupunki ja La Rodan ranta</a></li><li><a href=\"/artikkelit/villajoyosa/\">Villajoyosan värikkäät talot ja suklaamuseo</a></li><li><a href=\"/artikkelit/alicanten-lentokentalta-keskustaan/\">C6-bussilla Alicanten lentoasemalta keskustaan</a></li>",
  "malaga": "<li><a href=\"/artikkelit/malaga-vai-fuengirola/\">Málaga vai Fuengirola?</a></li><li><a href=\"/artikkelit/malagan-lentokentalta-keskustaan/\">Málagan kentältä keskustaan</a></li><li><a href=\"/artikkelit/malagan-lentokentalta-marbellaan/\">Jatkomatka lentoasemalta Marbellaan</a></li>",
  "benidorm": "<li><a href=\"/artikkelit/benidorm-vai-torrevieja/\">Benidorm vai Torrevieja?</a></li><li><a href=\"/artikkelit/altea/\">Altean vanhakaupunki ja La Rodan ranta</a></li><li><a href=\"/artikkelit/villajoyosa/\">Villajoyosan värikkäät talot ja suklaamuseo</a></li><li><a href=\"/artikkelit/alicanten-lentokentalta-benidormiin/\">Alicanten lentoasemalta Benidormiin</a></li>",
  "calp": "<li><a href=\"/artikkelit/altea/\">Altean vanhakaupunki ja La Rodan ranta</a></li><li><a href=\"/artikkelit/villajoyosa/\">Villajoyosan värikkäät talot ja suklaamuseo</a></li><li><a href=\"/artikkelit/alicanten-lentokentalta-calpiin/\">Alicanten lentoasemalta Calpiin</a></li>",
  "cartagena": "<li><a href=\"/artikkelit/costa-calida-ilman-autoa/\">Retket Costa Cálidalla ilman autoa</a></li>",
  "fuengirola": "<li><a href=\"/artikkelit/malaga-vai-fuengirola/\">Málaga vai Fuengirola?</a></li>",
  "torrevieja": "<li><a href=\"/artikkelit/torrevieja-vai-los-alcazares/\">Torrevieja vai Los Alcázares?</a></li><li><a href=\"/artikkelit/benidorm-vai-torrevieja/\">Benidorm vai Torrevieja?</a></li>",
  "valencia": "<li><a href=\"/artikkelit/espanja-huhtikuussa/\">Huhtikuun kevätpäivät ja pääsiäinen</a></li>",
  "murcia": "<li><a href=\"/lomaviikon-saa/\">Kuinka usein lomaviikolla on lämmintä?</a></li>"
};
  const comparison=renderMonthComparison(record,stationCoverage);
  const checkedPeriod = [checkedDates[0],checkedDates.at(-1)].filter((d,i,a)=>a.indexOf(d)===i).map(finnishDate).join("–");
  return `${renderHead({ title, description, canonical, breadcrumb, image: record.image, monthComparison: true, dayPlan: plan && record.id })}
  <body>
    ${renderHeader("/kohteet/")}
    <main id="sisalto" class="article-shell article-shell-wide destination-profile-page">
      ${renderBreadcrumbs([{ name: "Etusivu", href: "/" }, { name: "Kohteet", href: "/kohteet/" }, { name: record.region.name, href: regionAnchor }], record.name)}
      <div id="yleiskuva" class="destination-profile-hero page-hero">
        <header class="page-heading destination-profile-heading"><p class="eyebrow">${record.id==="cadiz"?"Andalusia · Costa de la Luz":record.id==="murcia"?"Murcian kaupunki · Kaakkois-Espanja":record.id==="javea-xabia"?"Alicanten maakunta · Marina Alta":record.id==="vera"?"Costa de Almería · Espanja":escapeHtml(record.region.name)+" · "+escapeHtml(record.placeType)}</p><h1>${escapeHtml(heading)}${record.id === "cartagena" ? ", Espanja" : ""}</h1><p class="lede">${escapeHtml(leads[record.id] ?? winterBase ?? stayProfile?.introduction ?? page.introduction)}</p>${travelAnswer(record.id)}
          ${actions(record.id,plan ? '<a href="#paivaohjelma">Suunnittele päivä</a>' + (extraRoutes[record.id]?'<a href="#paivan-hinta">Päivän hinta</a>':"") + (dayGuide?.links ?? "") : leiPages[record.id]?'<a href="#aluekartta">Alueet kartalla</a><a href="#talvikulut">Vertaa talvikuluja</a>' + (record.id==="almeria"?'<a href="#kaupunkipaiva">Nähtävyydet ja päiväretket</a>':'<a href="#satama-arki">Satama ja rannat</a>' + (dayGuide?.links ?? "")):dayGuide?.links,map,areaLinks + (winterBase ? `<a href="${winterBaseGuide}">Vertaa alueita ilman autoa</a>` : ""))}</header>
        ${renderImage(record.image, { eager: true })}
      </div>
      ${record.id==="javea-xabia"?areaChoices:""}${overview(record,map,scoreRecord.assessments,comparison.first)}${dayGuide?.first ?? ""}
      <section id="hyvat-ja-huonot-puolet" class="destination-profile-section destination-fit-guidance" aria-labelledby="${record.id}-fit-title">${coastFit(record.id,renderChoice(record)) || `<div class="section-heading"><p class="eyebrow">Kohde lyhyesti</p><h2 id="${record.id}-fit-title">Sopiiko kohde sinulle?</h2></div><div class="destination-fit-grid"><article><h3>Kenelle kohde sopii?</h3><p>${escapeHtml(record.fitGuidance.maySuit)}</p></article><article><h3>Milloin valita toinen kohde?</h3><p>${escapeHtml(bookingNotes[record.id].alternative)}</p>${renderChoice(record)}</article></div>`}
        ${comparison.timing?`<p>${comparison.timing}</p>`:""}${beforeBooking(record.id,escapeHtml)}</section>${lagoonWalks(record.id)}${record.id==="fuengirola"?fueGuide:""}${["alicante","malaga","fuengirola"].includes(record.id)?outing(record.id):""}
      <details class="guide-fold"><summary>Vertaa kuukausia ja katso vuoden sää</summary>      <section class="destination-profile-section destination-profile-context" aria-labelledby="${record.id}-context-title"><div class="section-heading"><p class="eyebrow">Matka-ajankohta</p><h2 id="${record.id}-context-title">Millainen sää kohteessa on?</h2><p><a href="#kuukausivertailu">Vertaa kahta kuukautta taulukossa</a></p></div><section class="weather-view" data-weather="${record.id}" hidden aria-labelledby="year-title"><h3 id="year-title">Sää ja meri vuoden mittaan</h3></section>
        <div class="destination-background-grid">${comparison.html}${record.id === "torrevieja" ? '\n        <p><a href="/artikkelit/espanja-toukokuussa/#lomaviikon-lampo">Torreviejan sää toukokuussa – vertaa kolmea viikkoa</a> · <a href="/artikkelit/espanja-toukokuussa/#rantavalinta">Touko- vai kesäkuu uintilomalle?</a></p>' : ""}</div></section></details>
      ${travelGuide ? renderTravelGuide(record, travelGuide) + "\n      " : dayGuide?.includesLodging ? "" : lodging(record.id,escapeHtml) + "\n      "}
      ${record.id==="orihuela-costa"?'<p class="rail-next"><a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#kyyti-orihuela-costa">Alicanten kentältä La Zeniaan ja muualle Orihuela Costalle</a> · <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#kyyti-punta-prima">Jatkomatka Punta Primaan</a></p>':""}${leiPages[record.id] ?? ""}${["alicante","malaga","fuengirola"].includes(record.id)?"":outing(record.id)}${dayGuide?.html ?? ""}
      ${renderHighlights(record)}
      <details class="guide-fold"><summary>Arviot seitsemästä osa-alueesta</summary>${renderAssessments(record)}</details>
      ${renderClaims(record) ? `<section id="liikkuminen" class="destination-profile-section" aria-labelledby="${record.id}-daily-title"><div class="section-heading"><h2 id="${record.id}-daily-title">Liikkuminen ja arjen palvelut</h2><p>Miten pääset majapaikasta kauppaan ja keskustaan?</p></div><div class="destination-profile-claims">${renderClaims(record)}</div>${record.id === "calp" ? `<h3>Alicanten lentoasemalta Calpiin</h3><p>Katso <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html">Aenan bussiyhteydet</a> kohdasta Airport-Calpe. Tarkista myös paluuvuoro ennen kuin ostat meno–paluulipun.</p>${calp_kyyti}` : ""}</section>` : ""}
${["murcia","los-alcazares","san-pedro-del-pinatar","la-manga-del-mar-menor"].includes(record.id) ? '<p class="rail-next"><a href="/artikkelit/costa-calida-ilman-autoa/">Katso Costa Cálidan bussiyhteydet ja pysäkit kartalla</a></p>' : ""}${airportLinks[record.id] && !["alicante","malaga"].includes(record.id) ? `<p class="rail-next"><a class="choice-link" href="/artikkelit/${airportLinks[record.id][0]}/">${airportLinks[record.id][1]} →</a></p>` : ""}${record.id === "fuengirola" ? '<p class="rail-next"><a class="choice-link" href="/artikkelit/malagan-lentokentalta-fuengirolaan/">Málagan lentokentältä Fuengirolaan: junaliput ja paluu →</a></p>' : ""}${["fuengirola", "malaga"].includes(record.id) ? '<p class="rail-next"><a class="choice-link" href="/artikkelit/aurinkorannikko-ilman-autoa/#c1">C1-junan asemat järjestyksessä ja vaihto lentoasemalla →</a></p>' : ""}
      ${record.id === "torrevieja" ? '<p class="rail-next"><a class="choice-link" href="/kohteet/guardamar-del-segura/#torreviejasta">Päiväretki bussilla Guardamarin dyyneille ja rannalle →</a> <a class="choice-link" href="/kohteet/san-pedro-del-pinatar/#torreviejasta">Torreviejasta Lo Pagánin mutakylvyille bussilla →</a></p>' : ""}${renderTorreviejaWinterStay(record)}
      ${["almeria","almerimar"].includes(record.id)?'<p class="rail-next">Almerían ja Almerimarin säätiedot ovat samalta mittausasemalta. Vertaa myös yhteyksiä · <a href="https://almeriaciudad.es/faq/cuales-son-las-lineas-o-servicios-del-autobus-urbano-de-almeria">Almerían kaupunkibussit</a> · <a href="https://turismo.elejido.es/index.php/informacion/info-practica/">El Ejidon bussit</a></p>':record.id==="cartagena"?'<p class="rail-next"><a href="/artikkelit/costa-calida-ilman-autoa/">Bussit Cartagenasta La Mangaan ja Mar Menorin rannalle</a></p>':""}
      ${tripSpend(record.id)}<article class="destination-background-card destination-profile-rent" aria-labelledby="${record.id}-rent-title"><p class="eyebrow">Idealistan vuokrailmoitusindeksi</p><h3 id="${record.id}-rent-title">Pitkäaikaisen vuokrauksen pyyntihinta</h3><p class="destination-profile-rent-value">${rent.value.toLocaleString("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} <span>${escapeHtml(rent.unit)}</span></p><p><strong>${escapeHtml(rent.reportArea)}</strong> · ${rentMonth(rent.period)}. Hinta perustuu pitkäaikaisten vuokra-asuntojen ilmoituksiin. Pyydä kalustetusta asunnosta erillinen tarjous.</p><p><a href="${escapeHtml(rent.sourceUrl)}" rel="noopener">Avaa Idealistan ${escapeHtml(rent.reportArea)}-raportti</a></p></article>
      <section class="destination-profile-section destination-profile-sources" aria-labelledby="${record.id}-sources-title"><div class="section-heading"><p class="eyebrow">Lisätietoa</p><h2 id="${record.id}-sources-title">Sääasemat, vuokrat ja lähteet</h2></div><details><summary>Katso sääaseman, meriveden ja vuokrien lähteet</summary><ul>${sourceLinks.map(({ label, url }) => `<li><a href="${escapeHtml(url)}" rel="noopener">${escapeHtml(label)}</a></li>`).join("")}</ul><p class="small-note">Tarkistimme kulkuyhteydet, nähtävyydet ja tähtiarviot ${checkedPeriod}. Varmista vielä matkasi ajankohdan aukioloajat ja aikataulut.</p></details></section>
      <nav class="destination-profile-related" aria-label="Aiheeseen liittyvät sivut"><h2>Jatka suunnittelua</h2>${relatedForPlace(record.id)}<ul>${planningLinks[record.id]??""}${({
        alicante:'<li><a href="/artikkelit/espanja-tammikuussa/#lomaviikon-lampo">Alicante tammikuussa – kuinka monta lämmintä päivää viikossa?</a></li><li><a href="/alicante-vai-torrevieja/">Alicante vai Torrevieja? Vertaa rantoja ja liikkumista</a></li><li><a href="/artikkelit/espanja-toukokuussa/">Sopiiko toukokuu rantalomaan?</a></li>',
        fuengirola:'<li><a href="/artikkelit/espanja-helmikuussa/#lomaviikon-lampo">Fuengirolan sää helmikuussa – alku vai loppukuu?</a></li><li><a href="/artikkelit/espanja-helmikuussa/#lomaviikko">Hiihtolomaviikko Fuengirolassa ilman autoa</a></li>',
        "san-pedro-del-pinatar":'<li><a href="/kohteet/los-alcazares/#rannat-kartalla">Los Alcázaresin rannat ja palvelut kartalla</a></li>',
        "los-alcazares":'<li><a href="/artikkelit/torrevieja-vai-los-alcazares/">Torrevieja vai Los Alcázares?</a></li><li><a href="/artikkelit/espanja-toukokuussa/#lomatoive">Miten lämmin Manner-Espanjassa on toukokuussa?</a></li>'
      })[record.id]??""}${record.id==="almeria"?'<li><a href="/budjetti/?kohde=almeria#lomabudjetti">Katso Almerían lippuhinnat ja laske lomabudjetti</a></li>':""}<li><a href="/minne-espanjaan/">Kohdevalitsin</a></li><li><a href="/?kohteet=${encodeURIComponent(record.id)}#comparison-app">Vertaa tätä kohdetta etusivun työkalussa</a></li><li><a href="/kohteet/">Kaikki kohteet kartalla</a></li><li><a href="/espanja-ilman-autoa/">Ilman autoa Espanjassa</a></li>${localGuide ? `<li><a href="/artikkelit/${localGuide.slug}/">${escapeHtml(localGuide.title)}</a></li>${record.id==='alicante'?'':'<li><a href="/alicante-vai-torrevieja/">Alicante vai Torrevieja?</a></li>'}` : ""}${marMenorDestinationIds.has(record.id) ? '<li><a href="/talvehtiminen-espanjassa/#mar-menor">Vertaile Mar Menorin talvikohteita</a></li>' : ""}<li><a href="/vuokraus/">Talviasunnon vuokraamisen tarkistuslista</a></li><li>${["alicante","malaga"].includes(record.id) ? '<a href="/elinkustannukset/#ruokakori">Laske ruokakorin hinta alueen keskihinnoilla</a>' : '<a href="/elinkustannukset/">Elinkustannusten vertailu</a>'}</li><li><a href="/talvehtiminen-espanjassa/">Talvehtimisen yleisopas</a></li></ul></nav>
    </main>
    ${renderFooter()}
  </body>
</html>
`;
}

export function renderDestinationOutputs() {
  const groups = getCatalog();
  const outputs = new Map([[path.join(publicRoot, "kohteet", "index.html"), renderDirectory(groups)]]);
  const destinationsById = new Map(groups.flatMap((group) => group.destinations).map((destination) => [destination.id, destination]));
  const profileRecords = [
    ...DESTINATION_RECORDS,
    ...DESTINATION_PROFILE_CONTENT_RECORDS.map((record) => {
      const destination = destinationsById.get(record.id);
      if (!destination) throw new Error(`Editorial profile destination is missing from the current catalog: ${record.id}`);
      return getSourceBackedProfileRecord(destination);
    }),
  ];
  for (const record of profileRecords) {
    outputs.set(path.join(publicRoot, "kohteet", record.slug, "index.html"), withStayFinder(record.id,renderProfile(record)).replace(/^[ \t]+$/gm, ""));
  }
  for (const [file,html] of outputs) outputs.set(file,editorial(html));
  return outputs;
}

function renderCredits(){
  const credits=getCatalog().flatMap(g=>g.destinations).map(d=>{
    const {image}=DESTINATION_RECORDS.find(x=>x.id===d.id)??getSourceBackedProfileRecord(d);
    return [d.id,[image.alt,image.credit]];
  });
  return "// Generated alongside trip-data.mjs\nexport const credits="+JSON.stringify(Object.fromEntries(credits),null,2)+";\n";
}

export function renderTripData() {
  const stations = getClimateStations();
  const records = getCatalog().flatMap(g => g.destinations).map(d => DESTINATION_RECORDS.find(x => x.id === d.id) ?? getSourceBackedProfileRecord(d));
  const rows = records.map(d => {
    const station = stations.get(DESTINATION_STATIONS.get(d.id).stationId);
    const cell = DESTINATION_SEA_TEMPERATURES.get(d.id);
    const year = station.monthly.map(({ values: [, high, low, rain] }, i) => {
      const sea = seaTemperatureForMonth(cell, i + 1);
      if (![high, low, rain, sea].every(Number.isFinite)) throw new Error("Missing climate data for " + d.id);
      return [high, low, Math.round(sea * 10) / 10, rain];
    });
    const scores = Object.fromEntries(DESTINATION_SCORE_RECORDS_BY_ID.get(d.id).assessments.map(a => [a.categoryId, a.score]));
    return {
      id: d.id, name: d.name, region: d.region.name, year, scores,
      station: station.name, period: station.period, water: cell.place,
      rent: d.rentalIndex.value, rentArea: d.rentalIndex.reportArea,
      good: d.fitGuidance.maySuit, drawback: d.fitGuidance.weigh,
      photo: d.image.srcset.split(" ")[0].replace(/\.jpg$/, ".webp"),
    };
  });
  return "// Generated by scripts/generate-destination-pages.mjs. Monthly rows: high, low, sea (°C), rain (mm).\nexport const trips = [\n" +
    rows.map(row => "  " + JSON.stringify(row) + ",").join("\n") + "\n];\n";
}

function run() {
  const checkOnly = process.argv.includes("--check");
  const outputs = renderDestinationOutputs();
  outputs.set(path.join(publicRoot, "assets/trip-data.mjs"), renderTripData());
  outputs.set(path.join(publicRoot,"assets/choice-credits.mjs"),renderCredits());
  for (const [filePath, html] of outputs) {
    if (checkOnly) {
      let current;
      try {
        current = readFileSync(filePath, "utf8");
      } catch {
        throw new Error(`Generated destination page is missing: ${path.relative(projectRoot, filePath)}`);
      }
      if (current.replaceAll("\r\n", "\n") !== html.replaceAll("\r\n", "\n")) throw new Error(`Generated destination page is stale: ${path.relative(projectRoot, filePath)}`);
    } else {
      mkdirSync(path.dirname(filePath), { recursive: true });
      writeFileSync(filePath, html, "utf8");
    }
  }
  console.log(`${checkOnly ? "OK" : "Generated"}: ${outputs.size - 1} static destination pages and travel data`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run();
