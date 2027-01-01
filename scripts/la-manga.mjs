import { lagoonMap } from "./menor-coast.mjs";
import { beachCheck } from "./menor-water.mjs";
import { areaWalks, routeHelp } from "./area-walks.mjs";
import { hotelChoice } from "./expedia-links.mjs";
import { laMangaView } from "./costa-calida-map.mjs";

const map = "/artikkelit/costa-calida-ilman-autoa/#kartta-la-manga-del-mar-menor";
const areas = [
  ["entremares", "Entremares", "Ensimmäinen kilometri", "Jos käyt usein Cabo de Palosissa, etsi asuntoa kannaksen eteläpäästä. Välimeren ranta on Hotel Entremaresin kohdalla. Pysäkillä käyvät linjat 43 ja 44."],
  ["plaza-bohemia", "Plaza Bohemia", "Rannat kilometrien 2,5–4 kohdalla", "Täältä pääset kävellen kummallekin puolelle kannasta. Galúan hiekkaranta on lähempänä aukiota. Cala del Pinoon on pidempi kävely Monte Blancon suuntaan."],
  ["puerto-tomas-maestre", "Tomás Maestren satama", "Mistralin ranta kohdassa 12,2–12,8 km", "Jos haluat uida Mar Menorissa, tarkista matka sataman eteläpuolelle Playa Mistralille. Satama-altaan kiertäminen voi pidentää kävelyä. Etsi bussin 44 pysäkki Puerto Tomás Maestre."],
];
function pin([id, label], index) {
  const [west,south,east,north] = laMangaView.bounds;
  const [lon,lat] = laMangaView.places.find(p => p.id === id).coordinates;
  const left = (100 * (lon-west)/(east-west)).toFixed(2);
  const top = (100 * (north-lat)/(north-south)).toFixed(2);
  return `<a href="#lm-${id}" style="left:${left}%;top:${top}%" aria-label="${index+1}. ${label}">${index+1}</a>`;
}
export const laManga = {
  title:"La Manga del Mar Menor – kartta, rannat ja majoitus | Espanjaopas",
  first:lagoonMap,
  description:"Missä päin La Mangaa hotelli on? Etsi Gran Vían kilometrikohta kartalta, vertaa Mar Menorin ja Välimeren rantoja ja tarkista matka pysäkiltä rantaan.",
  introduction:"Mar Menor on suolainen laguuni Espanjan kaakkoisrannikolla Murcian alueella. La Manga on kapea hiekkakannas, joka erottaa laguunin Välimerestä. Jos haluat kokeilla molempia rantoja kävellen, aloita Plaza Bohemian ympäristöstä.",
  includesLodging:true,
  links:'<a class="profile-link" href="#la-manga-kartta">La Mangan kartta</a><a href="#mar-menor-kartta">Mar Menor kartalla</a><a href="#mar-menor">La Mangan rannat</a><a href="#uimavesi">Uimaveden laatu</a>',
  html:`<section class="lm-coast" id="mar-menor" aria-labelledby="lm-title">
    <h2 id="lm-title">Mar Menor vai Välimeri?</h2>
    <p>La Mangan länsipuolella on Mar Menor ja idässä Välimeri. Galúa ja Cala del Pino eivät ole suoraan vastakkain. Plaza Bohemian pysäkiltä Galúan ja Cala del Pinon kautta takaisin pysäkille kertyy noin 3 km. Varaa kävelyyn noin 45 minuuttia ja rantataukoihin oma aikansa.</p>
    <div class="lm-shores">
      <article><p class="eyebrow">Länsi · Mar Menor</p><h3>Cala del Pino</h3>
      <p>Noin 150 metriä pitkä hiekkapoukama avautuu länteen. Täällä voit katsella auringonlaskua laguunin yli. Etsi rantaa Gran Vían kilometrien 3 ja 4 kohdalta.</p>
      <a href="${map}-cala-del-pino">Pysäkiltä noin 1 km · 15 min kävellen</a><a href="#vesi-cala-del-pino">Cala del Pinon uimavesi</a></article>
      <article><p class="eyebrow">Itä · Välimeri</p><h3>Playa Galúa</h3>
      <p>Jos haluat kävellä pitkään hiekalla, valitse lähes kilometrin mittainen Galúa. Rannalle pääsee Gran Vían kilometrin 2,5 kohdalta.</p>
      <a href="${map}-playa-galua">Pysäkiltä noin 500 m · 8 min kävellen</a><a href="#vesi-galua">Galúan uimavesi</a></article>
    </div>
    <p class="small-note">Matkat Plaza Bohemian pysäkiltä rannan tuntumaan perustuvat <a href="https://routing.openstreetmap.de/">OSRM:n kävelyreitteihin</a> (<a href="https://www.openstreetmap.org/copyright">© OpenStreetMapin tekijät</a>). Ajat on arvioitu 4 km:n tuntivauhdilla.</p>
  </section>
  <section class="lm-locations" id="la-manga-kartta" aria-labelledby="majoitusalueet">
    <figure><div class="lm-map">
      <img src="/assets/costa-calida-map-la-manga.webp" width="950" height="1500" loading="lazy" decoding="async" alt="La Manga etelästä pohjoiseen. Entremares on alhaalla, Plaza Bohemia siitä pohjoiseen ja Tomás Maestren satama ylhäällä.">
      <span>Mar Menor</span><span>Välimeri</span>${areas.map(pin).join("")}
    </div><figcaption>Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja merkinnät Espanjaopas.</figcaption></figure>
    <div><h2 id="majoitusalueet">La Mangan kartta ja majoitusalueet</h2>
    <p>Gran Vían kilometriluvut kasvavat etelästä pohjoiseen. Jos hotellin osoitteessa lukee esimerkiksi km 12,5, etsi kartalta numero 3. Se on Mistralin rannan ja sataman suunta, kaukana Plaza Bohemiasta.</p>
    ${routeHelp}<div data-places="manga">${areas.map(([id,name,km,copy],i)=>`<article id="lm-${id}"><h3><span>${i+1}</span> <a href="${map}-${id}">${name} ↗</a></h3><strong>${km}</strong><p>${copy}</p>${areaWalks("manga",i)}</article>`).join("")}</div>
    <a href="${map}">Avaa suurempi kartta ja pysäkkitiedot →</a>
    <p class="small-note">Rantojen sijainnit Gran Víalla · <a href="https://www.turismoregiondemurcia.es/es/playa/playa-galia-591/">Galúa</a> · <a href="https://www.turismoregiondemurcia.es/es/playa/cala-del-pino-577/">Cala del Pino</a> · <a href="https://www.turismoregiondemurcia.es/es/playa/playa-mistral-696/">Mistral</a></p>
    <a href="#mar-menor-kartta">Vertaa myös laguunin muita rantoja kartalla ↑</a>
    ${hotelChoice("la-manga-del-mar-menor")}</div>
  </section>
  ${beachCheck("la-manga-del-mar-menor")}
  <section class="lm-base" aria-labelledby="lm-bus"><h2 id="lm-bus">La Mangaan ilman autoa</h2>
    <p><a href="/kohteet/cartagena/#cartagena-paivassa">Cartagenasta</a> pääset <a href="https://www.transportesurbanoscartagena.es/linea/43">linjalla 43</a> Entremaresiin ja Plaza Bohemialle. Jos vuoro päättyy El Pedruchilloon ja jatkat pohjoiseen, tarkista vaihto <a href="https://www.transportesurbanoscartagena.es/tiempos-de-espera/linea/44">linjalle 44</a>. Valitse Tomás Maestren satamaan tai Veneziolaan menevä vuoro. Kaikki linjan 44 bussit eivät kulje satamaan asti.</p>
    <h3>Entä jos majoittuisit laguunin toiselle rannalle?</h3>
    <p>Jos haluat kävellä rantakatua pitkin keskustaan, katso <a href="/kohteet/los-alcazares/#rantaretki">Los Alcázaresin kävelyreittejä</a>. Jos haluat yhdistää rantaan kävelyn suola-altailla, tutustu <a href="/kohteet/san-pedro-del-pinatar/#rantaretki">Lo Pagánin myllyreitteihin</a>. La Mangan etu on lyhyt matka laguunilta avomerelle Plaza Bohemian kohdalla.</p>
    <a href="/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/#valitse-tukikohta">Vertaa Los Alcázaresia ja San Pedro del Pinataria →</a>
  </section>`,
};
