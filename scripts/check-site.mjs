import {editorialLinks} from "./editorial.mjs";
import { groups as navGroups } from "./navigation.mjs";
import { connection, journeyPrices, cents, ready, compare as compareAirport, routes as airportRoutes } from "../public/assets/airport-routes.mjs";
import { seasons } from "../public/assets/weather-match.mjs";
import { leaders, warmYear } from "./warm-year.mjs";
import { compareTransfer, leaveAt } from "../public/assets/transfer.mjs";
import { extremes } from "./month-wishes.mjs";
import { swimStart } from "../public/assets/month-window.mjs";
import { pairs, months as monthGuides, pairIds, routeFor as guideRouteFor } from "./holiday-choices.mjs";
import "./check-partners.mjs";
import "./check-guide-photos.mjs";
import "./check-season-photos.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";
import { staySearch } from "../public/assets/stay-search.mjs";
import { trips } from "../public/assets/trip-data.mjs";
import { ride, stops as veraStops } from "../public/assets/vera-line.mjs";
import { rankDestinations } from "../public/assets/recommend.mjs";
import { renderTripData } from "./generate-destination-pages.mjs";
import { quote, validTransfer } from "../public/assets/offers.mjs";
import { seaResults } from "../public/assets/sea-search.mjs";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { calculateBudget, planRent } from "../public/assets/budget.mjs";
import { travelNotes } from "../public/assets/travel-notes.mjs";
import {
  DESTINATION_ASSESSMENT_METHOD,
  DESTINATION_CATEGORY_IDS,
  DESTINATION_CATEGORY_LABELS,
  DESTINATION_RECORDS,
  DESTINATION_RECORDS_BY_ID,
  DESTINATION_PROFILE_CONTENT_RECORDS,
  DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID,
  DESTINATION_PROFILE_CONTENT_SCHEMA_VERSION,
  DESTINATION_REGIONS,
  DESTINATION_SCHEMA_VERSION,
} from "../public/assets/destinations.mjs";
import {
  DESTINATION_SCORE_CATEGORY_IDS,
  DESTINATION_SCORE_RECORDS,
  DESTINATION_SCORE_RECORDS_BY_ID,
} from "../public/assets/destination-scores.mjs";
import {
  MAX_COMPARISON_ITEMS,
  DESTINATION_SEA_TEMPERATURES,
  DESTINATION_STATIONS,
  addComparisonItem,
  applyDestinationRecord,
  calculateIndexedRent,
  comparisonDestinationIds,
  comparisonMonth,
  comparisonRegionId,
  filterDestinations,
  sortDestinationOptions,
  normalizePlaceName,
  noaaOisstCellUrl,
  noaaOisstGridIndices,
  removeComparisonItem,
} from "../public/assets/area-comparison.mjs";
import {
  calculateRelativeRentIndex,
  normalizeRentalPlaceName,
  readComparisonRentRows,
  rentalRowsForRegion,
} from "../public/assets/rental-index.mjs";
import { seaTemperatureForMonth } from "../public/assets/sea-temperature.mjs";
import { renderDestinationOutputs, renderRatingCard } from "./generate-destination-pages.mjs";
import { renderOrganicGuideOutputs } from "./generate-organic-guides.mjs";
import {
  AIRPORTS,
  CTMAM_INTERURBAN_SINGLE_FARES,
  DESTINATION_AIRPORTS,
  FOOD_PRICE_LEVEL,
  HUELVA_ORDINARY_SINGLE_FARE,
  MAPA_FOOD_PERIOD,
  MAPA_FOOD_PRODUCTS, basketTotals, sampleBasket,
  MAPA_FOOD_REGIONS,
  MAPA_FOOD_REGION_DESTINATIONS,
  NATIONAL_RENT_BENCHMARK,
  calculateMapaFoodMetrics,
  createFlightsSearchUrl,
} from "../public/assets/elinkustannukset.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = path.join(projectRoot, "public");
import { hotelRates, airports as stayAirports } from "../public/assets/stay-data.mjs";
const staySource = JSON.parse(readFileSync(new URL("./ine-46298.json",import.meta.url),"utf8"));
assert.deepEqual(hotelRates,Object.fromEntries(Object.entries(staySource).map(([id,row])=>[id,row[2]])));
assert.deepEqual(stayAirports,JSON.parse(readFileSync(path.join(publicRoot,"talvehtiminen-espanjassa/index.html"),"utf8").match(/data-airports='([^']+)'/)[1]));
{
  const destinations = new Set();
  for (const {id} of trips) {
    const page = readFileSync(path.join(publicRoot, "kohteet", id, "index.html"), "utf8");
    assert.ok(page.includes('id="majoitusalueet"'), id);
    const search = staySearch(id, "budjetti-" + id);
    if (!search) {
      const hotel = hotelSearch(id,"eo-bud-"+id);
      assert.ok(hotel && page.includes(hotel.href.split("&url=")[1]),id);
      assert.equal(new URL(hotel.href).searchParams.get("sid"),"eo-bud-"+id);
      continue;
    }
    const url = new URL(search.href);
    assert.equal(url.origin, "https://tc.tradetracker.net");
    assert.equal(url.searchParams.get("r"), "budjetti-" + id);
    const target = url.searchParams.get("u");
    assert.match(target, /^\/search\/[a-f0-9]+$/);
    assert.ok(page.includes(encodeURIComponent(target)), id);
    destinations.add(target);
  }
  assert.equal(destinations.size, 10);
  assert.equal(staySearch("unknown", "test"), null);
}
const canonicalOrigin = "https://espanjaopas.fi";
const htmlFiles = [];

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else if (entry.isFile() && entry.name.endsWith(".html") && entry.name !== "googled30403c4c0cf7607.html") htmlFiles.push(fullPath);
  }
}

