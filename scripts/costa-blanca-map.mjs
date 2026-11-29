import assert from "node:assert/strict";
import { guideComparisonHref } from "./travel-guide-expansion.mjs";

const airportBuses = "https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html";
const tramPlanner = "https://www.tramalacant.es/ca/consulta-horaris-i-planificador/";
const torreviejaStation = "https://torrevieja.es/es/otros-lugares-interes/estacion-autobuses-torrevieja";
const torreviejaBeaches = "https://torrevieja.es/es/ciudad/lugares/playas";
const torreviejaBus = "https://hola-torrevieja.avanzagrupo.com/hc/es-es/articles/53579736916628-Zonas-urbanizaciones-y-puntos-de-inter%C3%A9s";
const alicanteGuide = "/artikkelit/alicante-ilman-autoa/";
const torreviejaGuide = "/artikkelit/torrevieja-majoitusalueet/";
const airportGuide = "/artikkelit/alicanten-lentokentalta-torreviejaan/";
const guardamarProfile = "/kohteet/guardamar-del-segura/";
const benidormProfile = "/kohteet/benidorm/";
const guardamarTransport = "https://guardamarturismo.com/en/how-to-get-to-guardamar-del-segura-tourism-in-guardamar/";
const benidormStation = "https://www.benidorm.org/es/filmoffice/localizaciones/espacios-privados/estacion-de-autobuses";
const benidormBeaches = "https://www.benidorm.org/es/ayuntamiento/concejalias/playas/carta-de-servicios-playas";
const benidormVisitorMap = "https://contenidos.benidorm.org/sites/default/files/descargas/2025-05/Map%20of%20streets%20and%20hotels_0.pdf#page=2";

const luceros = {
  id: "luceros",
  name: "Luceros",
  kind: "transfer",
  coordinates: [-0.4912, 38.3460],
  description: "Alicanten keskustan vaihtopaikka. Lentoaseman C6-bussilta voit jatkaa TRAMilla rannikon suuntaan.",
  links: [[alicanteGuide + "#kenttakyyti", "Alicanten saapumisohje"], [tramPlanner, "TRAMin reittihaku"]],
};
const torreviejaBusStation = {
  id: "bussiasema",
  name: "Torreviejan bussiasema",
  kind: "transfer",
  coordinates: [-0.671193, 37.979295],
  description: "Suora lentoasemabussi saapuu tänne. Jalankulkuovi on osoitteessa Calle del Mar 40. Tarkista oman majapaikkasi kävelyreitti tai jatkobussi.",
  links: [[airportGuide + "#asemalta-majoitukseen", "Bussiasemalta majapaikkaan"], [torreviejaStation, "Kaupungin asematiedot"]],
};

const guardamarStation = {
  id: "bussiasema",
  name: "Guardamarin bussiasema",
  kind: "transfer",
  coordinates: [-0.65607, 38.08791],
  description: "Aenan mukaan CE-714-linja yhdistää lentoaseman Guardamariin. Varmista oman vuorosi saapumis- tai lähtöpysäkki ja paluuaikataulu.",
  links: [[guardamarProfile, "Guardamarin kohdeopas"], [airportBuses, "Lentoasemabussit"], [guardamarTransport, "Guardamarin saapumisohje"]],
};
const benidormBusStation = {
  id: "bussiasema",
  name: "Benidormin bussiasema",
  kind: "transfer",
  coordinates: [-0.1249, 38.54946],
  description: "Aenan mukaan lentoasemalta kulkee ALSAn suora bussi Benidormiin. Varmista lipusta jättöpysäkki ja katso jatkoyhteys hotellille. TRAM-asema on eri paikassa.",
  links: [[benidormProfile, "Benidormin kohdeopas"], [airportBuses, "Lentoasemabussit"], [benidormStation, "Bussiaseman sijainti"]],
};

