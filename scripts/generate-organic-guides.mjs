import {travelAnswer} from "./travel-answer.mjs";
import {coastalGuides} from "./coastal-guides.mjs";
import { routeBoard, moreRoutes } from "./airport-board.mjs";
import { monthActions, airportActions, guideActions, guideIndex } from "./guide-start.mjs";
import { guidePhoto } from "./guide-photos.mjs";
import { winterPair } from "./winter-pair.mjs";
import { editorial } from "./editorial.mjs";
import { weatherCalendar } from "./weather-calendar.mjs";
import { warmYear, sunny } from "./warm-year.mjs";
import { weekTest } from "./car-free-week.mjs";
import { airportPanel, doorRoute, insertDoorSection } from "./airport-panel.mjs";
import { week } from "./week-plan.mjs";
import { warmDays, weekPreview } from "./month-weeks.mjs";
import { wishes, seasonDescriptions } from "./month-wishes.mjs";
import { renderMonthWindow } from "./month-window.mjs";
import {autumnPage} from "./autumn.mjs";
import {weekPage} from "./week-weather.mjs";
import {guideRoutes} from "./guide-routes.mjs";
import { pairs as coastPairs, coastPage } from "./coast-pairs.mjs";
import { easterPage, easterSlug } from "./easter-guide.mjs";
import { stayPage, staySlug } from "./stay-guide.mjs";
import { skiPage, skiSlug } from "./family-week.mjs";
import { decisionPages, directoryChoices, winterContent } from "./decision-guides.mjs";
import { plannerRoute, plannerContent } from "./planner-page.mjs";
import { seaCalendar } from "./sea-calendar.mjs";
import { renderCostaAlmeriaMapSection } from "./costa-almeria-map.mjs";
import { travelNotes } from "../public/assets/travel-notes.mjs";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID, DESTINATION_RECORDS_BY_ID, DESTINATION_REGIONS } from "../public/assets/destinations.mjs";
import { DESTINATION_SCORE_RECORDS_BY_ID } from "../public/assets/destination-scores.mjs";
import { AIRPORTS, DESTINATION_AIRPORTS } from "../public/assets/elinkustannukset.mjs";
import { normalizeRentalPlaceName } from "../public/assets/rental-index.mjs";
import { travelGuideSourcesCheckedOn } from "./destination-travel-guides.mjs";
import { articleDirectoryRoute, travelArticles } from "./travel-articles.mjs";
import { blanca } from "./blanca.mjs";
import { renderCostaBlancaMapSection } from "./costa-blanca-map.mjs";
import { renderCostaCalidaMapSection } from "./costa-calida-map.mjs";
import { renderCostaDelSolMapSection } from "./costa-del-sol-map.mjs";
import { getCatalog, getClimateStations, renderImage } from "./generate-destination-pages.mjs";
import { costaBlancaArticles, guideComparisonHref } from "./travel-guide-expansion.mjs";
import { renderInterhomeLink } from "./interhome-links.mjs";
import { DESTINATION_SEA_TEMPERATURES, DESTINATION_STATIONS, noaaOisstCellUrl } from "../public/assets/area-comparison.mjs";
import { seaTemperatureForMonth } from "../public/assets/sea-temperature.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = path.join(projectRoot, "public");
const canonicalOrigin = "https://espanjaopas.fi";
function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function textFromHtml(value) {
  return value.replace(/<[^>]*>/g, "").replaceAll("&amp;", "&").replaceAll("&nbsp;", " ").replaceAll("&#39;", "'").replaceAll("&quot;", '"').trim();
}

function readAnalyticsToken() {
  const home = readFileSync(path.join(publicRoot, "index.html"), "utf8");
  const match = home.match(/data-cf-beacon='\{"token":\s*"([^"']+)"\}'/);
  assert.ok(match?.[1], "Cannot reuse the existing Cloudflare Web Analytics token from homepage HTML");
  return match[1];
}

function getDestinationCatalog() {
  const home = readFileSync(path.join(publicRoot, "index.html"), "utf8");
  const headingById = new Map(DESTINATION_REGIONS.map(({ headingId, id, name }) => [headingId, { id, name }]));
  const regionHeadings = [...home.matchAll(/<h2\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)]
    .filter(([, headingId]) => headingById.has(headingId))
    .map((match) => ({ index: match.index, region: headingById.get(match[1]) }));
  const destinations = [...home.matchAll(/<article class="destination-card" id="([a-z0-9-]+)">([\s\S]*?)<\/article>/g)].map(([, id, card], index, cards) => {
    const region = [...regionHeadings].reverse().find(({ index: headingIndex }) => headingIndex < cards[index].index)?.region;
    const name = textFromHtml(card.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1] || "");
    assert.ok(region && name, `Missing current homepage identity or region for ${id}`);
    const baseRecord = DESTINATION_RECORDS_BY_ID.get(id);
    const contentRecord = DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID.get(id);
    const scoreRecord = DESTINATION_SCORE_RECORDS_BY_ID.get(id);
    const profileRecord = baseRecord || contentRecord;
    assert.ok(profileRecord && scoreRecord, `Missing destination or assessment data for ${id}`);
    const walkability = scoreRecord.assessments.find(({ categoryId }) => categoryId === "walkability");
    const transit = scoreRecord.assessments.find(({ categoryId }) => categoryId === "public-transport");
    const transportClaim = profileRecord.claims?.find(({ categoryId }) => categoryId === "public-transport");
    assert.ok(walkability && transit, `Missing approved walkability or public transport assessment for ${id}`);
    const airportName = id === "alicante" ? "Alicante / Alacant" : name;
    const airportCodes = DESTINATION_AIRPORTS.get(normalizeRentalPlaceName(airportName));
    assert.ok(airportCodes?.length, `No mapped practical airport candidate for ${id}`);
    for (const code of airportCodes) assert.ok(AIRPORTS[code], `Unknown airport code ${code} for ${id}`);
    const transportSources = [...new Set([
      ...(transportClaim?.sources || []),
      ...transit.sources,
    ])];
    assert.ok(transportSources.length, `No verifiable transport sources for ${id}`);
    return {
      id,
      name,
      slug: id,
      regionId: region.id,
      regionName: region.name,
      walkability,
      transit,
      transportClaim,
      airportCodes,
      transportSources,
    };
  });
  assert.equal(destinations.length, 24, "Current homepage must list all 24 existing destinations");
  assert.equal(new Set(destinations.map(({ id }) => id)).size, 24, "Destination IDs must be unique");
  return destinations;
}

function breadcrumbs(items) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, url }, index) => ({ "@type": "ListItem", position: index + 1, name, item: url })),
  });
}

function renderHead({ photo, title, description, route, breadcrumb, type = "article", mapStyles = "" }) {
  const canonical = `${canonicalOrigin}${route}`;
  const jsonLd = breadcrumbs(breadcrumb);
  const token = readAnalyticsToken();
  return `<!doctype html>
<html lang="fi">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <link rel="canonical" href="${canonical}">
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">
    <meta property="og:site_name" content="Espanjaopas">
    <meta property="og:type" content="${type}">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${canonical}">
<meta property="og:image" content="${canonicalOrigin}${escapeHtml(photo.src)}">
<meta property="og:image:alt" content="${escapeHtml(photo.alt)}">
    <link rel="stylesheet" href="/assets/site.css">${mapStyles}
    <script type="application/ld+json">${jsonLd}</script>
    <script defer src="/assets/site.js"></script>
    <!-- Cloudflare Web Analytics -->
    <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${token}"}'></script>
    <!-- End Cloudflare Web Analytics -->
${canonical.endsWith('/artikkelit/torrevieja-majoitusalueet/')?'    <link rel="stylesheet" href="/assets/location-cost.css"><script type="module" src="/assets/location-cost.mjs"></script>\n':""}  </head>`;
}