function routeFor(filePath) {
  const relative = path.relative(publicRoot, filePath).replaceAll(path.sep, "/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) return `/${relative.slice(0, -"index.html".length)}`;
  return `/${relative}`;
}

walk(publicRoot);
const comparisonRedirectPath = path.join(publicRoot, "aluevertailu", "index.html");
const pages = htmlFiles.filter((file) => {
  const relative = path.relative(publicRoot, file).replaceAll(path.sep, "/");
  return relative !== "404.html" && relative !== "aluevertailu/index.html";
});
assert.equal(readFileSync(path.join(publicRoot, "assets/trip-data.mjs"), "utf8").replaceAll("\r\n", "\n"), renderTripData());
const generatedDestinationOutputs = renderDestinationOutputs();
assert.equal(generatedDestinationOutputs.size, 25, "Destination generator must produce the directory and all 24 sourced destination profiles");
for (const [filePath, expectedHtml] of generatedDestinationOutputs) {
  assert.ok(existsSync(filePath), `Generated destination page is missing: ${path.relative(publicRoot, filePath)}`);
  assert.equal(readFileSync(filePath, "utf8").replaceAll("\r\n", "\n"), expectedHtml.replaceAll("\r\n", "\n"), `Generated destination page is stale: ${path.relative(publicRoot, filePath)}`);
}
const generatedOrganicGuideOutputs = renderOrganicGuideOutputs();
assert.equal(generatedOrganicGuideOutputs.size, 48, "Guide generator must produce 47 guides and their directory");
for (const [filePath, expectedHtml] of generatedOrganicGuideOutputs) {
  assert.ok(existsSync(filePath), `Generated organic guide is missing: ${path.relative(publicRoot, filePath)}`);
  assert.equal(readFileSync(filePath, "utf8").replaceAll("\r\n", "\n"), expectedHtml.replaceAll("\r\n", "\n"), `Generated organic guide is stale: ${path.relative(publicRoot, filePath)}`);
}
const carFreeGuideHtml = readFileSync(path.join(publicRoot, "espanja-ilman-autoa", "index.html"), "utf8");
import {weekCost} from "../public/assets/car-free-week.mjs";
const weekDays=["walk","local","first","walk","next","local","walk"].map((kind,i)=>({kind,price:[0,300,1000,0,1000,300,0][i]}));
const weekExample={airport:4000,taxi:1800,rent:17500,fuel:3000,park:2000,extra:0};
const cost=(rent,people=2)=>weekCost(people,weekDays,{...weekExample,rent});
assert.deepEqual(cost(17500),{foot:11000,car:22500,local:1200,outings:4000,saving:11500,limit:6000});
assert.equal(cost(6000).saving,0);
assert.equal(cost(5999).saving,-1);
assert.equal(cost(6001).saving,1);
assert.equal(cost(6000,4).foot,16200);
assert.throws(()=>cost(0,0));
assert.throws(()=>cost(-1));
assert.equal((carFreeGuideHtml.match(/data-week-city="/g)||[]).length,24);
const carFreeTableRows = [...carFreeGuideHtml.matchAll(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/g)].flatMap(([, body]) => [...body.matchAll(/<tr role="row" data-destination-card\b/g)]);
assert.equal(carFreeTableRows.length, 24, "Car-free guide must include all 24 current destinations exactly once");
for (const { id } of DESTINATION_SCORE_RECORDS) {
  assert.ok(carFreeGuideHtml.includes(`href=\"/kohteet/${id}/\"`), `Car-free guide must link to the ${id} profile`);
}
assert.match(carFreeGuideHtml, /Arvioimme erikseen, miten helposti pääset kävellen kauppaan ja miten hyvin julkinen liikenne palvelee/);
assert.match(carFreeGuideHtml, /Finavian talvikauden 2026–2027 reittilistassa/);
assert.match(carFreeGuideHtml, /kohteet varmistetuiksi 8\.10\.2026/);
assert.match(carFreeGuideHtml, /Alicante-Elche Miguel Hernández/);
assert.match(carFreeGuideHtml, /aria-label=\"24 kohteen käveltävyys-, joukkoliikenne- ja lentoasemavertailu\"/);
for (const id of ["aguilas","puerto-de-mazarron"]) {
  const page = readFileSync(path.join(publicRoot,"kohteet",id,"index.html"),"utf8");
  const pins = [...page.matchAll(/href="#ranta-([a-z-]+)"/g)];
  assert.equal(new Set(pins.map(m=>m[1])).size,3);
  for (const [,key] of pins) assert.ok(page.includes(`#kartta-${id}-${key}"`));
  const walks = [...page.matchAll(/class="west-route" href="([^"]+)"/g)];
  assert.equal(walks.length,2);
  for (const [,href] of walks) {
    const url = new URL(href.replaceAll("&amp;","&"));
    assert.equal(url.searchParams.get("travelmode"),"walking");
    for (const key of ["origin","waypoints","destination"]) assert.match(url.searchParams.get(key),/^37[.]\d+,-1[.]\d+$/);
  }
}
// City walks must work as a guide even before the optional module runs.
for (const [city,partnerCount,priceUrls] of [
  ["murcia",4,["https://catedralmurcia.org/visita/","https://realcasinomurcia.com/visitas/"]],
  ["cadiz",3,["https://catedraldecadiz.com/horarios-visita-turistica/","https://torretavira.com/reservas"]],
]){
  const page=readFileSync(path.join(publicRoot,"kohteet",city,"index.html"),"utf8");
  for (const asset of ["city-walk.css","city-walk.mjs",city+"-walk.jpg"])
    assert.ok(page.includes('"/assets/'+asset+'"'),city+" needs "+asset);
  for(const anchor of ["kaupunkikartta","paivan-liput","cw-people","cw-church","cw-total"]){
    assert.ok(page.includes('id="'+anchor+'"'),city+" needs "+anchor);
  }
  for(const url of priceUrls) assert.ok(page.includes('href="'+url+'"'),city+" needs "+url);
  for(const mode of ["short","half","long"])assert.ok(page.includes('data-route="'+mode+'"'),city+" needs "+mode);
  assert.equal((page.match(/class="cw-pin"/g)||[]).length,5);
  for(let n=1;n<=5;n++){
    const step=city+"-piste-"+n;
    assert.ok(page.includes('href="#'+step+'"') && page.includes('<details id="'+step+'"'),step);
  }
  assert.equal((page.match(/<a [^>]*rel="[^"]*sponsored[^"]*"/g)||[]).length,partnerCount,city);
}

// Vera, Baraza line 2. Compare the selected stops with the example runs in both directions.
const veraTimes = [[0,55],[16,40],[18,37],[20,35],[25,30],[35,25],[45,15],[60,0]];
assert.deepEqual(veraStops.map(stop=>stop.slice(1)),veraTimes);
for(const [i,[start,back]] of veraTimes.entries()){
  assert.equal(ride(i,i),null);
  for(let j=i+1;j<veraTimes.length;j++){
    const [later,earlier]=veraTimes[j];
    assert.deepEqual(ride(i,j),[later-start,back-earlier]);
    assert.deepEqual(ride(j,i),[back-earlier,later-start]);
  }
}
const veraGuideHtml = readFileSync(path.join(publicRoot,"kohteet/vera/index.html"),"utf8");
for(const anchor of ["alue-1","alue-2","alue-3","alue-4","vera-playa","vera-pueblo","rantabussi","majoitusalueet","saapuminen"]){
  assert.ok(veraGuideHtml.includes(`id="${anchor}"`),anchor);
}
assert.equal((veraGuideHtml.match(/class="vera-area"/g)||[]).length,4);
assert.ok(veraGuideHtml.includes("Cala Marqués")&&veraGuideHtml.includes("14.9.–31.12.2026"));
for (const [city, anchor, walksExpected, pinsExpected] of [
  ["malaga", "linnoitukset", 2, 0],
  ["torrevieja", "suolajarvi", 1, 2],
  ["murcia", "murcia-paivassa", 6, 0],
  ["cadiz", "cadiz-paivassa", 6, 0],
  ["almerimar", "satamakavely", 2, 0],
  ["vera", "vera-playa", 1, 0],
]) {
  const html = readFileSync(path.join(publicRoot, "kohteet", city, "index.html"), "utf8");
  assert.ok(html.includes(`href="#${anchor}"`));
  const section = html.split(`class="destination-profile-section city-days" id="${anchor}">`)[1]?.split("</section>")[0];
  assert.ok(section, city);
  const maps = [...section.matchAll(/href="(https:\/\/www\.google\.com\/maps\/[^"]+)"/g)]
    .map(([, url]) => new URL(url.replaceAll("&amp;", "&")));
  assert.equal(maps.filter(m => m.pathname === "/maps/search/" && m.searchParams.get("query")).length, pinsExpected);
  const routes = maps.filter(m => m.pathname === "/maps/dir/");
  assert.equal(routes.length, walksExpected);
  if(city==="murcia"){
    assert.ok(routes.some(m=>m.searchParams.get("waypoints")?.includes("Museo de Santa Clara") && m.searchParams.get("destination")?.includes("Plaza de las Flores")));
    assert.ok(html.includes('data-reading="low"') && !html.includes('data-reading="sea"'));
  }
  for (const { searchParams } of routes) {
    assert.equal(searchParams.get("travelmode"), "walking");
    for (const key of ["origin", "waypoints", "destination"]) assert.ok(searchParams.get(key), key);
  }
}

const roquetasHtml = readFileSync(path.join(publicRoot, "kohteet/roquetas-de-mar/index.html"), "utf8");
const shoreNav = roquetasHtml.split('<nav class="roq-map"')[1].split("</nav>")[0];
const shoreTargets = [...shoreNav.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
assert.deepEqual(shoreTargets, ["aguadulce", "santa-ana", "urba", "playa-serena", "cerrillos"]);
for (const target of [...shoreTargets, "m330", "majoitusalueet", "nahtavyydet"]) {
  assert.equal(roquetasHtml.split(`id="${target}"`).length, 2, target);
}
assert.ok(roquetasHtml.includes("travelmode=walking") && roquetasHtml.includes("linea=19"));

const alicanteHtml = readFileSync(path.join(publicRoot, "kohteet/alicante/index.html"), "utf8");
const walks = [...alicanteHtml.matchAll(/class="alc-map" href="([^"]+)"/g)];
// The short route now shares the planner with all eight 4/7-hour variants tested below.
assert.equal(walks.length,1);
const quickWalk = new URL(walks[0][1].replaceAll("&amp;","&"));
assert.equal(quickWalk.hostname,"www.google.com");
assert.equal(quickWalk.searchParams.get("travelmode"),"walking");
assert.match(quickWalk.searchParams.get("origin"),/Explanada/);
assert.match(quickWalk.searchParams.get("waypoints"),/Ayuntamiento/);
assert.match(quickWalk.searchParams.get("destination"),/Postiguet/);
for (const id of ["alicante-rannat","majoitus-1","majoitus-2","majoitus-3"]) {
  assert.equal(alicanteHtml.split(`id="${id}"`).length,2);
  assert.ok(alicanteHtml.includes('href="#'+id+'"'));
}
assert.equal((alicanteHtml.match(/rel="sponsored"/g)||[]).length,6);
assert.ok(alicanteHtml.indexOf("eo_via")>alicanteHtml.indexOf('id="saapuminen"'));
for (const anchor of ["alicante-paivassa","santa-barbara","saapuminen","majoitusalueet","tekemista"]) {
  assert.ok(alicanteHtml.includes(`id="${anchor}"`));
}
const alicanteTorreviejaGuideHtml = readFileSync(path.join(publicRoot, "alicante-vai-torrevieja", "index.html"), "utf8");
assert.match(alicanteTorreviejaGuideHtml, /Linjojen 1, 2 ja 8 muutokset tulivat voimaan 2\.11\.2026/);
assert.match(alicanteTorreviejaGuideHtml, /alicanteturismo\.com\/en\/public-transport/);
assert.match(alicanteTorreviejaGuideHtml, /torrevieja\.es\/es\/noticias\/2026-10-26/);
for (const guideRoute of ["/espanja-ilman-autoa/", "/alicante-vai-torrevieja/"]) {
  assert.ok(existsSync(path.join(publicRoot, guideRoute.slice(1), "index.html")), `Organic guide route is missing: ${guideRoute}`);
}
const skiPath="/artikkelit/hiihtoloma-espanjassa/";
const skiHtml=readFileSync(path.join(publicRoot,skiPath,"index.html"),"utf8");
for(const slug of ["","espanja-helmikuussa","espanja-maaliskuussa"]) assert.ok(readFileSync(path.join(publicRoot,"artikkelit",slug,"index.html"),"utf8").includes('href="'+skiPath+'"'));
for(const date of ["22.–26.2.2027","1.–5.3.2027","8.–12.3.2027"]) assert.ok(skiHtml.includes(date));
assert.equal((skiHtml.match(/data-month="/g)||[]).length,6);
assert.equal((skiHtml.match(/rel="sponsored"/g)||[]).length,12);
const articleDirectoryHtml = readFileSync(path.join(publicRoot, "artikkelit", "index.html"), "utf8");
for (const guideRoute of ["/espanja-ilman-autoa/", "/alicante-vai-torrevieja/", "/talvehtiminen-espanjassa/"]) {
  assert.ok(articleDirectoryHtml.includes(`href="${guideRoute}"`), `Guide directory must link to the existing guide: ${guideRoute}`);
}
for (const [slug, heading] of [
  ["milloin-espanjaan", "Milloin Espanjaan?"],
  ["alicanten-lentokentalta-torreviejaan", "Alicanten lentokentältä Torreviejaan"],
  ["malagan-lentokentalta-fuengirolaan", "Málagan lentokentältä Fuengirolaan"],
  ["costa-blanca-vai-aurinkorannikko", "Costa Blanca vai Aurinkorannikko?"],
  ["costa-blanca", "Costa Blancan matkaopas"],
  ["aurinkorannikko-ilman-autoa", "Aurinkorannikko ilman autoa"],
  ["costa-calida-ilman-autoa", "Costa Cálida ilman autoa"],
  ["costa-de-almeria-ilman-autoa", "Costa de Almería ilman autoa"],
  ["alicante-ilman-autoa", "Alicante ilman autoa"],
  ["torrevieja-majoitusalueet", "Missä Torreviejassa kannattaa majoittua?"],
  ["espanja-toukokuussa", "Espanja toukokuussa"],
  ["espanja-kesakuussa", "Espanja kesäkuussa"],
  ["espanja-syyskuussa", "Espanja syyskuussa"],
  ["espanja-lokakuussa", "Espanja lokakuussa"],
  ["espanja-marraskuussa", "Espanja marraskuussa"],
]) {
  const route = `/artikkelit/${slug}/`;
  const articleHtml = readFileSync(path.join(publicRoot, "artikkelit", slug, "index.html"), "utf8");
  const directoryLabel = slug.endsWith("kuussa")
    ? "<strong>"+heading[8].toUpperCase()+heading.slice(9,-3)+"</strong><span>Opas</span>" : heading;
  if (slug.includes("-lentokentalta-")) {
    const label=heading.split(" lentokentältä ")[1];
    assert.ok(articleDirectoryHtml.includes(`<a href="${route}"><strong>${label}</strong>`),route);
  } else assert.ok(articleDirectoryHtml.includes(`<a href="${route}">${directoryLabel}</a>`), `Guide directory must list the new guide: ${route}`);
  assert.ok(articleHtml.includes(`<h1>${heading}</h1>`), `New guide must use its editorial title: ${route}`);
  assert.ok(articleHtml.includes('<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>'), `Guide breadcrumbs must link to the directory: ${route}`);
}
const yearStrip = articleDirectoryHtml.split('class="guide-year">')[1].split('</div>')[0];
assert.equal((yearStrip.match(/<a href=/g)||[]).length,12);
for(const month of [7,8,12]) assert.ok(yearStrip.includes("#saakalenteri?kk="+month+'"'));
assert.ok(readFileSync(path.join(publicRoot,"alicante-vai-torrevieja/index.html"),"utf8").includes('href="/?kohteet=alicante,torrevieja#comparison-results"'));
const coastGuide = readFileSync(path.join(publicRoot, "artikkelit/costa-de-almeria-ilman-autoa/index.html"), "utf8");
assert.equal((coastGuide.match(/data-map-panel/g) || []).length, 5);
assert.equal((coastGuide.match(/data-map-place/g) || []).length, 13);
assert.match(coastGuide, /creativecommons\.org\/licenses\/by\/4\.0/);
for (const id of ["almeria", "roquetas-de-mar", "almerimar", "vera"]) {
  const fragment = `#kartta-${id}`;
  assert.ok(coastGuide.includes(`aria-controls="${fragment.slice(1)}"`));
  const mapLink = `/artikkelit/costa-de-almeria-ilman-autoa/${fragment}`;
  assert.ok(carFreeGuideHtml.includes(mapLink));
  assert.ok(readFileSync(path.join(publicRoot, "kohteet", id, "index.html"), "utf8").includes(mapLink));
}
const seaGuide = readFileSync(path.join(publicRoot, "meriveden-lampotila-espanjassa/index.html"), "utf8");
const { data: seaCatalog } = JSON.parse(seaGuide.match(/id="sea-data">([^<]+)</)[1]);
assert.equal(seaCatalog.length, 24);
assert.equal((seaGuide.match(/<td class="sea-tone-/g) || []).length, 288);
for (const { id, year } of seaCatalog) {
  assert.equal(year.length, 12);
  for (const [i, [temperature]] of year.entries()) {
    assert.equal(temperature, Math.round(seaTemperatureForMonth(DESTINATION_SEA_TEMPERATURES.get(id), i + 1) * 10) / 10);
  }
  assert.ok(readFileSync(path.join(publicRoot, "kohteet", id, "index.html"), "utf8").includes(`/meriveden-lampotila-espanjassa/#haku-${id}`));
}
const filters = { month: 9, minimum: 0, high: 0 };
assert.equal(seaResults(seaCatalog, filters).matches.length, 24);
assert.equal(seaResults(seaCatalog, { ...filters, region: "costa-de-almeria" }).matches.length, 4);
assert.equal(seaResults(seaCatalog, { ...filters, month: 1, minimum: 20 }).matches.length, 0);
assert.deepEqual(seaResults(seaCatalog, { ...filters, place: "alicante", minimum: 22 }).matches.map(r => r.month), [7, 8, 9, 10]);

const coastMapPage = readFileSync(path.join(publicRoot, "artikkelit", "costa-blanca", "index.html"), "utf8");
assert.match(coastMapPage, /<link rel="stylesheet" href="\/assets\/costa-blanca-map\.css">/);
assert.match(coastMapPage, /<script type="module" src="\/assets\/costa-blanca-map\.mjs"><\/script>/);
assert.match(coastMapPage, /https:\/\/creativecommons\.org\/licenses\/by\/4\.0\//);
assert.ok(articleDirectoryHtml.includes('href="/artikkelit/costa-blanca/#kartta"'));
for (const [view, image, points] of [
  ["yleiskuva", "overview", ["lentoasema", "luceros", "bussiasema", "guardamar", "benidorm", "denia", "javea-xabia", "calp", "orihuela-costa"]],
  ["alicante", "alicante", ["luceros", "vanhakaupunki", "postiguet", "san-juan"]],
  ["torrevieja", "torrevieja", ["bussiasema", "keskusta", "playa-del-cura", "los-locos", "la-mata"]],
  ["guardamar-del-segura", "guardamar", ["bussiasema", "keskusta", "reina-sofia", "playa-centre"]],
  ["benidorm", "benidorm", ["bussiasema", "tram", "vanhakaupunki", "levante", "poniente"]],
  ["denia", "denia", ["bussiasema", "tram", "keskusta", "punta-raset", "marineta-cassiana"]],
  ["javea-xabia", "javea", ["bussiasema", "vanhakaupunki", "satama-la-grava", "arenal"]],
  ["calp", "calp", ["tram", "bussiasema", "vanhakaupunki", "arenal-bol", "la-fossa"]],
  ["orihuela-costa", "orihuela-costa", ["zenia-boulevard", "ayuntamiento", "playa-flamenca", "la-zenia", "cabo-roig"]],
]) {
  const panelId = `kartta-${view}`;
  assert.ok(coastMapPage.includes(`aria-controls="${panelId}"`), `Map view must have a switcher button: ${view}`);
  const start = coastMapPage.indexOf(`<section id="${panelId}" class="coast-map-panel" data-map-panel`);
  assert.ok(start > 0, `Map panel must be present without JavaScript: ${view}`);
  const panel = coastMapPage.slice(start, coastMapPage.indexOf("</section>", start));
  assert.ok(panel.includes(`src="/assets/costa-blanca-map-${image}.webp"`), `Map needs the matching basemap: ${view}`);
  for (const point of points) {
    const id = `${panelId}-${point}`;
    assert.ok(panel.includes(`href="#${id}" class="coast-map-pin"`), `Map marker missing: ${id}`);
    assert.ok(panel.includes(`<article id="${id}" class="coast-map-card`), `Map point needs a static detail card: ${id}`);
  }
  assert.equal((panel.match(/data-map-place\b/g) || []).length, points.length);
  if (["denia", "javea-xabia", "calp", "orihuela-costa"].includes(view)) {
    assert.ok(coastMapPage.includes(`href="#${panelId}"`), `Guide must link to the map view: ${view}`);
    assert.ok(panel.includes(`href="/kohteet/${view}/"`), `Map must link to the destination guide: ${view}`);
  }
}
const sunMapUrl = "/artikkelit/aurinkorannikko-ilman-autoa/";
const sunMapPage = readFileSync(path.join(publicRoot, sunMapUrl.slice(1), "index.html"), "utf8");
const coastComparisonHtml = readFileSync(path.join(publicRoot, "artikkelit", "costa-blanca-vai-aurinkorannikko", "index.html"), "utf8");
assert.ok(coastComparisonHtml.includes(`href="${sunMapUrl}#kartta"`), "The coast comparison must link to the Costa del Sol map");
assert.match(sunMapPage, /<link rel="stylesheet" href="\/assets\/costa-blanca-map\.css">/);
assert.match(sunMapPage, /<script type="module" src="\/assets\/costa-blanca-map\.mjs"><\/script>/);
assert.match(sunMapPage, /https:\/\/creativecommons\.org\/licenses\/by\/4\.0\//);
assert.ok(sunMapPage.includes('href="/?kohteet=malaga,fuengirola#comparison-results"'));
assert.equal((sunMapPage.match(/data-map-panel\b/g) || []).length, 15);
const linkedSunMapViews = ["marbella", "estepona", "nerja", "rincon-de-la-victoria", "torre-del-mar", "torrox-costa", "la-cala-de-mijas", "san-pedro-alcantara", "casares-costa", "manilva"];
for (const view of linkedSunMapViews) {
  assert.ok(sunMapPage.includes(`href="#kartta-${view}"`), `Guide must link to the map view: ${view}`);
}
assert.ok(sunMapPage.includes('href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html"'), "Western destinations need the airport bus link");
for (const [view, image, points] of [
  ["yleiskuva", "overview", ["lentoasema", "centro-alameda", "asema", "torremolinos", "benalmadena", "marbella", "estepona", "nerja", "rincon-de-la-victoria", "torre-del-mar", "torrox-costa", "la-cala-de-mijas", "san-pedro-alcantara", "casares-costa", "manilva"]],
  ["malaga", "malaga", ["maria-zambrano", "centro-alameda", "vanhakaupunki", "la-malagueta", "pedregalejo"]],
  ["fuengirola", "fuengirola", ["asema", "los-boliches-asema", "keskusta", "playa-fuengirola", "los-boliches-ranta"]],
  ["torremolinos", "torremolinos", ["asema", "los-alamos-asema", "la-colina", "montemar-alto", "el-pinillo", "el-bajondillo", "la-carihuela", "los-alamos-ranta"]],
  ["benalmadena", "benalmadena", ["arroyo-de-la-miel", "torremuelle", "puerto-marina", "santa-ana", "bil-bil", "playa-bonita"]],
  ["marbella", "marbella", ["linja-autoasema", "ricardo-soriano", "casco-antiguo", "la-venus", "la-fontanilla", "puerto-banus-pysakki", "puerto-banus"]],
  ["estepona", "estepona", ["linja-autoasema", "juan-carlos-i", "puerta-del-mar", "casco-antiguo", "la-rada", "puerto-deportivo", "playa-del-cristo"]],
  ["nerja", "nerja", ["avenida-pescia", "el-chaparil", "balcon-de-europa", "la-torrecilla", "calahonda", "burriana"]],
  ["rincon-de-la-victoria", "rincon-de-la-victoria", ["iglesia-la-cala", "posada-del-mar", "ayuntamiento", "gran-sol", "la-cala-del-moral", "playa-rincon"]],
  ["torre-del-mar", "torre-del-mar", ["linja-autoasema", "comisaria", "hospital-comarcal", "paseo-de-larios", "faro-poniente", "playa-torre-del-mar"]],
  ["torrox-costa", "torrox-costa", ["empalme", "el-morche-pysakki", "faro", "ferrara", "playa-el-morche", "el-penoncillo"]],
  ["la-cala-de-mijas", "la-cala-de-mijas", ["keskustan-pysakki", "cala-azul", "torrenueva", "torreon", "butibamba", "el-bombo"]],
  ["san-pedro-alcantara", "san-pedro-alcantara", ["bussiterminaali", "boulevard", "plaza-de-la-iglesia", "nueva-alcantara", "la-salida", "linda-vista"]],
  ["casares-costa", "casares-costa", ["cruce-casares", "marina-de-casares", "playa-ancha", "perla-de-la-bahia", "playa-chica", "sabinillas-centro"]],
  ["manilva", "manilva", ["sabinillas-centro", "puerto-la-duquesa-pysakki", "castillo", "sabinillas-keskusta", "puerto-de-la-duquesa", "playa-de-sabinillas", "playa-de-la-duquesa"]],
]) {
  const panelId = `kartta-${view}`;
  const start = sunMapPage.indexOf(`<section id="${panelId}" class="coast-map-panel" data-map-panel`);
  assert.ok(start > 0, `Costa del Sol map panel must be present without JavaScript: ${view}`);
  assert.ok(sunMapPage.includes(`aria-controls="${panelId}"`), `Missing map view button: ${view}`);
  const panel = sunMapPage.slice(start, sunMapPage.indexOf("</section>", start));
  assert.ok(panel.includes(`src="/assets/costa-del-sol-map-${image}.webp"`), `Missing basemap: ${view}`);
  assert.equal((panel.match(/data-map-place\b/g) || []).length, points.length);
  for (const point of points) {
    const id = `${panelId}-${point}`;
    assert.ok(panel.includes(`href="#${id}" class="coast-map-pin"`), `Missing map marker: ${id}`);
    const cardStart = panel.indexOf(`<article id="${id}" class="coast-map-card`);
    assert.ok(cardStart > 0, `Map marker needs a static detail card: ${id}`);
    const card = panel.slice(cardStart, panel.indexOf("</article>", cardStart));
    if (view === "malaga" || view === "fuengirola") {
      assert.ok(card.includes(`href="/kohteet/${view}/"`), `Map card must link to the destination guide: ${id}`);
    }
    if (view === "torremolinos" || view === "benalmadena") {
      const guideHost = view === "torremolinos" ? "turismotorremolinos.es" : "thisisbenalmadena.travel";
      const isRailCard = card.includes("coast-map-kind--transfer");
      if (isRailCard) assert.match(card, /horarios_lineas_tabla\.php\?linea=160/, `C1 station must link to the timetable: ${id}`);
      else assert.ok(card.includes(guideHost), `Map card must link to the official guide: ${id}`);
    }
    if (view === "yleiskuva" && linkedSunMapViews.includes(point)) {
      assert.ok(card.includes(`href="#kartta-${point}"`), `Overview card must link to the close-up map: ${id}`);
    }
    if (view === "marbella" || view === "estepona") {
      const guideHost = view === "marbella" ? "turismo.marbella.es" : "turismo.estepona.es";
      if (point === "linja-autoasema") assert.ok(card.includes("/getting-there/bus.html"), `Station must link to the airport bus: ${id}`);
      else if (card.includes("coast-map-kind--transfer")) assert.ok(card.includes("malaga.avanzagrupo.com"), `Bus stop must link to Avanza: ${id}`);
      else assert.ok(card.includes(guideHost), `Map card must link to the official guide: ${id}`);
    }
    if (view === "nerja") {
      if (point === "avenida-pescia") assert.ok(card.includes("alsa.com/en/coach/malaga-nerja"), "Nerja's intercity stop must link to Alsa");
      else assert.match(card, /https:\/\/(?:visitanerja\.es|www\.spain\.info)\//, `Nerja map card must link to an official guide: ${id}`);
    }
    if (view === "rincon-de-la-victoria") {
      if (card.includes("coast-map-kind--transfer")) assert.ok(card.includes("horarios_lineas_tabla.php?linea=19"), `Bus stop must link to the M-160 timetable: ${id}`);
      else assert.ok(card.includes("turismoenrincon.es"), `Map card must link to the official guide: ${id}`);
    }
    if (view === "torre-del-mar") {
      if (card.includes("coast-map-kind--transfer")) assert.ok(card.includes("siu.ctmam.ctan.es"), `Bus stop must link to the transit authority: ${id}`);
      else assert.ok(card.includes("turismo.velezmalaga.es"), `Map card must link to the official guide: ${id}`);
    }
    if (view === "torrox-costa") {
      if (card.includes("coast-map-kind--transfer")) assert.ok(card.includes("www.alsa.com/en/bus-schedules"), `Bus stop must link to the Alsa timetable: ${id}`);
      else assert.ok(card.includes("www.spain.info"), `Map card must link to the official guide: ${id}`);
    }
    if (view === "la-cala-de-mijas") {
      if (card.includes("coast-map-kind--transfer")) assert.ok(card.includes("horarios_lineas_tabla.php?linea=21"), `Bus stop must link to the M-220 timetable: ${id}`);
      else assert.ok(card.includes("turismo.mijas.es"), `Map card must link to the Mijas travel guide: ${id}`);
    }
    if (view === "san-pedro-alcantara") {
      if (point === "bussiterminaali") assert.ok(card.includes("628-l628"), "San Pedro terminal must link to the airport bus");
      else if (card.includes("coast-map-kind--transfer")) assert.ok(card.includes("079-l79"), `Bus stop must link to the L-79 route: ${id}`);
      else assert.ok(card.includes("turismo.marbella.es"), `Map card must link to the Marbella travel guide: ${id}`);
    }
    if (view === "casares-costa" || view === "manilva") {
      if (card.includes("coast-map-kind--transfer")) assert.ok(card.includes("24o-m240"), `Bus stop must link to the M-240 route: ${id}`);
      else assert.match(card, view === "casares-costa" ? /https:\/\/www\.casares\.es\// : /https:\/\/(?:manilva\.es|www\.spain\.info)\//, `Map card must link to an official guide: ${id}`);
      if (point === "cruce-casares") assert.ok(card.includes("077-l77"), "Cruce Casares must link to the L-77 route");
    }
  }
}
const calidaMapPage = readFileSync(path.join(publicRoot, "artikkelit", "costa-calida-ilman-autoa", "index.html"), "utf8");
assert.match(calidaMapPage, /<link rel="stylesheet" href="\/assets\/costa-blanca-map\.css">/);
assert.match(calidaMapPage, /<script type="module" src="\/assets\/costa-blanca-map\.mjs"><\/script>/);
assert.match(calidaMapPage, /https:\/\/creativecommons\.org\/licenses\/by\/4\.0\//);
assert.equal((calidaMapPage.match(/data-map-panel\b/g) || []).length, 7);
assert.ok(calidaMapPage.includes('href="/?kohteet=cartagena,la-manga-del-mar-menor#comparison-results"'));
assert.ok(calidaMapPage.includes('href="/?kohteet=los-alcazares,san-pedro-del-pinatar#comparison-results"'));
assert.ok(calidaMapPage.includes('href="/?kohteet=puerto-de-mazarron,aguilas#comparison-results"'));
for (const [view, image, points, guide] of [
  ["yleiskuva", "overview", ["lentoasema", "linja-autoasema", "cabo-de-palos", "el-pedruchillo", "los-alcazares", "san-pedro-del-pinatar", "puerto-de-mazarron", "aguilas"]],
  ["cartagena", "cartagena", ["linja-autoasema", "rautatieasema", "plaza-de-san-francisco", "satamakorttelit", "cala-cortina"], "/kohteet/cartagena/"],
  ["la-manga-del-mar-menor", "la-manga", ["cabo-de-palos", "entremares", "plaza-bohemia", "playa-galua", "cala-del-pino", "el-pedruchillo", "puerto-tomas-maestre", "playa-mistral", "veneziola"], "/kohteet/la-manga-del-mar-menor/"],
  ["los-alcazares", "los-alcazares", ["ayuntamiento", "narejos-avenida-cartagena", "la-encarnacion", "rio-nalon", "playa-manzanares", "playa-los-narejos"], "/kohteet/los-alcazares/"],
  ["san-pedro-del-pinatar", "san-pedro-del-pinatar", ["linja-autoasema", "lo-pagan-feria", "plaza-constitucion", "lo-pagan-satama", "playa-villananitos", "playa-la-puntica", "las-salinas", "torre-derribada"], "/kohteet/san-pedro-del-pinatar/"],
  ["puerto-de-mazarron", "puerto-de-mazarron", ["linja-autoasema", "los-colegios", "playa-grande-pysakki", "satamakorttelit", "bahia-la-isla", "playa-del-puerto", "el-rihuete", "playa-bahia"], "/kohteet/puerto-de-mazarron/"],
  ["aguilas", "aguilas", ["linja-autoasema", "paseo-de-parra-pysakki", "plaza-de-espana", "levante-las-delicias", "la-colonia", "poniente", "las-delicias", "el-hornillo"], "/kohteet/aguilas/"],
]) {
  const panelId = `kartta-${view}`;
  const start = calidaMapPage.indexOf(`<section id="${panelId}" class="coast-map-panel" data-map-panel`);
  assert.ok(start !== -1 && calidaMapPage.includes(`aria-controls="${panelId}"`), `Missing Costa Cálida map view: ${view}`);
  const panel = calidaMapPage.slice(start, calidaMapPage.indexOf("</section>", start));
  assert.ok(panel.includes(`src="/assets/costa-calida-map-${image}.webp"`), `Missing map image: ${view}`);
  assert.equal((panel.match(/data-map-place\b/g) || []).length, points.length, `Unexpected point count: ${view}`);
  if (guide) assert.ok(panel.includes(`href="${guide}"`), `Map view must link to its destination guide: ${view}`);
  for (const point of points) {
    const id = `${panelId}-${point}`;
    assert.ok(panel.includes(`href="#${id}"`) && panel.includes(`<article id="${id}"`), `Missing Costa Cálida marker or card: ${id}`);
  }
}
for (const route of ["/servicio-aeropuerto-2/", "/linea/43", "/tiempos-de-espera/linea/44", "detalle_noticias.asp?id=88594", "linea-46-san-pedro-cabo-de-palos.pdf", "linea-47-san-pedro-cartagena-por-los-alcazares.pdf", "https://movibus.carm.es/", "/mur-055-los-narejos-los-alcazares/", "/tiempos-de-espera/linea/30", "busbam.com/horarios/almeria-cartagena-alicante/", "/mur-026-aguilas-lorca-mazarron-bolnuevo/", "aguilasmovilidad.com/horarios-y-rutas/"]) {
  assert.ok(calidaMapPage.includes(route), `Costa Cálida map must link to the transport source: ${route}`);
}
{
  const ride = (opts = {}) => compareTransfer({ people: 2, ticket: "7", onward: "0", quote: "", night: false, ...opts });
  assert.equal(ride().bus, 1400);
  assert.equal(ride({people:4,group:true,ticket:"24,50",onward:"10"}).bus,3450);
  assert.deepEqual(ride({people:4,group:true,ticket:""}).invalid,["ticket"]);
  assert.equal(ride({area:"la-mata",night:true}).taxi,7000);
  assert.equal(ride({area:"la-mata",people:6,onward:"9,90"}).bus,5190);
  assert.equal(ride({area:"orihuela-costa"}).taxi,8200);
  for(const area of ["playa-del-cura","punta-prima","los-locos"]){
    assert.equal(ride({area}).taxi,null);
    assert.equal(ride({area}).pickup,null);
    assert.equal(ride({area,quote:"25",onward:"14"}).difference,-300);
  }
  assert.equal(leaveAt("00:20",20,15),"edellisenä päivänä klo 23.45");
  assert.equal(leaveAt("06:30",25,15),"klo 05.50");
  assert.equal(leaveAt("07:15",-1,10),null);
  assert.equal(ride().taxi, 7200);
  assert.equal(ride({ night: true }).taxi, 7900);
  assert.equal(ride({ people: 5 }).taxi, null);
  assert.equal(ride({ people: 6 }).pickup, 7500);
  assert.equal(ride({ people: 4, ticket: "7,50", onward: "10.25", quote: "40,25" }).difference, 0);
  for (const ticket of ["-1", "1e3", "1,222", "", "0"]) assert.ok(ride({ ticket }).invalid.includes("ticket"));
}

{
  const page = readFileSync(path.join(publicRoot, "artikkelit/milloin-espanjaan/index.html"), "utf8");
  assert.ok(page.replaceAll("\r\n","\n").includes(editorialLinks(warmYear.html).replaceAll("\r\n","\n")));
  const uniqueStations = [...new Map(trips.map(t=>[t.station,t])).values()];
  assert.equal(uniqueStations.length, 8);
  for (let k=0; k<4; k++) {
    const pool = k===2 ? trips.filter(t=>t.id!=="murcia") : uniqueStations;
    for (let m=0; m<12; m++) {
      const expected = pool.map(t=>t.year[m][k]).sort((a,b)=> k===3 ? a-b : b-a);
      const rows = leaders(m,k);
      assert.deepEqual(rows.map(row=>row.value), expected.filter((v,i)=>i<3 || v===expected[2]));
      assert.equal(new Set(rows.map(row=>row.id)).size,rows.length);
      for (const row of rows) {
        assert.equal(trips.find(t=>t.id===row.id).year[m][k],row.value);
        assert.ok(page.includes(`href="/kohteet/${row.id}/#kuukausivertailu" data-trip-preset="kuukausi=${m+1}"`));
      }
    }
  }
}

{
  const pinatarPage = readFileSync(path.join(publicRoot, "kohteet/san-pedro-del-pinatar/index.html"), "utf8");
  const map = pinatarPage.split('class="pinatar-map">')[1].split('</div>')[0];
  const pins = [...map.matchAll(/href="#([^"]+)"/g)];
  assert.equal(pins.length, 7);
  for (const [, target] of pins) assert.equal(pinatarPage.split(`id="${target}"`).length, 2);
  for (const id of ["majoitusalueet", "liikkuminen", "nahtavyydet", "torreviejasta"]) {
    assert.ok(pinatarPage.includes(`href="#${id}"`));
  }
}

const destinationDirectoryHtml = readFileSync(path.join(publicRoot, "kohteet", "index.html"), "utf8");
const destinationDirectoryCards = [...destinationDirectoryHtml.matchAll(/<article class="destination-directory-card" data-destination-card\b[^>]*data-name="([^"]+)"[^>]*data-region="([^"]+)"/g)];
assert.equal(destinationDirectoryCards.length, 24, "Destination directory must display all 24 places");
assert.equal((destinationDirectoryHtml.match(/class="destination-directory-region"/g) || []).length, 5, "Destination directory must preserve the five regional groups");
const directoryImageCredits = [...destinationDirectoryHtml.matchAll(/<figure class="destination-directory-photo">[\s\S]*?<figcaption>([\s\S]*?)<\/figcaption><\/figure>/g)].map(([, caption]) => caption);
assert.equal(directoryImageCredits.length, 24, "Every directory image must include its own credit disclosure");
for (const [index, caption] of directoryImageCredits.entries()) {
  assert.match(caption, /<details><summary>Kuvan lähde ja lisenssi<\/summary><p>[\s\S]*?kuvan lähdesivu[\s\S]*?Lisenssitieto:/, `Directory image credit must include its source and license: ${index + 1}`);
  if (/CC BY(?:-SA)?\b/.test(caption)) {
    assert.match(caption, /href="https:\/\/creativecommons\.org\/licenses\//, `Creative Commons directory credit needs a license link: ${index + 1}`);
    assert.match(caption, /Koonmuutos|pienennetty|Paikalliset/i, `Creative Commons directory credit needs a modification notice: ${index + 1}`);
  }
}
const directoryProfileLinks = [...destinationDirectoryHtml.split('class="destination-directory-groups"')[1].matchAll(/href="(\/kohteet\/[a-z0-9-]+\/)"/g)].map(([, href]) => href);
const expectedPublishedProfileRoutes = ["alicante", "orihuela-costa", "guardamar-del-segura", "denia", "javea-xabia", "calp", "cartagena", "los-alcazares", "san-pedro-del-pinatar", "la-manga-del-mar-menor", "puerto-de-mazarron", "aguilas", "almeria", "roquetas-de-mar", "almerimar", "vera", "torrevieja", "fuengirola", "benidorm", "malaga", "valencia", "murcia", "cadiz", "huelva"].map((id) => `/kohteet/${id}/`);
// A destination must work as a static guide even before the selectors load.
const interactiveStays = new Set(["los-alcazares", "san-pedro-del-pinatar", "la-manga-del-mar-menor", "cartagena", "almeria", "almerimar", "roquetas-de-mar"]);
for (const route of expectedPublishedProfileRoutes) {
  const page = readFileSync(path.join(publicRoot, route.slice(1), "index.html"), "utf8");
  assert.equal(page.match(/data-reading="/g)?.length, 3, route);
  assert.equal(page.match(/data-climate-month="/g)?.length, 12, route);
  assert.equal(page.split('class="profile-actions">')[1].split("</div>")[0].match(/<a /g)?.length, 3, route);
  assert.ok(page.includes('class="place-rail"') && page.includes('for="quick-month"'), route);
  const city = route.split("/")[2];
  if (!interactiveStays.has(city)) continue;
  if (city==="almeria" || city==="almerimar") {
    assert.ok(page.includes(`data-lei-areas="${city}"`),route);
    assert.equal(page.match(/data-route="/g)?.length,9,route);
    for(const id of ["aluekartta","alue-1","alue-2","alue-3","talvikulut","lentokentat"]) {
      assert.equal(page.split(`id="${id}"`).length,2,route);
    }
    assert.ok(page.includes(`/assets/${city}-ign.jpg`) && page.includes("openstreetmap.org/copyright"),route);
  } else assert.ok(page.includes('data-places="'), route);
  assert.equal(page.match(/class="mar-menor-walks"/g)?.length, 3, route);
  for (const [, href] of page.matchAll(/href="(https:\/\/www.google.com\/maps\/dir\/[^"]+)"/g)) {
    const params = new URL(href.replaceAll("&amp;", "&")).searchParams;
    assert.ok(params.get("origin") && params.get("destination"), route);
    assert.equal(params.get("travelmode"), "walking", route);
  }
}
assert.deepEqual(directoryProfileLinks.sort(), [...expectedPublishedProfileRoutes].sort(), "Directory must link to all 24 published profiles");
const topics = [...destinationDirectoryHtml.matchAll(/<section class="pick-topic" id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
assert.equal(topics.length,8);
const pickIds = new Set();
for (const [,anchor,content] of topics) {
  assert.ok(destinationDirectoryHtml.includes('href="#'+anchor+'"'));
  const ids = [...content.matchAll(/data-pick="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,3);
  assert.equal((content.match(/class="pick-but"/g)||[]).length,ids.length);
  for (const id of ids) {
    pickIds.add(id);
    assert.ok(trips.some(t=>t.id===id));
    assert.ok(content.includes('/budjetti/#lomabudjetti" data-trip-preset="kohde='+id+'"') || content.includes('/budjetti/?kohde='+id));
  }
}
const stayIds = [...destinationDirectoryHtml.matchAll(/data-stay-city="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(stayIds.sort(),[...pickIds].sort());
assert.ok(destinationDirectoryHtml.includes('id="kohdepari"'));
const shortcuts = [...destinationDirectoryHtml.matchAll(/data-pair="([^"]+),([^"]+)"/g)];
assert.equal(shortcuts.length,24+4+4);
for(const [,a,b] of shortcuts){
  assert.notEqual(a,b);
  for(const id of [a,b]) assert.ok(trips.some(t=>t.id===id),id);
}
for (const name of ["first","second"]) {
  const options = destinationDirectoryHtml.split('id="pair-'+name+'">')[1].split('</select>')[0];
  const ids = [...options.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(ids.sort(),trips.map(t=>t.id).sort());
}
const atlasPins = [...destinationDirectoryHtml.matchAll(/<a class="atlas-pin" [^>]*href="([^"]+)"[^>]*>/g)].map(m=>m[1]);
assert.deepEqual(atlasPins.filter(h=>h.startsWith("/")).sort(), [...expectedPublishedProfileRoutes].sort(), "Each destination needs one map pin");
assert.equal(new Set(atlasPins.filter(h=>h.startsWith("#region-"))).size,4);
assert.equal((destinationDirectoryHtml.match(/<circle cx=/g)||[]).length,44,"24 overview points and 20 regional points");
const regionPanels = [...destinationDirectoryHtml.matchAll(/data-climate="([^"]+)">([\s\S]*?)<\/article>/g)];
assert.equal(regionPanels.length,4);
for(const [,id,html] of regionPanels) {
  const town = trips.find(t=>t.id===id);
  const rents = trips.filter(t=>t.region===town.region).map(t=>t.rent);
  const value = n=>n.toFixed(1).replace(".",",");
  assert.deepEqual([...html.matchAll(/<dd>([^<]+)<\/dd>/g)].map(m=>m[1]), [
    value(town.year[4][0])+" °C",value(town.year[4][2])+" °C",value(Math.min(...rents))+"–"+value(Math.max(...rents))
  ]);
}
assert.equal((destinationDirectoryHtml.match(/Profiilia ei ole vielä julkaistu\./g) || []).length, 0, "All 24 destination directory entries must link to a published profile");
assert.doesNotMatch(destinationDirectoryHtml, /Avaa [^<]+-profiili/, "Directory profile links must use the reader-facing concise label");
assert.ok(destinationDirectoryHtml.includes('id="destination-search"') && destinationDirectoryHtml.includes('id="destination-region-filter"'), "Destination directory must include a progressive search and region filter");
assert.ok(destinationDirectoryHtml.includes('src="/assets/destination-directory.mjs"'), "Destination directory must load its lightweight filter module");
for (const [filePath, html] of generatedDestinationOutputs) {
  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(jsonLd, `Generated destination route needs BreadcrumbList data: ${path.relative(publicRoot, filePath)}`);
  const breadcrumbData = JSON.parse(jsonLd);
  assert.equal(breadcrumbData["@type"], "BreadcrumbList", `Only breadcrumb structured data is expected: ${path.relative(publicRoot, filePath)}`);
  assert.ok(breadcrumbData.itemListElement.length >= 2, `BreadcrumbList must have a visible path: ${path.relative(publicRoot, filePath)}`);
  const breadcrumbNav = html.match(/<nav class="breadcrumbs" aria-label="Murupolku">([\s\S]*?)<\/nav>/)?.[1] || "";
  for (const item of breadcrumbData.itemListElement) assert.ok(breadcrumbNav.includes(item.name), `Structured breadcrumb item is not visible: ${item.name}`);
  assert.doesNotMatch(jsonLd, /"@type"\s*:\s*"(?:Article|BlogPosting)"/);
}
assert.equal(pages.length, 81, "Check the published page count including the hotel comparison");
for (const [route, sub, campaign] of [
  ["artikkelit/alicanten-lentokentalta-keskustaan","alc_c6_keskusta","1"],
  ["artikkelit/malagan-lentokentalta-keskustaan","agp_c1_keskusta","1"],
  ["artikkelit/alicanten-lentokentalta-benidormiin","alc_ben_opas","1"],
  ["artikkelit/malagan-lentokentalta-marbellaan","agp_mar_opas","1"],
  ["artikkelit/alicanten-lentokentalta-calpiin","alc_calp_opas","1"],
  ["artikkelit/malagan-lentokentalta-fuengirolaan","agp_c1_ilta","1"],
  ["artikkelit/malagan-lentokentalta-fuengirolaan","eo_fue_agp_back","1"],
  ["artikkelit/alicante-ilman-autoa","alc_laukut","209"],
  ["kohteet/valencia","vlc_ocean","89"],
  ["kohteet/fuengirola","fue_bioparc","89"],
  ["kohteet/benidorm","ben_kyyti","1"],
  ["kohteet/calp","calp_kyyti","1"],
]) {
  const page = readFileSync(path.join(publicRoot, route, "index.html"), "utf8");
  const offers = [...page.matchAll(/<a href="(https:\/\/tp\.media\/r[^"]+)" rel="sponsored"(?: target="_blank")?(?: referrerpolicy="no-referrer")?><span>Mainoslinkki · /g)]
    .map(([,url]) => new URL(url.replaceAll("&amp;", "&")).searchParams)
    .filter(params => params.get("sub_id") === sub);
  assert.equal(offers.length, 1, route);
  assert.equal(offers[0].get("trs"), "617588");
  assert.equal(offers[0].get("campaign_id"), campaign);
  assert.equal(new URL(offers[0].get("u")).protocol, "https:");
}
const expectedPrimaryNavigation = [
  ...navGroups.flatMap(([,items]) => items),
  ["/minne-espanjaan/#oma-matka","♡ Oma matka"]
];
const activeNavigationByRoute = new Map([
  ["/lomaviikon-saa/", ["/lomaviikon-saa/"]],
  ["/", ["/"]],
  ["/aluevertailu/", ["/"]],
  ["/vuokraus/", ["/vuokraus/"]],
  ["/budjetti/", ["/budjetti/"]],
  ["/elinkustannukset/", ["/elinkustannukset/"]],
  ["/artikkelit/", ["/artikkelit/"]],
  ["/toimitusperiaatteet/", []],
  ["/palvelut-ja-linkit/", ["/palvelut-ja-linkit/"]],
  ["/kohteet/", ["/kohteet/"]],
  ["/espanja-ilman-autoa/", ["/artikkelit/"]],
  ["/alicante-vai-torrevieja/", ["/artikkelit/"]],
  ["/meriveden-lampotila-espanjassa/", ["/artikkelit/"]],
  ["/minne-espanjaan/", ["/artikkelit/"]],
  ["/kohteet/torrevieja/", ["/kohteet/"]],
  ["/kohteet/fuengirola/", ["/kohteet/"]],
  ["/kohteet/benidorm/", ["/kohteet/"]],
  ["/kohteet/alicante/", ["/kohteet/"]],
  ["/kohteet/orihuela-costa/", ["/kohteet/"]],
  ["/kohteet/guardamar-del-segura/", ["/kohteet/"]],
  ["/kohteet/denia/", ["/kohteet/"]],
  ["/kohteet/javea-xabia/", ["/kohteet/"]],
  ["/kohteet/calp/", ["/kohteet/"]],
  ["/kohteet/cartagena/", ["/kohteet/"]],
  ["/kohteet/los-alcazares/", ["/kohteet/"]],
  ["/kohteet/san-pedro-del-pinatar/", ["/kohteet/"]],
  ["/kohteet/la-manga-del-mar-menor/", ["/kohteet/"]],
  ["/kohteet/puerto-de-mazarron/", ["/kohteet/"]],
  ["/kohteet/aguilas/", ["/kohteet/"]],
  ["/kohteet/almeria/", ["/kohteet/"]],
  ["/kohteet/roquetas-de-mar/", ["/kohteet/"]],
  ["/kohteet/almerimar/", ["/kohteet/"]],
  ["/kohteet/vera/", ["/kohteet/"]],
  ["/kohteet/malaga/", ["/kohteet/"]],
  ["/kohteet/valencia/", ["/kohteet/"]],
  ["/kohteet/murcia/", ["/kohteet/"]],
  ["/kohteet/cadiz/", ["/kohteet/"]],
  ["/kohteet/huelva/", ["/kohteet/"]],
]);
const titles = new Set();
const descriptions = new Set();
const canonicalRoutes = new Set();
const expectedDestinations = ["alicante", "torrevieja", "benidorm", "orihuela-costa", "guardamar-del-segura", "denia", "javea-xabia", "calp", "malaga", "fuengirola", "cartagena", "los-alcazares", "san-pedro-del-pinatar", "la-manga-del-mar-menor", "puerto-de-mazarron", "aguilas", "almeria", "roquetas-de-mar", "almerimar", "vera", "valencia", "murcia", "cadiz", "huelva"];
const expectedPilotIds = ["torrevieja", "fuengirola", "benidorm"];
const expectedNewProfileIds = ["alicante", "orihuela-costa", "guardamar-del-segura", "denia", "javea-xabia", "calp", "cartagena", "los-alcazares", "san-pedro-del-pinatar", "la-manga-del-mar-menor", "puerto-de-mazarron", "aguilas", "almeria", "roquetas-de-mar", "almerimar", "vera", "malaga", "valencia", "murcia", "cadiz", "huelva"];
const expectedPublishedProfileIds = [...expectedPilotIds, ...expectedNewProfileIds];
const expectedDestinationCategoryIds = [
  "climate-and-sunshine", "beaches-and-outdoors", "culture-and-sights", "events", "nightlife",
  "restaurants-and-shopping", "quietness", "walkability", "public-transport",
  "health-and-daily-services", "rental-availability", "price-level",
];
const expectedCostaBlancaProfiles = ["alicante", "torrevieja", "benidorm", "orihuela-costa", "guardamar-del-segura", "denia", "javea-xabia", "calp"];
const expectedDestinationNavigationGroups = new Map([
  ["Costa Blanca", [...expectedCostaBlancaProfiles, "alicante-vai-torrevieja"]],
  ["Costa del Sol", ["malaga", "fuengirola"]],
  ["Costa Cálida", ["cartagena", "los-alcazares", "san-pedro-del-pinatar", "la-manga-del-mar-menor", "puerto-de-mazarron", "aguilas"]],
  ["Costa de Almería", ["almeria", "roquetas-de-mar", "almerimar", "vera"]],
  ["Muut kohteet Espanjassa", ["valencia", "murcia", "cadiz", "huelva"]],
]);
const destinationAltNames = new Map([
  ["orihuela-costa", "Orihuela Costa"],
  ["guardamar-del-segura", "Guardamar del Segura"],
  ["javea-xabia", "Xàbia"],
  ["san-pedro-del-pinatar", "San Pedro del Pinatar"],
  ["la-manga-del-mar-menor", "La Manga"],
  ["puerto-de-mazarron", "Puerto de Mazarrón"],
  ["roquetas-de-mar", "Roquetas de Mar"],
]);
const expectedNewPhotoSources = new Map([
  ["alicante", "https://commons.wikimedia.org/wiki/File:Alicante_Harbor_from_Santa_Barbara_Castle.jpg"],
  ["orihuela-costa", "https://commons.wikimedia.org/wiki/File:Mediterranean_coastline_of_Cabo_Roig_in_Orihuela_Costa,_Orihuela,_Alicante,_Spain,_2022_January.jpg"],
  ["guardamar-del-segura", "https://commons.wikimedia.org/wiki/File:Dunes_of_Guardamar_del_Segura.JPG"],
  ["denia", "https://unsplash.com/photos/white-boats-on-docking-station-oADsJyngtEs"],
  ["javea-xabia", "https://commons.wikimedia.org/wiki/File:Port_de_X%C3%A0bia_i_Montg%C3%B3.JPG"],
  ["calp", "https://commons.wikimedia.org/wiki/File:Pe%C3%B1%C3%B3n_de_Ifach,_Calpe,_Espa%C3%B1a,_2014-07-01,_DD_14.JPG"],
  ["torrevieja", "https://commons.wikimedia.org/wiki/File:Strandentorrevieja.jpg"],
  ["cartagena", "https://unsplash.com/photos/ancient-roman-amphitheater-ruins-under-the-bright-sun-2GGPhORBdVE"],
  ["benidorm", "https://www.pexels.com/photo/benidorm-skyline-with-intempo-building-33739349/"],
  ["malaga", "https://www.pexels.com/photo/aerial-view-of-malaga-spain-at-sunset-12876971/"],
  ["los-alcazares", "https://commons.wikimedia.org/wiki/File:Playa_de_Las_Palmeras_en_Los_Alc%C3%A1zares.jpg"],
  ["san-pedro-del-pinatar", "https://commons.wikimedia.org/wiki/File:Salinas_y_Arenales_de_San_Pedro_del_Pinatar_-_WLE_Spain_2015.jpg"],
  ["la-manga-del-mar-menor", "https://unsplash.com/photos/green-palm-trees-near-white-and-brown-concrete-building-during-daytime-PlObKBlri-M"],
  ["puerto-de-mazarron", "https://commons.wikimedia.org/wiki/File:Hafen_Pto.d.Mazarron05.JPG"],
  ["aguilas", "https://commons.wikimedia.org/wiki/File:Castilloaguilasmurcia.jpg"],
  ["almeria", "https://www.pexels.com/photo/town-on-sea-coast-15947296/"],
  ["roquetas-de-mar", "https://commons.wikimedia.org/wiki/File:Playa_Roquetas_de_Mar.jpg"],
  ["murcia", "https://commons.wikimedia.org/wiki/File:Cathedral,_Murcia.jpg"],
  ["cadiz", "https://commons.wikimedia.org/wiki/File:Catedral_of_Cadiz.jpg"],
  ["almerimar", "https://commons.wikimedia.org/wiki/File:PXL_20240126_gale%C3%B3n_Andaluc%C3%ADa_en_Almerimar_12.jpg"],
  ["vera", "https://commons.wikimedia.org/wiki/File:Vista_de_Vera_013.jpg"],
]);
const expectedOriginalImageUrls = new Map([
  ["alicante", "https://upload.wikimedia.org/wikipedia/commons/4/41/Alicante_Harbor_from_Santa_Barbara_Castle.jpg"],
  ["torrevieja", "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Strandentorrevieja.jpg/1920px-Strandentorrevieja.jpg"],
  ["benidorm", "https://images.pexels.com/photos/33739349/pexels-photo-33739349.jpeg"],
  ["guardamar-del-segura", "https://upload.wikimedia.org/wikipedia/commons/7/7a/Dunes_of_Guardamar_del_Segura.JPG"],
  ["javea-xabia", "https://upload.wikimedia.org/wikipedia/commons/d/da/Port_de_X%C3%A0bia_i_Montg%C3%B3.JPG"],
  ["calp", "https://upload.wikimedia.org/wikipedia/commons/d/df/Pe%C3%B1%C3%B3n_de_Ifach%2C_Calpe%2C_Espa%C3%B1a%2C_2014-07-01%2C_DD_14.JPG"],
  ["malaga", "https://images.pexels.com/photos/12876971/pexels-photo-12876971.jpeg"],
  ["los-alcazares", "https://upload.wikimedia.org/wikipedia/commons/6/67/Playa_de_Las_Palmeras_en_Los_Alc%C3%A1zares.jpg"],
  ["almeria", "https://images.pexels.com/photos/15947296/pexels-photo-15947296.jpeg"],
  ["roquetas-de-mar", "https://upload.wikimedia.org/wikipedia/commons/9/94/Playa_Roquetas_de_Mar.jpg"],
  ["murcia", "https://upload.wikimedia.org/wikipedia/commons/2/27/Cathedral%2C_Murcia.jpg"],
  ["cadiz", "https://upload.wikimedia.org/wikipedia/commons/3/39/Catedral_of_Cadiz.jpg"],
  ["aguilas", "https://upload.wikimedia.org/wikipedia/commons/5/5e/Castilloaguilasmurcia.jpg"],
]);
const expectedDestinationPhotoFiles = new Map([
  ["alicante", ["alicante-harbor-v3", 630]], ["torrevieja", ["torrevieja-homes-v2", 1050]],
  ["benidorm", ["benidorm-street-v2", 933]], ["guardamar-del-segura", ["guardamar-dunes-v3", 919]],
  ["javea-xabia", ["javea-harbor-montgo-v3", 901]], ["calp", ["calp-penon-v3", 933]],
  ["malaga", ["malaga-street-v2", 788]], ["los-alcazares", ["los-alcazares-playa-palmeras-v3", 663]],
  ["almeria", ["almeria-old-town-v2", 927]], ["roquetas-de-mar", ["roquetas-castillo-santa-ana-v3", 788]],
  ["murcia", ["murcia-cathedral-v3", 1050]], ["cadiz", ["cadiz-cathedral-v3", 933]],
  ["aguilas", ["aguilas-castle-v3", 933]],
]);
const expectedStations = ["8025", "8019", "6155A", "8416", "6325O", "7178I", "5973", "4642E"];
const expectedClimateAssignments = new Map([
  ["alicante", ["8025", "city"]], ["torrevieja", ["8019", "regional"]], ["benidorm", ["8025", "regional"]],
  ["orihuela-costa", ["8019", "regional"]], ["guardamar-del-segura", ["8019", "regional"]], ["denia", ["8416", "regional"]],
  ["javea-xabia", ["8025", "regional"]], ["calp", ["8025", "regional"]], ["malaga", ["6155A", "airport"]],
  ["fuengirola", ["6155A", "regional"]], ["cartagena", ["7178I", "regional"]], ["los-alcazares", ["7178I", "regional"]],
  ["san-pedro-del-pinatar", ["7178I", "regional"]], ["la-manga-del-mar-menor", ["7178I", "regional"]],
  ["puerto-de-mazarron", ["7178I", "regional"]], ["aguilas", ["6325O", "regional"]], ["almeria", ["6325O", "airport"]],
  ["roquetas-de-mar", ["6325O", "regional"]], ["almerimar", ["6325O", "regional"]], ["vera", ["6325O", "regional"]],
  ["valencia", ["8416", "city"]], ["murcia", ["7178I", "city"]], ["cadiz", ["5973", "city"]], ["huelva", ["4642E", "city"]],
]);
const expectedSeaCells = new Map([
  ["alicante", [15, 38.375, -0.375]], ["torrevieja", [15, 37.875, -0.625]], ["benidorm", [15, 38.375, -0.125]],
  ["orihuela-costa", [15, 37.875, -0.625]], ["guardamar-del-segura", [15, 38.125, -0.625]], ["denia", [14, 38.875, 0.125]],
  ["javea-xabia", [14, 38.875, 0.125]], ["calp", [15, 38.625, 0.125]], ["malaga", [15, 36.625, -4.375]],
  ["fuengirola", [16, 36.375, -4.625]], ["cartagena", [15, 37.375, -0.875]], ["los-alcazares", [15, 37.625, -0.625]],
  ["san-pedro-del-pinatar", [15, 37.875, -0.625]], ["la-manga-del-mar-menor", [15, 37.625, -0.625]],
  ["puerto-de-mazarron", [15, 37.375, -1.375]], ["aguilas", [15, 37.375, -1.625]], ["almeria", [15, 36.625, -2.375]],
  ["roquetas-de-mar", [15, 36.625, -2.625]], ["almerimar", [15, 36.625, -2.875]], ["vera", [15, 37.125, -1.875]],
  ["valencia", [14, 39.375, -0.125]], ["murcia", [15, 37.875, -0.625]], ["cadiz", [16, 36.625, -6.375]], ["huelva", [15, 37.125, -6.875]],
]);
const expectedRents = new Map([["Alicante / Alacant", "13,9"], ["Torrevieja", "12,7"], ["Benidorm", "17,7"], ["Málaga", "16,5"], ["Fuengirola", "17,2"], ["Almería", "9,4"], ["Valencia", "16,3"], ["Murcia", "9,9"], ["Cádiz", "12,4"], ["Huelva", "10,7"]]);
const expectedComparisonRents = new Map([...expectedRents, ["Orihuela Costa", "13,2"], ["Guardamar del Segura", "11,4"], ["Dénia", "13,9"], ["Jávea / Xàbia", "15,4"], ["Calp / Calpe", "15,0"], ["Cartagena", "9,4"], ["Los Alcázares", "10,5"], ["San Pedro del Pinatar", "10,2"], ["La Manga del Mar Menor", "11,7"], ["Puerto de Mazarrón", "10,8"], ["Águilas", "8,3"], ["Roquetas de Mar", "9,2"], ["Almerimar", "9,4"], ["Vera", "9,5"]]);
const expectedCostaBlancaRents = new Map([["Alicante / Alacant", "13,9"], ["Torrevieja", "12,7"], ["Benidorm", "17,7"], ["Orihuela Costa", "13,2"], ["Guardamar del Segura", "11,4"], ["Dénia", "13,9"], ["Jávea / Xàbia", "15,4"], ["Calp / Calpe", "15,0"]]);
const expectedCostaBlancaAdditionalProfileSources = new Map([
  ["orihuela-costa", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/orihuela/orihuela-costa/"],
  ["guardamar-del-segura", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/guardamar-del-segura/"],
  ["denia", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/denia/"],
  ["javea-xabia", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/javea-xabia/"],
  ["calp", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/calpe/"],
]);
const expectedComparisonSources = new Map([
  ["Alicante / Alacant", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/alicante-alacant/"],
  ["Torrevieja", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/torrevieja/"],
  ["Benidorm", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/benidorm/"],
  ["Orihuela Costa", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/orihuela/orihuela-costa/"],
  ["Guardamar del Segura", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/guardamar-del-segura/"],
  ["Dénia", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/denia/"],
  ["Jávea / Xàbia", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/javea-xabia/"],
  ["Calp / Calpe", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/calpe/"],
  ["Málaga", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/malaga-provincia/malaga/"],
  ["Fuengirola", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/malaga-provincia/fuengirola/"],
  ["Cartagena", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/cartagena/"],
  ["Los Alcázares", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/los-alcazares/"],
  ["San Pedro del Pinatar", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/san-pedro-del-pinatar/"],
  ["La Manga del Mar Menor", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/la-manga-del-mar-menor/"],
  ["Puerto de Mazarrón", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/mazarron/puerto-de-mazarron/"],
  ["Águilas", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/aguilas/"],
  ["Almería", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/almeria-provincia/almeria/"],
  ["Roquetas de Mar", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/almeria-provincia/roquetas-de-mar/"],
  ["Almerimar", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/almeria-provincia/el-ejido/almerimar/"],
  ["Vera", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/almeria-provincia/vera/"],
  ["Valencia", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/valencia-provincia/valencia/"],
  ["Murcia", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/murcia/"],
  ["Cádiz", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/cadiz-provincia/cadiz/"],
  ["Huelva", "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/huelva-provincia/huelva/"],
]);

for (const filePath of pages) {
  const html = readFileSync(filePath, "utf8");
  const indexes = html.match(/class="guide-index"/g) || [];
  const actions = html.match(/<nav class="guide-actions"[^>]*>(.*?)<\/nav>/s)?.[1];
  if (indexes.length || actions || html.includes('data-pick-month=') || filePath.includes('-lentokentalta-')) {
    assert.equal(indexes.length, 1, `Missing or duplicated guide navigation in ${filePath}`);
    const navigation = html.match(/<div class="guide-index">.*?<\/div>/s)?.[0];
    assert.ok(navigation?.includes('href="#sisalto"'), filePath);
    for (const [, id] of (navigation + (actions || "")).matchAll(/href="#([^"]+)"/g)) {
      assert.ok(html.includes(`id="${id}"`), `Missing guide target #${id} in ${filePath}`);
    }
    if (html.includes('data-pick-month=')) {
      assert.deepEqual([...actions.matchAll(/href="#([^"]+)"/g)].map(m=>m[1].replace(/^.+-saataulukko$/, "saa")),
        ["kohdetoive","saa",filePath.includes("espanja-helmikuussa")?"lomaviikko":filePath.includes("espanja-toukokuussa")?"rantavalinta":"matka-aika"], filePath);
    }
    if (filePath.includes('-lentokentalta-')) assert.match(actions, /href="#(paluu|paluumatka)"/, filePath);
  }
  const route = routeFor(filePath);
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"\s*>/i)?.[1]?.trim();
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"\s*>/i)?.[1];
  const openGraphUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"\s*>/i)?.[1];

  const socialImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(socialImage?.startsWith(`${canonicalOrigin}/assets/`), `Missing local Open Graph image: ${route}`);
  assert.ok(readFileSync(path.join(publicRoot, new URL(socialImage).pathname)).length > 0, `Missing social image: ${route}`);
  if (route !== "/") {
    const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const breadcrumbs = jsonLd.find(item => item["@type"] === "BreadcrumbList");
    assert.ok(breadcrumbs?.itemListElement.length >= 2, `Missing breadcrumb trail: ${route}`);
    assert.deepEqual(breadcrumbs.itemListElement.map(item => item.position), breadcrumbs.itemListElement.map((_, i) => i + 1));
  }
  for (const [, href] of html.matchAll(/href="(\/\?[^"]*kohteet=[^"]+)"/g)) {
    const url = new URL(href.replaceAll("&amp;", "&"), canonicalOrigin);
    if (url.searchParams.get("kohteet").includes(",")) {
      assert.equal(url.hash, "#comparison-results", `Comparison should open its results: ${route} ${href}`);
    }
  }

  assert.ok(title, `Missing title: ${route}`);
  assert.ok(description, `Missing meta description: ${route}`);
  assert.equal((html.match(/<link[^>]*rel="canonical"/gi) ?? []).length,1,route);
  assert.ok(!html.includes("/meriveden-lampotila-espanjassa/?"), "Use sea search fragment links: "+route);
  assert.ok(!html.includes("/artikkelit/milloin-espanjaan/?"), "Use calendar fragment links: "+route);
  assert.ok(canonical, `Missing canonical: ${route}`);
  assert.ok(openGraphUrl, `Missing Open Graph URL: ${route}`);
  assert.ok(html.includes('<html lang="fi">'), `Missing Finnish language declaration: ${route}`);
  assert.ok(html.includes('<main id="sisalto">') || html.includes('<main id="sisalto" '), `Missing main landmark: ${route}`);
  assert.ok((html.match(/<h1\b/gi) || []).length === 1, `Expected one h1: ${route}`);
  assert.ok(!titles.has(title), `Duplicate title: ${title}`);
  assert.ok(!descriptions.has(description), `Duplicate description: ${route}`);
  titles.add(title);
  descriptions.add(description);

  const expectedCanonical = new URL(route, canonicalOrigin).href;
  assert.equal(canonical, expectedCanonical, `Canonical does not match route: ${route}`);
  assert.equal(openGraphUrl, expectedCanonical, `Open Graph URL does not match canonical: ${route}`);
  assert.ok(!html.includes("espanjan-talvi.pages.dev"), `Legacy Cloudflare host remains in indexable page metadata: ${route}`);
  assert.ok(!html.includes("espanjan-talvi.netlify.app"), `Legacy Netlify host remains in indexable page metadata: ${route}`);
  canonicalRoutes.add(expectedCanonical);

  const robotsMetaTags = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter((tag) => /\bname\s*=\s*(["'])robots\1/i.test(tag));
  assert.ok(robotsMetaTags.length <= 1, `Duplicate robots directives: ${route}`);
  for (const tag of robotsMetaTags) {
    const content = tag.match(/\bcontent\s*=\s*(["'])(.*?)\1/i)?.[2];
    assert.ok(content, `Robots directive has no content: ${route}`);
    assert.ok(!/(?:^|,)\s*(?:noindex|none)\b/i.test(content), `Indexable page must not be marked noindex: ${route}`);
  }

  const checkLocalUrl = (rawUrl) => {
    if (/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(rawUrl)) return;
    const resolved = new URL(rawUrl.replaceAll("&amp;","&"), `https://local.test${route}`);
    if (resolved.origin !== "https://local.test") return;
    const pathname = decodeURIComponent(resolved.pathname);
    let targetPath = path.join(publicRoot, pathname.replace(/^\/+/, ""));
    if (pathname.endsWith("/")) targetPath = path.join(targetPath, "index.html");
    assert.ok(existsSync(targetPath), `Broken internal URL ${rawUrl} on ${route}`);

    if (resolved.hash && targetPath.endsWith(".html")) {
      const targetHtml = readFileSync(targetPath, "utf8");
      let id = decodeURIComponent(resolved.hash.slice(1));
      if (resolved.pathname===calendarPath && resolved.hash.startsWith(statePrefix)){
        const params=new URLSearchParams(resolved.hash.slice(statePrefix.length));
        assert.ok(params.size && calendarState(params).size===params.size,rawUrl);
        id="saakalenteri";
      }
      assert.ok(targetHtml.includes(`id="${id}"`), `Missing anchor #${id} for ${rawUrl} on ${route}`);
    }
  };

  for (const [, rawUrl] of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    checkLocalUrl(rawUrl);
  }

  for (const [, rawSrcset] of html.matchAll(/\bsrcset="([^"]+)"/gi)) {
    for (const candidate of rawSrcset.split(",")) {
      const imageUrl = candidate.trim().split(/\s+/, 1)[0];
      assert.ok(imageUrl, `Empty srcset candidate on ${route}`);
      checkLocalUrl(imageUrl);
    }
  }

  for (const [, attributes] of html.matchAll(/<img\b([^>]*)>/gi)) {
    const alt = attributes.match(/\balt="([^"]*)"/i)?.[1];
    assert.ok(alt?.trim(), `Image needs meaningful alt text on ${route}`);
    const source = attributes.match(/\bsrc="([^"]+)"/i)?.[1];
    assert.ok(source, `Image has no src on ${route}`);
    const imagePath = path.join(publicRoot, decodeURIComponent(new URL(source, `https://local.test${route}`).pathname).replace(/^\/+/, ""));
    assert.ok(statSync(imagePath).size < 1_000_000, `Image exceeds 1 MB: ${source}`);
  }

  for (const [, id] of html.matchAll(/<(?:input|select)\b[^>]*\bid="([^"]+)"/gi)) {
    if (id === "budget-error") continue;
    assert.ok(new RegExp(`<label\\b[^>]*\\bfor="${id}"`, "i").test(html), `Form control lacks a label: ${route} #${id}`);
  }
}

assert.equal(htmlFiles.length, pages.length + 2, "Only the 404 and legacy comparison fallback should be outside the indexable page set");
let configuredAnalyticsToken = null;
let analyticsTaggedPages = 0;
for (const filePath of htmlFiles) {
  const html = readFileSync(filePath, "utf8");
  const route = routeFor(filePath);
  const beaconScripts = [...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)]
    .map(([tag]) => tag)
    .filter((tag) => /^<script\b[^>]*\bsrc\s*=\s*(["'])https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js\1/i.test(tag));
  if (pages.includes(filePath)) {
    assert.equal(beaconScripts.length, 1, `Indexable page must contain exactly one Cloudflare Web Analytics tag: ${route}`);
    analyticsTaggedPages += 1;
    const openingTag = beaconScripts[0].match(/^<script\b[^>]*>/i)?.[0] || "";
    assert.match(openingTag, /\btype\s*=\s*(["'])module\1/i, `Cloudflare Web Analytics tag must be a module script: ${route}`);
    const configText = openingTag.match(/\bdata-cf-beacon\s*=\s*(["'])(.*?)\1/i)?.[2];
    assert.ok(configText, `Cloudflare Web Analytics tag has no configuration: ${route}`);
    let config;
    try {
      config = JSON.parse(configText);
    } catch {
      assert.fail(`Cloudflare Web Analytics configuration is not valid JSON: ${route}`);
    }
    assert.equal(typeof config?.token, "string", `Cloudflare Web Analytics configuration has no token: ${route}`);
    assert.ok(config.token.trim() && !/(?:placeholder|example|replace|your[-_ ]?token)/i.test(config.token), `Cloudflare Web Analytics configuration must use the existing non-placeholder token: ${route}`);
    if (configuredAnalyticsToken === null) configuredAnalyticsToken = config.token;
    else assert.ok(config.token === configuredAnalyticsToken, `Cloudflare Web Analytics tags must use one consistent existing configuration: ${route}`);
  } else {
    assert.equal(beaconScripts.length, 0, `Non-indexable HTML must not contain a Cloudflare Web Analytics tag: ${route}`);
  }
  const navHtml = html.match(/<nav class="site-nav" aria-label="Päänavigaatio">([\s\S]*?)<\/nav>/)?.[1] || "";
  assert.deepEqual([...navHtml.matchAll(/<summary>([^<]+)<\/summary>/g)].map(m=>m[1]),
    ["Kohteet","Vertaa","Milloin matkaan?","Hinnat","Oppaat"], route);
  const navLinks = [...navHtml.matchAll(/<a href="([^"]+)"(?: aria-current="page")?>([^<]+)<\/a>/g)]
    .map(([, href, label]) => [href, label]);
  assert.deepEqual(navLinks, expectedPrimaryNavigation, `Primary navigation links differ on ${route}`);
  const currentLinks = [...navHtml.matchAll(/<a href="([^"]+)" aria-current="page">/g)].map(([, href]) => href);
  assert.deepEqual(currentLinks, route.startsWith("/artikkelit/") || route === "/talvehtiminen-espanjassa/" ? ["/artikkelit/"] : activeNavigationByRoute.get(route) || [], `Unexpected active primary navigation item on ${route}`);
  assert.ok(/<a class="brand" href="\/"/.test(html), `Brand must always link to the homepage: ${route}`);
  const footerNav = html.match(/<nav aria-label="Alatunniste">([\s\S]*?)<\/nav>/)?.[1] || "";
  assert.ok(/<a href="\/toimitusperiaatteet\/"(?: aria-current="page")?>Tietoa ja toimitusperiaatteet<\/a>/.test(footerNav), `About/editorial-principles page must remain accessible from the footer: ${route}`);
}

const sitemap = readFileSync(path.join(publicRoot, "sitemap.xml"), "utf8");
const alternateSitemap = readFileSync(path.join(publicRoot, "sitemap-google.xml"), "utf8");
assert.match(sitemap, /^<\?xml\s+version="1\.0"\s+encoding="UTF-8"\?>\s*<urlset\b[\s\S]*<\/urlset>\s*$/i, "Primary sitemap must be a well-formed XML urlset document");
assert.equal(alternateSitemap, sitemap, "Alternate Google sitemap must remain byte-for-byte identical to the primary sitemap");
const editorialDates = new Map([...sitemap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(m=>[m[1],m[2]]));
assert.equal(editorialDates.size,pages.length);
for (const file of pages) {
  const page = readFileSync(file,"utf8");
  const url = canonicalOrigin + routeFor(file);
  const date = editorialDates.get(url);
  assert.match(date,/^\d{4}-\d{2}-\d{2}$/,url);
  assert.equal(new Date(date).toISOString().slice(0,10),date);
  const records = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const meta = records.filter(r=>r["@id"]===url+"#webpage");
  assert.equal(meta.length,1,url);
  assert.equal(meta[0].dateModified,date,url);
  assert.equal(meta[0].url,url,url);
  assert.equal(meta[0].inLanguage,"fi",url);
  assert.ok(page.includes(`<time datetime="${date}">`),url);
  assert.ok(!page.includes("</p></p>"),url);
  if (!["/tietosuoja/","/toimitusperiaatteet/"].includes(routeFor(file))) {
    const mail = page.match(/<aside class="editor-note"[\s\S]*?href="(mailto:[^"]+)"/)?.[1];
    assert.ok(mail && new URL(mail.replaceAll("&amp;","&")).searchParams.get("body").includes(url),url);
  }
}
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, "Sitemap must not contain duplicate URLs");
assert.equal(sitemapUrls.length, canonicalRoutes.size, "Sitemap must contain every indexable canonical page and no others");
assert.deepEqual([...sitemapUrls].sort(), [...canonicalRoutes].sort(), "Sitemap URLs must exactly match the indexable pages' canonical URLs");
const workerSettings = JSON.parse(readFileSync(path.join(publicRoot,"../wrangler.jsonc"),"utf8"));
assert.equal(workerSettings.workers_dev,false);
assert.deepEqual(workerSettings.assets.run_worker_first,["/meriveden-lampotila-espanjassa/","/artikkelit/milloin-espanjaan/","/mittaus/linkki","/mittaus/nakyma"]);
const { default: worker } = await import("./canonical-worker.mjs");
{
  const log = [];
  const db = { prepare:()=>({bind:(...args)=>({run:()=>log.push(args)})}) };
  const send = (body, extra={})=>worker.fetch(new Request(canonicalOrigin+"/mittaus/linkki",{
    method:"POST", body, headers:{Origin:canonicalOrigin,"Sec-Fetch-Site":"same-origin","Content-Length":String(body.length),...extra}
  }),{CLICKS:db});
  assert.equal((await send("/budjetti/|Interhome")).status,204);
  assert.equal((await send("/budjetti/|Interhome",{DNT:"1"})).status,204);
  assert.equal((await send("/budjetti/|Interhome",{Origin:"https://example.org"})).status,403);
  assert.equal((await send("/budjetti/?arvo=900|Interhome")).status,400);
  assert.equal((await send("/budjetti/|unknown")).status,400);
  assert.deepEqual(log,[["/budjetti/","Interhome"]]);
}
import {calendarPath, calendarState, statePrefix} from "../public/assets/calendar-state.mjs";
const annualUrl=canonicalOrigin+calendarPath;
for(const method of ["GET","HEAD"]){
  for(const [query,end] of [["kohde=aguilas","#saakalenteri?kohde=aguilas"],["kk=12&auto=ei&kohde=vera&air=20&heat=0&utm_medium=opas","?utm_medium=opas#saakalenteri?kohde=vera&air=20&heat=0&auto=ei&kk=12"]]){
    const response=await worker.fetch(new Request(annualUrl+"?"+query,{method}),{});
    assert.equal(response.status,301);
    assert.equal(response.headers.get("location"),annualUrl+end);
  }
}
for(const url of [annualUrl,annualUrl+"?kk=13",annualUrl+"?utm_medium=referral"]){
  assert.equal(await worker.fetch(new Request(url),{ASSETS:{fetch:req=>req.url}}),url);
}
const seaPath = canonicalOrigin + "/meriveden-lampotila-espanjassa/";
for (const [query,expected] of [["kuukausi=1","#haku-1"],["kohde=aguilas","#haku-aguilas"],["kuukausi=12&kohde=calp&utm_source=opas","?utm_source=opas#haku-12-calp"]]) {
  const res = await worker.fetch(new Request(seaPath+"?"+query),{});
  assert.equal(res.status,301);
  assert.equal(res.headers.get("location"),seaPath+expected);
}
for (const url of [seaPath,seaPath+"?kuukausi=13",canonicalOrigin+"/?kuukausi=1"]) {
  assert.equal(await worker.fetch(new Request(url),{ASSETS:{fetch:req=>req.url}}),url);
}
const redirectsText = readFileSync(path.join(publicRoot, "_redirects"), "utf8");
const redirectRules = new Map(redirectsText.split(/\r?\n/)
  .map((line) => line.trim().split(/\s+/))
  .filter(([source, destination, code]) => source && !source.startsWith("#") && destination && code)
  .map(([source, destination, code]) => [source, { destination, code }]));
for (const url of sitemapUrls) {
  const destination = new URL(url).pathname;
  assert.ok(!redirectRules.has(destination),"Canonical must not redirect: "+destination);
  for (const from of [destination.slice(0,-1),destination+"index.html",destination!=="/" && destination.slice(0,-1)+".html"].filter(Boolean)) {
    assert.deepEqual(redirectRules.get(from),{destination,code:"301"},from);
  }
}
for (const legacyRoute of ["/aluevertailu", "/aluevertailu/"]) {
  assert.deepEqual(redirectRules.get(legacyRoute), { destination: "/", code: "301" }, `Cloudflare Worker must permanently redirect the legacy comparison path: ${legacyRoute}`);
}
assert.ok([...redirectRules.keys()].every((source) => source.startsWith("/")), "Cloudflare Worker redirect sources must be relative paths");
const vercelConfig = JSON.parse(readFileSync(path.join(projectRoot, "vercel.json"), "utf8"));
assert.equal(vercelConfig.outputDirectory, "public", "Vercel must publish only the static public directory");
assert.equal(vercelConfig.framework, null, "The static site must not use an application framework build");
assert.equal(vercelConfig.installCommand, "", "The static Vercel build must not install dependencies");
assert.equal(vercelConfig.trailingSlash, true, "Vercel must preserve the existing canonical route format");
assert.ok(!vercelConfig.cleanUrls, "Google's existing verification HTML filename must remain accessible");
assert.ok(!vercelConfig.rewrites?.length, "Unknown routes must not be rewritten to the homepage");
for (const command of ["node scripts/generate-destination-pages.mjs --check", "node scripts/generate-organic-guides.mjs --check", "node scripts/check-site.mjs"]) {
  assert.ok(vercelConfig.buildCommand.includes(command), `Vercel build must validate generated static content: ${command}`);
}
for (const legacyRoute of ["/aluevertailu", "/aluevertailu/"]) {
  assert.deepEqual(vercelConfig.redirects.find(({ source }) => source === legacyRoute), { source: legacyRoute, destination: `${canonicalOrigin}/`, statusCode: 301 }, "Vercel must permanently redirect the legacy comparison route");
}
for (const rule of vercelConfig.redirects.filter(({ source }) => source === "/:path*")) {
  assert.equal(rule.statusCode, 301);
  assert.equal(rule.destination, `${canonicalOrigin}/:path*`);
  assert.equal(rule.has?.length, 1, "Catch-all redirects must be restricted to a legacy or alternative host");
  assert.equal(rule.has[0].type, "host");
  assert.notEqual(rule.has[0].value, new URL(canonicalOrigin).hostname, "The primary host must never redirect to itself");
}
for (const url of sitemapUrls) {
  assert.ok(!redirectRules.has(new URL(url).pathname), `Sitemap must not list a redirecting route: ${url}`);
}
for (const filePath of htmlFiles.filter((file) => !pages.includes(file))) {
  const html = readFileSync(filePath, "utf8");
  const route = routeFor(filePath);
  const robotsMeta = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .find((tag) => /\bname\s*=\s*(["'])robots\1/i.test(tag));
  const robotsContent = robotsMeta?.match(/\bcontent\s*=\s*(["'])(.*?)\1/i)?.[2] || "";
  assert.ok(/(?:^|,)\s*(?:noindex|none)\b/i.test(robotsContent), `Non-indexable HTML must declare noindex: ${route}`);
  assert.ok(!sitemapUrls.includes(new URL(route, canonicalOrigin).href), `Non-indexable page must not be listed in sitemap: ${route}`);
}
const redirectedSitemapUrls = sitemapUrls.filter((url) => !canonicalRoutes.has(url));
assert.deepEqual(redirectedSitemapUrls, [], "Sitemap must contain only canonical URLs; redirecting routes must not be listed");
assert.ok(!sitemapUrls.some((url) => new URL(url).pathname.startsWith("/aluevertailu")), "The legacy comparison route must not remain in the sitemap");

const comparisonRedirect = readFileSync(comparisonRedirectPath, "utf8");
assert.match(comparisonRedirect, /<meta name="robots" content="noindex, follow">/i, "Legacy-route fallback must not be indexable");
assert.ok(comparisonRedirect.includes(`<link rel="canonical" href="${canonicalOrigin}/">`), "Legacy-route fallback must canonicalize to the homepage");
assert.match(comparisonRedirect, /<meta http-equiv="refresh" content="0; url=\/">/i, "Local static preview must provide a redirect fallback");
assert.doesNotMatch(comparisonRedirect, /id="comparison-app"|id="comparison-source"/, "Comparison experience must not be duplicated at the legacy URL");

const robots = readFileSync(path.join(publicRoot, "robots.txt"), "utf8");
assert.ok(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`), "robots.txt sitemap URL does not match canonical origin");
assert.ok(!robots.includes("espanjan-talvi.pages.dev"), "robots.txt must not reference the former Cloudflare host");
const homepageHtml = readFileSync(path.join(publicRoot, "index.html"), "utf8");
const verificationMentions = homepageHtml.match(/google-site-verification/gi) || [];
const verificationMetaTags = [...homepageHtml.matchAll(/<meta\b[^>]*>/gi)]
  .filter(([tag]) => /\bname\s*=\s*["']google-site-verification["']/i.test(tag));
assert.equal(verificationMentions.length, verificationMetaTags.length, "Google verification token must appear in a well-formed meta tag");
assert.ok(verificationMetaTags.length >= 1, "Homepage must retain its Google Search Console verification meta tag");
const verificationTokens = [];
for (const [tag] of verificationMetaTags) {
  const nameAttributes = [...tag.matchAll(/\bname\s*=\s*(["'])(.*?)\1/gi)];
  const contentAttributes = [...tag.matchAll(/\bcontent\s*=\s*(["'])(.*?)\1/gi)];
  assert.equal(nameAttributes.length, 1, "Google verification meta tag must have exactly one quoted name attribute");
  assert.equal(nameAttributes[0][2].toLowerCase(), "google-site-verification", "Unexpected Google verification meta name");
  assert.equal(contentAttributes.length, 1, "Google verification meta tag must have exactly one quoted content attribute");
  const verificationToken = contentAttributes[0][2];
  assert.match(verificationToken, /^[A-Za-z0-9_-]{20,100}$/, "Google verification token must have a valid token format");
  assert.ok(!/(?:^|[_-])(?:example|placeholder|your|replace|insert|todo|changeme|fake|dummy|sample|test|demo|token|x{3,})(?:$|[_-])/i.test(verificationToken), "Google verification token must not be a placeholder");
  verificationTokens.push(verificationToken);
}
assert.equal(new Set(verificationTokens).size, verificationTokens.length, "Homepage must not repeat the same Google verification token");

const comparison = readFileSync(path.join(publicRoot, "index.html"), "utf8");
assert.ok(comparison.includes('id="comparison-app"') && comparison.includes('id="comparison-source"'), "Comparison app must retain the searchable source content as a no-JavaScript fallback");
assert.ok(comparison.includes('src="/assets/area-comparison.mjs"'), "Comparison page must load its local interaction module");
for (const control of ["comparison-region", "comparison-destination"]) {
  assert.ok(new RegExp(`<label\\b[^>]*for="${control}"`, "i").test(comparison), `Comparison select must have a label: ${control}`);
}
assert.equal((comparison.match(/class="comparison-view"/g) || []).length, 2, "Comparison app must provide comparison and practical view controls");
assert.ok(comparison.includes('id="ilmastodata"') && comparison.includes('id="vuokrausdata"'), "Climate and rent source sections must remain linkable");
assert.ok(!/10\s+Espanjan talvikohdetta/i.test(comparison), "Comparison title must not retain the outdated ten-destination claim");
assert.ok(!/Kymmenen kaupunkia|Kymmenen erilaista paikkaa/i.test(comparison), "Comparison introduction must not retain the outdated ten-destination claim");

const servicesPage = readFileSync(path.join(publicRoot, "palvelut-ja-linkit", "index.html"), "utf8");
for (const id of ["viranomaiset", "terveydenhuolto", "joukkoliikenne", "suomalaisyhteisot", "kaupunkipalvelut"]) {
  assert.ok(servicesPage.includes(`id="${id}"`), `Services directory is missing its section: ${id}`);
}
assert.ok(!/<meta\s+name="robots"\s+content="noindex/i.test(servicesPage), "The services directory must remain indexable");
assert.ok(servicesPage.includes(`<link rel="canonical" href="${canonicalOrigin}/palvelut-ja-linkit/">`), "Services directory must self-canonicalize");
assert.ok(servicesPage.includes("https://sede.carm.es/web/pagina?IDCONTENIDO=3749&amp;IDTIPO=240&amp;RASTRO=c%24m40293"), "Services directory must include the verified regional Murcia transport source");
const guidePage = readFileSync(path.join(publicRoot, "talvehtiminen-espanjassa", "index.html"), "utf8");
assert.ok(guidePage.includes('href="/palvelut-ja-linkit/"'), "The wintering guide must link to the services directory");
assert.ok(guidePage.includes('href="/kohteet/"'), "The wintering guide must link to the destination directory");
assert.ok(!guidePage.includes("https://www.renfe.com/es/en"), "The wintering guide should not duplicate the directory's long transport link list");
for (const destination of expectedDestinations) {
  assert.ok(comparison.includes(`id="${destination}"`), `Missing destination profile: ${destination}`);
}
const destinationCards = [...comparison.matchAll(/<article class="destination-card" id="([^"]+)">([\s\S]*?)<\/article>/g)];
assert.equal(destinationCards.length, expectedDestinations.length, "Each destination needs exactly one profile");
const expectedComparisonRegions = [
  ["costa-blanca", "Costa Blanca", "costa-blanca-heading", 8],
  ["costa-del-sol", "Costa del Sol", "costa-del-sol-heading", 2],
  ["costa-calida", "Costa Cálida", "costa-calida-heading", 6],
  ["costa-de-almeria", "Costa de Almería", "costa-almeria-heading", 4],
  ["other-spain", "Muut kohteet Espanjassa", "other-destinations-heading", 4],
];
assert.deepEqual(
  DESTINATION_REGIONS.map(({ id, name, headingId }) => [id, name, headingId, expectedComparisonRegions.find(([expectedId]) => expectedId === id)?.[3]]),
  expectedComparisonRegions,
  "The shared region model must retain the five canonical region IDs and expected destination counts",
);
const comparisonRegionSections = [...comparison.matchAll(/<section class="destination-region" aria-labelledby="([^"]+)">([\s\S]*?)<\/section>/g)];
assert.equal(comparisonRegionSections.length, DESTINATION_REGIONS.length, "The comparison tool must expose all five modeled regions");
const comparisonFilterDestinations = [];
const comparisonProfileIdsByRegion = new Map();
for (const [, headingId, sectionHtml] of comparisonRegionSections) {
  const region = DESTINATION_REGIONS.find(({ headingId: expectedHeadingId }) => expectedHeadingId === headingId);
  assert.ok(region, `Comparison section heading is missing from the shared region model: ${headingId}`);
  const headingName = sectionHtml.match(new RegExp(`<h2\\s+id="${headingId}"[^>]*>([^<]+)<\\/h2>`))?.[1];
  assert.equal(headingName, region.name, `Comparison section heading differs from the shared region model: ${headingId}`);
  assert.equal(comparisonRegionId(headingId), region.id, `Comparison selector must use the canonical region ID for ${region.name}`);
  const profileIds = [...sectionHtml.matchAll(/<article class="destination-card" id="([^"]+)">/g)].map(([, id]) => id);
  comparisonProfileIdsByRegion.set(region.id, profileIds);
  for (const id of profileIds) {
    const recordRegionId = DESTINATION_RECORDS_BY_ID.get(id)?.region.id;
    const regionId = recordRegionId || comparisonRegionId(headingId);
    assert.equal(regionId, region.id, `Comparison destination has a mismatched canonical region: ${id}`);
    comparisonFilterDestinations.push({ id, regionId });
  }
}
assert.equal(filterDestinations(comparisonFilterDestinations, "all").length, 24, "The all-regions comparison selector must expose all 24 destinations");
for (const [regionId, , , expectedCount] of expectedComparisonRegions) {
  const filtered = filterDestinations(comparisonFilterDestinations, regionId);
  assert.equal(filtered.length, expectedCount, `Comparison selector returned the wrong number of destinations for ${regionId}`);
  assert.deepEqual(filtered.map(({ id }) => id), comparisonProfileIdsByRegion.get(regionId), `Comparison selector membership differs from the homepage region for ${regionId}`);
}
const destinationNavGroups = [...comparison.matchAll(/<nav class="city-index" aria-label="([^"]+)">([\s\S]*?)<\/nav>/g)];
assert.equal(destinationNavGroups.length, expectedDestinationNavigationGroups.size, "Destination index must have one navigation group per region category");
const navigationProfileTargets = [];
for (const [label, expectedLinks] of expectedDestinationNavigationGroups) {
  const group = destinationNavGroups.find(([, groupLabel]) => groupLabel === label)?.[2] || "";
  assert.ok(group, `Missing destination navigation group: ${label}`);
  const targets = [...group.matchAll(/<a href="#([^"]+)">/g)].map(([, target]) => target);
  const profileTargets = targets.filter((target) => expectedDestinations.includes(target));
  assert.deepEqual(profileTargets, expectedLinks.filter((target) => expectedDestinations.includes(target)), `Wrong destination links or order in navigation group: ${label}`);
  const nonProfileTargets = targets.filter((target) => !expectedDestinations.includes(target));
  assert.deepEqual(nonProfileTargets, expectedLinks.filter((target) => !expectedDestinations.includes(target)), `Unexpected non-profile link in navigation group: ${label}`);
  navigationProfileTargets.push(...profileTargets);
}
assert.deepEqual(navigationProfileTargets, expectedDestinations, "All 24 destination profiles must be linked exactly once in category navigation order");
for (const [destination, source] of expectedCostaBlancaAdditionalProfileSources) {
  const card = destinationCards.find(([, id]) => id === destination)?.[2] || "";
  assert.ok(card.includes(source), `Costa Blanca profile has the wrong or missing Idealista report: ${destination}`);
}
const costaBlancaRegion = comparison.match(/<section class="destination-region" aria-labelledby="costa-blanca-heading">([\s\S]*?)<\/section>/)?.[1] || "";
const costaBlancaProfileIds = [...costaBlancaRegion.matchAll(/<article class="destination-card" id="([^"]+)">/g)].map(([, id]) => id);
assert.deepEqual(costaBlancaProfileIds, expectedCostaBlancaProfiles, "Costa Blanca must contain exactly the eight approved destination profiles in order");
const destinationImages = new Set();
const imageSourceRegistry = readFileSync(path.join(projectRoot, "IMAGE-SOURCES.md"), "utf8");
const foldText = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fi");
assert.equal(DESTINATION_SCHEMA_VERSION, 2, "Destination data schema version must be explicit");
assert.deepEqual(DESTINATION_CATEGORY_IDS, expectedDestinationCategoryIds, "Destination data must define every planned assessment category exactly once");
assert.deepEqual(Object.keys(DESTINATION_CATEGORY_LABELS), expectedDestinationCategoryIds, "Every category must have one reader-facing Finnish label");
assert.equal(DESTINATION_ASSESSMENT_METHOD.scale.length, 5, "Editorial assessment scale must explain all five levels");
assert.deepEqual(DESTINATION_ASSESSMENT_METHOD.scale.map(({ score }) => score), [1, 2, 3, 4, 5], "Assessment scale must be ordered from one to five");
assert.ok(DESTINATION_ASSESSMENT_METHOD.explanation && DESTINATION_ASSESSMENT_METHOD.limitation, "Assessment method must disclose its interpretation and limitations");
assert.ok(DESTINATION_ASSESSMENT_METHOD.sharedScope, "Shared assessment scope must be defined once in the destination model");
assert.deepEqual(Object.keys(DESTINATION_ASSESSMENT_METHOD.categoryMethods), DESTINATION_SCORE_CATEGORY_IDS, "Assessment method must define the seven published star categories in order");
assert.match(DESTINATION_ASSESSMENT_METHOD.explanation, /lähteiden tai mainintojen määrä ei vaikuta pisteisiin/i, "Assessment method must rule out source-count scoring");
assert.deepEqual(DESTINATION_RECORDS.map(({ id }) => id), expectedPilotIds, "The shared dataset should contain only the three approved pilot destinations");
assert.equal(DESTINATION_RECORDS_BY_ID.size, DESTINATION_RECORDS.length, "Pilot IDs must be unique");
assert.equal(new Set(DESTINATION_RECORDS.map(({ slug }) => slug)).size, DESTINATION_RECORDS.length, "Pilot slugs must be unique");
assert.deepEqual(DESTINATION_SCORE_CATEGORY_IDS, ["beaches-and-outdoors", "culture-and-sights", "events", "restaurants-and-shopping", "nightlife", "walkability", "public-transport"]);
assert.deepEqual(DESTINATION_SCORE_RECORDS.map(({ id }) => id), expectedDestinations, "Score model must contain the 24 current IDs in source order");
assert.equal(DESTINATION_SCORE_RECORDS_BY_ID.size, 24, "Score records must have unique destination IDs");
const expectedScoreMatrix = [
  [4, 4.5, 4.5, 4.5, 4, 4, 4.5], [4, 3, 4, 3.5, 3, 3, 3], [4, 4, 4, 4, 5, 3.5, 3], [4.5, 2.5, null, 3, 2, 2, 2.5],
  [4.5, 3, 3, 3, 2, 3.5, 2.5], [4.5, 4, 3.5, 4.5, 3, 3.5, 3], [4.5, 4, 3, 4, 3, 2.5, 2.5], [4.5, 3.5, 3.5, 4, 3, 3, 3],
  [4, 5, 4.5, 5, 4.5, 4.5, 5], [4, 4, 4, 4, 3, 4, 4], [3.5, 4.5, 3.5, 4, 3, 4, 4], [4, 2.5, 3, 3, 2, 4, 2.5],
  [4.5, 3.5, 3, 3, 2, 3, 2.5], [5, 2, null, 3, 2, 2, 2.5], [4, 3, null, 3.5, 2.5, 3.5, 2.5], [4.5, 4, 3.5, 3.5, 3, 3.5, 3],
  [4, 4.5, 4, 4, 4, 4, 4], [4, 3.5, 3.5, 3.5, 3, 3, 3], [3.5, 2, null, 3, 2, 2.5, 2], [4, 3.5, 3, 3, 2.5, 2.5, 2],
  [4.5, 5, 5, 5, 4.5, 4.5, 5], [3, 4.5, 4, 4.5, 4, 4.5, 4.5], [4.5, 5, 5, 4.5, 4, 5, 3.5], [3.5, 3.5, 3.5, 4, 3, 4, 3.5],
];
const expectedScoreRegions = [
  ...Array(8).fill("costa-blanca"), ...Array(2).fill("costa-del-sol"), ...Array(6).fill("costa-calida"),
  ...Array(4).fill("costa-de-almeria"), ...Array(4).fill("other-spain"),
];
for (let destinationIndex = 0; destinationIndex < DESTINATION_SCORE_RECORDS.length; destinationIndex += 1) {
  const scoreRecord = DESTINATION_SCORE_RECORDS[destinationIndex];
  assert.equal(scoreRecord.regionId, expectedScoreRegions[destinationIndex], `Score region changed for ${scoreRecord.id}`);
  assert.deepEqual(scoreRecord.assessments.map(({ categoryId }) => categoryId), DESTINATION_SCORE_CATEGORY_IDS, `Seven categories must remain ordered for ${scoreRecord.id}`);
  assert.deepEqual(scoreRecord.assessments.map(({ score }) => score), expectedScoreMatrix[destinationIndex], `Score differs from the approved comparison matrix for ${scoreRecord.id}`);
  for (const assessment of scoreRecord.assessments) {
    assert.ok(assessment.score === null || (Number.isFinite(assessment.score) && assessment.score >= 1 && assessment.score <= 5 && assessment.score * 2 % 1 === 0), `Score must be null or a half-step from 1 to 5: ${scoreRecord.id}/${assessment.categoryId}`);
    assert.equal(assessment.status, assessment.score === null ? "not-assessed" : "assessed", `Score status must match value for ${scoreRecord.id}/${assessment.categoryId}`);
    if (assessment.score === null) assert.equal(assessment.categoryId, "events", `Only events may be unassessed: ${scoreRecord.id}`);
  }
  if (scoreRecord.profilePublication.status === "ready") {
    assert.ok(scoreRecord.assessments.every((assessment) => assessment.score === null
      ? assessment.categoryId === "events" && assessment.publicDescription === null && assessment.scope === null && assessment.checkedOn === null
      : assessment.publicDescription && assessment.sources.length && assessment.scope && /^\d{4}-\d{2}-\d{2}$/.test(assessment.checkedOn)), `Published score copy needs unique text, sources, scope and date except an explicitly unassessed event: ${scoreRecord.id}`);
    for (const assessment of scoreRecord.assessments) for (const source of assessment.sources) assert.match(source, /^https:\/\//, `Rating source must be HTTPS: ${scoreRecord.id}/${assessment.categoryId}`);
  } else {
    assert.ok(scoreRecord.profilePublication.blockers.length > 0, `Unpublished profile needs recorded readiness gaps: ${scoreRecord.id}`);
    assert.ok(scoreRecord.assessments.every(({ publicDescription }) => publicDescription === null), `Unverified prose must not be exposed for ${scoreRecord.id}`);
  }
}
assert.deepEqual(DESTINATION_SCORE_RECORDS.filter(({ profilePublication }) => profilePublication.status === "ready").map(({ id }) => id).sort(), [...expectedPublishedProfileIds].sort(), "Only profiles that passed their content and source gate may be generated");
assert.deepEqual(DESTINATION_PROFILE_CONTENT_RECORDS.map(({ id }) => id), expectedNewProfileIds, "Editorial content must cover exactly the approved sourced profiles in source order");
assert.equal(DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID.size, expectedNewProfileIds.length, "New profile editorial IDs must be unique");
assert.equal(DESTINATION_PROFILE_CONTENT_SCHEMA_VERSION, 1, "New editorial profile content must have an explicit schema version");
for (const profile of DESTINATION_PROFILE_CONTENT_RECORDS) {
  assert.ok(profile.profilePage?.title && profile.profilePage.description && profile.profilePage.introduction, `New profile needs distinct page copy: ${profile.id}`);
  assert.ok(profile.fitGuidance?.maySuit && profile.fitGuidance.weigh, `New profile needs balanced reader guidance: ${profile.id}`);
  assert.ok(profile.seasonalHighlights.length >= 3, `New profile must include at least three source-backed place-specific highlights: ${profile.id}`);
  assert.ok(profile.claims.length >= 2, `New profile must document practical local facts: ${profile.id}`);
  for (const highlight of profile.seasonalHighlights) {
    assert.ok(["beaches-and-outdoors", "culture-and-sights", "events", "restaurants-and-shopping"].includes(highlight.categoryId), `Unknown highlight category: ${profile.id}/${highlight.title}`);
    assert.ok(highlight.title && highlight.text && highlight.period && /^\d{4}-\d{2}-\d{2}$/.test(highlight.checkedOn), `Highlight needs copy, time scope and review date: ${profile.id}`);
    assert.match(highlight.source, /^https:\/\//, `Highlight source must be HTTPS: ${profile.id}`);
    for (const source of highlight.additionalSources ?? []) {
      assert.ok(source.label && source.url, `Additional highlight source needs a label and URL: ${profile.id}/${highlight.title}`);
      assert.match(source.url, /^https:\/\//, `Additional highlight source must be HTTPS: ${profile.id}/${highlight.title}`);
    }
  }
  for (const claim of profile.claims) {
    assert.ok(claim.id && claim.categoryId && claim.statement && claim.geographicScope && /^\d{4}-\d{2}-\d{2}$/.test(claim.checkedOn), `Practical claim needs scope and review date: ${profile.id}`);
    assert.ok(claim.sources?.length, `Practical claim needs a verifiable source: ${profile.id}/${claim.id}`);
    for (const source of claim.sources) assert.match(source, /^https:\/\//, `Claim source must be HTTPS: ${profile.id}/${claim.id}`);
  }
}
assert.equal(DESTINATION_SCORE_RECORDS_BY_ID.get("orihuela-costa").assessments.find(({ categoryId }) => categoryId === "events").score, null, "Orihuela Costa events must remain unassessed");
const integerSample = renderRatingCard({ categoryId: "nightlife", score: 4, publicDescription: "Testikuvaus.", scope: "Testirajaus.", sources: ["https://example.com/source"], checkedOn: "2026-11-01" }, "Yöelämä");
assert.equal((integerSample.match(/destination-rating-star--/g) || []).length, 5, "Integer rating sample must render five star slots");
const halfSample = renderRatingCard({ categoryId: "walkability", score: 3.5, publicDescription: "Testikuvaus.", scope: "Testirajaus.", sources: ["https://example.com/source"], checkedOn: "2026-11-01" }, "Käveltävyys");
assert.equal((halfSample.match(/destination-rating-star--/g) || []).length, 5, "Half-star sample must render five star slots");
assert.equal((halfSample.match(/destination-rating-star--half/g) || []).length, 1, "Half-star sample must show exactly one half star");
assert.match(halfSample, /3,5 tähteä viidestä[\s\S]*3,5\/5/, "Half-star score must be localized and screen-reader readable");
const nullSample = renderRatingCard({ categoryId: "events", score: null }, "Tapahtumat");
assert.ok(nullSample.includes("Tapahtumia emme ole pisteyttäneet. Katso ohjelma omille matkapäivillesi."), "Null event rating must use the approved short reader-facing copy");
assert.doesNotMatch(nullSample, /destination-rating-star|0\/5|Miksi ei arvioitu|perustelu/i, "Null rating must not render stars, zero or internal explanation");
const sharedScopeSample = renderRatingCard({ categoryId: "walkability", score: 4, publicDescription: "Testikuvaus.", scope: DESTINATION_ASSESSMENT_METHOD.sharedScope, sources: ["https://example.com/source"], checkedOn: "2026-11-01" }, "Käveltävyys");
assert.ok(!sharedScopeSample.includes(DESTINATION_ASSESSMENT_METHOD.sharedScope), "Shared scope must be omitted from the individual category card");
assert.ok(sharedScopeSample.includes("https://example.com/source") && sharedScopeSample.includes("Tarkistettu "), "Deduplicating shared scope must preserve category sources and review dates");
const allowedCoverageStatuses = new Set(["proxy-data", "not-assessed", "qualitative-only", "sources-not-comparable", "rental-index-only"]);
for (const record of DESTINATION_RECORDS) {
  assert.equal(record.schemaVersion, DESTINATION_SCHEMA_VERSION, `Wrong schema version for ${record.id}`);
  assert.ok(expectedDestinations.includes(record.id), `Unknown pilot ID: ${record.id}`);
  assert.equal(record.slug, record.id, `Pilot slug should remain stable and match its current profile ID: ${record.id}`);
  assert.ok(record.name && record.region?.id && record.region?.name && record.placeType && record.summary && record.comparisonFallbackSummary && record.practicalSummary && record.comparisonFallbackPracticalSummary, `Pilot identity and editorial fields must be populated: ${record.id}`);
  assert.ok(record.profilePage?.title && record.profilePage.description && record.profilePage.introduction, `Pilot profile page needs a unique title, description and useful introduction: ${record.id}`);
  assert.deepEqual(Object.keys(record.coverage), expectedDestinationCategoryIds, `Coverage must explicitly represent all categories for ${record.id}`);
  assert.ok(Object.values(record.coverage).every((state) => allowedCoverageStatuses.has(state)), `Unknown coverage state for ${record.id}`);
  assert.ok(record.seasonalHighlights.length >= 3, `Each pilot must have at least three distinct sourced seasonal highlights: ${record.id}`);
  assert.ok(record.fitGuidance?.maySuit && record.fitGuidance?.weigh, `Profile needs balanced fit guidance: ${record.id}`);
  for (const highlight of record.seasonalHighlights) {
    assert.ok(highlight.categoryId && ["culture-and-sights", "events", "beaches-and-outdoors"].includes(highlight.categoryId), `Seasonal highlight needs a supported profile category: ${record.id}`);
    assert.ok(highlight.title && highlight.text && highlight.period && /^\d{4}-\d{2}-\d{2}$/.test(highlight.checkedOn), `Seasonal highlight needs a title, text, period and date: ${record.id}`);
    assert.match(highlight.source, /^https:\/\//, `Seasonal highlight needs an HTTPS primary source: ${record.id}`);
    for (const source of highlight.additionalSources ?? []) {
      assert.ok(source.label && source.url, `Additional seasonal source needs a label and URL: ${record.id}/${highlight.title}`);
      assert.match(source.url, /^https:\/\//, `Additional seasonal source needs an HTTPS URL: ${record.id}/${highlight.title}`);
    }
  }
  assert.ok(record.claims.length > 0, `Pilot needs documented category claims: ${record.id}`);
  for (const claim of record.claims) {
    assert.ok(expectedDestinationCategoryIds.includes(claim.categoryId), `Claim uses an unknown category: ${record.id}/${claim.id}`);
    assert.ok(claim.statement && claim.geographicScope && /^\d{4}-\d{2}-\d{2}$/.test(claim.checkedOn), `Claim needs text, geographic scope and review date: ${record.id}/${claim.id}`);
    if (claim.kind === "source-linked-description") assert.ok(claim.sources?.length > 0, `Sourced claim has no sources: ${record.id}/${claim.id}`);
    if (Object.hasOwn(claim, "sources")) assert.ok(Array.isArray(claim.sources) && claim.sources.length > 0, `Optional claim sources must be omitted rather than left empty: ${record.id}/${claim.id}`);
    for (const source of claim.sources || []) assert.match(source, /^https:\/\//, `Claim source must be an HTTPS URL: ${record.id}/${claim.id}`);
  }
  assert.ok(Number.isFinite(record.rentalIndex.value) && record.rentalIndex.period === "2026-09" && record.rentalIndex.unit === "€/m²/kk" && record.rentalIndex.sourceUrl.startsWith("https://www.idealista.com/"), `Rental index needs value, date, unit and source: ${record.id}`);
  assert.ok(record.rentalIndex.metric.includes("pyyntihintaindeksi") && record.rentalIndex.geographicCoverage, `Rental metric scope must be explicit: ${record.id}`);
  assert.ok(record.climate.station.id && record.climate.station.name && record.climate.station.period && record.climate.station.sourceUrl.startsWith("https://www.aemet.es/"), `Climate station metadata needs a period and source: ${record.id}`);
  assert.ok(["city", "airport", "regional"].includes(record.climate.station.role) && record.climate.station.geographicCoverage, `Climate station role and coverage must be explicit: ${record.id}`);
  assert.ok(Object.values(record.climate.january).every(Number.isFinite), `Climate observations must be numeric and source-backed: ${record.id}`);
  assert.ok(Number.isFinite(record.seaSurface.valueC) && record.seaSurface.period === "1991–2020" && record.seaSurface.sourceUrl.startsWith("https://comet.nefsc.noaa.gov/"), `Sea-surface record needs a period and source: ${record.id}`);
  assert.ok(Number.isFinite(record.seaSurface.gridCenter.latitude) && Number.isFinite(record.seaSurface.gridCenter.longitude), `Sea grid coordinates must be explicit: ${record.id}`);
  assert.ok(record.image.src && record.image.srcset && record.image.alt && record.image.width > 0 && record.image.height > 0, `Image metadata is incomplete: ${record.id}`);
  assert.ok(record.image.credit.author && record.image.credit.display && record.image.credit.sourceUrl && record.image.credit.license, `Image attribution and license notes are required: ${record.id}`);
  if (record.image.credit.licenseUrl) assert.match(record.image.credit.licenseUrl, /^https:\/\//, `Image license URL must be HTTPS: ${record.id}`);

  const profilePath = path.join(publicRoot, "kohteet", record.slug, "index.html");
  const profileHtml = readFileSync(profilePath, "utf8");
  const ratingSection = profileHtml.match(/<section class="destination-profile-section destination-assessment"[\s\S]*?<\/section>/)?.[0] || "";
  const methodDetails = ratingSection.match(/<details class="destination-method">[\s\S]*?<\/details>/)?.[0] || "";
  const ratingCards = [...ratingSection.matchAll(/<article class="destination-rating-card(?: [^"]*)?">[\s\S]*?<\/article>/g)].map(([html]) => html);
  const scoreRecord = DESTINATION_SCORE_RECORDS_BY_ID.get(record.id);
  const expectedRatingLabels = DESTINATION_SCORE_CATEGORY_IDS.map((id) => DESTINATION_CATEGORY_LABELS[id]);
  assert.ok(ratingSection, `Profile must show category comparison immediately after its hero: ${record.id}`);
  assert.equal(ratingSection.split(DESTINATION_ASSESSMENT_METHOD.sharedScope).length - 1, 1, `Shared assessment scope must appear exactly once per profile: ${record.id}`);
  assert.ok(methodDetails.includes(DESTINATION_ASSESSMENT_METHOD.sharedScope), `Shared assessment scope belongs in the common method disclosure: ${record.id}`);
  const ratingPositions = expectedRatingLabels.map((label) => ratingSection.indexOf(`<h3>${label}</h3>`));
  assert.ok(ratingPositions.every((position) => position >= 0), `Profile is missing one of the seven rating categories: ${record.id}`);
  assert.deepEqual(ratingPositions, [...ratingPositions].sort((a, b) => a - b), `Rating categories must follow the shared order: ${record.id}`);
  assert.equal((ratingSection.match(/class="destination-rating-card(?:\s|\")/g) || []).length, 7, `Profile must show exactly seven lightweight category cards: ${record.id}`);
  assert.ok(ratingSection.includes("Lähteet ja tarkistuspäivä"), `Rating sources and checked date must be disclosed: ${record.id}`);
  for (const assessment of scoreRecord.assessments) {
    const ratingCard = ratingCards.find((html) => html.includes(`<h3>${DESTINATION_CATEGORY_LABELS[assessment.categoryId]}</h3>`)) || "";
    assert.ok(ratingCard, `Each score category must have one corresponding card: ${record.id}/${assessment.categoryId}`);
    if (assessment.score === null) {
      assert.equal(assessment.categoryId, "events", `Only event ratings may be unassessed: ${record.id}`);
      assert.ok(ratingSection.includes("Tapahtumia emme ole pisteyttäneet. Katso ohjelma omille matkapäivillesi."), `Unassessed event must have its neutral status text: ${record.id}`);
      assert.equal(ratingSection.includes("0/5"), false, `Unassessed event must not render as zero: ${record.id}`);
    } else {
      assert.ok(ratingSection.includes(assessment.publicDescription), `Published profile is missing the approved traveler-facing copy: ${record.id}/${assessment.categoryId}`);
      assert.ok(ratingCard.includes("Tarkistettu "), `Category card must retain its checked date: ${record.id}/${assessment.categoryId}`);
      for (const source of assessment.sources) assert.ok(ratingCard.includes(`href="${source.replaceAll("&", "&amp;")}"`), `Category card must retain its own source link: ${record.id}/${assessment.categoryId}`);
      if (assessment.scope === DESTINATION_ASSESSMENT_METHOD.sharedScope) {
        assert.ok(!ratingCard.includes(DESTINATION_ASSESSMENT_METHOD.sharedScope), `Shared scope must not repeat inside each category card: ${record.id}/${assessment.categoryId}`);
      } else {
        assert.ok(ratingCard.includes(assessment.scope), `Category-specific scope must remain with its category source: ${record.id}/${assessment.categoryId}`);
      }
    }
  }
  assert.doesNotMatch(ratingSection, /rationale|Sisäinen peruste|Mitä ei arvioitu|Miksi ei arvioitu/i, `Internal scoring rationale must not be rendered: ${record.id}`);
  assert.equal((ratingSection.match(/destination-rating-star--half/g) || []).length, scoreRecord.assessments.filter(({ score }) => score % 1 === 0.5).length, `Half-stars must match the data model: ${record.id}`);
  assert.ok(!profileHtml.includes("Mitä kannattaa verrata?") && !profileHtml.includes("Mitä lähteistä dokumentoitu tarjonta kertoo?"), `Profile must not retain the generic V2 section headings: ${record.id}`);
  assert.ok(!profileHtml.includes("Lähteissä nimetyt muodot") && !profileHtml.includes("evidenceTypes"), `Profile must not describe source-count ratings: ${record.id}`);
  const booking = profileHtml.match(/<details class="booking-check"[\s\S]*?<\/details>/)?.[0] || "";
  assert.equal((booking.match(/<li>/g)||[]).length,3,`Three local booking checks: ${record.id}`);
  assert.ok(booking.includes('href="https://') && booking.includes('href="#majoitusalueet"'), `Missing booking references: ${record.id}`);
  assert.ok(profileHtml.includes('href="/toimitusperiaatteet/#arviointiperusteet"'),record.id);
  const profileOrder = ["destination-profile-hero", "-fit-title", 'id="ennen-varausta"', "destination-profile-context", 'id="majoitusalueet"', "destination-winter-highlights", "destination-assessment", "-daily-title", 'id="matkan-hinta"', `id="${record.id}-sources-title"`]
    .map((token) => profileHtml.indexOf(token));
  assert.ok(profileOrder.every((index) => index >= 0), `Profile must include each planned section: ${record.id}`);
  assert.deepEqual(profileOrder, [...profileOrder].sort((a, b) => a - b), `Profile sections must follow the requested reading order: ${record.id}`);
  assert.ok(profileHtml.includes("Kulttuuri ja nähtävyydet") && profileHtml.includes("Tapahtumat") && profileHtml.includes("Rannat ja ulkoilu"), `Profile highlights must be grouped by useful content category: ${record.id}`);

  const card = destinationCards.find(([, id]) => id === record.id)?.[2] || "";
  assert.ok(card, `Pilot must retain its static profile card: ${record.id}`);
  const htmlName = card.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1]?.replace(/<[^>]+>/g, "").replaceAll("&amp;", "&").trim();
  const htmlRegionAndType = card.match(/<span class="card-index">([^<]+)<\/span>/)?.[1] || "";
  const htmlDescription = card.match(/<p class="destination-fit">([\s\S]*?)<\/p>/)?.[1]?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const htmlPractical = card.match(/<div class="destination-columns">[\s\S]*?<h4>Arki ja liikkuminen<\/h4>\s*<p>([\s\S]*?)<\/p>/)?.[1]?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const imageTag = card.match(/<figure class="destination-photo">[\s\S]*?<img\b([^>]*)>/)?.[1] || "";
  const imageAttribute = (name) => imageTag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1] || "";
  const expectedRegion = [...expectedDestinationNavigationGroups].find(([, ids]) => ids.includes(record.id))?.[0];
  assert.equal(htmlName, record.name, `Pilot name differs from its static profile: ${record.id}`);
  assert.equal(record.region.name, expectedRegion, `Pilot region differs from the current profile grouping: ${record.id}`);
  assert.equal(foldText(htmlRegionAndType.split("·")[0].trim()), foldText(record.region.name), `Pilot region label differs from its static profile: ${record.id}`);
  assert.equal(foldText(htmlRegionAndType.split("·").slice(1).join("·").trim()), foldText(record.placeType), `Pilot place type differs from its static profile: ${record.id}`);
  assert.equal(htmlDescription, record.comparisonFallbackSummary, `Static fallback description differs from its dedicated data field: ${record.id}`);
  assert.equal(htmlPractical, record.comparisonFallbackPracticalSummary, `Static fallback practical description differs from its dedicated data field: ${record.id}`);
  assert.equal(imageAttribute("src"), record.image.src, `Pilot image source differs from its static profile: ${record.id}`);
  assert.equal(imageAttribute("srcset"), record.image.srcset, `Pilot image srcset differs from its static profile: ${record.id}`);
  assert.equal(imageAttribute("sizes"), record.image.sizes, `Pilot image sizes differs from its static profile: ${record.id}`);
  assert.equal(imageAttribute("alt"), record.image.alt, `Pilot image alt differs from its static profile: ${record.id}`);
  assert.equal(Number(imageAttribute("width")), record.image.width, `Pilot image width differs from its static profile: ${record.id}`);
  assert.equal(Number(imageAttribute("height")), record.image.height, `Pilot image height differs from its static profile: ${record.id}`);
  const pilotFigure = card.match(/<figure class="destination-photo">([\s\S]*?)<\/figure>/)?.[1] || "";
  assert.ok(pilotFigure.includes(`href="${record.image.credit.sourceUrl}"`) && pilotFigure.includes(record.image.credit.display), `Pilot image credit differs from its static profile: ${record.id}`);
  assert.ok(imageSourceRegistry.includes(`public/assets/${path.basename(record.image.src)}`) && imageSourceRegistry.includes(record.image.credit.sourceUrl), `Pilot image source is missing from IMAGE-SOURCES.md: ${record.id}`);

  const merged = applyDestinationRecord({ id: record.id, name: "legacy", regionId: "legacy", regionName: "legacy", description: "legacy", practical: "legacy" }, record);
  assert.deepEqual(
    [merged.name, merged.regionId, merged.regionName, merged.description, merged.practical, merged.image, merged.srcset, merged.sizes, merged.alt, merged.imageWidth, merged.imageHeight],
    [record.name, record.region.id, record.region.name, record.summary, record.practicalSummary, record.image.src, record.image.srcset, record.image.sizes, record.image.alt, record.image.width, record.image.height],
    `Comparison adapter must resolve the pilot presentation from the shared data record: ${record.id}`,
  );
  assert.deepEqual([merged.rent.value, merged.rent.label, merged.rent.url], [record.rentalIndex.value, record.rentalIndex.value.toLocaleString("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 }), record.rentalIndex.sourceUrl], `Comparison adapter must use the shared rent record: ${record.id}`);
  assert.deepEqual([merged.climate.stationId, merged.climate.role, merged.climate.period, merged.climate.high, merged.climate.low, merged.climate.sourceUrl], [record.climate.station.id, record.climate.station.role, record.climate.station.period, record.climate.january.dayHighMeanC, record.climate.january.nightLowMeanC, record.climate.station.sourceUrl], `Comparison adapter must use the shared climate record: ${record.id}`);
  assert.deepEqual([merged.sea.value, merged.sea.place, merged.sea.latitude, merged.sea.longitude], [record.seaSurface.valueC, record.seaSurface.place, record.seaSurface.gridCenter.latitude, record.seaSurface.gridCenter.longitude], `Comparison adapter must use the shared sea-surface record: ${record.id}`);
}
for (const [, destination, card] of destinationCards) {
  assert.ok(expectedDestinations.includes(destination), `Unexpected destination profile: ${destination}`);
  const figure = card.match(/<figure class="destination-photo">([\s\S]*?)<\/figure>/)?.[1];
  assert.ok(figure, `Destination needs its own photo: ${destination}`);
  const img = figure.match(/<img\b([^>]*)>/i)?.[1] || "";
  const src = img.match(/\bsrc="([^"]+)"/i)?.[1];
  const alt = img.match(/\balt="([^"]+)"/i)?.[1]?.trim();
  assert.ok(src, `Destination photo has no src: ${destination}`);
  assert.ok(!destinationImages.has(src), `Destination photo is reused in another card: ${destination}`);
  destinationImages.add(src);
  const altName = destinationAltNames.get(destination) || destination.replaceAll("-", " ");
  assert.ok(alt && foldText(alt).includes(foldText(altName)), `Alt text must identify ${destination}: ${alt}`);
  assert.ok(/<figcaption>[\s\S]*?href="https:\/\//i.test(figure), `Destination photo needs a linked source credit: ${destination}`);
  const imageFile = path.basename(new URL(src, `https://local.test${routeFor(path.join(publicRoot, "aluevertailu", "index.html"))}`).pathname);
  assert.ok(imageSourceRegistry.includes(`public/assets/${imageFile}`), `Destination photo is missing from IMAGE-SOURCES.md: ${destination}`);
  const expectedSource = expectedNewPhotoSources.get(destination);
  if (expectedSource) assert.ok(figure.includes(expectedSource), `Destination photo has the wrong source URL: ${destination}`);
  const originalImageUrl = expectedOriginalImageUrls.get(destination);
  if (originalImageUrl) assert.ok(imageSourceRegistry.includes(originalImageUrl), `Destination photo registry is missing its original image URL: ${destination}`);
  if (expectedNewPhotoSources.has(destination)) {
    const [imageBase, imageHeight] = expectedDestinationPhotoFiles.get(destination) || [destination, 933];
    assert.ok(img.includes(`width="1400" height="${imageHeight}"`), `Destination photo must declare its 1400px output dimensions: ${destination}`);
    assert.ok(img.includes(`srcset="/assets/${imageBase}-700.jpg 700w, /assets/${imageBase}.jpg 1400w"`), `Destination photo must include its responsive 700px variant: ${destination}`);
  }
  assert.ok(/<details class="destination-details">[\s\S]*?<summary\b/.test(card), `Destination profile should keep its longer guidance accessible but collapsed: ${destination}`);
}
assert.equal(destinationImages.size, expectedDestinations.length, "All 24 destination profiles must have a unique photo");
const destinationOptions = destinationCards.map(([, id, card]) => ({
  id,
  regionId: [...expectedDestinationNavigationGroups].find(([, ids]) => ids.includes(id))?.[0],
  name: card.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1]?.replace(/<[^>]+>/g, "").replaceAll("&amp;", "&").trim() || id,
}));
const fiCollator = new Intl.Collator("fi", { sensitivity: "base" });
const expectedAlphabeticalNames = destinationOptions.map(({ name }) => name).sort((a, b) => fiCollator.compare(a, b));
assert.deepEqual(sortDestinationOptions(destinationOptions, "all").map(({ name }) => name), expectedAlphabeticalNames, "All-area selector options must be alphabetized by their visible Finnish names");
assert.equal(destinationOptions.length, 24, "All 24 destinations must remain available in the selector");
assert.ok(destinationOptions.some(({ id }) => id === "torrevieja"), "Torrevieja must remain available as the default selection");
for (const region of new Set(destinationOptions.map(({ regionId }) => regionId))) {
  const regionalOptions = destinationOptions.filter((destination) => destination.regionId === region);
  assert.deepEqual(sortDestinationOptions(regionalOptions, region).map(({ id }) => id), regionalOptions.map(({ id }) => id), `A regional selector must retain its existing order: ${region}`);
}

const sampleQuote = { rent: "850,50", utilities: "100", internet: "30", cleaning: "120", fees: "180", deposit: "850" };
const rentalCosts = quote(sampleQuote, 6);
assert.equal(rentalCosts.total, 618300);
assert.equal(rentalCosts.upfront, 213050);
const byRain = seaResults(seaCatalog, { ...filters, order: "rain" }).matches;
assert.ok(byRain.every((r, i) => !i || byRain[i - 1].rain <= r.rain));
for (const row of seaCatalog) assert.ok(existsSync(path.join(publicRoot, row.thumbnail)), row.thumbnail);
assert.equal(rentalCosts.withDeposit, 703300);
assert.equal(quote({ ...sampleQuote, deposit: "0" }, 6).total, rentalCosts.total);
assert.ok(validTransfer(rentalCosts.transfer));
assert.ok(!validTransfer({ ...rentalCosts.transfer, rent: -1 }));
assert.equal(rentalCosts.transfer.deposit,85000);
assert.ok(!validTransfer({...rentalCosts.transfer,deposit:-1}));
for (let months=1; months<=6; months++) {
  for (const contingencyPercent of [0,10,50]) {
    const totals = calculateBudget({months,monthly:{rent:850,other:630},oneOff:{travel:760},contingencyPercent});
    const plan = planRent(totals,850,850,1800);
    assert.equal(plan.upfront,3090);
    assert.equal(plan.extra,months*(100+contingencyPercent));
    const cost = rent => ((630+rent)*months+760)*(1+contingencyPercent/100);
    assert.ok(cost(plan.ceiling)<=1800*months+1e-8);
    assert.ok(cost(plan.ceiling+0.01)>1800*months);
  }
}
assert.equal(planRent(calculateBudget({months:1,monthly:{food:201}}),0,0,200).ceiling,-1);
assert.equal(quote({}, 1), null);
assert.deepEqual(quote({ ...sampleQuote, fees: "" }, 3).missing, ["fees"]);
assert.equal(quote({ ...sampleQuote, fees: "0" }, 3).once, 12000);
for (const rent of ["-1", "3,234", "1e2", "1000001", "abc"]) {
  assert.deepEqual(quote({ ...sampleQuote, rent }, 1).invalid, ["rent"]);
}
assert.throws(() => quote(sampleQuote, 7), RangeError);
const rentalPage = readFileSync(path.join(publicRoot, "vuokraus", "index.html"), "utf8");
assert.ok(rentalPage.includes('id="rental-index-table"') && rentalPage.includes('id="rental-region-filter"'), "Rental page must contain its static destination index table and region filter");
assert.ok(rentalPage.includes('src="/assets/rental-index.mjs"'), "Rental page must load its small local region-filter module");
assert.ok(rentalPage.includes('href="/#vuokrausdata"'), "Rental page must link directly to the destination rent-index section on the homepage");
assert.match(rentalPage, /Idealistan vuokrailmoitusindeksi[\s\S]{0,180}alustavaan alueiden väliseen vertailuun/i, "Rental page must explain the indicative use of the rent index");
assert.match(rentalPage, /indeksit perustuvat syyskuun 2026 vuokrapyyntöihin[\s\S]{0,110}kalustetuista talviasunnoista ei ole vertailukelpoisia hintatietoja/i, "Rental page must distinguish asking-price indices from seasonal rent");
assert.match(rentalPage, /kalustetuista talviasunnoista ei ole vertailukelpoisia hintatietoja 1–6 kuukauden ajalle/i, "Seasonal-rental data limitations must be clear");
assert.match(rentalPage, /niistä ei näe, paljonko vuokralaiset lopulta maksoivat/i, "Rental page must disclaim actual winter-rent pricing");
assert.ok(rentalPage.includes('href="/budjetti/"') && rentalPage.includes('href="/#comparison-app"'), "Rental page must link to budget and the homepage comparison");

const climateBlocks = [...comparison.matchAll(/<details class="climate-station">([\s\S]*?)<\/details>/g)];
assert.equal(climateBlocks.length, expectedStations.length, "Expected one climate table per verified station");
for (let index = 0; index < climateBlocks.length; index += 1) {
  const block = climateBlocks[index][1];
  assert.ok(block.includes(`asema ${expectedStations[index]}`), `Unexpected climate station order or ID: ${expectedStations[index]}`);
  assert.ok(/https:\/\/www\.aemet\.es\//i.test(block), `Climate table lacks official AEMET source: ${expectedStations[index]}`);
  const tableBody = block.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || "";
  assert.ok(tableBody, `Climate table has no tbody: ${expectedStations[index]}`);
  const rows = [...tableBody.matchAll(/<tr>([\s\S]*?)<\/tr>/g)];
  assert.equal(rows.length, 12, `Climate station ${expectedStations[index]} must have 12 monthly rows`);
  assert.deepEqual(rows.map(([, row]) => row.match(/<th>([^<]+)<\/th>/)?.[1]), ["Tammi", "Helmi", "Maalis", "Huhti", "Touko", "Kesä", "Heinä", "Elo", "Syys", "Loka", "Marras", "Joulu"], `AEMET rows must run from January to December: ${expectedStations[index]}`);
  for (const [, row] of rows) {
    assert.equal((row.match(/<th\b/gi) || []).length, 1, `Climate month row should have one row heading: ${expectedStations[index]}`);
    assert.equal((row.match(/<td\b/gi) || []).length, 5, `Climate month row should contain T, TM, Tm, R and I: ${expectedStations[index]}`);
  }
}
const cadizBlock = climateBlocks.find(([, block]) => block.includes("asema 5973"))?.[1] || "";
assert.equal((cadizBlock.match(/<td>–<\/td>/g) || []).length, 2, "Cádiz missing sunshine values must remain missing, not be treated as zero");

const comparisonUi = comparison.slice(comparison.indexOf('<section id="comparison-app"'), comparison.indexOf('<details id="comparison-source"'));
const monthOptions = comparisonUi.match(/<select id="comparison-month" disabled>([\s\S]*?)<\/select>/)?.[1] || "";
assert.match(comparisonUi, /<label for="comparison-month">Matkakuukausi<\/label>/);
assert.match(comparisonUi, /id="selected-destination-link"[^>]+href="\/kohteet\/torrevieja\/"/, "The initial destination link must open the full Torrevieja profile");
for (const id of expectedDestinations) {
  const slug = DESTINATION_RECORDS_BY_ID.get(id)?.slug || id;
  const profile = readFileSync(path.join(publicRoot, "kohteet", slug, "index.html"), "utf8");
  assert.ok(profile.includes(`href="/?kohteet=${encodeURIComponent(id)}#comparison-app">Vertaa tätä kohdetta`), `The profile must open the comparison with its own destination: ${id}`);
}
assert.deepEqual([...monthOptions.matchAll(/<option value="(\d+)">([^<]+)<\/option>/g)].map(([, number, name]) => [Number(number), name]), [
  [1, "Tammikuu"], [2, "Helmikuu"], [3, "Maaliskuu"], [4, "Huhtikuu"], [5, "Toukokuu"], [6, "Kesäkuu"],
  [7, "Heinäkuu"], [8, "Elokuu"], [9, "Syyskuu"], [10, "Lokakuu"], [11, "Marraskuu"], [12, "Joulukuu"],
], "Month selector must include all months in order");
const november = new Date(2026, 10, 29);
assert.equal(comparisonMonth("", november), 11);
assert.equal(comparisonMonth("?kuukausi=7&utm_source=opas", november), 7);
for (const invalidMonth of ["0", "13", "1e1", "heinäkuu"]) assert.equal(comparisonMonth("?kuukausi=" + invalidMonth, november), 11);
const defaultComparison = ["torrevieja", "malaga", "aguilas"];
assert.deepEqual(comparisonDestinationIds("?kuukausi=7", DESTINATION_STATIONS), defaultComparison, "Month-only links must keep the default comparison");
assert.deepEqual(comparisonDestinationIds("?kohteet=", DESTINATION_STATIONS), [], "An explicitly empty comparison must stay empty");
assert.deepEqual(comparisonDestinationIds("?kohteet=tuntematon", DESTINATION_STATIONS), defaultComparison, "An invalid comparison must load the default destinations");
assert.deepEqual(
  comparisonDestinationIds("?kohteet=valencia%2Cvalencia%2Ctuntematon%2Calicante%2Cmalaga%2Ctorrevieja%2Cfuengirola", DESTINATION_STATIONS),
  ["valencia", "alicante", "malaga", "torrevieja"],
  "Shared comparisons must keep the first four distinct, valid destinations in order",
);
for (const [guidePath, expectedPresets] of [
  ["artikkelit/milloin-espanjaan", [
    [2, ["alicante", "malaga"]],
    [5, ["alicante", "malaga", "valencia"]],
    [6, ["alicante", "guardamar-del-segura", "fuengirola"]],
    [8, ["valencia", "calp", "fuengirola"]],
    [9, ["torrevieja", "guardamar-del-segura", "fuengirola"]],
    [11, ["alicante", "malaga", "torrevieja"]],
  ]],
  ["espanja-ilman-autoa", [[5, ["alicante", "malaga", "valencia"]]]],
  ["artikkelit/costa-blanca", [
    [5, ["alicante", "torrevieja", "benidorm", "guardamar-del-segura"]],
    [9, ["torrevieja", "alicante", "guardamar-del-segura", "benidorm"]],
  ]],
  ["artikkelit/alicante-ilman-autoa", [[5, ["alicante", "torrevieja", "valencia"]]]],
  ["artikkelit/torrevieja-majoitusalueet", [[9, ["torrevieja", "alicante", "guardamar-del-segura"]]]],
  ["artikkelit/espanja-tammikuussa", [[1,["alicante","cadiz"]],[1,["fuengirola","alicante"]],[1,["valencia","malaga"]],[1, ["alicante", "almeria", "malaga", "cadiz"]]]],
  ["artikkelit/espanja-helmikuussa", [[2,["murcia","fuengirola"]],[2,["fuengirola","valencia"]],[2,["fuengirola","valencia"]],[2, ["fuengirola", "alicante", "cartagena", "valencia"]]]],
  ["artikkelit/espanja-maaliskuussa", [[3,["murcia","malaga"]],[3,["alicante","malaga"]],[3,["valencia","alicante"]],[3, ["murcia", "huelva", "malaga", "valencia"]]]],
  ["artikkelit/espanja-huhtikuussa", [[4,["almeria","cadiz"]],[4,["cadiz","alicante"]],[4,["malaga","fuengirola"]],[4, ["malaga", "alicante", "torrevieja", "almeria"]]]],
  ["artikkelit/espanja-toukokuussa", [[5,["murcia","valencia"]],[5,["torrevieja","fuengirola"]],[5,["alicante","benidorm"]],[5,["alicante","torrevieja","malaga","valencia"]]]],
  ["artikkelit/espanja-kesakuussa", [[6,["cadiz","murcia"]],[6,["alicante","malaga"]],[6,["torrevieja","valencia"]],[6,["alicante","torrevieja","malaga","valencia"]]]],
  ["artikkelit/espanja-syyskuussa", [[9,["almeria","cadiz"]],[9,["alicante","fuengirola"]],[9,["valencia","torrevieja"]],[9,["alicante","torrevieja","malaga","valencia"]]]],
]) {
  const guide = readFileSync(path.join(publicRoot, guidePath, "index.html"), "utf8");
  const links = [...guide.matchAll(/href="(\/\?[^"]*kohteet=[^"]*)"/g)];
  if(guidePath.startsWith("artikkelit/espanja-") && guidePath.endsWith("kuussa")){
    const m=expectedPresets[0][0];
    const ids={1:["alicante","benidorm"],2:["cartagena","la-manga-del-mar-menor"],3:["cartagena","la-manga-del-mar-menor"],4:["cadiz","aguilas"],5:["alicante","aguilas"],6:["alicante","benidorm"],9:["alicante","benidorm"]};
    expectedPresets.unshift([m,ids[m]]);
    assert.ok(guide.includes('data-pick-month="'+m+'"'));
  }
  assert.equal(links.length, expectedPresets.length, `Unexpected number of comparison presets: ${guidePath}`);
  for (const [index, [, href]] of links.entries()) {
    assert.ok(href.includes("&amp;kohteet="), `Escape the guide link's query separator: ${guidePath}`);
    const preset = new URL(href.replaceAll("&amp;", "&"), canonicalOrigin);
    const [expectedMonth, expectedIds] = expectedPresets[index];
    assert.equal(preset.pathname, "/");
    assert.equal(preset.hash, "#comparison-results");
    assert.equal(comparisonMonth(preset.search, november), expectedMonth, `Guide preset month: ${guidePath}`);
    assert.deepEqual(comparisonDestinationIds(preset.search, DESTINATION_STATIONS), expectedIds, `Guide preset destinations: ${guidePath}`);
  }
}
assert.doesNotMatch(comparisonUi, /Ei nimettyä asemaa|Ei aineistossa/, "Interactive climate summary must not contain missing-data placeholder copy");
assert.ok(comparisonUi.includes("Päivän ylin keskimäärin") && comparisonUi.includes("Yön alin keskimäärin"), "Interactive climate summary must distinguish average daily maximum and minimum");
assert.ok(comparisonUi.includes("NOAA/OISST-aineiston 1991–2020") && comparisonUi.includes("0,25° meriruudussa"), "Climate comparison must disclose the historical sea-surface source and grid resolution");
assert.ok(!/Meriveden lämpötilaa ei ole nykyisessä lähdeaineistossa/.test(comparisonUi), "Comparison note must not claim sea-temperature data is absent");

assert.deepEqual([...DESTINATION_STATIONS.keys()], expectedDestinations, "Every destination must have one climate-station assignment in profile order");
assert.deepEqual([...DESTINATION_SEA_TEMPERATURES.keys()], expectedDestinations, "Every destination must have one NOAA sea-cell value in profile order");
assert.deepEqual([...DESTINATION_STATIONS].map(([id, station]) => [id, station.stationId, station.role]), [...expectedClimateAssignments].map(([id, [stationId, role]]) => [id, stationId, role]), "Climate station assignments must remain explicit and reviewable");
assert.deepEqual([...DESTINATION_SEA_TEMPERATURES].map(([id, sea]) => [id, sea.value, sea.latitude, sea.longitude]), [...expectedSeaCells].map(([id, [value, latitude, longitude]]) => [id, value, latitude, longitude]), "NOAA values and grid centers must match the verified destination mapping");
assert.deepEqual(noaaOisstGridIndices(38.375, -0.375), { latitude: 513, longitude: 1438 }, "NOAA grid indexing must select the intended Alicante sea cell");

const stationRows = new Map();
for (const [, block] of climateBlocks) {
  const summary = block.match(/<summary>([\s\S]*?)<\/summary>/)?.[1] || "";
  const stationId = summary.match(/asema\s+([\dA-Z]+)/i)?.[1];
  const period = summary.match(/\b(\d{4}–\d{4})\b/)?.[1];
  const january = block.match(/<tr><th>Tammi<\/th>((?:<td>[^<]*<\/td>){5})<\/tr>/i)?.[1] || "";
  const values = [...january.matchAll(/<td>([^<]*)<\/td>/g)].map(([, value]) => Number(value.replace(",", ".")));
  const monthly = [...block.matchAll(/<tr><th>[^<]+<\/th>((?:<td>[^<]+<\/td>){5})<\/tr>/g)].map(([, cells]) =>
    [...cells.matchAll(/<td>([^<]+)<\/td>/g)].map(([, value]) => value === "–" ? null : Number(value.replace(",", "."))),
  );
  assert.ok(stationId && period, "Each station table must expose its station ID and comparison period");
  assert.equal(values.length, 5, `Station ${stationId} must have complete January T/TM/Tm/R/I values`);
  stationRows.set(stationId, {
    name: summary.replace(/\s*·\s*asema\s+[\dA-Z]+.*$/i, ""),
    period,
    mean: values[0],
    high: values[1],
    low: values[2],
    precipitation: values[3],
    sunshine: values[4],
    monthly,
    sourceUrl: (block.match(/<a href="(https:\/\/www\.aemet\.es\/[^\"]+)"/)?.[1] || "").replaceAll("&amp;", "&"),
  });
}
for (const [slug, month] of [["espanja-toukokuussa", 5], ["espanja-kesakuussa", 6], ["espanja-syyskuussa", 9]]) {
  const html = readFileSync(path.join(publicRoot, "artikkelit", slug, "index.html"), "utf8");
  const table = html.match(/<table class="travel-month-table">([\s\S]*?)<\/table>/)?.[1] || "";
  const rows = [...table.matchAll(/<tr><th scope="row"><a href="\/kohteet\/([^/]+)\/">[^<]+<\/a><\/th><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)];
  assert.deepEqual(rows.map(([, id]) => id), ["alicante", "torrevieja", "malaga", "valencia"], `Seasonal guide must compare the same four places: ${slug}`);
  for (const [, id, temperatures, rain, sea] of rows) {
    const [stationId] = expectedClimateAssignments.get(id);
    const station = stationRows.get(stationId);
    const [, dayHigh, nightLow, precipitation] = station.monthly[month - 1];
    const sourceSea = seaTemperatureForMonth(DESTINATION_SEA_TEMPERATURES.get(id), month);
    assert.deepEqual(temperatures.split(" / ").map((value) => Number(value.replace(",", "."))), [dayHigh, nightLow], `Seasonal air temperatures: ${slug}/${id}`);
    assert.equal(Number(rain), precipitation, `Seasonal precipitation: ${slug}/${id}`);
    assert.equal(Number(sea), Math.round(sourceSea), `Seasonal sea temperature: ${slug}/${id}`);
    assert.ok(html.includes(station.sourceUrl.replaceAll("&", "&amp;")) && html.includes(station.period), `Seasonal guide must disclose its original source and period: ${slug}/${id}`);
  }
}
for (const [destination, [stationId, role]] of expectedClimateAssignments) {
  const station = stationRows.get(stationId);
  assert.ok(station, `Destination ${destination} maps to a missing AEMET station ${stationId}`);
  assert.ok(["city", "airport", "regional"].includes(role), `Unknown station role for ${destination}`);
  assert.ok(Number.isFinite(station.high) && Number.isFinite(station.low), `Destination ${destination} must receive numeric January TM/Tm values`);
  assert.ok(station.period && station.sourceUrl, `Destination ${destination} must retain the AEMET station period and source`);
  const html = generatedDestinationOutputs.get(path.join(publicRoot, "kohteet", destination, "index.html"));
  const comparisonCard = html?.match(/<article id="kuukausivertailu"[\s\S]*?<\/article>/)?.[0] || "";
  assert.ok(comparisonCard && html.includes('href="#kuukausivertailu"'), `Profile must link to its month comparison: ${destination}`);
  assert.ok(html.includes('src="/assets/destination-month-comparison.mjs"') && html.includes('href="/assets/destination-month-comparison.css"'), `Profile must load the month comparison assets: ${destination}`);
  assert.ok(comparisonCard.includes(`>AEMETin asema ${stationId}</a>`) && comparisonCard.includes(station.name) && comparisonCard.includes(station.period), `Profile comparator must identify its source station and period: ${destination}`);
  const pickers = [...comparisonCard.matchAll(/<select data-month-picker disabled>([\s\S]*?)<\/select>/g)].map(([, options]) => options);
  assert.equal(pickers.length, 2, `Profile comparator must have two selectors: ${destination}`);
  const defaults = ["torrevieja", "malaga", "fuengirola", "valencia", "alicante"].includes(destination) ? [6, 9] : [1, 2];
  assert.deepEqual(pickers.map((options) => Number(options.match(/<option value="(\d+)" selected>/)?.[1])), defaults, `Profile comparator must show relevant months before JavaScript runs: ${destination}`);
  for (const options of pickers) {
    assert.deepEqual([...options.matchAll(/<option value="(\d+)"/g)].map(([, value]) => Number(value)), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  }
  const readValues = (cells) => [...cells.matchAll(/<td(?: [^>]*)?>([^<]+)<\/td>/g)].map(([, value]) =>
    value === "—" ? null : Number(value.split(" ")[0].replace(",", ".")),
  );
  const yearRows = [...comparisonCard.matchAll(/<tr data-climate-month="(\d+)">([\s\S]*?)<\/tr>/g)];
  assert.deepEqual(yearRows.map(([, month]) => Number(month)), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const sea = DESTINATION_SEA_TEMPERATURES.get(destination);
  const annualValues = yearRows.map(([, month, cells]) => {
    const values = readValues(cells);
    assert.deepEqual(values, [...station.monthly[Number(month) - 1], Math.round(seaTemperatureForMonth(sea, Number(month)))], `Profile values must match its mapped AEMET station and NOAA/OISST cell: ${destination}/${month}`);
    return values;
  });
  const defaultRows = [...comparisonCard.matchAll(/<tr data-compared-metric="([^"]+)">([\s\S]*?)<\/tr>/g)];
  assert.deepEqual(defaultRows.map(([, field]) => field), ["high", "low", "rain", "sea"]);
  assert.deepEqual(defaultRows.map(([, , cells]) => readValues(cells)), [1, 2, 3, 5].map((column) => defaults.map(month => annualValues[month - 1][column])), `Default comparison must show the correct initial months cells: ${destination}`);
}
assert.doesNotMatch(comparison, /destination-month-comparison\.(?:mjs|css)/, "The homepage must not load profile comparison assets");
assert.doesNotMatch(destinationDirectoryHtml, /destination-month-comparison\.(?:mjs|css)/, "The destination directory must not load profile comparison assets");
for (const record of DESTINATION_RECORDS) {
  const station = stationRows.get(record.climate.station.id);
  assert.ok(station, "Pilot AEMET station is absent from the static climate tables");
  assert.deepEqual(
    [station.name, station.period, station.mean, station.high, station.low, station.precipitation, station.sunshine, station.sourceUrl],
    [record.climate.station.name, record.climate.station.period, record.climate.january.meanC, record.climate.january.dayHighMeanC, record.climate.january.nightLowMeanC, record.climate.january.precipitationMm, record.climate.january.sunshineHours, record.climate.station.sourceUrl],
    "Pilot dataset climate metadata and January observations must match the pre-migration source table",
  );
  assert.equal(record.seaSurface.valueC, expectedSeaCells.get(record.id)[0], "Pilot NOAA value must match the verified calendar January observation");
  assert.deepEqual([record.seaSurface.gridCenter.latitude, record.seaSurface.gridCenter.longitude], expectedSeaCells.get(record.id).slice(1), "Pilot NOAA grid changed from the pre-migration comparison baseline");
}
for (const [destination, [value, latitude, longitude]] of expectedSeaCells) {
  const sea = DESTINATION_SEA_TEMPERATURES.get(destination);
  assert.ok(Number.isInteger(value) && value >= 0 && value <= 40, `Unexpected rounded sea temperature for ${destination}`);
  assert.ok(Number.isInteger((latitude + 89.875) / 0.25), `Latitude is not a NOAA OISST grid center for ${destination}`);
  const eastLongitude = longitude < 0 ? longitude + 360 : longitude;
  assert.ok(Number.isInteger((eastLongitude - 0.125) / 0.25), `Longitude is not a NOAA OISST grid center for ${destination}`);
  assert.equal(Math.round(seaTemperatureForMonth(sea, 1)), value, `NOAA January must match the verified observation: ${destination}`);
  for (let month = 1; month <= 12; month += 1) {
    const temperature = seaTemperatureForMonth(sea, month);
    assert.ok(Number.isFinite(temperature) && temperature > 0 && temperature < 35, `Missing or invalid NOAA value: ${destination}/${month}`);
    const indices = noaaOisstGridIndices(latitude, longitude);
    const slice = `[${month - 1}][${indices.latitude}][${indices.longitude}]`;
    const queryUrl = new URL(noaaOisstCellUrl(latitude, longitude, month));
    assert.equal(queryUrl.origin + queryUrl.pathname, "https://comet.nefsc.noaa.gov/erddap/griddap/noaa_psl_55a2_880b_1f29.htmlTable");
    assert.equal(decodeURIComponent(queryUrl.search.slice(1)), `sst${slice},valid_yr_count${slice}`, `NOAA source must link to the correct month and grid cell: ${destination}/${month}`);
  }
}
// Reference values from the PSL January, July and December slices of the Torrevieja grid cell.
assert.deepEqual([1, 7, 12].map((month) => seaTemperatureForMonth(DESTINATION_SEA_TEMPERATURES.get("torrevieja"), month)), [14.855193, 24.616373, 16.289698]);
assert.equal(seaTemperatureForMonth(null, 1), null);
const sourceRegistry = readFileSync(path.join(projectRoot, "SOURCES.md"), "utf8");
assert.ok(sourceRegistry.includes("## Meriveden pintalämpötila — NOAA OISST"), "SOURCES.md must document the NOAA sea-surface dataset and method");
assert.ok(sourceRegistry.includes("| Huelva | 37,125; −6,875 | 15 |"), "SOURCES.md must preserve the Huelva NOAA grid and rounded value");

const rentTable = comparison.match(/<caption>Idealista:[\s\S]*?<\/table>/i)?.[0];
assert.ok(rentTable, "Missing dated Idealista rental index table");
const rentRows = [...rentTable.matchAll(/<tr>\s*<th scope="row">([^<]+)<\/th>\s*<td>([^<]+)<\/td>\s*<td><a href="([^"]+)"/g)];
assert.equal(rentRows.length, expectedComparisonRents.size, "Each destination needs one dated rental index value");
for (const [, city, value, source] of rentRows) {
  assert.equal(value, expectedComparisonRents.get(city), `Rental index value changed or mismatched for ${city}`);
  assert.equal(source, expectedComparisonSources.get(city), `Unexpected Idealista report for ${city}`);
}
for (const record of DESTINATION_RECORDS) {
  assert.equal(record.rentalIndex.value.toLocaleString("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 }), expectedComparisonRents.get(record.name), `Pilot dataset rent value differs from the pre-migration comparison baseline: ${record.id}`);
  assert.equal(record.rentalIndex.sourceUrl, expectedComparisonSources.get(record.name), `Pilot dataset rent source differs from the pre-migration comparison baseline: ${record.id}`);
  const staticRentRow = rentRows.find(([, city]) => city === record.name);
  assert.ok(staticRentRow, `Static rent table must retain the pilot row: ${record.id}`);
  assert.equal(Number(staticRentRow[2].replace(",", ".")), record.rentalIndex.value, `Pilot dataset and static rent table values must match: ${record.id}`);
  assert.equal(staticRentRow[3], record.rentalIndex.sourceUrl, `Pilot dataset and static rent table sources must match: ${record.id}`);
}
const costaBlancaRentBody = rentTable.match(/<tbody><tr><th scope="rowgroup" colspan="3">Costa Blanca<\/th><\/tr>([\s\S]*?)<\/tbody>/)?.[1] || "";
const costaBlancaRentRows = [...costaBlancaRentBody.matchAll(/<tr>\s*<th scope="row">([^<]+)<\/th>\s*<td>([^<]+)<\/td>\s*<td><a href="([^"]+)"/g)];
assert.equal(costaBlancaRentRows.length, expectedCostaBlancaRents.size, "Costa Blanca must have exactly eight approved rental-index rows");
for (const [, city, value, source] of costaBlancaRentRows) {
  assert.equal(value, expectedCostaBlancaRents.get(city), `Costa Blanca rental-index value changed or mismatched for ${city}`);
  assert.equal(source, expectedComparisonSources.get(city), `Unexpected Costa Blanca Idealista report for ${city}`);
}
assert.ok(/syyskuu 2026/i.test(rentTable), "Rental index must retain its publication month");

const sourceRentRecords = new Map();
for (const [, body] of rentTable.matchAll(/<tbody>([\s\S]*?)<\/tbody>/gi)) {
  const region = body.match(/<th scope="rowgroup" colspan="3">([^<]+)<\/th>/)?.[1];
  assert.ok(region, "Homepage rent source table needs a region heading for each block");
  for (const [, city, value, source] of body.matchAll(/<tr>\s*<th scope="row">([^<]+)<\/th>\s*<td>([^<]+)<\/td>\s*<td><a href="([^"]+)"/g)) {
    sourceRentRecords.set(city, { region, value, source });
  }
}
const newProfileRentNames = new Map([
  ["alicante", "Alicante / Alacant"], ["orihuela-costa", "Orihuela Costa"], ["guardamar-del-segura", "Guardamar del Segura"],
  ["denia", "Dénia"], ["javea-xabia", "Jávea / Xàbia"], ["calp", "Calp / Calpe"],
  ["cartagena", "Cartagena"], ["los-alcazares", "Los Alcázares"], ["san-pedro-del-pinatar", "San Pedro del Pinatar"],
  ["la-manga-del-mar-menor", "La Manga del Mar Menor"], ["puerto-de-mazarron", "Puerto de Mazarrón"], ["aguilas", "Águilas"],
  ["almeria", "Almería"], ["roquetas-de-mar", "Roquetas de Mar"], ["almerimar", "Almerimar"], ["vera", "Vera"],
  ["malaga", "Málaga"], ["valencia", "Valencia"], ["murcia", "Murcia"], ["cadiz", "Cádiz"], ["huelva", "Huelva"],
]);
for (const id of expectedNewProfileIds) {
  const html = generatedDestinationOutputs.get(path.join(publicRoot, "kohteet", id, "index.html"));
  const rentName = newProfileRentNames.get(id);
  const rent = sourceRentRecords.get(rentName);
  const assignment = DESTINATION_STATIONS.get(id);
  const station = assignment && stationRows.get(assignment.stationId);
  const sea = DESTINATION_SEA_TEMPERATURES.get(id);
  const card = destinationCards.find(([, cardId]) => cardId === id)?.[2] || "";
  const cardImage = card.match(/<img\b([^>]*)>/i)?.[1] || "";
  const profileImage = html?.match(/<figure class="destination-profile-photo[^"]*">[\s\S]*?<img\b([^>]*)>/i)?.[1] || "";
  const cardAttrs = Object.fromEntries([...cardImage.matchAll(/\b([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
  const profileAttrs = Object.fromEntries([...profileImage.matchAll(/\b([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
  assert.ok(html && rent && station && sea, `New profile must use existing sourced facts for climate, sea and rent: ${id}`);
  assert.equal(profileAttrs.src, cardAttrs.src, `New profile must reuse the homepage image source: ${id}`);
  assert.equal(profileAttrs.srcset, cardAttrs.srcset, `New profile must reuse the homepage responsive image source: ${id}`);
  assert.ok(html.includes(`>${rent.value} <span>€/m²/kk</span></p>`), `New profile rent value must match the homepage source table: ${id}`);
  assert.ok(html.includes(`href="${rent.source}"`), `New profile rent link must match the homepage source table: ${id}`);
  assert.ok(!Object.hasOwn(DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID.get(id), "rentalIndex")
    && !Object.hasOwn(DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID.get(id), "climate")
    && !Object.hasOwn(DESTINATION_PROFILE_CONTENT_RECORDS_BY_ID.get(id), "seaSurface"), `Editorial data must not duplicate maintained source facts: ${id}`);
}
const costPageHtml = readFileSync(path.join(publicRoot, "elinkustannukset", "index.html"), "utf8");
const costModule = readFileSync(path.join(publicRoot, "assets", "elinkustannukset.mjs"), "utf8");
const costGroups = [...costPageHtml.matchAll(/<optgroup label="([^"]+)">([\s\S]*?)<\/optgroup>/gi)].map(([, label, body]) => ({
  label,
  options: [...body.matchAll(/<option\s+value="([^"]+)"(?:\s+selected)?>([^<]+)<\/option>/gi)].map(([, value, name]) => ({ value, name: name.trim() })),
}));
const sourceRentRegions = [...new Set([...sourceRentRecords.values()].map(({ region }) => region))];
assert.deepEqual(costGroups.map(({ label }) => label), sourceRentRegions, "Cost selector must preserve the source table's five region groups and order");
const costOptions = costGroups.flatMap(({ options }) => options);
assert.equal(costOptions.length, 24, "Cost-page selector must list all 24 destinations");
assert.deepEqual(costOptions.map(({ name }) => name).sort(), [...sourceRentRecords.keys()].sort(), "Cost-page selector must use exactly the source table's 24 destination names");
const finnishCollator = new Intl.Collator("fi", { sensitivity: "base" });
for (const group of costGroups) {
  const expectedNames = [...sourceRentRecords]
    .filter(([, record]) => record.region === group.label)
    .map(([name]) => name)
    .sort(finnishCollator.compare);
  assert.deepEqual(group.options.map(({ name }) => name), expectedNames, `Cost selector destinations must be Finnish-alphabetical within ${group.label}`);
  for (const option of group.options) {
    const sourceRow = sourceRentRecords.get(option.name);
    assert.ok(sourceRow, `Cost selector contains an unknown destination: ${option.name}`);
    assert.equal(sourceRow.region, group.label, `Cost selector has a destination in the wrong group: ${option.name}`);
    assert.equal(option.value, normalizeRentalPlaceName(option.name), `Cost selector key must normalize its displayed city name: ${option.name}`);
  }
}
assert.ok(costPageHtml.includes('src="/assets/elinkustannukset.mjs"'), "Cost page must load its local interaction module");
for (const heading of ["Elintarvikkeiden hintavertailu alueittain", "Asuminen", "Julkinen liikenne", "Matkat Suomeen"]) {
  assert.ok(costPageHtml.includes(heading), `Cost page is missing its ${heading} section`);
}
const foodSectionStart = costPageHtml.indexOf('aria-labelledby="cost-food-title"');
const destinationPickerStart = costPageHtml.indexOf('class="cost-destination-picker"');
const housingSectionStart = costPageHtml.indexOf('aria-labelledby="cost-housing-title"');
assert.ok(foodSectionStart > 0 && destinationPickerStart > foodSectionStart && housingSectionStart > destinationPickerStart,
  "MAPA food comparison must precede the destination picker and housing section");
const sharedRentRows = readComparisonRentRows(comparison);
assert.equal(sharedRentRows.length, 24, "Cost page must read all 24 rent rows from the homepage source table");
for (const row of sharedRentRows) {
  const expected = sourceRentRecords.get(row.name);
  assert.ok(expected, `Shared rent parser returned an unexpected destination: ${row.name}`);
  assert.equal(row.region, expected.region, `Shared rent parser lost the region for ${row.name}`);
  assert.equal(row.rate.toFixed(1).replace(".", ","), expected.value, `Shared rent parser changed the rate for ${row.name}`);
  assert.equal(row.sourceUrl, expected.source, `Shared rent parser changed the source link for ${row.name}`);
}
assert.equal(NATIONAL_RENT_BENCHMARK, 15.1, "National September 2026 rent benchmark must match the official Idealista report");
assert.equal(calculateRelativeRentIndex(15.1, NATIONAL_RENT_BENCHMARK), 100);
assert.equal(calculateRelativeRentIndex(13.9, NATIONAL_RENT_BENCHMARK), 92.1);
assert.equal(calculateRelativeRentIndex(0, NATIONAL_RENT_BENCHMARK), null);
assert.equal(FOOD_PRICE_LEVEL.value, 94.9);
assert.equal(FOOD_PRICE_LEVEL.reference, "EU = 100");
assert.equal(FOOD_PRICE_LEVEL.year, 2025);
assert.equal(MAPA_FOOD_PERIOD, "1.1.–31.12.2025", "MAPA food comparison must use the verified 2025 calendar year");
assert.deepEqual(MAPA_FOOD_REGIONS, ["España", "Comunitat Valenciana", "Región de Murcia", "Andalucía"]);
const expectedFoodDestinations = {
  "Comunitat Valenciana": [
    "Alicante / Alacant", "Torrevieja", "Benidorm", "Orihuela Costa", "Guardamar del Segura",
    "Dénia", "Jávea / Xàbia", "Calp / Calpe", "Valencia",
  ],
  "Región de Murcia": [
    "Cartagena", "Los Alcázares", "San Pedro del Pinatar", "La Manga del Mar Menor",
    "Puerto de Mazarrón", "Águilas", "Murcia",
  ],
  Andalucía: ["Málaga", "Fuengirola", "Almería", "Roquetas de Mar", "Almerimar", "Vera", "Cádiz", "Huelva"],
};
assert.deepEqual(MAPA_FOOD_REGION_DESTINATIONS, expectedFoodDestinations, "MAPA values must be mapped to the specified 9, 7, and 8 current destinations");
assert.deepEqual(
  Object.fromEntries(Object.entries(MAPA_FOOD_REGION_DESTINATIONS).map(([region, names]) => [region, names.length])),
  { "Comunitat Valenciana": 9, "Región de Murcia": 7, Andalucía: 8 },
  "Every target autonomous community must have the expected current destination count",
);
const mapaFoodDestinations = Object.values(MAPA_FOOD_REGION_DESTINATIONS).flat().map(normalizeRentalPlaceName);
assert.equal(new Set(mapaFoodDestinations).size, 24, "MAPA destination mapping must not duplicate places");
assert.deepEqual([...mapaFoodDestinations].sort(), costOptions.map(({ value }) => value).sort(), "Every current cost-page destination must map to exactly one MAPA region");
const expectedMapaFoodProducts = [
  ["eggs", "Kananmunat", "T.HUEVOS UNDS.", "€/kpl", "Kananmunat mitataan kappaleina.",
    [[1665346.2317, 6865713.825], [197225.2387, 817173.9452], [48693.98298, 202365.0533], [267157.9398, 1114535.907]],
    [0.243, 0.241, 0.241, 0.240], [100, 99.5, 99.2, 98.8]],
  ["milk", "Nestemäinen maito", "TOTAL LECHE LIQUIDA", "€/l", "Nestemäinen lehmän-, vuohen- tai lampaanmaito, myös raakamaito; ei rekonstituoitua maitoa eikä kasvipohjaisia juomia.",
    [[2783491.2, 2860234], [277357.23, 280394.22], [78499.222, 77043.611], [426971.91, 446621.05]],
    [0.973, 0.989, 1.019, 0.956], [100, 101.6, 104.7, 98.2]],
  ["bread", "Leipä", "PAN", "€/kg", "Kaikenlainen pakattu tai pakkaamaton leipä.",
    [[3480727.4, 1288521.55], [384770.84, 137066.47], [97853.438, 36559.086], [618629.98, 233700.34]],
    [2.701, 2.807, 2.677, 2.647], [100, 103.9, 99.1, 98.0]],
  ["meat", "Liha", "TOTAL CARNE", "€/kg", "Tuore, pakastettu ja prosessoitu liha.",
    [[17646595, 2019846.9], [1940589, 229304.25], [510977.87, 59851.005], [2785755.8, 337920.82]],
    [8.737, 8.463, 8.537, 8.244], [100, 96.9, 97.7, 94.4]],
  ["fish", "Kala", "PESCADOS", "€/kg", "Tuore ja pakastettu kala.",
    [[4625444, 423155.55], [416335.44, 39008.316], [121182.93, 11251.2953], [783069.29, 75177.921]],
    [10.931, 10.673, 10.771, 10.416], [100, 97.6, 98.5, 95.3]],
  ["fresh-fruit", "Tuoreet hedelmät", "T.FRUTAS FRESCAS", "€/kg", "Tuoreet hedelmät, pakattuna tai irtona.",
    [[8731228.9, 3821842], [917085.36, 407235.88], [264904.45, 117048.568], [1397621.68, 629119.07]],
    [2.285, 2.252, 2.263, 2.222], [100, 98.6, 99.1, 97.2]],
  ["fresh-vegetables", "Tuoreet vihannekset", "T.HORTALIZAS FRESCAS", "€/kg", "Tuoreet vihannekset pakattuna tai irtona; tuoreet perunat eivät sisälly tähän ryhmään.",
    [[5794030.2, 2299310.3], [666974.88, 259170.04], [160333.89, 66726.639], [909277.57, 382900.28]],
    [2.520, 2.574, 2.403, 2.375], [100, 102.1, 95.4, 94.2]],
  ["legumes", "Palkokasvit", "LEGUMBRES", "€/kg", "Kuivat ja kypsennetyt palkokasvit, kuten kikherneet, linssit ja pavut.",
    [[354738.24, 162362.99], [34040.856, 17987.678], [9978.5457, 5069.2453], [55207.869, 25950.535]],
    [2.185, 1.892, 1.968, 2.127], [100, 86.6, 90.1, 97.4]],
];
assert.equal(MAPA_FOOD_PRODUCTS.length, 8, "MAPA table must contain exactly eight distinct product groups");
assert.deepEqual(MAPA_FOOD_PRODUCTS.map(({ id }) => id), expectedMapaFoodProducts.map(([id]) => id));
const formatFoodPrice = (value) => value.toLocaleString("fi-FI", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const formatFoodIndex = (value) => value.toLocaleString("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
for (let productIndex = 0; productIndex < expectedMapaFoodProducts.length; productIndex += 1) {
  const [id, name, sourceRow, unit, definition, expectedAmounts, expectedPrices, expectedIndices] = expectedMapaFoodProducts[productIndex];
  const product = MAPA_FOOD_PRODUCTS[productIndex];
  assert.deepEqual(
    { id: product.id, name: product.name, sourceRow: product.sourceRow, unit: product.unit, definition: product.definition },
    { id, name, sourceRow, unit, definition },
    `${id} must use the audited MAPA row, definition and unit`,
  );
  assert.deepEqual(Object.keys(product.amounts), MAPA_FOOD_REGIONS, `${name} must have all four geographic levels`);
  for (let regionIndex = 0; regionIndex < MAPA_FOOD_REGIONS.length; regionIndex += 1) {
    const region = MAPA_FOOD_REGIONS[regionIndex];
    const amounts = product.amounts[region];
    assert.deepEqual([amounts.valor, amounts.volumen], expectedAmounts[regionIndex], `${name} ${region} raw MAPA amounts must match the audited annual workbook`);
    assert.ok(amounts.volumen > 0, `${name} ${region} needs a positive volume; missing data must not become zero`);
    const metrics = calculateMapaFoodMetrics(product, region);
    assert.ok(metrics, `${name} ${region} should calculate a price and index`);
    assert.equal(Number(formatFoodPrice(metrics.average).replace(/\s/g, "").replace(",", ".")), expectedPrices[regionIndex], `${name} ${region} annual mean price must match the validation report`);
    assert.equal(metrics.index, expectedIndices[regionIndex], `${name} ${region} ratio must match the validation report`);
    if (region === "España") assert.equal(metrics.index, 100, `${name} Spain baseline must equal 100`);
  }
}
const foodTable = costPageHtml.match(/<table id="cost-food-table"[\s\S]*?<\/table>/i)?.[0];
assert.ok(foodTable, "Cost page needs the MAPA regional food comparison table");
assert.equal((foodTable.match(/data-product-id=/g) ?? []).length,8);
assert.equal((foodTable.match(/data-region=/g) ?? []).length,32);
assert.deepEqual(basketTotals(sampleBasket),[16.23,16.04,15.92,15.57]);
assert.throws(()=>basketTotals({...sampleBasket, eggs:0.5}),RangeError);
for (const bad of [NaN,Infinity,-1,1000]) assert.throws(()=>basketTotals({...sampleBasket, milk:bad}),RangeError);
const emptyBasket = Object.fromEntries(MAPA_FOOD_PRODUCTS.map(p=>[p.id,0]));
assert.deepEqual(basketTotals(emptyBasket),[0,0,0,0]);
assert.deepEqual(basketTotals({...emptyBasket,milk:1}),[0.97,0.99,1.02,0.96]);
const {execFileSync: verifyFood} = await import("node:child_process");
verifyFood(process.execPath,[path.join(publicRoot,"../scripts/generate-food.mjs"),"--check"]);
assert.ok(!costModule.includes("syyskuu 2025 – elokuu 2026") && !costPageHtml.includes("syyskuu 2025 – elokuu 2026"), "The invalid rolling-period pilot must not be used in the new table");
assert.ok(costPageHtml.indexOf('aria-labelledby="cost-food-title"') < costPageHtml.indexOf('class="cost-destination-picker"'), "The food table must precede the destination selector");
assert.ok(costPageHtml.indexOf('class="cost-food-eurostat"') > costPageHtml.indexOf('aria-labelledby="cost-food-title"')
  && costPageHtml.indexOf('class="cost-food-eurostat"') < costPageHtml.indexOf('class="cost-destination-picker"'),
"Eurostat's national comparison must remain separate after MAPA and before the destination picker");
for (const phrase of ["kotitalouksien ostoista", "itsehallintoalue", "saman alueen kaupungit saavat saman hinnan", "tuotevalikoima", "laatu", "tuotemerkit", "pakkauskoot", "tarjoukset", "painotettua yleistä elintarvikeindeksiä", "henkilökohtaista ruokabudjettia"]) {
  assert.ok(costPageHtml.toLocaleLowerCase("fi-FI").includes(phrase.toLocaleLowerCase("fi-FI")), `Cost page must explain MAPA limits: ${phrase}`);
}
for (const source of ["https://www.mapa.gob.es/es/alimentacion/temas/consumo-tendencias/panel-de-consumo-alimentario/series-anuales", "2025-datos-anuales-panel-consumo-hogares-base2021_corregido", "2025dic-datos-mensuales-panel-consumo-hogares-ccaa-base2021", "definiciones-y-clasificaciones-panel-hogares-rev-julio2025", "https://www.mapa.gob.es/es/alimentacion/temas/consumo-tendencias/panel-de-consumo-alimentario/metodologia/"]) {
  assert.ok(costPageHtml.includes(source), `Cost page must cite MAPA source ${source}`);
}
assert.ok(costPageHtml.includes("Erillinen kansallinen vertailu · Eurostat") && costPageHtml.includes("94,9"), "Eurostat's 94.9 national figure must remain separately labelled");
assert.deepEqual(CTMAM_INTERURBAN_SINGLE_FARES.map(({ zoneChanges, euros }) => [zoneChanges, euros]), [[0, 1.6], [1, 1.75], [2, 2.5], [3, 3.75], [4, 6.25]]);
assert.equal(HUELVA_ORDINARY_SINGLE_FARE, 1.1);
assert.deepEqual([...DESTINATION_AIRPORTS.keys()].sort(), [...expectedComparisonRents.keys()].map(normalizeRentalPlaceName).sort(), "Every cost-page destination must have an airport option assignment");
for (const codes of DESTINATION_AIRPORTS.values()) {
  assert.ok(codes.length > 0 && codes.every((code) => AIRPORTS[code]), "Airport assignment must use a defined Aena airport code");
}
assert.equal(createFlightsSearchUrl("ALC", "2026-12-01", "2027-02-01")?.includes("HEL"), true);
assert.equal(createFlightsSearchUrl("ALC", "2026-12-01", "2026-11-30"), null);
assert.equal(createFlightsSearchUrl("bad", "2026-12-01", "2027-02-01"), null);
const rentalTable = rentalPage.match(/<table id="rental-index-table"[^>]*>([\s\S]*?)<\/table>/i)?.[0];
assert.ok(rentalTable, "Missing static 24-destination rental index table on rental page");
const rentalRows = [...rentalTable.matchAll(/<tr data-rental-region="([^"]+)">\s*<th scope="row">([^<]+)<\/th>\s*<td>([^<]+)<\/td>\s*<td>([^<]+)<\/td>\s*<td>([^<]+)<\/td>\s*<td>([^<]+)<\/td>\s*<td><a href="([^"]+)"/g)];
assert.equal(rentalRows.length, expectedComparisonRents.size, "Rental page must list every one of the 24 destination indices");
assert.deepEqual(rentalRows.map(([, , city]) => city), [...sourceRentRecords.keys()], "Rental page must preserve the homepage's destination order and names");
const rentalRegionIds = new Map([
  ["Costa Blanca", "costa-blanca"], ["Costa del Sol", "costa-del-sol"], ["Costa Cálida", "costa-calida"],
  ["Costa de Almería", "costa-de-almeria"], ["Muut kohteet Espanjassa", "other-spain"],
]);
const parseWholeEuro = (text) => Number(text.replace(/[^\d]/g, ""));
for (const [, regionId, city, region, rateText, fortyText, sixtyText, source] of rentalRows) {
  const sourceRow = sourceRentRecords.get(city);
  assert.ok(sourceRow, `Rental table contains an unknown destination: ${city}`);
  assert.equal(region, sourceRow.region, `Rental table region differs from homepage for ${city}`);
  assert.equal(regionId, rentalRegionIds.get(sourceRow.region), `Unexpected filter region for ${city}`);
  assert.equal(rateText, `${sourceRow.value} €/m²/kk`, `Rental index differs from homepage for ${city}`);
  assert.equal(source, sourceRow.source, `Idealista source differs from homepage for ${city}`);
  assert.equal(Number(rateText.match(/[\d,]+/)?.[0]?.replace(",", ".")), Number(sourceRow.value.replace(",", ".")), `Unable to parse rental index for ${city}`);
  assert.equal(parseWholeEuro(fortyText), calculateIndexedRent(sourceRow.value, 40), `40 m² estimate does not use the comparison formula for ${city}`);
  assert.equal(parseWholeEuro(sixtyText), calculateIndexedRent(sourceRow.value, 60), `60 m² estimate does not use the comparison formula for ${city}`);
}
const rentalRegionCounts = new Map();
for (const [, regionId] of rentalRows) rentalRegionCounts.set(regionId, (rentalRegionCounts.get(regionId) || 0) + 1);
assert.deepEqual([...rentalRegionCounts.values()], [8, 2, 6, 4, 4], "Rental filter categories must cover the 24 places across the five comparison groups");
const rentalRegionSelect = rentalPage.match(/<select id="rental-region-filter"[^>]*>[\s\S]*?<\/select>/)[0];
const rentalFilterOptions = [...rentalRegionSelect.matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)].map(([, value, label]) => [value, label]);
assert.deepEqual(rentalFilterOptions, [
  ["all", "Kaikki alueet"], ["costa-blanca", "Costa Blanca"], ["costa-del-sol", "Costa del Sol"],
  ["costa-calida", "Costa Cálida"], ["costa-de-almeria", "Costa de Almería"], ["other-spain", "Muut kohteet Espanjassa"],
], "Rental filter must offer all five regions and an all-areas reset");
const filterTestRows = rentalRows.map(([, regionId]) => ({ dataset: { rentalRegion: regionId } }));
assert.equal(rentalRowsForRegion(filterTestRows, "all").length, 24, "All-area rental filter must retain all 24 rows");
for (const [regionId, count] of [["costa-blanca", 8], ["costa-del-sol", 2], ["costa-calida", 6], ["costa-de-almeria", 4], ["other-spain", 4]]) {
  assert.equal(rentalRowsForRegion(filterTestRows, regionId).length, count, `Rental filter returned the wrong number of rows for ${regionId}`);
}
assert.match(rentalPage, /Vuokra-arviot lasketaan pyyntivuokraindeksistä ja pinta-alasta/, "Rental page must clearly label calculated index estimates");
assert.match(rentalPage, /Ne eivät ole talvikauden kalustettujen asuntojen vuokrahintoja/, "Rental page must disclaim seasonal furnished-rental prices");
const imageRegistry = readFileSync(path.join(projectRoot, "IMAGE-SOURCES.md"), "utf8");
for (const imageFile of ["rental-terrace.jpg", "rental-terrace-700.jpg", "winter-guide-valencia.jpg", "winter-guide-valencia-700.jpg", "budget-cafe.jpg", "budget-cafe-700.jpg", "elinkustannukset-market.jpg", "elinkustannukset-market-700.jpg"]) {
  assert.ok(imageRegistry.includes(imageFile), `IMAGE-SOURCES.md must record ${imageFile}`);
}
assert.ok(imageRegistry.includes("Ahmet ÇÖTÜR") && imageRegistry.includes("Tahmina Mustafayeva") && imageRegistry.includes("Serhii Raskolei") && imageRegistry.includes("Joaquin Carfagna"), "Editorial images must retain source-page photographer attribution");

const styles = readFileSync(path.join(publicRoot, "assets", "site.css"), "utf8");
assert.ok(/@media\s*\(max-width:\s*760px\)/.test(styles), "Missing mobile layout breakpoint");
assert.ok(/@media\s*\(max-width:\s*760px\)[\s\S]*?\.site-nav\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s.test(styles), "All primary navigation links must remain in a bounded, visible mobile grid");
assert.ok(/\.table-wrap\s*\{[^}]*overflow-x:\s*auto/s.test(styles), "Wide tables must be horizontally scrollable on narrow screens");
assert.ok(/\.destination-list\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s.test(styles), "Destination cards need a bounded two-column desktop grid");
assert.ok(/@media\s*\(max-width:\s*760px\)[\s\S]*?\.destination-list\s*\{\s*grid-template-columns:\s*1fr;/s.test(styles), "Destination cards must stack on mobile to avoid page overflow");
assert.ok(/\.destination-photo img\s*\{[^}]*aspect-ratio:\s*3\s*\/\s*2;[^}]*object-fit:\s*cover;/s.test(styles), "Destination images need a consistent responsive crop");
assert.ok(/\.article-layout\s*>\s*\*\s*\{\s*min-width:\s*0;\s*\}/s.test(styles), "Article grid items must not expand the page around wide comparison tables");
assert.ok(/\.editorial-hero\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1\.08fr\)\s+minmax\(280px,\s*\.92fr\)/s.test(styles), "Editorial pages must use the shared two-column hero layout");
assert.ok(/\.budget-form\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s.test(styles), "Budget inputs should use the available desktop width in two columns");
assert.ok(/\.rental-index-table\s*\{\s*min-width:\s*820px/s.test(styles), "Rental table must retain a bounded horizontally scrollable layout");
assert.ok(/\.rental-index-filter\s*\{\s*align-items:\s*stretch;\s*flex-direction:\s*column/s.test(styles), "Rental filter should stack on narrow screens");
assert.ok(/\.table-wrap\s*\{[^}]*overflow-x:\s*auto/s.test(styles), "Wide comparison tables must scroll inside their own container");
assert.ok(/prefers-reduced-motion:\s*reduce/.test(styles), "Respect reduced-motion preferences");

const sampleDestinations = [
  { id: "torrevieja", regionId: "costa-blanca" },
  { id: "malaga", regionId: "costa-del-sol" },
  { id: "aguilas", regionId: "costa-calida" },
  { id: "alicante", regionId: "costa-blanca" },
  { id: "vera", regionId: "almeria" },
];
assert.equal(MAX_COMPARISON_ITEMS, 4);
assert.deepEqual(filterDestinations(sampleDestinations, "costa-blanca").map(({ id }) => id), ["torrevieja", "alicante"]);
assert.equal(filterDestinations(sampleDestinations, "all").length, sampleDestinations.length);
assert.deepEqual(addComparisonItem(["torrevieja"], "malaga"), { ids: ["torrevieja", "malaga"], result: "added" });
assert.deepEqual(addComparisonItem(["torrevieja"], "torrevieja"), { ids: ["torrevieja"], result: "duplicate" });
assert.deepEqual(addComparisonItem(["a", "b", "c", "d"], "e"), { ids: ["a", "b", "c", "d"], result: "limit" });
assert.deepEqual(removeComparisonItem(["torrevieja", "malaga", "aguilas"], "malaga"), ["torrevieja", "aguilas"]);
assert.deepEqual(removeComparisonItem(["torrevieja"], "torrevieja"), []);
assert.equal(calculateIndexedRent("13,9", 40), 556);
assert.equal(calculateIndexedRent("13,9", 60), 834);
assert.equal(calculateIndexedRent("12,7", 40), 508);
assert.equal(calculateIndexedRent("12,7", 60), 762);
assert.equal(calculateIndexedRent("ei saatavilla", 40), null);
assert.equal(normalizePlaceName("Jávea / Xàbia"), "javeaxabia");

const totals = calculateBudget({
  months: 3,
  travellers: 2,
  monthly: { rent: 1000, utilities: 200, internet: 50, food: 400, transport: 50 },
  oneOff: { travel: 600, insurance: 240, other: 100 },
  contingencyPercent: 10,
});
assert.deepEqual(totals, {
  months: 3,
  travellers: 2,
  monthlyTotal: 1700,
  oneOffTotal: 940,
  contingencyPercent: 10,
  contingencyTotal: 604,
  baseTotal: 6040,
  total: 6644,
  averageMonthly: 6644 / 3,
  perTraveller: 3322,
});
assert.equal(calculateBudget({ months: 1, travellers: 1 }).total, 0, "Blank costs should produce a zero planning total");
assert.equal(calculateBudget({ months: 6, travellers: 2, monthly: { rent: 100 }, oneOff: { travel: 20 } }).total, 620, "Six-month total should multiply monthly costs and add one-off costs");
for (const months of [0, 7, 1.5, "bad"]) assert.throws(() => calculateBudget({ months }), RangeError, `Invalid duration should fail: ${months}`);
for (const travellers of [0, 3, "two"]) assert.throws(() => calculateBudget({ months: 1, travellers }), RangeError, `Invalid traveller count should fail: ${travellers}`);
for (const contingencyPercent of [-1, 51, Infinity]) assert.throws(() => calculateBudget({ months: 1, contingencyPercent }), RangeError, `Invalid contingency should fail: ${contingencyPercent}`);
for (const value of [-0.01, Infinity, "not a number"]) assert.throws(() => calculateBudget({ months: 1, monthly: { rent: value } }), RangeError, `Invalid costs should fail: ${value}`);

// Check the links where readers actually choose a destination.
assert.equal(Object.keys(travelNotes).length, DESTINATION_STATIONS.size);
for (const id of DESTINATION_STATIONS.keys()) {
  const { alternative, map, day } = travelNotes[id];
  assert.ok(day && alternative !== id && DESTINATION_STATIONS.has(alternative), `Invalid destination pairing: ${id}`);
  const profile = readFileSync(path.join(publicRoot, "kohteet", id, "index.html"), "utf8");
  assert.ok(profile.includes(`href="/kohteet/${alternative}/"`), `Missing contextual link: ${id}`);
  assert.ok(profile.includes(`kohteet=${id},${alternative}#comparison-results`), `Missing comparison: ${id}`);
  assert.ok(profile.includes('id="liikkuminen"'));
  if (map) {
    const { pathname, hash } = new URL(map, canonicalOrigin);
    const guide = readFileSync(path.join(publicRoot, pathname, "index.html"), "utf8");
    assert.ok(guide.includes(`id="${hash.slice(1)}"`), `Missing map anchor: ${map}`);
    for (const html of [profile, carFreeGuideHtml]) assert.ok(html.includes(`href="${map}"`), `Missing link to ${map}`);
  }
  if (profile.includes("destination-rating-card--unassessed")) {
    assert.match(profile, /destination-rating-card--unassessed">[^]*?<p class="destination-rating-unassessed">[^<]+<\/p><a href="https:\/\//);
  }
}
for (const id of ["comparison-clear", "comparison-selected", "comparison-switch", "shared-station", "pair-advice"]) {
  assert.ok(comparison.includes(`id="${id}"`), `Missing comparison control ${id}`);
}
// A refundable deposit changes cash flow only. Common home costs cancel out.
import { winterCost } from "../public/assets/winter-cost.mjs";
const winterExample = {months:3,people:2,monthly:148000,once:76000,fixed:70000,saved:60000,deposit:85000,rate:10};
import { estimate as winterEstimate } from "../public/assets/winter-pair.mjs";
{
  const city = trips.find(d=>d.id==="alicante");
  const sample = winterEstimate(city,12,2,50,[null,3500,9000]);
  assert.equal(sample.monthly,69500);
  assert.equal(sample.total,155000);
  assert.equal(sample.day,(city.year[11][0]+city.year[0][0])/2);
  assert.equal(sample.night,(city.year[11][1]+city.year[0][1])/2);
  assert.equal(winterEstimate(city,1,6,40,[80000,0,5000]).total,485000);
  assert.equal(winterEstimate(city,1,1,40,[0,0,0]).total,0);
}
const winterResult = winterCost(winterExample);
assert.deepEqual([winterResult.trip,winterResult.home,winterResult.normal,winterResult.extra,winterResult.perPerson,
  winterResult.budget,winterResult.upfront],[520000,210000,390000,340000,170000,782000,379000]);
for (const months of [1,2,3,4,5,6]) {
  const x = winterCost({...winterExample,months,people:1,deposit:0,fixed:0,rate:0});
  const y = winterCost({...winterExample,months});
  assert.equal(x.extra,y.extra);
  assert.equal(y.total-y.normal,y.extra);
  assert.equal(y.upfront-x.upfront,155000);
  assert.equal(x.perPerson,x.extra);
}
assert.equal(winterCost({...winterExample,saved:200050}).extra,-80150);
assert.equal(winterCost({...winterExample,monthly:0,once:0,saved:1}).perPerson,-2);
assert.equal(winterCost({...winterExample,monthly:0,once:1,rate:50}).reserve,1);
for (const fields of [{fixed:-1},{saved:NaN},{months:7},{rate:51},{people:0},{monthly:1.5}]) {
  assert.throws(()=>winterCost({...winterExample,...fields}), RangeError);
}
const sampleHtml = readFileSync(path.join(publicRoot,"budjetti/index.html"),"utf8");
import {holiday,examples} from "../public/assets/holiday.mjs";
for (const [plan,children,total,person,left] of [[examples.pair,0,150000,75000,42000],[examples.family,2,240000,60000,76000]]) {
  const values=Object.fromEntries(Object.entries(plan).map(([id,value])=>[id,value*100]));
  for (const id of Object.keys(plan)) assert.ok(sampleHtml.includes('id="loma-'+id+'"'));
  const week=holiday(7,2,children,values);
  assert.deepEqual([week.total,week.person,week.left],[total,person,left]);
  assert.equal(holiday(14,2,children,values).total,total+week.food);
  for (const days of [0,91,1.5]) assert.throws(()=>holiday(days,2,children,values),RangeError);
  assert.throws(()=>holiday(7,0,children,values),RangeError);
  assert.throws(()=>holiday(7,2,children,{...values,paid:-1}),RangeError);
}

const samples = [...sampleHtml.matchAll(/<article data-months="(\d)" data-people="(\d)">([\s\S]*?)<\/article>/g)];
assert.equal(samples.length,4);
for (const [,months,travellers,body] of samples) {
  const monthly = {}, oneOff = {};
  for (const [,id,value] of body.matchAll(/data-field="([a-z-]+)">(\d+) €/g)) {
    const group = ["travel","insurance","oneoff-other"].includes(id) ? oneOff : monthly;
    group[id] = Number(value);
  }
  assert.equal(Object.keys(monthly).length,6);
  assert.equal(Object.keys(oneOff).length,3);
  const totals = calculateBudget({months,travellers,monthly,oneOff});
  assert.equal(totals.total,Number(body.match(/<strong>([\d ]+) €/)[1].replaceAll(" ","")));
  assert.equal(Math.round(totals.averageMonthly),Number(body.match(/<p>([\d ]+) €\/kk/)[1].replaceAll(" ","")));
}
for (const id of ["budget-notice", "budget-coverage", "budget-example","limit","deposit","rent-plan"]) {
  assert.ok(readFileSync(path.join(publicRoot, "budjetti", "index.html"), "utf8").includes(`id="${id}"`));
}
assert.equal(analyticsTaggedPages, pages.length, "Every indexable page must have one validated Cloudflare Web Analytics tag");

{
  assert.equal(trips.length, 24);
  for (const key of ["id", "good", "drawback"]) {
    assert.equal(new Set(trips.map(t => t[key])).size, 24, "Duplicate " + key);
  }
  const planner = readFileSync(path.join(publicRoot, "minne-espanjaan/index.html"), "utf8");
  for (const id of ["valitsin", "suositukset", "oma-matka", "pisteytys"]) assert.ok(planner.includes(`id="${id}"`));
  for (const d of trips) {
    assert.ok(Number.isFinite(d.rent) && d.rent > 0);
    assert.equal(d.year.length, 12);
    for (const row of d.year) {
      assert.ok(row.length === 4 && row.every(Number.isFinite));
      assert.ok(row[0] >= row[1] && row[3] >= 0);
    }
    const page = readFileSync(path.join(publicRoot, "kohteet", d.id, "index.html"), "utf8");
    for (const id of ["liikkuminen", d.id+"-context-title", d.id+"-sources-title"]) {
      assert.ok(page.includes(`id="${id}"`), d.id+" missing "+id);
    }
    assert.ok(page.includes(`data-save-place="${d.id}"`));
    assert.ok(page.includes("/minne-espanjaan/"));
  }
  const criteria = { month: 12, duration: "3", style: "mix", air: 0, water: 0, cost: 0, car: "no", interests: [] };
  const ranking = options => rankDestinations(trips, { ...criteria, ...options });
  for (const style of ["mix", "quiet", "city", "beach", "food", "evening"]) {
    const { matches } = ranking({ style, interests: ["walk", "beach"] });
    assert.equal(matches.length, 24);
    matches.forEach(({ place, points, minDay, minSea }, index) => {
      assert.ok(points >= 0 && points <= (matches[index-1]?.points ?? 100));
      for (const [k,min] of [[0,minDay], [2,minSea]]) {
        assert.equal(min, Math.min(...[11,0,1].map(m => place.year[m][k])));
      }
    });
  }
  for (const id of ["trip-air","trip-heat","trip-water","trip-rain"]) assert.ok(planner.includes(`for="${id}"`));
  for (const month of [1,5,8,12]) for (const duration of ["week","3"]) {
    const allowed = start => trips.filter(t=>t.id!=="murcia" && Array.from({length:Number(duration)||1},(_,i)=>t.year[(start-1+i)%12])
      .every(([day,,sea,mm])=>day>=18 && day<=28 && sea>=16 && mm<=40));
    const {matches,alternatives} = ranking({month,duration,air:18,heat:28,water:16,rain:40});
    assert.deepEqual(matches.map(r=>r.place.id).sort(),allowed(month).map(t=>t.id).sort());
    if (!matches.length) {
      const next = Array.from({length:11},(_,i)=>(month+i)%12+1).find(m=>allowed(m).length);
      assert.equal(alternatives[0]?.start,next);
      if (next) assert.equal(alternatives[0].count,allowed(next).length);
    }
  }
  const wishes = {city:"kaikki",air:22,heat:28,water:0,rain:0};
  assert.equal(seasons(trips,{...wishes,air:30}),null);
  const fitting = p => seasons(trips,p).filter(m=>m.matches.length).map(m=>m.index+1);
  assert.deepEqual(fitting({...wishes,city:"alicante"}),[5,6,10]);
  assert.deepEqual(fitting({...wishes,city:"alicante",water:22}),[10]);
  assert.deepEqual(fitting({...wishes,city:"murcia",water:16}),[]);
  for (const p of [wishes,{...wishes,air:0,heat:0,water:22},{...wishes,water:18,rain:30}]) {
    const months = seasons(trips,p);
    assert.equal(months.length,12);
    for (const {index,rows,matches} of months) {
      assert.equal(rows.length,24);
      const expected = trips.filter(t=>{
        const [day,,water,rain] = t.year[index];
        return day>=p.air && (!p.heat || day<=p.heat) && (!p.water || (t.id!=="murcia" && water>=p.water)) && (!p.rain || rain<=p.rain);
      }).map(t=>t.id).sort();
      assert.deepEqual(matches.map(r=>r.place.id).sort(),expected);
      assert.deepEqual(ranking({...p,month:index+1,duration:"1"}).matches.map(r=>r.place.id).sort(),expected);
    }
  }
  const winter = ranking({ month: 11, duration: "week", water: 22 });
  assert.equal(winter.matches.length, 0);
  assert.equal(winter.failWater, 24);
  assert.equal(winter.alternatives.length, 1);
  assert.equal(winter.alternatives[0].start, trips[0].year.findIndex((_,m) => trips.some(t => t.year[m][2] >= 22)) + 1);
  assert.equal(ranking({ duration: "6", air: 30, water: 26 }).alternatives.length, 0);
  const sep = ranking({ month: 9, duration: "fortnight", air: 24, water: 22 });
  assert.deepEqual(sep.matches.map(r=>r.place.id).sort(), trips.filter(t=>t.id!=="murcia" && t.year[8][0]>=24 && t.year[8][2]>=22).map(t=>t.id).sort());
  const sample = [trips[0], { ...trips[0], name: "Halvempi", rent: trips[0].rent - 2 }];
  assert.equal(rankDestinations(sample, { ...criteria, cost: 4 }).matches[0].place.name, "Halvempi");
  const stops = sunMapPage.match(/<ol class="c1-stops">([\s\S]*?)<\/ol>/)?.[1];
  assert.equal(stops?.match(/<li\b/g)?.length, 17);
  assert.equal(stops.match(/class="c1-airport"/g)?.length, 1);
}

// Published choices must use the same series as the planner, also before JS runs.
{
  const staticHtml = route => readFileSync(path.join(publicRoot, route.slice(1), "index.html"), "utf8");
  const solGuide = staticHtml("/kohteet/fuengirola/");
  const stationLinks = [...solGuide.matchAll(/href="#majoitus-(\d)" style="--stop:/g)];
  assert.deepEqual(stationLinks.map(match => match[1]), ["4", "3", "2", "1"]);
  for (const [, number] of stationLinks) assert.ok(solGuide.includes(`id="majoitus-${number}"`));
  const benidormGuide = staticHtml("/kohteet/benidorm/");
  for (const section of ["majoitusalueet", "benidorm-reitti", "alicantesta"]) {
    assert.equal(benidormGuide.split(`id="${section}"`).length, 2);
    assert.ok(benidormGuide.includes(`href="#${section}"`));
  }
  const town = id => trips.find(t=>t.id===id);
  function checkRows(html,ids,month) {
    const rows = [...html.matchAll(/<tr data-town="([^"]+)"[^>]*>([\s\S]*?)<\/tr>/g)];
    assert.deepEqual(rows.map(row=>row[1]),ids);
    for (const [,id,cells] of rows) {
      const d = town(id);
      const values = [...cells.matchAll(/<td[^>]*>([\d,]+) (?:°C|mm|€)<\/td>/g)].map(m=>Number(m[1].replace(",",".")));
      assert.deepEqual(values, [...d.year[month-1],d.rent], "Check published climate and rent for "+id);
      assert.ok(cells.includes(`/kohteet/${id}/#majoitusalueet" data-trip-preset="kuukausi=${month}"`));
    }
  }
  for (const [month, slug, initial] of [[1,"tammi","alicante"],[2,"helmi","fuengirola"],[3,"maalis","malaga"],[4,"huhti","alicante"],[5,"touko","torrevieja"],[6,"kesa","alicante"],[9,"syys","alicante"]]) {
    const page = staticHtml("/artikkelit/espanja-" + slug + "kuussa/");
    assert.ok(page.includes(`href="/minne-espanjaan/?kuukausi=${month}#valitsin"`));
    const panel = page.split(`data-month-window="${month}"`)[1].split("</section>")[0];
    assert.equal(panel.split('id="mw-place"')[1].split("</select>")[0].match(/<option /g).length, trips.length);
    if(month===5){
      for(const field of ["shore-mode","shore-city"])assert.equal(panel.split('id="'+field+'"')[1].split("</select>")[0].match(/<option /g).length,4);
    }
    assert.ok(panel.includes(`value="${initial}" selected`));
    const rows = [...panel.matchAll(/<td>([\d,]+) (?:°C|mm)<\/td>/g)].map(m=>Number(m[1].replace(",",".")));
    const year = trips.find(d=>d.id===initial).year;
    assert.deepEqual(rows,[0,1,2,3].flatMap(metric=>[(month+10)%12,month-1,month].map(i=>year[i][metric])));
    if (month>=3 && month<=6) {
      assert.equal(page.split('id="viikon-hinta"').length,2);
      assert.equal(page.match(/esimerkki=viikko-\d-[12]/g)?.length,2);
      assert.ok(panel.includes('id="lammitetty-allas"') && panel.includes('id="spring-day"'));
      assert.ok(panel.includes("#saakalenteri?kohde="+initial));
      for (const other of ["maalis","huhti","touko","kesa"].filter(m=>m!==slug)) {
        assert.ok(panel.includes('href="/artikkelit/espanja-'+other+'kuussa/"'));
      }
      const degrees = [...panel.matchAll(/<td class="sp-(?:air|sea)">([\d,]+) °C<\/td>/g)].map(m=>Number(m[1].replace(",",".")));
      assert.deepEqual(degrees,year.slice(2,6).flatMap(([day,,sea])=>[day,sea]));
    }
  }
  for(const name of ["tammi","helmi"]){
    const winter=staticHtml("/artikkelit/espanja-"+name+"kuussa/");
    for(const marker of ['id="talvisaa"','id="talviviikko"','src="/assets/winter-week.mjs"','href="/assets/winter-week.css"','data-next="talviviikko-0"','data-next="talviviikko-1"']){
      assert.equal(winter.split(marker).length,2,name+" "+marker);
    }
  }
  const april = staticHtml("/artikkelit/espanja-huhtikuussa/");
  assert.ok(april.includes(swimStart(town("alicante"),20)));
  assert.match(swimStart(town("malaga"),20),/heinäkuussa/);
  assert.match(swimStart(town("alicante"),18),/toukokuussa/);
  assert.match(swimStart(town("cadiz"),16),/huhtikuussa/);
  assert.match(swimStart(town("malaga"),24),/ei yllä/);
  assert.equal(pairs.length,7);
  const mangaPage = staticHtml("/kohteet/la-manga-del-mar-menor/");
  assert.equal(mangaPage.match(/data-lm-point/g)?.length, 10);
  assert.equal(mangaPage.match(/data-metres="/g)?.length, 5);
  for (const id of ["los-alcazares","san-pedro-del-pinatar"]) {
    assert.equal(staticHtml("/kohteet/"+id+"/").match(/data-lm-point/g)?.length,3);
  }
  for (const [beach, municipality] of [
    ["CALA DEL PINO",30016],["GALUA",30016],["MISTRAL",30035],["EL ESTACIO",30035],
    ["PASEO DE MANZANARES",30902],["LAS PALMERAS",30902],["LOS NAREJOS",30902],
    ["VILLANANITOS",30036],["LA PUNTICA",30036],["TORRE DERRIBADA",30036]
  ]) {
    assert.ok(mangaPage.includes(`PLAYA ${beach}</strong><br><a class="lm-nayade"`) &&
      mangaPage.split(`PLAYA ${beach}</strong>`)[1].split("</p>")[0].includes("codMunicipio="+municipality), beach);
  }
  const marinaPage = staticHtml("/artikkelit/javea-vai-denia/");
  const javea=staticHtml("/kohteet/javea-xabia/");
  assert.ok(marinaPage.includes('href="/kohteet/javea-xabia/#javea-kartta"'));
  assert.ok(staticHtml("/artikkelit/costa-blanca/").includes('href="/kohteet/javea-xabia/#kenttapysakit"'));
  assert.ok(javea.includes('href="#javea-kartta">Kartta</a>'));
  assert.equal((javea.match(/class="jx-inland"/g)||[]).length,1);
  assert.ok(javea.includes('/kohteet/denia/#ranta-raset'));
  const pins=[...javea.matchAll(/data-jm-pin="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(pins).size,12);
  for(const key of pins){
    assert.ok(javea.includes('id="'+key+'" data-jm-panel='));
    if(key.startsWith("pysakki-"))assert.ok(javea.includes('option value="'+key+'"'));
  }
  assert.equal((javea.match(/data-jm-panel="stops"/g)||[]).length,8);
  assert.equal((javea.match(/class="jm-walk"/g)||[]).length,12);
  assert.equal((javea.match(/rel="sponsored"/g)||[]).length,10);
  assert.ok(marinaPage.includes('id="mn-days"') && marinaPage.includes('src="/assets/beach-walks.mjs"'));
  for (const [km, total] of [["6.4","19,2"],["2.4","7,2"]]) {
    assert.ok(marinaPage.includes('data-roundtrip="' + km + '"') && marinaPage.includes(total + " km"));
  }
  assert.deepEqual(monthGuides.map(g=>g.month),[1,2,3,4]);
  for (const guide of [...pairs,...monthGuides]) {
    const page = staticHtml(guideRouteFor(guide));
    const places = guide.ids ?? pairIds(guide);
    assert.ok(articleDirectoryHtml.includes(`href="${guideRouteFor(guide)}"`));
    assert.ok(page.includes(`href="/?kuukausi=${guide.month}&amp;kohteet=${places.join(",")}#comparison-results"`));
    assert.doesNotMatch(page,/undefined|\{\{|\bNaN\b/);
    checkRows(page,places,guide.month);
    if (!guide.sides) continue;
    const maps = [...page.matchAll(/<a class="coast-preview" href="([^#]+)#([^"]+)"/g)];
    assert.equal(maps.length,2);
    for (const [,route,id] of maps) assert.ok(staticHtml(route).includes(`id="${id}"`),id);
    for (const id of places) assert.ok(staticHtml("/kohteet/"+id+"/").includes(guideRouteFor(guide)));
  }
  const expediaRegions = new Map([
  ["alicante", "356"],
  ["benidorm", "181363"],
  ["calp", "6034540"],
  ["denia", "6023993"],
  ["fuengirola", "5775"],
  ["guardamar-del-segura", "6048974"],
  ["javea-xabia", "55335"],
  ["malaga", "312"],
  ["orihuela-costa", "553248635976929118"],
  ["torrevieja", "182408"],
    ["roquetas-de-mar", "5769"],
    ["almeria", "2045"],
    ["san-pedro-del-pinatar", "6049012"],
    ["cartagena", "5122"],
    ["murcia", "2320"],
    ["los-alcazares", "6048972"],
    ["vera", "6024012"],
    ["aguilas", "6034697"],
    ["almerimar", "6047523"],
    ["huelva", "5132"],
    ["la-manga-del-mar-menor", "6050506"],
    ["puerto-de-mazarron", "6051714"],
    ["cadiz", "5121"],
    ["valencia", "3713"],
  ]);
  const hotelSids = new Set();
  for (const {id} of trips) {
    const page = staticHtml("/kohteet/"+id+"/");
    const ads = [...page.matchAll(/<a href="([^"]+)" rel="sponsored"><span>Mainoslinkki · Expedia<\/span>/g)];
    assert.equal(ads.length, Number(expediaRegions.has(id)), id);
    if (ads.length) {
      const url = new URL(ads[0][1].replaceAll("&amp;", "&"));
      assert.equal(url.protocol, "https:");
      assert.ok(["www.jdoqocy.com", "www.tkqlhce.com", "www.kqzyfj.com", "www.dpbolvw.net", "www.anrdoezrs.net"].includes(url.hostname), id);
      assert.equal(url.pathname, "/click-101957555-16953863");
      const sid = url.searchParams.get("sid");
      assert.ok(sid && !hotelSids.has(sid), id);
      hotelSids.add(sid);
      const target = new URL(url.searchParams.get("url"));
      assert.equal(target.origin + target.pathname, "https://www.expedia.fi/Hotel-Search");
      assert.deepEqual([...target.searchParams.keys()], ["destination", "regionId"]);
      assert.equal(target.searchParams.get("regionId"), expediaRegions.get(id), id);
      assert.ok(target.searchParams.get("destination").endsWith(", Espanja"));
      assert.ok(page.split('id="majoitusalueet"')[1].split("</section>")[0].includes(ads[0][0]), id);
      const section = page.split('id="majoitusalueet"')[1].split("</section>")[0];
      const apartment = staySearch(id,"kohde-"+id);
      assert.equal(page.split("tc.tradetracker.net").length-1,Number(!!apartment),id);
      assert.equal(section.includes("stay-pair-title"),!!apartment,id);
      if (apartment) assert.ok(section.includes(apartment.href.replaceAll("&","&amp;")),id);
      const budgetHotel = new URL(hotelSearch(id,"eo-bud-"+id).href);
      assert.equal(budgetHotel.searchParams.get("url"),target.href,id);
      assert.equal(budgetHotel.searchParams.get("sid"),"eo-bud-"+id,id);
    }
    assert.equal(page.match(/id="majoitusalueet"/g)?.length,1,id);
    assert.ok(page.includes('href="#majoitusalueet"'));
  }
  const byRent = trips.toSorted((a,b)=>a.rent-b.rent || a.name.localeCompare(b.name,"fi"));
  checkRows(guidePage,byRent.map(t=>t.id),1);
  assert.deepEqual(byRent.slice(0,2).map(d=>[d.id,d.rent]),[["aguilas",8.3],["roquetas-de-mar",9.2]],"Review winter rent copy when the data changes");
  const season = [0,1,2].map(m=>{
    const sea = trips.map(d=>d.year[m][2]);
    return [Math.max(...trips.map(d=>d.year[m][0])),Math.min(...sea),Math.max(...sea)];
  });
  assert.deepEqual(season,[[17,14.3,15.7],[18.4,13.7,15.2],[20.9,14.1,15.6]],"Recheck seasonal descriptions after climate data changes");
  assert.ok(guidePage.includes('id="talvivertailu"') && guidePage.includes('id="guide-order"'));
  assert.equal((staticHtml("/artikkelit/torrevieja-majoitusalueet/").split('id="alueet"')[1].split("</tbody>")[0].match(/scope="row"/g)||[]).length,5);
}

// Compare published monthly highlights with the station and offshore series.
for(const [month,air,sea,places] of [
  [1,17,15.7,["cadiz"]],[2,18.4,15.2,["fuengirola","cadiz"]],
  [3,20.9,15.6,["cadiz"]],[4,23.3,16.6,["cadiz"]],[5,26.6,18.4,["alicante"]],
  [6,31,21.8,["alicante"]],[9,30.4,24.8,["alicante","benidorm","guardamar-del-segura"]]
]){
  const result=extremes(month);
  assert.equal(result.count,8);
  assert.equal(result.coastCount,22);
  assert.equal(result.air,air);
  assert.equal(result.sea,sea);
  assert.deepEqual(result.beaches.map(place=>place.id).sort(),places.sort());
}
const lagoonProfile=readFileSync(path.join(publicRoot,"kohteet/los-alcazares/index.html"),"utf8");
assert.equal((lagoonProfile.match(/<a href="#alue-[123]" aria-label=/g)||[]).length,3);

console.log(`OK: ${pages.length} indexable pages and matching canonical sitemap URLs; ${analyticsTaggedPages} validated Cloudflare Web Analytics tags on indexable pages only; shared navigation on ${htmlFiles.length} HTML files; permanent legacy-route redirects; internal href/src/srcset targets; metadata and canonicals; labelled forms and responsive/accessibility basics; ${destinationCards.length} destination profiles (${destinationImages.size} with unique, identified photos); all destination profiles linked in ${destinationNavGroups.length} category groups; ${expectedCostaBlancaProfiles.length} Costa Blanca profiles and exact rent rows; ${rentalRows.length} static rental rows checked against homepage data and sources across ${rentalRegionCounts.size} regions; ${sharedRentRows.length} shared cost-page rent rows; ${Object.keys(MAPA_FOOD_REGION_DESTINATIONS).length} MAPA food regions / ${MAPA_FOOD_PRODUCTS.length} food indicators; ${DESTINATION_AIRPORTS.size} destination airport mappings; ${climateBlocks.length} climate tables × 12 months; ${DESTINATION_STATIONS.size} climate-station assignments and ${DESTINATION_SEA_TEMPERATURES.size} NOAA/OISST sea cells; ${rentRows.length} dated rental indices; 7 editorial comparisons, 14 linked map points, 6 monthly guides, 24 winter rows and lodging sections, 24 trip profiles, multi-month rankings, climate thresholds, 17 C1 stops, 5 Almería maps, 288 sea temperatures, offer comparisons, budget arithmetic and invalid-input cases.`);

assert.equal(cents("4,70"), 470);
assert.equal(cents("-1"), null);
assert.equal(cents(""), null);
assert.equal(cents("3.456"), null);
assert.equal(ready("23:40", 45), "00:25 seuraavana päivänä");
assert.equal(ready("08:15", 15), "08:30");
assert.match(connection("23:40",45,"00:35",true,"50","15"),/10 min.*01\.40 seuraavana/);
assert.match(connection("23:40",45,"00:35",false,"50","15"),/ennen kuin/);
assert.match(connection("20:00",45,"20:45",false,"",""),/samalla minuutilla/);
assert.match(connection("20:00",45,"21:00",false,"45",""),/molemmat kestot/);
const outward=[700,500,7200,null,4000];
const returning=[600,0,8000,5500,null];
assert.deepEqual(journeyPrices(3,outward,returning,"different",false).totals,[4400,15200,null,null]);
assert.deepEqual(journeyPrices(3,outward,returning,"same",true).totals,[2400,14400,null,8000]);
assert.deepEqual(journeyPrices(3,outward,returning,"one",false).totals,[2600,7200,null,4000]);
assert.deepEqual(compareAirport(4,470,500,[4300,4400,null]), [2380,4300,4400,null]);
assert.deepEqual(compareAirport(1,null,0,[2100]), [null,2100]);
assert.deepEqual(compareAirport(4,1485,300,[],true),[1785]);
assert.throws(()=>compareAirport(0,200,0,[]));
for(const doc of [articleDirectoryHtml,carFreeGuideHtml]){
  for (const [port,count] of [["ALC",5],["AGP",3]]){
    const board=doc.split('data-airfield="'+port+'">')[1]?.split("</ul>")[0];
    assert.equal(board?.match(/<li><a /g)?.length,count,port);
    assert.equal(doc.split('name="arr-port" value="'+port+'"').length,2);
  }
  assert.ok(doc.includes('href="/kohteet/javea-xabia/#lentokentalta"'));
}
for(const [id,[port,,slug]] of Object.entries(airportRoutes)) {
  assert.ok(carFreeGuideHtml.includes(`href="/artikkelit/${slug}/"`));
  const html=readFileSync(path.join(publicRoot,"artikkelit",slug,"index.html"),"utf8");
  assert.ok(html.includes(`href="/espanja-ilman-autoa/?reitti=${id}#kuljetusvertailu"`));
  const other=html.split('<details class="arr arr-other">')[1]?.split("</details>")[0];
  assert.ok(other?.includes('data-airfield="'+port+'"')&&!other.includes("/"+slug+"/"),slug);
  assert.equal(other.match(/<li><a /g)?.length,port==="ALC"?4:2);
  for(const key of ["air-time","air-depart","air-ready",...(id==="torrevieja"?[]:["ride-early","ride-start"])]){
    assert.equal(html.split('id="'+key+'"').length,2,slug+" "+key);
  }
  if(["fuengirola","benidorm","calp"].includes(id)){
    for(const key of ["kyytihinta","ride-ticket","ride-onward","ride-quote","ride-early"]){
      assert.equal(html.split('id="'+key+'"').length,2,slug+" "+key);
    }
    assert.ok(html.indexOf('id="kyytihinta"')<html.lastIndexOf("Kiwitaxi"));
  }
}

import { dayTotal } from "../public/assets/day-cost.mjs";
assert.equal(dayTotal([0,0,700,700],2,0,2500,"malaga").total,4500);
assert.equal(dayTotal([0,0,700,0],2,0,0,"malaga").tickets,1400);
assert.equal(dayTotal([270,0],2,150,0,"alicante").tickets,690);
assert.equal(dayTotal([700,700,300,400],2,0,0,"cartagena").tickets,3800);
assert.equal(dayTotal([700,700,0,0],2,0,0,"cartagena").tickets,2800);
// Each outing has a short and a longer map, even with no JS support.
for (const city of ["alicante","malaga","valencia","fuengirola","benidorm","cartagena"]) {
  const page = readFileSync(path.join(publicRoot,"kohteet",city,"index.html"),"utf8");
  const block = page.match(/<section class="outing"[\s\S]*?<\/section>/)?.[0];
  assert.ok(block && page.includes('href="#paivaohjelma"'),city);
  const expanded=["malaga","cartagena","alicante"].includes(city);
  assert.equal((block.match(/class="outing-plan"/g)||[]).length,expanded?4:3,city);
  if(expanded) {
    assert.ok(page.includes('id="paivan-hinta"') && page.includes('href="/budjetti/#lomabudjetti" data-trip-preset="kohde='+city+'"'));
    assert.equal((page.match(/class="day-item"/g)||[]).length,city==="alicante"?2:4);
  }
  assert.equal((block.match(/class="outing-map"/g)||[]).length,expanded?8:6,city);
  for (const [,href] of block.matchAll(/class="outing-map" href="([^"]+)"/g)) {
    const target = new URL(href.replaceAll("&amp;","&"));
    assert.equal(target.hostname,"www.google.com");
    assert.ok(target.searchParams.get("query") || (target.searchParams.get("origin") && target.searchParams.get("destination") && target.searchParams.get("travelmode")==="walking"));
  }
  const offer = {malaga:"pompidou",valencia:"valencia",benidorm:"benidorm",cartagena:"cartagena"}[city];
  if (offer) {
    const links=[...block.matchAll(/href="(https:\/\/tp\.media[^"]+)" rel="sponsored"/g)];
    assert.equal(links.length,1,city);
    const params=new URL(links[0][1].replaceAll("&amp;","&")).searchParams;
    assert.equal(params.get("sub_id"),"paiva_"+offer);
    assert.equal(params.get("trs"),"617588");
    assert.equal(new URL(params.get("u")).hostname,"www.tiqets.com");
  }
}


import {offer as rentalOffer} from "../public/assets/rental.mjs";
const rentalQuote = ["140","65","45","20","65","900","1100"];
assert.deepEqual(rentalOffer(rentalQuote),{cost:27000,pickup:96500,risk:110000,invalid:false,week:[14000,4500,2000,6500]});
assert.equal(rentalOffer(["140,51",...rentalQuote.slice(1)]).cost,27051);
assert.equal(rentalOffer(["",...rentalQuote.slice(1)]).cost,null);
assert.equal(rentalOffer([...rentalQuote.slice(0,4),"206","100","0"]).invalid,true);
assert.equal(rentalOffer([...rentalQuote.slice(0,5),"","0"]).pickup,null);
assert.equal(rentalOffer(rentalQuote.map(()=>"0")).cost,0);

import {foodPlan as compareFood} from "../public/assets/elinkustannukset.mjs";
assert.deepEqual(compareFood(16.23,20,2,1,17.70,3,80),{week:3246,reference:4000,month:14066,difference:3267,daily:10534,seven:73736});
assert.equal(compareFood(16.23,null,2,2,0,0,0).reference,3616);
assert.equal(compareFood(10,8,1,2,5,3,80).seven,68200);
assert.equal(compareFood(10,0,1,2,0,0,0).reference,0);
assert.equal(compareFood(10,8,1,2,null,3,80),null);

import {monthPicks,priorities} from "../public/assets/month-picks.mjs";
for(const m of [1,2,3,4,5,6,9]){
  for(const [key] of priorities){
    const hits=monthPicks(m,key,["valencia","alicante"]);
    assert.equal(hits.length,key==="sea"?22:key==="kids"?2:24);
    assert.ok(hits.every(hit=>Number.isFinite(hit.value)));
    if(key==="sea")assert.ok(!hits.some(hit=>["murcia","huelva"].includes(hit.id)));
    if(key!=="kids")assert.ok(hits.slice(1).every((hit,i)=>key==="rain"?hits[i].value<=hit.value:hits[i].value>=hit.value));
  }
}