// Extents match the IGNBaseTodo WMS exports in EPSG:4326, with longitude first.
const views = [
  {
    id: "yleiskuva", label: "Yleiskuva", image: "overview", title: "Lentoasema ja vaihtopaikat",
    bounds: [-0.875, 37.945, -0.004, 38.602], dimensions: [1000, 960],
    alt: "Costa Blancan rannikko Benidormista pohjoisessa Torreviejaan etelässä.",
    intro: "Valitse kaupunkisi vaihto- tai saapumispaikka. Lentoasemalta löytyy bussiyhteys kaikkiin neljään kartan kaupunkiin.",
    places: [
      {
        id: "lentoasema",
        name: "Alicante–Elchen lentoasema (ALC)",
        kind: "airport",
        coordinates: [-0.5576, 38.2856],
        offset: [-15, 9],
        description: "Valitse C6 Alicanteen, Avanza Torreviejaan, Bus Sigüenza Guardamariin tai ALSA Benidormiin. Tarkista vuoro matkapäivällesi ennen kuin varaat jatkoyhteyden.",
        links: [[airportGuide, "Lentoasemalta Torreviejaan"], [airportBuses, "Aenan bussiyhteydet"]],
      },
      { ...luceros, offset: [8, -12] },
      { ...torreviejaBusStation, offset: [0, -6] },
      { ...guardamarStation, id: "guardamar" },
      { ...benidormBusStation, id: "benidorm" },
    ],
  },
  {
    id: "alicante", label: "Alicante", image: "alicante", title: "Alicanten vaihtopaikka, majoitusalueet ja rannat",
    bounds: [-0.507, 38.319, -0.377, 38.387], dimensions: [1200, 800],
    alt: "Alicanten keskusta vasemmalla ja San Juanin rantavyöhyke oikealla.",
    intro: "Keskustan tukikohta helpottaa vaihtoja. Pitkälle San Juanin rannalle voit suunnitella ratikkamatkan.",
    places: [
      { ...luceros, offset: [-16, -35] },
      {
        id: "vanhakaupunki",
        name: "Vanhakaupunki ja Santa Cruz",
        kind: "stay",
        coordinates: [-0.4814, 38.3472],
        offset: [4, -43],
        description: "Valitse majoitus täältä, jos haluat kävellä satamaan ja Postiguetille. Santa Cruzin rinteessä tarkista portaat ja reitti matkatavaroiden kanssa.",
        links: [[alicanteGuide + "#majoitus", "Alicanten majoitusalueet"], ["https://alicanteturismo.com/en/alicante-in-3-days/", "Alicanten matkailuopas"]],
      },
      {
        id: "postiguet",
        name: "Playa del Postiguet",
        kind: "beach",
        coordinates: [-0.476578, 38.343825],
        offset: [24, 21],
        description: "Keskustan kaupunkiranta linnan alapuolella. Yhdistä rantakävely satamaan ja Explanadaan.",
        links: [[alicanteGuide + "#kaksi-paivaa", "Kahden päivän ohjelma"], ["https://alicanteturismo.com/en/playas/postiguet-beach/", "Postiguetin rantatiedot"]],
      },
      {
        id: "san-juan",
        name: "Playa de San Juan",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-0.409887, 38.368393],
        description: "Rantapainotteinen tukikohta. Valitse majoitus sen mukaan, mitä rantaosuutta käytät, ja tarkista TRAMin paluuyhteys.",
        links: [[alicanteGuide + "#kenttakyyti", "Rannalle ilman autoa"], ["https://alicanteturismo.com/en/playas/san-juan-beach/", "San Juanin rantatiedot"]],
      },
    ],
  },
  {
    id: "torrevieja", label: "Torrevieja", image: "torrevieja", title: "Torreviejan vaihtopaikka, majoitusalueet ja rannat",
    bounds: [-0.732, 37.961, -0.601, 38.030], dimensions: [1200, 800],
    alt: "Torreviejan keskusta etelässä ja La Mata pohjoisessa Välimeren rannalla.",
    intro: "Valitse oma ranta ja tarkista reitti bussiasemalta majapaikkaan.",
    places: [
      { ...torreviejaBusStation, offset: [-10, -42] },
      {
        id: "keskusta",
        name: "Torreviejan keskusta",
        kind: "stay",
        coordinates: [-0.68272, 37.97749],
        offset: [-37, 14],
        description: "Plaza de la Constitución on hyvä lähtökohta keskusta-asuntojen vertailuun. Katso osoitteesta kävelyreitit lähikauppaan, rantaan ja bussiasemalle.",
        links: [[torreviejaGuide + "#alueet", "Torreviejan majoitusalueet"], ["https://torrevieja.es/es/visitas-interes/plaza-constitucion-torrevieja", "Kaupungin aukio-opas"]],
      },
      {
        id: "playa-del-cura",
        name: "Playa del Cura",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-0.6683, 37.9772],
        offset: [24, 21],
        description: "Ranta lähellä keskustaa. Jos yövyt tässä, tarkista kävelyreitti laukkujen kanssa bussiasemalta. Rantapäivän voi yhdistää Paseo Juan Aparicion kävelyyn.",
        links: [[torreviejaGuide + "#lomapaivat", "Mitä tehdä eri alueilla?"], [torreviejaBeaches, "Torreviejan rantalista"]],
      },
      {
        id: "los-locos",
        name: "Los Locos",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-0.6604, 37.9846],
        offset: [33, -1],
        description: "Valitse tämä alue, jos haluat päivittäin Los Locosin rannalle. Katso reitti lähikauppaan ja vaihtoehdot palata keskustasta illalla.",
        links: [[torreviejaGuide + "#alueet", "Vertaa Los Locosia muihin alueisiin"], [torreviejaBeaches, "Torreviejan rantalista"]],
      },
      {
        id: "la-mata",
        name: "La Mata",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-0.6527, 38.0167],
        description: "Pitkän rannan tukikohta. Valitse rantasisäänkäynti ensin ja tarkista, mikä bussipysäkki toimii omalta osoitteelta keskustaan.",
        links: [[torreviejaGuide + "#alueet", "Majoittuminen La Matassa"], [torreviejaBus, "Avanzan alue- ja linjaopas"]],
      },
    ],
  },
  {
    id: "guardamar-del-segura", label: "Guardamar", image: "guardamar", title: "Guardamarin bussiasema, keskusta ja ranta",
    bounds: [-0.679, 38.074, -0.621, 38.105], dimensions: [1200, 800],
    alt: "Guardamarin keskusta lännessä ja Playa Centre sekä rantapuistot itäpuolella.",
    intro: "Vertaa bussiasemalta käveltävää keskustaa ja majoitusta Playa Centren tuntumassa. Keskustan ja rannan välissä voit kulkea puiston kautta.",
    places: [
      { ...guardamarStation, offset: [-28, 25] },
      {
        id: "keskusta",
        name: "Guardamarin keskusta",
        kind: "stay",
        coordinates: [-0.65441, 38.09006],
        offset: [-14, -30],
        description: "Aloita majoitushaku Plaça de la Constitució -aukion ympäriltä, jos haluat asioida keskustassa jalan. Katso omalta osoitteelta kävely bussiasemalle sekä rannalle.",
        links: [[guardamarProfile, "Guardamarin kohdeopas"], ["https://guardamarturismo.com/iglesia-de-san-jaime/", "Historiallinen keskusta"]],
      },
      {
        id: "reina-sofia",
        name: "Parque Reina Sofía",
        kind: "outdoors",
        coordinates: [-0.65114, 38.08838],
        offset: [16, -31],
        description: "Puisto keskustan ja rannikon välissä. Yhdistä se rantapäivän kävelyyn tai valitse määränpääksi puisto, jos haluat viettää hetken varjossa.",
        links: [[guardamarProfile, "Guardamarin kohdeopas"], ["https://guardamarturismo.com/en/reina-sofia-park-in-guardamar/", "Reina Sofían puisto"]],
      },
      {
        id: "playa-centre",
        name: "Playa Centre",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-0.6472, 38.0837],
        offset: [30, 14],
        description: "Keskustan ranta rantapromenadin varrella. Jos yövyt lähellä rantaa, tarkista erikseen illan asiointireitti ja kävely bussiasemalle matkatavaroiden kanssa.",
        links: [[guardamarProfile, "Guardamarin kohdeopas"], ["https://www.comunitatvalenciana.com/es/alacant-alicante/guardamar-del-segura/playas/playa-centre", "Playa Centren rantatiedot"]],
      },
    ],
  },
  {
    id: "benidorm", label: "Benidorm", image: "benidorm", title: "Benidormin asemat, majoitusalueet ja rannat",
    bounds: [-0.171, 38.516, -0.089, 38.560], dimensions: [1200, 800],
    alt: "Benidormin asemat keskustan pohjoispuolella. Ponienten ranta on lännessä ja Levanten itäpuolella.",
    intro: "Lentoasemabussi ja Alicanten TRAM ovat kaksi eri saapumistapaa. Tarkista ensin, kummalta asemalta olet jatkamassa majoitukseen.",
    places: [
      { ...benidormBusStation, offset: [15, 1] },
      {
        id: "tram",
        name: "Benidormin TRAM-asema",
        kind: "transfer",
        coordinates: [-0.13492, 38.54815],
        offset: [-16, 0],
        description: "Alicantesta rannikkoa pitkin tuleva linja 1 kulkee Benidormiin. Hae asemaa nimellä Benidorm ja tarkista myös viimeinen osuus majapaikkaan.",
        links: [[benidormProfile, "Benidormin kohdeopas"], [tramPlanner, "TRAMin reittihaku"]],
      },
      {
        id: "vanhakaupunki",
        name: "Vanhakaupunki",
        kind: "stay",
        coordinates: [-0.1311, 38.5345],
        description: "Vanhakaupunki sijaitsee Levanten ja Ponienten välissä. Harkitse sitä, jos haluat kävellä molemmille rannoille ja käydä iltaisin keskustassa. Tarkista mäet ja portaat omalta osoitteeltasi.",
        links: [[benidormProfile, "Benidormin kohdeopas"], [benidormVisitorMap, "Benidormin kaupungin matkailukartta"]],
      },
      {
        id: "levante",
        name: "Playa de Levante",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-0.1154, 38.5355],
        description: "Rantavyöhyke vanhankaupungin itäpuolella. Valitse majoitus tämän rannan läheltä, jos haluat useimmiten juuri Levantelle. Tarkista kulku majoituksen ovelta, sillä korttelin sijainti vaikuttaa kävelyyn.",
        links: [[benidormProfile, "Benidormin kohdeopas"], [benidormBeaches, "Benidormin viralliset rantatiedot"]],
      },
      {
        id: "poniente",
        name: "Playa de Poniente",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-0.1484, 38.5324],
        description: "Pitkä rantavyöhyke vanhankaupungin länsipuolella. Jos olet varaamassa asuntoa kauempaa rannasta, tarkista kävelyreitti kauppaan ja rantapromenadille.",
        links: [[benidormProfile, "Benidormin kohdeopas"], [benidormBeaches, "Benidormin viralliset rantatiedot"]],
      },
    ],
  },
];