function renderHeader(activeHref) {
  const links = [["/", "Vertaa"], ["/kohteet/", "Kohteet"], [articleDirectoryRoute, "Oppaat"], ["/vuokraus/", "Vuokraus"], ["/budjetti/", "Laske budjetti"], ["/elinkustannukset/", "Vertaa hintoja"], ["/palvelut-ja-linkit/", "Palvelut ja linkit"]];
  return `<a class="skip-link" href="#sisalto">Siirry sisältöön</a><header class="site-header"><a class="brand" href="/"><span class="brand-mark" aria-hidden="true">E</span><span>Espanjaopas</span></a><nav class="site-nav" aria-label="Päänavigaatio">${links.map(([href, label]) => `<a href="${href}"${href === activeHref ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav></header>`;
}

function renderFooter() {
  return `<footer class="site-footer"><a class="footer-brand" href="/">Espanjaopas</a><p>Suomenkielinen opas Espanjan-matkoihin ja pidempään oleskeluun.</p><nav aria-label="Alatunniste"><a href="/toimitusperiaatteet/">Tietoa ja toimitusperiaatteet</a><a href="/tietosuoja/">Tietosuoja</a></nav><p class="footer-meta">Tarkista reitit, aikataulut ja lentoasemayhteydet ennen matkaa.</p></footer>`;
}

function renderBreadcrumbs(name, parentLink = "") {
  return `<nav class="breadcrumbs" aria-label="Murupolku"><a href="/">Etusivu</a><span aria-hidden="true">/</span>${parentLink}<span aria-current="page">${escapeHtml(name)}</span></nav>`;
}

function renderScore(assessment, label) {
  if (assessment.score === null || assessment.score === undefined) return `<span aria-label="${escapeHtml(label)}: ei arvioitu">Ei arvioitu</span>`;
  return `<span aria-label="${escapeHtml(label)}: ${escapeHtml(assessment.score.toLocaleString("fi-FI", { maximumFractionDigits: 1 }))} viidestä">${escapeHtml(assessment.score.toLocaleString("fi-FI", { maximumFractionDigits: 1 }))}/5</span>`;
}

function renderTransportSources(destination) {
  return `<ul class="destination-source-links">${destination.transportSources.map((url) => `<li><a href="${escapeHtml(url)}" rel="noopener">${escapeHtml(new URL(url).hostname.replace(/^www\./, ""))}</a></li>`).join("")}</ul>`;
}

function renderAirportOptions(destination) {
  return destination.airportCodes.map((code) => {
    const airport = AIRPORTS[code];
    return `<a href="${escapeHtml(airport.url)}" rel="noopener" title="Avaa lentoaseman kohdelista">${escapeHtml(airport.name)} (${escapeHtml(code)})</a>`;
  }).join("<br>");
}

function rentalGuide(destinations,photo){
  const route="/artikkelit/autonvuokraus-espanjassa/";
  const title="Autonvuokraus Espanjassa – hinta, vakuus ja omavastuu | Espanjaopas";
  const description="Vertaa kahden vuokra-auton kokonaishintaa ja noudossa tarvittavaa korttivaraa. Tarkista maksukortti, vakuutus ja auton nouto Alicantessa tai Málagassa.";
  const breadcrumb=[{name:"Etusivu",url:canonicalOrigin+"/"},{name:"Oppaat",url:canonicalOrigin+"/artikkelit/"},{name:"Autonvuokraus Espanjassa",url:canonicalOrigin+route}];
  const fields=[
    ["Vuokra veroineen",140,210],
    ["Lisäpalvelut ja lisäturva",65,10],
    ["Polttoaine tai lataus",45,45],
    ["Pysäköinti ja tietullit",20,20],
    ["Vuokrasta ja lisistä maksamatta noutohetkellä",65,0],
    ["Palautettavat vakuudet yhteensä",900,200],
    ["Omavastuu kolarissa",1100,0]
  ];
  const ads=[
    "https://tp.media/r?campaign_id=143&marker=770258&p=4354&sub_id=eo_rental_alc&trs=617588&u=https%3A%2F%2Fwww.autoeurope.eu%2Fcar-rental%2Fcar-rental-spain%2Fcar-rental-alicante%2F",
    "https://tp.media/r?campaign_id=143&marker=770258&p=4354&sub_id=eo_rental_agp&trs=617588&u=https%3A%2F%2Fwww.autoeurope.eu%2Fcar-rental-malaga-airport%2F",
    "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_rental_lei&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falmeria"
];
  const ad=(i,name)=>`<a class="hire-ad" href="${escapeHtml(ads[i])}" rel="sponsored" target="_blank" referrerpolicy="no-referrer"><small>Mainoslinkki · ${i===2?"EconomyBookings":"Auto Europe"}</small>${name} ↗</a>`;
  return `${renderHead({photo,title,description,route,breadcrumb,mapStyles:'<link rel="stylesheet" href="/assets/rental.css"><script type="module" src="/assets/rental.mjs"></script>'})}
<body>
  ${renderHeader(articleDirectoryRoute)}
  <main id="sisalto" class="article-shell hire">
    ${renderBreadcrumbs("Autonvuokraus Espanjassa",'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
    <div class="hire-intro"><header class="page-heading">
      <p class="eyebrow">Matkan suunnittelu</p>
      <h1>Autonvuokraus Espanjassa</h1>
      <p class="lede">Laske autonvuokrauksen kokonaishinta ja tarkista, paljonko kortilla tarvitaan vapaata käyttövaraa autoa noudettaessa. Halvempi auto voi vaatia suuremman vakuuden.</p>
      <nav aria-label="Oppaan osat"><a href="#laskuri">Vertaa hintoja</a> · <a href="#kortti">Kortti ja vakuutus</a> · <a href="#nouto">Nouto kentältä</a></nav>
    </header>${renderImage(photo,{eager:true})}</div>
    <article class="prose">
      <section id="laskuri"><h2>Mitä vuokra-auto maksaa?</h2>
      <p>Esimerkiksi viikon vuokra voi olla 140 €. Jos lastenistuin ja lisäturva maksavat yhteensä 65 €, polttoaine 45 € ja pysäköinti 20 €, viikon hinnaksi tulee <strong>270 €</strong>. Jos maksat lisät noudossa ja vuokraamo varaa kortilta 900 € vakuudeksi, tarvitset silloin kortille 965 € vapaata käyttövaraa.</p>
      <div id="hire-tool" hidden>
        <div class="hire-bar"><strong id="hire-state"></strong><button type="button" id="hire-clear">Tyhjennä kentät</button><button type="button" id="hire-restore">Palauta esimerkki</button></div>
        <p>Syötä summat euroina koko vuokra-ajalta. Laske lisät vain kerran. Merkitse 0, jos kulua ei ole. Jätä tuntematon summa tyhjäksi.</p>
        <div class="hire-row" aria-hidden="true"><span>Euroa (€)</span><b>A</b><b>B</b></div>
        ${fields.map(([name,...nums],i)=>`${i===4?'<h3>Nouto ja vahingot</h3><p>Nämä luvut eivät kasvata matkan hintaa. Laske vakuuksiin myös mahdollinen polttoainevakuus.</p>':""}<div class="hire-row"><span>${name}</span>${nums.map((n,j)=>{
          const k="AB"[j];
          return `<label class="hire-label" for="hire-${k}${i}">Tarjous ${k}, ${name} euroina</label><input type="text" inputmode="decimal" autocomplete="off" data-offer="${k}" id="hire-${k}${i}" value="${n}" aria-label="Tarjous ${k}, ${name} euroina">`;
        }).join("")}</div>`).join("")}
        <div id="hire-error" role="alert"></div>
        <div class="hire-results" aria-live="polite" aria-atomic="true">
          <div class="hire-row"><strong>Vertailu</strong><strong>A</strong><strong>B</strong></div>
          ${[["cost","Matkan autokulut"],["pickup","Korttivara noudossa"],["risk","Omavastuu"]].map(([key,label])=>`<div class="hire-row"><span>${label}</span><b id="hire-${key}A"></b><b id="hire-${key}B"></b></div>`).join("")}
          <strong id="hire-diff"></strong>
        </div>
        <h3>Entä jos kulkisit viikon ilman autoa?</h3>
        <p>Jos vertaat seitsemän päivän vuokria, siirrä yhden tarjouksen kulut viikon testiin. Valitse kohde ja tarkista siellä vielä bussien, junien ja taksien hinnat.</p>
        <label for="hire-city">Lomakohde</label>
        <select id="hire-city">${destinations.map(d=>`<option value="${d.slug}"${d.slug==="alicante"?" selected":""}>${escapeHtml(d.name)}</option>`).join("")}</select>
        <div class="hire-bar"><button type="button" id="hire-useA">Siirrä A viikon testiin</button><button type="button" id="hire-useB">Siirrä B viikon testiin</button></div>
      </div>
      <noscript>Hintavertailu tarvitsee JavaScriptin. Voit laskea kulut yllä olevan esimerkin avulla.</noscript>
      <p>Jos tarvitset autoa vain retkelle, laske yhteen yhden päivän vuokra ja <a href="/espanja-ilman-autoa/#kuljetusvertailu">kenttämatkat molempiin suuntiin</a>. Vertaa summaa koko viikon autokuluihin. Lisää valitsemasi vaihtoehto <a href="/budjetti/#lomabudjetti">lomabudjettiin</a>.</p></section>
      <section id="kortti"><h2>Voiko Espanjassa vuokrata auton ilman luottokorttia?</h2>
      <p>Se riippuu vuokraamosta ja autoluokasta. Vaikka voisit maksaa varauksen verkossa debit-kortilla, vuokraamo voi vaatia vakuutta varten luottokortin. Kysy noutopisteestä, pitääkö mukana olla pääkuljettajan nimissä oleva fyysinen luottokortti.</p>
      <p>Voit kysyä vuokraamolta espanjaksi <em lang="es">¿Aceptan una tarjeta de débito a nombre del conductor principal para el depósito? ¿Qué importe bloquean?</em> Kysyt samalla, paljonko kortilta varataan.</p>
      <h3>Mitä eroa on vakuudella ja omavastuulla?</h3>
      <p><strong>Vakuus</strong> (<i lang="es">depósito</i>) sitoo rahaa tai kortin käyttövaraa. <strong>Omavastuu</strong> (<i lang="es">franquicia</i>) kertoo, mikä osuus korvattavasta vahingosta voi jäädä sinulle. Tarkista lasien, renkaiden ja alustan ehdot erikseen.</p>
      <p>Jos välittäjä lupaa korvata omavastuun jälkikäteen, saatat silti joutua maksamaan vahingosta ensin vuokraamolle. Katso esimerkiksi <a href="https://www.centauro.net/en/help-center/prices-and-cover/">Centauron vakuutusehdot</a>. Tarkista omasta tarjouksestasi, kuka korvaa vahingon ja mitä tositteita tarvitset.</p></section>
      <section id="nouto"><h2>Vuokra-auton nouto Alicantessa ja Málagassa</h2>
      <p><strong>Alicante (ALC).</strong> <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/airport-services/car-hire.html">Aenan luettelosta</a> näet, millä vuokraamoilla on palvelutiski saapuvien lentojen kerroksessa 0. Jos ajat <a href="/kohteet/torrevieja/">Torreviejaan</a>, kysy majoittajalta myös oman autopaikan viikkohinta.</p>
      <p><strong>Málaga (AGP).</strong> Tarkista <a href="https://www.aena.es/en/malaga-costa-del-sol/airport-services/car-hire.html">vuokraamosi sijainti Aenan sivulta</a> ja vertaa sitä varausvahvistukseen. Jos majoitut <a href="/kohteet/fuengirola/">Fuengirolassa</a> aseman lähellä, vertaa myös junamatkaa ja auton vuokraamista vasta retkipäiväksi.</p>
      <p>Jos nouto vaatii kuljetuksen terminaalista, tarkista lähtöpaikka ja viimeinen kyyti. Kysy myöhäistä lentoa varten, kuinka kauan varausta pidetään voimassa ja mitä nouto aukioloajan jälkeen maksaa.</p>
      <h3>Hae tarjoukset omille päivillesi</h3>
      <p>Käytä molemmissa hauissa samoja kellonaikoja ja samaa autoluokkaa. Tarkista noutopiste, kilometriraja ja polttoaineen palautusehto. Voimme saada palkkion mainoslinkin kautta tehdystä varauksesta.</p>
      <div class="hire-ads">${ad(0,"Alicante")}${ad(1,"Málagan lentoasema")}${ad(2,"Almería")}</div></section>
      <section><h2>Ennen kuin lähdet parkkihallista</h2>
      <ol><li>Vertaa sopimuksen loppusummaa varausvahvistukseen. Pyydä selvitys uusista veloituksista ennen allekirjoitusta.</li>
      <li>Kuvaa auto, mittarilukema ja polttoainemittari. Pyydä lisäämään kuntoraporttiin myös ne naarmut ja kolhut, joita siihen ei ole vielä merkitty.</li>
      <li>Merkitse palautuspaikka kartalle. Ota palautuksessa uudet kuvat ja säilytä tankkauskuitti sekä palautustosite.</li></ol>
      <p>Lisätietoja antavat <a href="https://www.ecc.fi/ajankohtaista/uutiskirjeet/autolla-lomalle-vinkit-sujuvaan-vuokraukseen/">Euroopan kuluttajakeskuksen vuokrausohje</a> ja <a href="https://europa.eu/youreurope/citizens/travel/driving-abroad/car-rental-abroad/index_fi.htm">EU:n opas auton vuokraamiseen</a>.</p></section>
    </article>
  </main>${renderFooter()}
</body></html>`;
}

function renderCarFreeGuide(destinations, photo) {
  const route = "/espanja-ilman-autoa/";
  const title = "Espanja ilman autoa – 24 kohdetta ja viikon hintavertailu | Espanjaopas";
  const description = "Missä Espanjassa pärjää ilman autoa? Vertaa 24 kohdetta ja laske, tuleeko viikon loma halvemmaksi bussilla ja junalla vai vuokra-autolla. Mukana kenttämatkat.";
  const canonical = `${canonicalOrigin}${route}`;
  const breadcrumb = [{ name: "Etusivu", url: `${canonicalOrigin}/` }, { name: "Espanja ilman autoa", url: canonical }];
  const rows = destinations.map((destination) => {
    const claim = destination.transportClaim;
    const claimStatement = claim?.statement;
    const transportNote = claim
      ? `<p>${escapeHtml(claimStatement)}</p><p class="small-note">${escapeHtml(claim.geographicScope)}</p>`
      : `<p>Arvioi paikallisliikenne kohteen omista lähteistä ja tarkista, miten yhteydet vastaavat suunnittelemaasi arkea.</p>`;
    const note = travelNotes[destination.slug];
    const map = note.map ? `<a class="route-map" href="${note.map}">Pysäkit kartalla</a>` : "";
    return `<tr role="row" data-destination-card data-name="${escapeHtml(destination.name)}" data-region="${escapeHtml(destination.regionName)}">
      <th role="rowheader" scope="row"><a href="/kohteet/${escapeHtml(destination.slug)}/">${escapeHtml(destination.name)}</a><span class="small-note">${escapeHtml(destination.regionName)}</span></th>
      <td role="cell"><span class="route-label">Kävely </span>${renderScore(destination.walkability, "Käveltävyys")}</td>
      <td role="cell"><span class="route-label">Julkinen liikenne </span>${renderScore(destination.transit, "Julkinen liikenne")}</td>
      <td role="cell"><p>${escapeHtml(note.day)}</p>${map}<a class="route-map" href="#autottomuustesti" data-week-city="${destination.slug}" hidden>Testaa viikon kulut</a><details><summary>Yhteydet ja lähteet</summary>${transportNote}${renderTransportSources(destination)}</details></td>
      <td role="cell"><span class="route-label">Lentoasemat </span>${renderAirportOptions(destination)}</td>
    </tr>`;
  }).join("");
  return `${renderHead({ photo, title, description, route, breadcrumb, mapStyles:'<link rel="stylesheet" href="/assets/airport-board.css"><link rel="stylesheet" href="/assets/airport-compare.css"><link rel="stylesheet" href="/assets/car-free-week.css"><script type="module" src="/assets/car-free-week.mjs"></script>' })}
<body class="car-free">
    ${renderHeader(articleDirectoryRoute)}
    <main id="sisalto" class="article-shell article-shell-wide">
      ${renderBreadcrumbs("Espanja ilman autoa")}
      <div class="editorial-hero page-hero"><header class="page-heading"><p class="eyebrow">Liikkuminen 24 kohteessa</p><h1>Espanja ilman autoa</h1><p class="lede">Vertaa 24 kohteen kävelymatkoja ja joukkoliikennettä. Lisää viikon kenttämatkat ja retket laskuriin. Näet, tuleeko viikko halvemmaksi vuokra-autolla vai ilman.</p><a class="choice-link" href="#autottomuustesti">Testaa viikon hinta ↓</a> <a class="choice-link" href="#vertailu">Etsi kohde ja yhteydet ↓</a> <a class="choice-link" href="#kuljetusvertailu">Vertaa lentokenttäkyytejä ↓</a><p class="page-date">Reittiesimerkit tarkistettu ${travelGuideSourcesCheckedOn}</p></header>${renderImage(photo, { eager: true })}</div>
      ${weekTest}
      <div class="article-layout"><article class="prose">
        <section id="mista-aloittaa"><h2>Mikä kohde sopii matkalle ilman autoa?</h2>
          <p>Valitse Alicante, jos haluat yhdistää kaupunkiloman ja ratikkaretket. Málagasta on helppo suunnitella museo- ja junapäiviä. Fuengirola sopii rantatukikohdaksi, ja Valenciassa voit yhdistää keskustan, puiston ja rannan joukkoliikenteellä.</p>
          <h3 id="toukokuun-kaupunkiloma">Kaupunkiloma ilman autoa toukokuussa</h3>
          <p><a href="/?kuukausi=5&amp;kohteet=alicante,malaga,valencia#comparison-results">Vertaa Alicantea, Málagaa ja Valenciaa toukokuussa</a>. Katso, millaisiin lämpötiloihin ja sateisiin kannattaa varautua kävelypäivinä. Alla voit vertailla, millä yhteyksillä pääset majapaikastasi rannalle tai päiväretkelle.</p>
          <h3>Alicante · keskusta ja TRAM-retket</h3><p>Tutki Lucerosin aseman ympäristöä, jos haluat kulkea rannikolle ja palata iltaisin keskustaan. Jos aiot viettää useamman päivän Playa de San Juanilla, harkitse majoittumista rannalle ja tarkista ratikan tai bussin paluuyhteys kaupungista.</p><p><a href="/kohteet/alicante/">Alicanten majoitusalueet</a> · <a href="https://alicanteturismo.com/en/public-transport/">Kaupungin liikenneohjeet</a></p>
          <h3>Málaga · kaupunkiloma ja rannikon junat</h3><p>Historiallinen keskusta toimii kävelytukikohtana. Jos aiot liikkua paljon C1-junalla, vertaa majoitusta Centro Alamedan ja María Zambranon lähellä. Selvitä ensin kävely asemalta ovelle, etenkin jos kuljet matkalaukun kanssa.</p><p><a href="/kohteet/malaga/">Málagan kohdeopas</a> · <a href="https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas">Renfen linjakartta</a></p>
          <h3>Fuengirola · ranta aseman lähellä</h3><p>Valitse Fuengirolan keskustan tai Los Bolichesin aseman seutu, jos haluat tehdä Málagan-retken ilman pitkää kävelyä junalle. Molemmista pääsee C1:llä lentoasemalle. Merkitse kartalle ranta ja asema ennen kuin vertaat majoituksia.</p><p><a href="/kohteet/fuengirola/">Fuengirolan alueet</a> · <a href="https://www.somosfuengirola.es/planifica/como-moverse/">Fuengirolan liikkumisopas</a></p>
          <h3>Valencia · metro kentältä, bussi tai ratikka rannalle</h3><p>Jos vietät päivät vanhassakaupungissa, majoitu Ciutat Vellaan. Rantalomalle sopii Cabanyal. Jos lentosi saapuu myöhään, tarkista vielä illan vaihtoyhteydet lentoasemalta.</p><p><a href="/kohteet/valencia/">Valencian kohdeopas</a> · <a href="https://www.metrovalencia.es/en/">Metrovalencian reittihaku</a></p>
          <p>Torreviejassa aloittaisin Playa del Curan tai keskustan tuntumasta. La Matassa pitkät rantakävelyt ovat lähellä, mutta keskustakäynti ja matka linja-autoasemalta kannattaa suunnitella erikseen. <a href="/kohteet/torrevieja/#majoitusalueet">Vertaa Torreviejan majoitusalueita</a>.</p>
        </section>
<section id="miten-vertailu-toimii"><h2>Kävellen vai bussilla?</h2><p>Arvioimme erikseen, miten helposti pääset kävellen kauppaan ja miten hyvin julkinen liikenne palvelee pidemmillä matkoilla. Samassa kaupungissa voi olla hyvät junayhteydet ja pitkä kävelymatka asunnolta asemalle.</p></section>
<section id="vertailu">
  <p class="eyebrow">24 kohdetta · viisi aluetta</p>
  <h2>Miten liikut perillä?</h2>
  <div class="route-filter" id="destination-directory-controls" hidden>
    <label for="destination-search">Hae kohdetta<input id="destination-search" type="search" placeholder="Esim. Alicante" autocomplete="off"></label>
    <button type="button" class="reset-filter" id="clear-directory" hidden>Näytä kaikki</button>
    <p id="destination-directory-status" role="status" aria-live="polite"></p>
    <p id="directory-suggestion" hidden></p>
  </div>
  <div class="table-wrap routes" role="region" tabindex="0" aria-label="24 kohteen käveltävyys-, joukkoliikenne- ja lentoasemavertailu">
    <table role="table">
      <caption>Arviot asteikolla 1–5. Tarkista oman pysäkkisi aikataulu matkapäivälle.</caption>
      <thead role="rowgroup"><tr role="row"><th scope="col">Kohde</th><th scope="col">Kävely</th><th scope="col">Julkinen liikenne</th><th scope="col">Reitit ja lähteet</th><th scope="col">Lentoasemat</th></tr></thead>
      <tbody role="rowgroup">${rows}</tbody>
    </table>
  </div>
  <p class="small-note">Tähtiarviot on tarkistettu 1.11.2026. Avaa kohdeopas, jos haluat lukea perustelut tai tarkistaa, milloin reitit ja aukioloajat on selvitetty.</p>
</section>
        <section id="lento-suomesta"><h2>Lentoasemalta majoitukseen</h2>
          <p>Menetkö suoraan rannikolle? Katso yhteydet <a href="/artikkelit/alicanten-lentokentalta-benidormiin/">Benidormiin</a>, <a href="/artikkelit/alicanten-lentokentalta-calpiin/">Calpiin</a> tai <a href="/artikkelit/malagan-lentokentalta-marbellaan/">Marbellaan</a>.</p>
      <nav class="route-next" aria-label="Reitit ja hinnat"><a href="/artikkelit/costa-calida-ilman-autoa/">Costa Cálidan bussit ja rantakartat</a><a href="/artikkelit/autonvuokraus-espanjassa/">Vertaa vuokra-autojen hintoja</a><a href="/elinkustannukset/#paivabudjetti">Arvioi muut päiväkulut</a></nav>
          <ul><li><strong>Alicante–Elche (ALC).</strong> <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html">Aenan bussisivulla</a> ovat C6 Alicanten keskustaan sekä suora bussi Torreviejaan. Ne ovat eri yhteyksiä. <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/">Katso Torreviejan bussin liput ja jatkoyhteydet</a>.</li><li><strong>Málaga (AGP).</strong> <a href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html">C1 kulkee lentoasemalta</a> toiseen suuntaan Málagaan ja toiseen Fuengirolaan. Tarkista oikea suunta ja asema.</li><li><strong>Valencia (VLC).</strong> <a href="https://www.aena.es/en/valencia/como-llegar/underground.html">Metrolinjat 3 ja 5</a> vievät keskustaan. Rantamajoitusta varten tarkista viimeinen osuus ja mahdollinen vaihto.</li></ul>
          <p>Vertaa ensin lentoja omille päivillesi. Finavian talvikauden 2026–2027 reittilistassa Helsingin kohteisiin kuuluvat Alicante ja Málaga, ja Tampere-Pirkkalan listalla on Málaga. Finavia ilmoittaa kohteet varmistetuiksi 8.10.2026. Tarkista valitun kauden ja päivän lennot lentoyhtiöltä. <a href="https://www.finavia.fi/fi/uutishuone/2026/reittilistaus-minne-finavian-lentoasemilta-voi-lentaa-talvikaudella-2026-2027">Finavian päivätty talvireittilista</a>.</p>
          <p>Jätä lennon ja viimeisen bussin tai junan väliin aikaa laukuille ja viiveille. Katso etukäteen, miten toimit, jos myöhästyt jatkoyhteydestä.</p>
        </section>
        <section id="paivaretket"><h2>Kolme päiväretkeä ilman autoa</h2>
          <ul><li><strong>Alicantesta El Campelloon.</strong> Katso <a href="https://www.tramalacant.es/">TRAM d’Alacantin</a> reitti Lucerosista ja valitse pysäkki sen mukaan, aiotko rantaan vai keskustaan.</li><li><strong>Fuengirolasta Málagaan.</strong> Ota <a href="https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas">C1 Centro Alamedalle</a>, jos suuntaat kauppahalliin ja vanhaan kaupunkiin. Tarkista viimeinen paluujuna, jos jäät illalliselle.</li><li><strong>Valenciasta Albuferalle.</strong> <a href="https://blog.visitvalencia.com/en/albufera-valencia">Visit València neuvoo retkelle busseilla 24 ja 25</a>. Tarkista kummankin reitti, jos harkitset El Palmaria, rantaa tai muuta pysähdystä.</li></ul>
        </section>
        <section id="kaudet"><h2>Mitä tarkistaa eri vuodenaikoina?</h2><p><strong>Keväällä</strong> tarkista pääsiäisen pyhävuorot ja kulkueiden aiheuttamat muutokset. <strong>Kesällä</strong> valitse retkelle aikainen lähtö ja katso, kulkeeko bussista erillinen kesävuoro. <strong>Syksyllä</strong> varmista, milloin kesäaikataulu päättyy. <strong>Talvella</strong> tarkista erityisesti iltojen ja viikonloppujen paluut sekä palvelujen aukiolo majoituksen lähellä. Käytä liikennöitsijän hakua juuri omalle matkapäivällesi.</p></section>
        <section id="osoitetesti"><p class="eyebrow">Ennen varausta</p><h2>Tee kuuden kohdan testi majoitusosoitteelle</h2><p><a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/">Hotelli vai loma-asunto Espanjassa?</a> Laske, miten bussiliput ja taksimatkat vaikuttavat hintaan.</p><ol class="numbered-list"><li>Merkitse karttaan sisäänkäynti, lähin pysäkki ja matkasi tärkein kohde. Pidemmällä jaksolla lisää kauppa, apteekki ja muut arkipalvelut.</li><li>Tarkista kävelyreitti maaston, jalkakäytävien, ylitysten ja mahdollisten esteiden kannalta, ei vain linnuntie-etäisyys.</li><li>Etsi virallisesta reittihausta matka asuntoalueelta keskustaan, palveluun ja lähimmälle asemalle. Tarkista arkipäivä, viikonloppu ja matkustuskuukausi erikseen.</li><li>Varmista liikennöitsijältä vuorojen liikennöintipäivät, vaihtotarve, häiriöilmoitukset ja paluuvuoro. Vanha kartta ei todista nykyistä palvelua.</li><li>Varmista lähialueen palvelujen aukiolo matkasi ajankohtana, varsinkin jos majoitut sesongin ulkopuolella.</li><li>Jos bussia ei kulje retkikohteeseen tai matkalaukkujen kanssa on hankala vaihtaa bussia, laske myös taksin tai yhden päivän vuokra-auton hinta.</li></ol><p>Jos tärkeä matka vaatii taksin joka kerta, vertaa myös lähempänä sijaitsevaa majoitusta. Talvehtijalle kannattaa tarkistaa tavallisen arkipäivän meno ja paluu ennen sopimusta.</p></section>
        <section id="jatka"><p class="eyebrow">Seuraava askel</p><h2>Rajaa vaihtoehdot ja tarkista oma suunnitelma</h2><p><a href="/#comparison-app">Vertaa kaikki 24 kohdetta etusivun työkalussa</a>, avaa <a href="/kohteet/">kohdehakemisto</a> ja lue oman kohteesi saapumis- ja majoitusohjeet. <a href="/alicante-vai-torrevieja/">Vertaa Alicantea ja Torreviejaa</a>, jos rajaat matkaa Costa Blancalle. Kuukausiksi jäävän kannattaa käydä läpi <a href="/vuokraus/">vuokrauksen tarkistuslista</a> ja lisää omat matkakulusi <a href="/budjetti/">budjettilaskuriin</a>.</p></section>
        <section class="source-list"><h2>Lähteet ja rajaukset</h2><ul><li><a href="https://www.finavia.fi/fi/uutishuone/2026/reittilistaus-minne-finavian-lentoasemilta-voi-lentaa-talvikaudella-2026-2027">Finavia: talvikauden 2026–2027 reitit</a></li><li><a href="https://www.aena.es/en/alicante-elche-miguel-hernandez.html">Aena: Alicante-Elche Miguel Hernández</a></li><li><a href="https://www.aena.es/en/malaga-costa-del-sol.html">Aena: Málaga-Costa del Sol</a></li><li><a href="/toimitusperiaatteet/">Kohteiden lähteet ja toimitusperiaatteet</a></li></ul><p class="small-note">Tähtiarviot ovat toimituksellisia yleisarvioita. Vuorot, vaihdot ja palvelut kannattaa tarkistaa omalle matkapäivälle ja majoitusosoitteelle.</p></section>
      </article><aside class="article-rail"><p class="eyebrow">Tässä oppaassa</p><ol><li><a href="#autottomuustesti">Viikon autottomuustesti</a></li><li><a href="#mista-aloittaa">Kohteen valinta</a></li><li><a href="#miten-vertailu-toimii">Näin vertaat</a></li><li><a href="#vertailu">24 kohdetta</a></li><li><a href="#lento-suomesta">Saapuminen</a></li><li><a href="#paivaretket">Päiväretket</a></li><li><a href="#kaudet">Vuodenajat</a></li><li><a href="#osoitetesti">Osoitetesti</a></li><li><a href="#jatka">Jatka suunnittelua</a></li></ol><div class="rail-card"><span class="note-kicker">Vertailu</span><p>Vertaa ilmastoa ja vuokran ilmoitusindeksiä erikseen.</p><a href="/#comparison-app">Avaa etusivun työkalu <span aria-hidden="true">↗</span></a></div></aside></div>
  ${airportPanel}
</main>${renderFooter()}
<script type="module" src="/assets/destination-directory.mjs"></script>
  </body>
</html>`;
}

import {finalBill} from "./endbill.mjs";
import {hotelSearch as comparisonHotel} from "../public/assets/hotel-search.mjs";
function renderAlicanteTorreviejaGuide(photo) {
  const route = "/alicante-vai-torrevieja/";
  const title = "Alicante vai Torrevieja? Rannat, majoitus ja hinnat | Espanjaopas";
  const description = "Kumpi tulee halvemmaksi, Alicante vai Torrevieja? Vertaa majoituksen ja lentokenttäkyytien hintaa, rantoja ja liikkumista ilman autoa.";
  const canonical = `${canonicalOrigin}${route}`;
  const breadcrumb = [{ name: "Etusivu", url: `${canonicalOrigin}/` }, { name: "Alicante vai Torrevieja?", url: canonical }];
  return `${renderHead({ photo, title, description, route, breadcrumb, mapStyles:'<link rel="stylesheet" href="/assets/endbill.css"><script type="module" src="/assets/endbill.mjs"></script>' })}
  <body>
    ${renderHeader(articleDirectoryRoute)}
    <main id="sisalto" class="article-shell article-shell-wide">
      ${renderBreadcrumbs("Alicante vai Torrevieja?")}
      <div class="guide-start"><header class="page-heading"><p class="eyebrow">Costa Blanca</p><h1>Alicante vai Torrevieja?</h1><p class="lede">Alicantessa voit yhdistää vanhankaupungin, museot ja ratikkaretket. Torreviejassa voit viettää päivän rannalla tai lähteä kävelylle suolalaguuneille.</p>${guideActions([["pikaero","Vertaa kohteita"],["loppuhinta","Laske hinta"],["liikenne","Ilman autoa"]])}<p class="page-date">Matkailulähteet ja lentoasemayhteydet tarkistettu ${travelGuideSourcesCheckedOn}</p></header>${renderImage(photo, { eager: true })}</div>
      ${guideIndex([["pikaero","Rannat ja tekeminen"],["loppuhinta","Laske hinta"],["kaupunki","Majoitus"],["liikenne","Ilman autoa"],["vuodenajat","Matka-aika"],["talvikuukaudet","Talvehtiminen"],["valitse","Kumpi sopii sinulle?"],["osoitetesti","Tarkista sijainti"]])}
      <div class="article-layout coast-pair"><article class="prose">
        <section id="pikaero"><h2>Nopea vertailu loman suunnitteluun</h2><div class="table-wrap" role="region" tabindex="0" aria-label="Alicanten ja Torreviejan matkavertailu"><table><thead><tr><th scope="col">Mieti tätä</th><th scope="col">Alicante</th><th scope="col">Torrevieja</th></tr></thead><tbody>
          <tr><th scope="row">Ranta</th><td>Postiguet vanhankaupungin tuntumassa tai pidempi Playa de San Juan ratikkamatkan päässä.</td><td>Playa del Cura keskustassa, Los Locos rantakadun varrella tai La Mata pitkille kävelyille.</td></tr>
          <tr><th scope="row">Tekeminen</th><td>Santa Bárbaran linna, Mercado Central, museot ja TRAM-retket.</td><td>Meri- ja suolamuseo, rantapromenadit, Vía Verde ja suolalagoonit.</td></tr>
          <tr><th scope="row">Ilman autoa</th><td>Keskustan nähtävyydet kierrät jalan. Retkille pääset ratikalla, bussilla tai junalla.</td><td>Keskustassa voi liikkua jalan. La Mataan ja muihin kaupunginosiin tarkista paikallisbussi.</td></tr>
          <tr><th scope="row">Lentoasemalta</th><td>C6-bussi keskustaan.</td><td>Suora bussi Torreviejaan. Arvioi jatkomatka asemalta majoitukseen.</td></tr>
          </tbody></table></div></section>
        <section id="kaupunki"><h2>Missä kannattaa majoittua?</h2><p><strong>Alicante.</strong> Lyhyelle kaupunkilomalle valitsisin keskustan tai Postiguetin suunnan. Jos ranta on useana päivänä matkan pääasia, valitse San Juan ja varaa aikaa keskustamatkoihin. <a href="/kohteet/alicante/#majoitusalueet">Katso alueet kartalla</a> ja <a href="/kohteet/alicante/#aluehinta">vertaa Alicanten majoitushintoja kyyteineen</a>.</p><p><strong>Torrevieja.</strong> Keskusta ja Playa del Cura sopivat, jos haluat yhdistää rannan ja kävelymatkat asioille. Los Locos tai La Mata sopivat rantapainotteiselle lomalle. Jos katsot majoitusta kauempaa, tarkista samalla kauppareitti ja illan paluubussi. <a href="/kohteet/torrevieja/#majoitusalueet">Katso Torreviejan alueiden erot</a>.</p>
          <aside class="trip-booking" id="majoitushaut"><h3>Hotelli vai loma-asunto?</h3>
          <p>Hae majoitusta samoille öille ja samalle seurueelle. Tarkista peruutusehdot ja siivousmaksut. Voimme saada varauksesta palkkion.</p>
          <div>${["alicante","torrevieja"].map(id=>{
            const hotel=comparisonHotel(id,"eo-vertailu-alc-tor-"+id);
            return `<a href="${hotel.href.replaceAll("&","&amp;")}" rel="sponsored noopener" target="_blank" referrerpolicy="no-referrer"><span>Mainoslinkki · Expedia</span><u>${hotel.label} ↗</u></a>`;
          }).join("")}</div>
          <p>${renderInterhomeLink("alicante", "kaupunkivertailu-alicante")} · ${renderInterhomeLink("torrevieja", "kaupunkivertailu-torrevieja")}</p></aside></section>
        ${finalBill({slug:"alicante-vai-torrevieja",name:"Alicante vai Torrevieja?",sides:[["alicante"],["torrevieja"]]})}
        <section id="liikenne"><h2>Lentoasemalta perille ja retkille ilman autoa</h2>
          <p><a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html">Aenan bussiohje</a> näyttää erikseen C6:n Alicanteen ja suoran bussin Torreviejaan. Katso oikea lähtö ja paluuvuoro omille lentopäivillesi. Jos saavut illalla, varmista myös viimeinen osuus majoitukseen.</p>
          <p>Alicantessa <a href="https://alicanteturismo.com/en/public-transport/">kaupunkibussit ja TRAM</a> helpottavat liikkumista kaupunginosien välillä ja rannikolle. Torreviejassa bussilinjan valinta riippuu siitä, missä päin kaupunkia yövyt. Linjojen 1, 2 ja 8 muutokset tulivat voimaan 2.11.2026. Katso <a href="https://torrevieja.es/es/noticias/2026-10-26-lineas-1-2-autobus-urbano-conectaran-directamente-centro-sin-transbordo">kaupungin päivätty tiedote</a> ja tarkista matkapäivän reitti <a href="https://turismo.torrevieja.es/es/planifica/como-desplazarse">Torreviejan liikkumisohjeista</a>.</p>
          <p>Jos haluat tehdä monta rannikkoretkeä ilman autoa, aloita Alicanten reittikartasta. Jos pääkohteesi on Torrevieja, valitse ensin oma kävelyalue ja suunnittele muut retket yksitellen. <a href="/espanja-ilman-autoa/">Katso myös autottoman matkan opas</a>.</p></section>
        <section id="vuodenajat"><h2>Kumpi kannattaa valita eri vuodenaikoina?</h2>
          <ul><li><strong>Kevät.</strong> Alicante sopii kävely- ja museolomalle. Torreviejassa käyttäisin yhden päivän laguunireitille tai La Matan rantakävelyyn.</li><li><strong>Kesä.</strong> Valitse majoitus sen rannan läheltä, jolla aiot käydä useimmin. Alicanten linnakäynnin tai Torreviejan laguuniretken voi sijoittaa aamuun. Jos matka osuu Alicanten kesäkuun Hogueras-juhlaan, katso tapahtuma-alueet ennen varausta.</li><li><strong>Syksy.</strong> Jätä rantapäivät joustaviksi. Alicante tarjoaa museopäiviä sään muuttuessa, Torreviejassa voi vaihdella rantapromenadin, suolamuseon ja luontoretken välillä.</li><li><strong>Talvi.</strong> Alicanten keskusta sopii kulttuuripainotteiselle lomalle. Torreviejassa keskustan ja suositun rantakävelyreitin läheisyys helpottaa arkea. Pidemmälle jaksolle tarkista asunnon lämpö ja yhteydet.</li></ul>
        </section>
        <section id="talvikuukaudet"><p class="eyebrow">1–6 kuukauden oleskelu</p><h2>Paljonko sijainti säästää talven aikana?</h2>
          <p>Merkitse Alicanten asunnon kartalle lähin TRAM-pysäkki ja Torreviejan asunnon kartalle bussipysäkki. Tarkista paluuyhteys siihen aikaan, kun tavallisesti lähdet illalliselta kotiin.</p>
          <p>Jos vuokra on Torreviejassa 70 €/kk halvempi, säästät kolmessa kuukaudessa 210 €. Koko säästö kuluu kymmeneen ylimääräiseen taksimatkaan, jos yksi kyyti maksaa 21 €. Kokeile samaa laskua oman matkasi hinnoilla.</p>
          <p>Pyydä kalustetusta asunnosta tarjous samoille päiville. <a href="/vuokraus/#vertailu">Vertaa vuokria lisäkuluineen</a> ja lisää matkakulut laskuriin valitsemasi kohteen mukaan.</p>
          </section>
        <section id="valitse"><h2>Valitse matkasi tärkeimmän päivän mukaan</h2>
          <div class="comparison-grid"><article class="comparison-column"><h3>Alicante</h3><p>Jos ihannepäiväsi alkaa kauppahallista ja jatkuu linnalle, museoon tai ratikalla rannalle, valitse majoitus keskustasta. <a href="/kohteet/alicante/#tekemista">Katso Alicanten 2–3 päivän suunnitelma</a>.</p></article><article class="comparison-column"><h3>Torrevieja</h3><p>Jos palaat mieluiten samalle rannalle ja haluat välillä kävellä dyynien tai laguunien suunnalla, valitse majoitus Torreviejasta. <a href="/kohteet/torrevieja/#tekemista">Katso Torreviejan 2–3 päivän suunnitelma</a>.</p></article></div>
        </section>
        <section id="osoitetesti"><p class="eyebrow">Ennen varausta</p><h2>Testaa asuntoehdokas tavallisena arkipäivänä</h2><ol class="numbered-list"><li>Merkitse karttaan asunto, lähikauppa, apteekki, pysäkki ja tärkein palvelu.</li><li>Tarkista kävelyreitin pituus ja mahdolliset mäet, portaat ja hankalat ylitykset.</li><li>Avaa virallinen reittihaku päivämäärälläsi ja tarkista meno, paluu sekä viikonloppu.</li><li>Selvitä lähipalvelujen aukiolo omalle matka-ajallesi.</li><li>Pidemmälle vuokrajaksolle pyydä tarkka osoite, sopimus ja kulut kirjallisesti.</li></ol></section>
        <section class="source-list"><h2>Lähteet ja rajaukset</h2><ul><li><a href="https://alicanteturismo.com/wp-content/uploads/2025/04/Rutas-a-pie-por-Alicante-2025.pdf">Alicanten linnareitti ja museot</a></li><li><a href="https://alicanteturismo.com/playas/playa-del-postiguet/">Postiguet</a></li><li><a href="https://alicanteturismo.com/playas/playa-de-san-juan/">Playa de San Juan</a></li><li><a href="https://turismo.torrevieja.es/es/que-ver/playas">Torreviejan rannat</a></li><li><a href="https://turismo.torrevieja.es/es/que-ver/naturaleza">Torreviejan luontokohteet</a></li><li><a href="https://alicanteturismo.com/fiestas/hogueras-de-san-juan/">Alicanten Hogueras-juhla</a></li><li><a href="https://alicanteturismo.com/en/public-transport/">Alicante City &amp; Beach: julkinen liikenne</a></li><li><a href="https://torrevieja.es/es/noticias/2026-10-26-lineas-1-2-autobus-urbano-conectaran-directamente-centro-sin-transbordo">Torreviejan kunta: linjamuutokset 2.11.2026</a></li><li><a href="https://turismo.torrevieja.es/es/planifica/como-desplazarse">Torreviejan virallinen liikkumisohje</a></li><li><a href="https://www.finavia.fi/fi/uutishuone/2026/reittilistaus-minne-finavian-lentoasemilta-voi-lentaa-talvikaudella-2026-2027">Finavia: talvikauden 2026–2027 reittilista</a></li></ul><p class="small-note">Finavian päivätty listaus koskee talvikautta 2026–2027. Tarkista lento ja paikallisvuorot omille päivillesi. Pitkän oleskelun budjettiin tarvitaan tarjous omalle vuokrajaksolle.</p></section>
      <section class="coast-next"><h2>Suunnittele matkasi</h2>
          <ul><li><a href="/kohteet/alicante/#vuodenajat">Alicanten ilmastotiedot</a></li><li><a href="/kohteet/torrevieja/#vuodenajat">Torreviejan vertailuaseman ilmastotiedot</a></li><li><a href="/budjetti/?kohde=alicante#budget-form">Laske Alicanten talvibudjetti</a></li><li><a href="/budjetti/?kohde=torrevieja#budget-form">Laske Torreviejan talvibudjetti</a></li><li><a href="/artikkelit/alicante-ilman-autoa/">Alicante ilman autoa</a></li><li><a href="/artikkelit/torrevieja-majoitusalueet/">Torreviejan majoitusalueet</a></li><li><a href="/artikkelit/costa-blanca/">Costa Blancan muut kohteet</a></li><li><a href="/kohteet/alicante/">Alicanten kohdeopas</a></li><li><a href="/kohteet/torrevieja/">Torreviejan kohdeopas</a></li><li><a href="/artikkelit/costa-blanca-vai-aurinkorannikko/">Costa Blanca vai Aurinkorannikko?</a></li></ul>
          <a class="coast-action" href="/?kohteet=alicante,torrevieja#comparison-results">Vertaa Alicantea ja Torreviejaa <span aria-hidden="true">→</span></a>
        </section>
      </article><aside class="article-rail"><p class="eyebrow">Tässä oppaassa</p><ol><li><a href="#pikaero">Rannat ja tekeminen</a></li><li><a href="#loppuhinta">Laske hinta</a></li><li><a href="#kaupunki">Majoitus</a></li><li><a href="#liikenne">Ilman autoa</a></li><li><a href="#vuodenajat">Vuodenajat</a></li><li><a href="#talvikuukaudet">Pidempi talvi</a></li><li><a href="#valitse">Kumpi sopii sinulle?</a></li><li><a href="#osoitetesti">Osoitetesti</a></li></ol><div class="rail-card"><span class="note-kicker">Seuraavaksi</span><p>Vertaa myös muita alueita ja paikkakuntia.</p><a href="/kohteet/">Avaa kohdehakemisto <span aria-hidden="true">↗</span></a></div></aside></div>
    </main>${renderFooter()}
  </body>
</html>`;
}

function renderArticleDirectory(photo) {
  const route = articleDirectoryRoute;
  const title = "Espanjan matkaoppaat | Espanjaopas";
  const description = "Espanjaoppaan matkaoppaat auttavat valitsemaan matka-ajan ja kohteen sekä suunnittelemaan siirtymät, päiväretket ja pidemmän oleskelun.";
  const breadcrumb = [{ name: "Etusivu", url: `${canonicalOrigin}/` }, { name: "Oppaat", url: `${canonicalOrigin}${route}` }];
  const renderLinks = (articles) => articles.map(({ slug, title: name, description: summary }) => `<li><a href="${route}${slug}/">${escapeHtml(name)}</a><p>${escapeHtml(summary)}</p></li>`).join("\n            ");
  const arrivals = travelArticles.filter(a=>a.slug.includes("-lentokentalta-"));
  const mainArticles = travelArticles.filter(a=>!costaBlancaArticles.includes(a) && !arrivals.includes(a) && !/^espanja-.*kuussa$/.test(a.slug));
  return `${renderHead({ photo, title, description, route, breadcrumb, type: "website", mapStyles:'<link rel="stylesheet" href="/assets/airport-board.css"><link rel="stylesheet" href="/assets/week-links.css">' })}
  <body>
    ${renderHeader(articleDirectoryRoute)}
    <main id="sisalto" class="article-shell article-shell-wide guide-directory">
      ${renderBreadcrumbs("Oppaat")}
      <div class="editorial-hero page-hero"><header class="page-heading"><p class="eyebrow">Matkan suunnittelu</p><h1>Espanjan matkaoppaat</h1><p class="lede">Milloin kannattaa lähteä ja missä pärjää ilman autoa? Vertaa kohteita, etsi reitti lentokentältä ja suunnittele päiväretki.</p>
        <div class="guide-search" role="search" aria-label="Matkaoppaat" hidden>
          <label for="guide-query">Hae oppaista</label>
          <div><input id="guide-query" type="search" placeholder="Esim. Málaga tai lokakuu" aria-controls="guide-hits" autocomplete="off"><button type="button" hidden>Tyhjennä</button></div>
          <span role="status"></span><ul id="guide-hits"></ul>
        </div>
        <script type="module" src="/assets/guide-search.mjs"></script>
      </header>${renderImage(photo, { eager: true })}</div>
      <div class="prose section-first">
        ${directoryChoices()}
        <section><h2>Päiväretket Costa Blancalla</h2><p>Alicantesta pääset ilman vaihtoa <a href="/artikkelit/villajoyosa/">Villajoyosan värikkäille rantakaduille</a>. Jos haluat kävellä <a href="/artikkelit/altea/">Altean vanhaankaupunkiin</a>, varaa aikaa junanvaihtoon Benidormissa ja nousuun kirkkoaukiolle.</p></section>
        <section id="matkan-suunnittelu">
          <h2>Matka-aika ja rannikkokohteet</h2>
          <p>Onko lähtöpäivä jo tiedossa? <a href="/lomaviikon-saa/">Vertaa oman lomaviikon säätä neljässä kaupungissa</a>. Jos matkan ajankohta on auki, katso <a href="/espanjan-halvimmat-lomakohteet/">missä hotelliyö maksoi vähiten eri kuukausina</a>.</p>
          <ul class="guide-directory-grid" role="list">
            <li><a href="/artikkelit/paasiainen-espanjassa/">Pääsiäinen Espanjassa 2027</a><p>Tarkista matkapäivät ja vertaa neljän kaupungin kulkueita sekä majoitusalueita.</p></li>
            <li><a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/">Hotelli vai loma-asunto Espanjassa?</a><p>Laske, kuinka monen yön jälkeen loma-asunto tulee hotellia halvemmaksi.</p></li>
            <li><a href="/minne-espanjaan/">Minne Espanjaan?</a><p>Valitse matkakuukausi ja omat toiveesi. Katso, mitkä kohteet sopivat sinulle parhaiten.</p></li>
            <li><a href="/meriveden-lampotila-espanjassa/">Meriveden lämpötila Espanjassa</a><p><a href="/meriveden-lampotila-espanjassa/#rantakausi">Katso rantakausi alueittain</a> tai <a href="/meriveden-lampotila-espanjassa/#rannat">vertaa kahta uimarantaa</a>.</p></li>
            ${renderLinks(mainArticles)}
          </ul>
        </section>
        <section id="lentokentat">
          <h2>Lentokentältä perille</h2>
          <div class="arr-grid">
            ${routeBoard()}
            <div class="arr-next">
              <h3>Paljonko matka maksaa?</h3>
              <p>Lisää lippujen hintaan myös kyyti pysäkiltä ovelle. Jos palaat aamulennolla, tarkista paluuyhteys erikseen.</p>
              <a class="profile-link arr-alc" href="/espanja-ilman-autoa/?reitti=alicante#kuljetusvertailu">Vertaa kyytejä Alicantesta →</a>
              <a class="profile-link arr-agp" href="/espanja-ilman-autoa/?reitti=malaga#kuljetusvertailu">Vertaa kyytejä Málagasta →</a>
              <h3>Auto koko viikoksi?</h3>
              <p><a href="/artikkelit/autonvuokraus-espanjassa/">Vertaa kahta vuokratarjousta</a> ja laske, tuleeko auto halvemmaksi koko viikoksi vai vain retkipäiviksi.</p>
              <div class="arr-south">
                <h3>Torreviejasta etelään</h3>
                <p>Jatkatko Cartagenaan tai Mar Menorille? Etsi <a href="/artikkelit/costa-calida-ilman-autoa/">Costa Cálidan kartalta</a> vaihtopaikka ja majoitusta lähin pysäkki.</p>
              </div>
              <div class="arr-coast">
                <h3>Junalla rannalle</h3>
                <p>Missä kannattaa jäädä pois? <a href="/artikkelit/aurinkorannikko-ilman-autoa/">Aurinkorannikon oppaasta</a> näet, missä asemalta on lyhyt kävelymatka rannalle.</p>
              </div>
            </div>
          </div>
        </section>
        <section id="costa-blanca-oppaat">
          <h2>Costa Blanca</h2>
          <p><a href="/artikkelit/costa-blanca/#kohdevertailu">Vertaa kahdeksaa Costa Blancan lomakohdetta</a> tai <a href="/artikkelit/costa-blanca/#kartta">avaa autottoman matkailijan kartta</a>.</p>
          <ul class="guide-directory-grid" role="list">
            ${renderLinks(costaBlancaArticles)}
          </ul>
        </section>
        <section id="lisaa-oppaita">
          <h2>Autoton matka ja pidempi oleskelu</h2>
          <ul class="guide-directory-grid" role="list">
            <li><a href="/espanja-ilman-autoa/">Espanja ilman autoa</a><p>Vertaa 24 kohteen käveltävyyttä, joukkoliikennettä ja lentoasemayhteyksiä.</p></li>
            <li><a href="/alicante-vai-torrevieja/">Alicante vai Torrevieja?</a><p>Vertaa kaupunkeja majoitusalueen, rantojen, liikkumisen ja vuodenajan perusteella.</p></li>
            <li><a href="/elinkustannukset/">Espanjan hintataso</a><p>Vertaa ruokakorin ja ravintolakäyntien hintoja ja arvioi kuukauden menot.</p></li>
            <li><a href="/talvehtiminen-espanjassa/">Talvehtiminen Espanjassa</a><p>Valmistele 1–6 kuukauden oleskelu asunnon hausta käytännön järjestelyihin.</p></li>
          </ul>
          <p><a href="/kohteet/">Katso kaikki 24 lomakohdetta kartalla</a> tai <a href="/kohteet/#rannikot">vertaa neljän rannikon säätä ja vuokria</a>.</p>
        </section>
      </div>
    </main>
    ${renderFooter()}
  </body>
</html>
`;
}

function renderSeasonalClimate({ month, destinationIds }, destinationsById, stations) {
  const airTemperature = new Intl.NumberFormat("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const rows = destinationIds.map((id) => {
    const destination = destinationsById.get(id);
    const assignment = DESTINATION_STATIONS.get(id);
    const station = stations.get(assignment?.stationId);
    const [, dayHigh, nightLow, rain] = station?.monthly[month - 1]?.values ?? [];
    const seaCell = DESTINATION_SEA_TEMPERATURES.get(id);
    const seaTemperature = seaTemperatureForMonth(seaCell, month);
    assert.ok(destination && [dayHigh, nightLow, rain, seaTemperature].every(Number.isFinite), `Incomplete guide climate data for ${id} in month ${month}`);
    return { destination, station, dayHigh, nightLow, rain, seaTemperature, seaCell, stationRole: assignment.role };
  });
  const roles = { regional: "alueellinen vertailuasema", airport: "lentoasema", city: "kaupunkiasema" };
  const tableRows = rows.map(({ destination, dayHigh, nightLow, rain, seaTemperature }) =>
    `<tr><th scope="row"><a href="/kohteet/${destination.slug}/">${escapeHtml(destination.name)}</a></th><td>${airTemperature.format(dayHigh)} / ${airTemperature.format(nightLow)}</td><td>${rain}</td><td>${Math.round(seaTemperature)}</td></tr>`
  ).join("\n            ");
  const sources = rows.map(({ destination, station, stationRole, seaCell }) =>
    `<li>${escapeHtml(destination.name)} · <a href="${escapeHtml(station.sourceUrl)}">AEMET: ${escapeHtml(station.name)}</a> (${roles[stationRole]}, ${escapeHtml(station.period)}) · <a href="${escapeHtml(noaaOisstCellUrl(seaCell.latitude, seaCell.longitude, month))}">NOAA/OISST</a></li>`
  ).join("");
  return `<div class="table-wrap"><table class="travel-month-table">
          <caption>Pitkän ajan keskiarvot. Päivä ja yö tarkoittavat päivän ylimmän ja yön alimman lämpötilan keskiarvoa.</caption>
          <thead><tr><th scope="col">Kohde</th><th scope="col">Päivä / yö (°C)</th><th scope="col">Sade ${month === 5 ? "(mm)" : "(mm/kk)"}</th><th scope="col">Meri (°C)</th></tr></thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table></div>
        <p><a class="profile-link" href="${guideComparisonHref(month, destinationIds)}">Avaa neljän kohteen vertailu</a></p>
        <p><a href="/meriveden-lampotila-espanjassa/#haku-${month}">Vertaa saman kuukauden meriveden lämpöä 24 kohteessa</a>.${[4,5,6,9].includes(month)?' <a href="/meriveden-lampotila-espanjassa/#rantakausi">Milloin meri on riittävän lämmin sinulle?</a>':""}</p>
        <p class="small-note">Sade tarkoittaa koko kuukauden kertymää. Meriveden lämpö on pyöristetty NOAA/OISSTin 1991–2020 keskiarvosta 0,25° meriruudulle, joten yksittäisen rannan lämpötila voi poiketa siitä.</p>
        <details><summary>Mittausasemat ja aineiston lähteet</summary><ul>${sources}</ul></details>`;
}

function renderTravelSection({ id, heading, html }) {
  return `<section id="${id}"><h2>${escapeHtml(heading)}</h2>
          ${html}
        </section>`;
}

const travelMapRenderers = new Map([
  ["costa-de-almeria-ilman-autoa", renderCostaAlmeriaMapSection],
  ["costa-blanca", renderCostaBlancaMapSection],
  ["costa-calida-ilman-autoa", renderCostaCalidaMapSection],
  ["aurinkorannikko-ilman-autoa", renderCostaDelSolMapSection],
]);

function renderTravelArticle({ slug, title, pageTitle, description, topic, lede, jumps, quickGuide, sections }, destinationsById, stations, photo) {
  const route = `${articleDirectoryRoute}${slug}/`;
  const breadcrumb = [
    { name: "Etusivu", url: `${canonicalOrigin}/` },
    { name: "Oppaat", url: `${canonicalOrigin}${articleDirectoryRoute}` },
    { name: title, url: `${canonicalOrigin}${route}` },
  ];
  const parentLink = `<a href="${articleDirectoryRoute}">Oppaat</a><span aria-hidden="true">/</span>`;
  const mapSection = travelMapRenderers.get(slug)?.();
  const articleSections = slug === "costa-de-almeria-ilman-autoa"
    ? [sections[0], mapSection, ...sections.slice(1)]
    : mapSection ? [mapSection, ...sections] : [...sections];
  const doorId = doorRoute(slug);
  if (doorId) {
    insertDoorSection(articleSections,doorId);
    jumps = [...jumps,["ehdinko","Ehdinkö vuoroon?"]];
  }
  const relevant = {
    "milloin-espanjaan": [["espanja-tammikuussa","Tammikuu · missä on lämpimintä?"],["espanja-helmikuussa","Helmikuu · talviloma ilman autoa"],["espanja-maaliskuussa","Maaliskuu · kevään sää ja uiminen"],["espanja-huhtikuussa","Huhtikuu · rantapäivä vai kaupunkiloma?"],["espanja-toukokuussa","Toukokuu · Torreviejan rannat"],["espanja-kesakuussa","Kesäkuu · uiminen ja juhannus"],["espanja-syyskuussa","Syyskuu · lämmin meri"],["espanja-lokakuussa","Lokakuu · syyslomaviikot ja uiminen"],["espanja-marraskuussa","Marraskuu · lämpimät kävelypäivät"]],
    "aurinkorannikko-ilman-autoa": [["malagan-lentokentalta-keskustaan","C1-junalla Málagan keskustaan"],["malagan-lentokentalta-marbellaan","Bussilla Marbellaan"],["malagan-lentokentalta-fuengirolaan","Málagan lentokentältä Fuengirolaan"],["malaga-vai-alicante","Málaga vai Alicante?"],["fuengirola-vai-torrevieja","Fuengirola vai Torrevieja?"]],
    "costa-calida-ilman-autoa": [["los-alcazares-vai-san-pedro-del-pinatar","Los Alcázares vai San Pedro del Pinatar?"],["costa-blanca-vai-costa-calida","Costa Blanca vai Costa Cálida?"]],
    "costa-de-almeria-ilman-autoa": [["almeria-vai-almerimar","Almería vai Almerimar?"],["roquetas-de-mar-vai-almerimar","Roquetas de Mar vai Almerimar?"]],
    "costa-blanca": [["alicanten-lentokentalta-benidormiin","Lentoasemalta Benidormiin"],["alicanten-lentokentalta-calpiin","Lentoasemalta Calpiin"],["costa-blanca-vai-costa-calida","Costa Blanca vai Costa Cálida?"]],
    "alicante-ilman-autoa": [["alicanten-lentokentalta-keskustaan","C6-bussin hinta ja pysäkit"],["malaga-vai-alicante","Málaga vai Alicante?"]],
    "malagan-lentokentalta-fuengirolaan": [["fuengirola-vai-torrevieja","Fuengirola vai Torrevieja ilman autoa?"]],
    "alicanten-lentokentalta-torreviejaan": [["fuengirola-vai-torrevieja","Torrevieja vai Fuengirola? Vertaa matkan kuluja"]],
    "torrevieja-majoitusalueet": [["fuengirola-vai-torrevieja","Fuengirola vai Torrevieja?"]],
    "costa-blanca-vai-aurinkorannikko": [["fuengirola-vai-torrevieja","Fuengirola vai Torrevieja?"],["malaga-vai-alicante","Málaga vai Alicante?"]],
    "espanja-syyskuussa":[["espanja-lokakuussa","Vieläkö lokakuussa tarkenee uida?"],["espanja-kesakuussa","Kuinka lämmin meri on kesäkuussa?"]],
    "espanja-kesakuussa":[["espanja-toukokuussa","Toukokuun sää"],["espanja-syyskuussa","Syyskuun uimavedet"]],
    "espanja-toukokuussa":[["espanja-kesakuussa","Kesäkuun sää ja rannat"],["espanja-huhtikuussa","Huhtikuun sää ja uintikelit"],["milloin-espanjaan","Vertaa Espanjan matkakuukausia"],["espanja-syyskuussa","Espanjan sää ja merivesi syyskuussa"]],
  }[slug];
  if (relevant) articleSections.push({ id:"jatka-vertailuun", heading:slug==="milloin-espanjaan" ? "Matkaoppaat kuukausittain" : "Vertaa vaihtoehtoja", html:`<ul>${relevant.map(([key,label])=>`<li><a href="/artikkelit/${key}/">${label}</a></li>`).join("")}</ul>${slug === "espanja-toukokuussa" ? "" : '<p><a href="/talvehtiminen-espanjassa/#talvivertailu">Vertaa säätä ja vuokratasoa marraskuusta maaliskuuhun</a></p>'}` });

  if (quickGuide?.compareMonths) {
    articleSections.at(-1).html += `<p><a href="/artikkelit/milloin-espanjaan/#saakalenteri?kohde=kaikki&amp;kk=${quickGuide.climateComparison.month}">Etsi omiin säätoiveisiisi sopivat kuukaudet</a></p>`;
    articleSections.at(-1).html += `<p><a href="/artikkelit/milloin-espanjaan/#lampokuu-${quickGuide.climateComparison.month}">Kanariansaaret vai Manner-Espanja? Vertaa lämpöä ja sadetta</a>.</p>`;
  }
  if (slug === "costa-calida-ilman-autoa") {
    articleSections.push({ id: "veraan", heading: "Matka jatkuu Veran suuntaan", html: '<p>Katso <a href="/artikkelit/costa-de-almeria-ilman-autoa/#kartta-vera">Veran kartalta</a>, miten vaihdat Cartagenan suunnasta tulevasta kaukobussista Vera Playan paikallisbussiin.</p>' });
  }
  const outingCity = {
    "alicanten-lentokentalta-keskustaan":["alicante","Kävelyreitit Alicantessa"],
    "malagan-lentokentalta-keskustaan":["malaga","Málagan museot ja satama"],
    "alicanten-lentokentalta-benidormiin":["benidorm","Benidormin nähtävyydet ja rantareitit"],
    "malagan-lentokentalta-fuengirolaan":["fuengirola","Fuengirola lasten kanssa ja ilman autoa"],
  }[slug];
  if (outingCity) articleSections.push({id:"ensimmainen-paiva",heading:"Mitä ehdit tehdä tulopäivänä?",html:`<p>Laske retkeen käytettävissä oleva aika vasta siitä, kun olet vienyt laukut majoitukseen. <a href="/kohteet/${outingCity[0]}/#paivaohjelma">${outingCity[1]} · valitse päiväohjelma ja avaa kartta</a>.</p>`});
  const compareId = {"alicanten-lentokentalta-torreviejaan":"torrevieja","malagan-lentokentalta-fuengirolaan":"fuengirola"}[slug];
  if (compareId) articleSections.push({id:"muut-kyydit",heading:"Entä jos vuokraat auton?",html:`<p>Jos auto on tarpeen myös perillä, ota vertailuun mukaan noudon ja pysäköinnin kulut. Tarkista <a href="/artikkelit/autonvuokraus-espanjassa/">vuokran kokonaishinta ja vakuus</a>. <a href="#meno-paluu">Vertaa auton hintaa molempiin kenttämatkoihin</a>.</p><a href="#ehdinko">Tarkista vaihtoaika</a>`});
  const annual = slug === "milloin-espanjaan";
  const guideMonth = quickGuide?.climateComparison?.month;
  const spring = [5,6].includes(guideMonth);
  if (spring) {
    const may = guideMonth===5;
    const insertAt = articleSections.findIndex(s=>s.id===(may?"kaupunkiloma":"juhannus"));
    assert.ok(insertAt>=0);
    articleSections.splice(insertAt,0,{id:"lomaviikko",heading:may?"Viikko Torreviejassa toukokuussa":"Kesäkuun rantaviikko Benidormissa"});
  }
  const articleHtml = articleSections.map(s=>s.id==="lomaviikko" ? week(guideMonth) : renderTravelSection(s)).join("\n        ");
  const firstSection = quickGuide?.climateComparison
    ? { ...quickGuide, html: renderSeasonalClimate(quickGuide.climateComparison, destinationsById, stations) }
    : quickGuide;
  const shift = quickGuide?.compareMonths ? renderMonthWindow(quickGuide.climateComparison.month) : "";
  const outlineSections = firstSection ? [firstSection, ...articleSections] : articleSections;
  if (annual) outlineSections.unshift(sunny,weatherCalendar,warmYear);
  if (shift) outlineSections.splice(1,0,{id:"matka-aika",heading:spring?"Maalis–kesäkuu":"Vertaa kolmea kuukautta"});
  const outline = outlineSections.map(({ id, heading }) => `<li><a href="#${id}">${escapeHtml(heading)}</a></li>`).join("");
  const airport = slug.includes("-lentokentalta-");
  const intro = shift || airport;
  const guideLinks = [
    ...(shift ? [["kohdetoive","Valitse kohde"]] : []),
    ...(spring ? [["lammitetty-allas","Lämmitetty allas"],["lomaviikko","Viikon ohjelma"],["viikon-hinta","Viikon hinta"]] : []),
    ...outlineSections.map(({id,heading})=>[id,escapeHtml(heading)]),
    ...(jumps || []).map(([id,label])=>[id,escapeHtml(label)])
  ];
  const jumpLinks = shift ? monthActions(quickGuide.climateComparison.month) : airport ? airportActions(slug,doorId) : slug==="costa-blanca-vai-aurinkorannikko" ? guideActions([["tukikohta","Valitse lomapaikka"],["liikenne","Liikkuminen"],["budjetti","Hinnat"]]) : jumps ? `<nav class="may-guide-jumps" aria-label="Oppaan pikavalinnat">${jumps.map(([id, label]) => `<a class="profile-link" href="#${escapeHtml(id)}">${escapeHtml(label)}</a>`).join("")}</nav>` : "";
  const transfer = quickGuide?.id === "kuljetuslaskuri";
  const mapStyles = (annual?'<link rel="stylesheet" href="/assets/week-links.css">':"") + (guideMonth===5?'<link rel="stylesheet" href="/assets/may-evidence.css">':"") + (slug==="costa-blanca"?'<link rel="stylesheet" href="/assets/blanca.css">':"") + (["torrevieja","fuengirola"].includes(doorId) ? '<link rel="stylesheet" href="/assets/last-mile.css"><link rel="stylesheet" href="/assets/airport-round.css">' : '') + (airport ? '<link rel="stylesheet" href="/assets/airport-board.css">' : '') + (doorId ? '<link rel="stylesheet" href="/assets/airport-compare.css">' : "") + (shift ? '<link rel="stylesheet" href="/assets/month-wishes.css">'+(spring?'<link rel="stylesheet" href="/assets/spring.css">':"")+(guideMonth===5?'<link rel="stylesheet" href="/assets/may.css">':"") : annual ? '<link rel="stylesheet" href="/assets/warm-year.css">' : transfer ? '<link rel="stylesheet" href="/assets/transfer.css">' : mapSection ? '\n    <link rel="stylesheet" href="/assets/costa-blanca-map.css">' : "");
  const mapScript = (doorId ? '<script type="module" src="/assets/airport-clock.mjs"></script>' : "") + (annual ? '<script type="module" src="/assets/weather-calendar.mjs"></script>' : transfer ? '<script type="module" src="/assets/transfer.mjs"></script>' : mapSection ? '\n    <script type="module" src="/assets/costa-blanca-map.mjs"></script>' : "");
  return `${renderHead({ photo, title: `${pageTitle} | Espanjaopas`, description:shift?seasonDescriptions[quickGuide.climateComparison.month]:description, route, breadcrumb, mapStyles })}
  <body>
    ${renderHeader(articleDirectoryRoute)}
    <main id="sisalto" class="article-shell article-shell-wide">
      ${renderBreadcrumbs(title, parentLink)}
      <div class="${intro || slug==="costa-blanca-vai-aurinkorannikko" ? "guide-start" : "editorial-hero page-hero"}"><header class="page-heading"><p class="eyebrow">${shift ? "Matka-aika · Manner-Espanja" : escapeHtml(topic)}</p><h1>${escapeHtml(title)}</h1><p class="lede">${escapeHtml(lede)}</p>${travelAnswer(slug)}${slug === "costa-de-almeria-ilman-autoa" ? '<a class="choice-link winter-base-link" href="#talviasunto-ilman-autoa">Vertaa kolmea talviasunnon sijaintia</a>' : ""}${jumpLinks}</header>${renderImage(photo, { eager: true })}</div>
      ${guideIndex(guideLinks)}${shift?'<p class="rail-next"><a href="#viikkosaa">Kuun alku vai loppu? Vertaa viikkoja</a></p>':annual?'<p class="rail-next"><a href="/lomaviikon-saa/">Vertaa lomaviikkosi lämpöä ja sadetta neljässä kaupungissa</a></p>':""}${slug==="costa-blanca"?blanca():""}${airport ? moreRoutes(slug) : ""}${shift ? warmDays(guideMonth)+wishes(guideMonth)+weekPreview(guideMonth) : ""}${annual ? `<div class="article-quick-guide prose">${renderTravelSection(sunny)}
      ${renderTravelSection(weatherCalendar)}
      ${renderTravelSection(warmYear)}</div>` : ""}${firstSection ? `\n      <div class="article-quick-guide prose">${renderTravelSection(firstSection)}</div>` : ""}${shift}
      <div class="article-layout">
        <article class="prose">
          ${({"torrevieja-majoitusalueet":'<p><a href="/kohteet/torrevieja/#majoituskartta">Vertaa Playa del Curaa, Los Locosia ja La Mataa kartalla</a></p>',"alicanten-lentokentalta-benidormiin":'<p><a href="/kohteet/benidorm/#majoituskartta">Vertaa Levantea, Ponientea ja vanhaakaupunkia kartalla</a></p>',"malagan-lentokentalta-keskustaan":'<p><a href="/kohteet/malaga/#majoituskartta">Vertaa Málagan majoitusalueita kartalla ennen pysäkin valintaa</a></p>'})[slug]??""}${articleHtml}${slug==="costa-blanca"?'<section><h2>Kaksi päiväretkeä raitiovaunulla</h2><p><a href="/artikkelit/altea/">Altean vanhakaupunki ja La Rodan ranta</a> · <a href="/artikkelit/villajoyosa/">Villajoyosan värikkäät talot ja suklaamuseo</a></p></section>':""}
        </article>
        <aside class="article-rail guide-rail"><nav aria-label="Oppaan sisältö"><p class="eyebrow">Tässä oppaassa</p><ol>${outline}</ol></nav></aside>
      </div>
    </main>
    ${renderFooter()}${mapScript}
  </body>
</html>
`;
}

function renderPlanner(photos) {
  const name = "Minne Espanjaan?";
  const title = "Minne Espanjaan? Valitse lomakohde sään mukaan | Espanjaopas";
  const description = "Vertaa 24 Espanjan lomakohdetta kuukausittain. Rajaa kohteita päivälämpötilan, meriveden lämpötilan ja sademäärän mukaan ja tallenna suosikkisi.";
  const photo = guidePhoto(plannerRoute);
  const breadcrumb = [
    { name: "Etusivu", url: canonicalOrigin + "/" },
    { name: "Oppaat", url: canonicalOrigin + articleDirectoryRoute },
    { name, url: canonicalOrigin + plannerRoute },
  ];
  return `${renderHead({photo, title, description, route: plannerRoute, breadcrumb, type: "website"})}
  <body>
    ${renderHeader(articleDirectoryRoute)}
    <main id="sisalto" class="article-shell article-shell-wide trip-page">
      ${renderBreadcrumbs(name, '<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
      <div class="editorial-hero page-hero"><header class="page-heading"><p class="eyebrow">Manner-Espanja · 24 kohdetta</p>
        <h1>Minne Espanjaan?</h1><p class="lede">Missä meri on jo lämmin? Entä missä jaksaa vielä kävellä keskellä päivää? Valitse matkakuukausi ja kerro, mitä toivot lomaltasi. Valitsin vertaa 24 kohdetta Espanjassa.</p>
        <div class="profile-actions"><a class="profile-link" href="#valitsin">Etsi lomakohde</a><a href="#oma-matka">Oma matka</a><a href="/artikkelit/#kohdevertailut">Lue kohdevertailut</a></div>
      </header>${renderImage(photo, { eager: true })}</div>
      ${plannerContent(photos, escapeHtml)}
    </main>
    ${renderFooter()}
  </body>
</html>
`;
}

const seaRoute = "/meriveden-lampotila-espanjassa/";

function renderSeaGuide(destinations, stations, photoById) {
  const photo = guidePhoto(seaRoute);
  const name = "Meriveden lämpötila Espanjassa";
  const title = "Meriveden lämpötila Espanjassa kuukausittain – 24 kohdetta";
  const description = "Milloin Espanjassa tarkenee uida? Valitse meriveden ja ilman lämpötila, katso rantakausi alueittain ja vertaa 24 kohteen kuukausikeskiarvoja.";
  const breadcrumb = [
    { name: "Etusivu", url: canonicalOrigin + "/" },
    { name: "Oppaat", url: canonicalOrigin + articleDirectoryRoute },
    { name, url: canonicalOrigin + seaRoute },
  ];
  const mapStyles = '\n    <link rel="stylesheet" href="/assets/beach-season.css"><link rel="stylesheet" href="/assets/sea-search.css"><link rel="stylesheet" href="/assets/swim-pair.css">';
  return `${renderHead({ photo, title, description, route: seaRoute, breadcrumb, mapStyles })}
  <body>
    ${renderHeader(articleDirectoryRoute)}
    <main id="sisalto" class="article-shell article-shell-wide">
      ${renderBreadcrumbs(name, '<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
      <div class="editorial-hero page-hero"><header class="page-heading"><p class="eyebrow">Manner-Espanja · rannikko</p><h1>${name}</h1>
        <p class="lede">Syyskuussa meri on Alicanten edustalla keskimäärin noin 25 °C ja Málagan edustalla 22 °C. Vertaa matkakuukausia pitkän ajan keskiarvoilla. Päivän uintisää voi poiketa niistä.</p>
        <nav class="rc-nav" aria-label="Meriveden lämpö ja rannat"><a class="choice-link" href="#rantakausi">Rantakausi</a><a class="choice-link" href="#haku">Kuukausihaku</a><a class="choice-link" href="#rannat">Rantavertailu</a><a class="choice-link" href="#kalenteri">Vuositaulukko</a></nav></header>${renderImage(photo, { eager: true })}</div>
      ${seaCalendar(destinations, stations, escapeHtml, photoById)}
    </main>
    ${renderFooter()}
  </body>
</html>
`;
}

export function renderOrganicGuideOutputs() {
  const destinations = getDestinationCatalog();
  const destinationsById = new Map(destinations.map((destination) => [destination.id, destination]));
  const stations = getClimateStations();
  const photoById = new Map(getCatalog().flatMap(({ destinations: group }) => group.map(({ id, image, name }) => [id, { ...image, name }])));
  const articleDestination = new Map([
    ["alicanten-lentokentalta-keskustaan", "alicante"],
    ["malagan-lentokentalta-keskustaan", "malaga"],
    ["alicanten-lentokentalta-benidormiin", "benidorm"],
    ["malagan-lentokentalta-marbellaan", "malaga"],
    ["alicanten-lentokentalta-calpiin", "calp"],
    ["costa-de-almeria-ilman-autoa", "almeria"], ["milloin-espanjaan", "valencia"], ["alicanten-lentokentalta-torreviejaan", "torrevieja"], ["malagan-lentokentalta-fuengirolaan", "fuengirola"],
    ["costa-blanca-vai-aurinkorannikko", "fuengirola"], ["aurinkorannikko-ilman-autoa", "malaga"],
    ["costa-calida-ilman-autoa", "cartagena"], ["costa-blanca", "calp"], ["alicante-ilman-autoa", "alicante"],
    ["torrevieja-majoitusalueet", "torrevieja"], ["espanja-toukokuussa", "denia"], ["espanja-kesakuussa", "alicante"], ["espanja-syyskuussa", "cadiz"],
  ]);
  const winterPhoto = guidePhoto("/talvehtiminen-espanjassa/");
  const winter = readFileSync(path.join(projectRoot,"scripts/winter-template.html"),"utf8")
    .replaceAll("\r\n","\n").replace("{{photo}}",renderImage(winterPhoto,{eager:true}))
    .replace("{{photoSrc}}",winterPhoto.src).replace("{{photoAlt}}",escapeHtml(winterPhoto.alt))
    .replace("{{token}}",readAnalyticsToken()).replace("{{pair}}",winterPair()).replace("{{winter}}",winterContent());
  const decisions = decisionPages({photos:photoById, renderImage, renderHead, renderHeader, renderBreadcrumbs, renderFooter, canonicalOrigin, maps:travelMapRenderers});
  return new Map([
    [path.join(publicRoot,"talvehtiminen-espanjassa","index.html"),winter],
    ...[10,11].map(m=>[path.join(publicRoot,articleDirectoryRoute,m===10?"espanja-lokakuussa":"espanja-marraskuussa","index.html"),autumnPage(m,{photos:photoById,renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin})]),
    [path.join(publicRoot,"lomaviikon-saa","index.html"),weekPage({photo:photoById.get("valencia"),renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin})],
    [path.join(publicRoot,articleDirectoryRoute,skiSlug,"index.html"),skiPage({renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin})],
    [path.join(publicRoot,articleDirectoryRoute,staySlug,"index.html"),stayPage({renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin})],
    ...coastPairs.map(pair=>[path.join(publicRoot,articleDirectoryRoute,pair.slug,"index.html"),coastPage(pair,{photos:photoById,renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin})]),
    [path.join(publicRoot,articleDirectoryRoute,easterSlug,"index.html"),easterPage({renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin})],
    ...coastalGuides({renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin}).map(([slug,html])=>[path.join(publicRoot,articleDirectoryRoute,slug,"index.html"),html]),
    ...decisions.map(([slug,html])=>[path.join(publicRoot,articleDirectoryRoute,slug,"index.html"),html]),
    [path.join(publicRoot, plannerRoute, "index.html"), renderPlanner(photoById)],
    [path.join(publicRoot, seaRoute, "index.html"), renderSeaGuide(destinations, stations, photoById)],
    [path.join(publicRoot,"artikkelit","autonvuokraus-espanjassa","index.html"), rentalGuide(destinations,guidePhoto("/artikkelit/autonvuokraus-espanjassa/"))],
    [path.join(publicRoot, "espanja-ilman-autoa", "index.html"), renderCarFreeGuide(destinations, guidePhoto("/espanja-ilman-autoa/"))],
    [path.join(publicRoot, "alicante-vai-torrevieja", "index.html"), renderAlicanteTorreviejaGuide(photoById.get("alicante"))],
    [path.join(publicRoot, articleDirectoryRoute, "index.html"), renderArticleDirectory(guidePhoto(articleDirectoryRoute))],
    ...travelArticles.map((article) => [path.join(publicRoot, articleDirectoryRoute, article.slug, "index.html"), renderTravelArticle(article, destinationsById, stations, guidePhoto(articleDirectoryRoute + article.slug + "/", photoById.get(articleDestination.get(article.slug) || "valencia")))]),
  ].map(([file,html])=>[file,guideRoutes(editorial(html))]));
}

function run() {
  const checkOnly = process.argv.includes("--check");
  const outputs = renderOrganicGuideOutputs();
  for (const [filePath, html] of outputs) {
    if (checkOnly) {
      assert.ok(existsSync(filePath), `Generated organic guide is missing: ${path.relative(publicRoot, filePath)}`);
      assert.equal(readFileSync(filePath, "utf8").replaceAll("\r\n", "\n"), html.replaceAll("\r\n", "\n"), `Generated organic guide is stale: ${path.relative(publicRoot, filePath)}`);
    } else {
      mkdirSync(path.dirname(filePath), { recursive: true });
      writeFileSync(filePath, html, "utf8");
    }
  }
  console.log(`${checkOnly ? "OK" : "Generated"}: ${outputs.size} static guide pages including the directory`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run();