const placeKinds = Object.freeze({
  airport: "Lentoasema",
  transfer: "Vaihtopaikka",
  stay: "Majoitusalue",
  beach: "Ranta",
  outdoors: "Puisto",
});

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderMapView(view) {
  const [west, south, east, north] = view.bounds;
  const [width, height] = view.dimensions;
  const panelId = "kartta-" + view.id;
  const markers = [];
  const names = [];
  const cards = [];
  for (const [index, place] of view.places.entries()) {
    const number = index + 1;
    const id = `${panelId}-${place.id}`;
    const [longitude, latitude] = place.coordinates;
    const x = 100 * (longitude - west) / (east - west);
    const y = 100 * (north - latitude) / (north - south);
    assert.ok(x > 0 && x < 100 && y > 0 && y < 100, `Map marker outside its map: ${id}`);
    const shift = place.offset ?? [0, 0];
    const angle = Math.atan2(shift[1], shift[0]) * 180 / Math.PI;
    const position = `--x:${x.toFixed(2)}%;--y:${y.toFixed(2)}%;--dx:${shift[0]}px;--dy:${shift[1]}px;--line:${Math.hypot(...shift).toFixed(1)}px;--angle:${angle.toFixed(1)}deg`;
    const name = escapeHtml(place.name);
    const category = escapeHtml(place.category ?? placeKinds[place.kind]);
    const links = place.links.map(([href, label]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("");
    markers.push(`<li class="coast-map-marker coast-map-kind--${place.kind}" style="${position}"><a href="#${id}" class="coast-map-pin" data-map-select aria-label="${number}. ${name}, ${category.toLowerCase()}">${number}</a></li>`);
    names.push(`<li><a class="coast-map-name coast-map-kind--${place.kind}" href="#${id}" data-map-select><span class="coast-map-number" aria-hidden="true">${number}</span>${name}</a></li>`);
    cards.push(`<article id="${id}" class="coast-map-card coast-map-kind--${place.kind}" data-map-place tabindex="-1" aria-labelledby="${id}-nimi"><p class="small-note">${category}</p><h4 id="${id}-nimi">${number}. ${name}</h4><p>${escapeHtml(place.description)}</p><ul>${links}</ul></article>`);
  }
  return `<section id="${panelId}" class="coast-map-panel" data-map-panel aria-labelledby="${panelId}-otsikko">
            <h3 id="${panelId}-otsikko">${escapeHtml(view.title)}</h3><p>${escapeHtml(view.intro)}</p>
            <div class="coast-map-layout">
              <figure class="coast-map-figure">
                <img src="/assets/costa-blanca-map-${view.image}.webp" alt="${escapeHtml(view.alt)}" width="${width}" height="${height}" loading="lazy" decoding="async">
                <ul class="coast-map-markers" aria-label="Kartan kohdemerkit">${markers.join("")}</ul>
              </figure>
              <div class="coast-map-details">
                <ul class="coast-map-names" aria-label="Valitse kohde" hidden>${names.join("")}</ul>
                <div class="coast-map-cards">${cards.join("")}</div>
              </div>
            </div>
          </section>`;
}

export function renderCostaBlancaMapSection() {
  const may = guideComparisonHref(5, ["alicante", "torrevieja", "benidorm", "guardamar-del-segura"]);
  const september = guideComparisonHref(9, ["torrevieja", "alicante", "guardamar-del-segura", "benidorm"]);
  const legend = Object.entries(placeKinds).map(([kind, label]) =>
    `<li class="coast-map-kind--${kind}"><span class="coast-map-legend-key" aria-hidden="true"></span>${label}</li>`
  ).join("");
  const viewButtons = views.map(({ id, label }, index) =>
    `<button type="button" aria-pressed="${index === 0}" aria-controls="kartta-${id}">${escapeHtml(label)}</button>`
  ).join("");
  return {
    id: "kartta",
    heading: "Costa Blanca ilman autoa kartalla",
    html: `<div class="coast-map" data-coast-map>
          <p>Valitse kartalta numero tai selaa kohdeluetteloa. Merkinnät auttavat hahmottamaan sijainnit. Ajantasaiset reitit ja vuorot löydät kohteiden linkeistä.</p>
          <div class="coast-map-views" role="group" aria-label="Valitse karttanäkymä" hidden>
            ${viewButtons}
          </div>
          <ul class="coast-map-legend" aria-label="Karttamerkkien selite">${legend}</ul>
          ${views.map(renderMapView).join("\n          ")}
          <div class="coast-map-comparisons">
            <h3>Vertaa samoja kohteita eri kuukausina</h3>
            <p><a class="profile-link" href="${may}">Vertaa toukokuussa</a> <a class="profile-link" href="${september}">Vertaa syyskuussa</a></p>
          </div>
          <p class="small-note">Karttapohja © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Pohjakartat on rajattu ja tallennettu WebP-muotoon. Karttamerkit ovat Espanjaoppaan lisäämiä.</p>
        </div>`,
  };
}
