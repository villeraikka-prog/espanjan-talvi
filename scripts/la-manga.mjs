import { areaWalks, routeHelp } from "./area-walks.mjs";
import { hotelChoice } from "./expedia-links.mjs";
import { laMangaView } from "./costa-calida-map.mjs";

const map = "/artikkelit/costa-calida-ilman-autoa/#kartta-la-manga-del-mar-menor";
const shore = "https://www.turismoregiondemurcia.es/es/playa/";
const areas = [
  ["entremares", "Entremares", "Ensimmäinen kilometri", "Jos käyt usein Cabo de Palosissa, etsi asuntoa kannaksen eteläpäästä. Välimeren ranta on Hotel Entremaresin kohdalla. Pysäkillä käyvät linjat 43 ja 44."],
  ["plaza-bohemia", "Plaza Bohemia", "Rannat kilometrien 2,5–4 kohdalla", "Täältä pääset kävellen kummallekin puolelle kannasta. Galúan hiekkaranta on lähempänä aukiota. Cala del Pinoon on pidempi kävely Monte Blancon suuntaan."],
  ["puerto-tomas-maestre", "Tomás Maestren satama", "Mistralin ranta kilometrien 12–13 kohdalla", "Jos haluat uida Mar Menorissa, tarkista matka sataman eteläpuolelle Playa Mistralille. Satama-altaan kiertäminen voi pidentää kävelyä. Etsi bussin 44 pysäkki Puerto Tomás Maestre."],
];
const nayade = town => "https://nayadeciudadano.sanidad.gob.es/Splayas/ciudadano/ciudadanoZonaAction.do?codCCAA=14&amp;codProvincia=30&amp;codMunicipio=" + (town === "Cartagena" ? "30016" : "30035");
const beaches = [
  ["Cala del Pino", "Mar Menor", "Cartagena", "PLAYA CALA DEL PINO", "cala-del-pino-577"],
  ["Galúa", "Välimeri", "Cartagena", "PLAYA GALUA", "playa-galua-591"],
  ["Mistral", "Mar Menor", "San Javier", "PLAYA MISTRAL", "playa%20mistral-696"],
  ["El Estacio", "Välimeri", "San Javier", "PLAYA EL ESTACIO", "playa-del-estacio-536"],
];
function pin([id, label], index) {
  const [west,south,east,north] = laMangaView.bounds;
  const [lon,lat] = laMangaView.places.find(p => p.id === id).coordinates;
  const left = (100 * (lon-west)/(east-west)).toFixed(2);
  const top = (100 * (north-lat)/(north-south)).toFixed(2);
  return `<a href="#lm-${id}" style="left:${left}%;top:${top}%" aria-label="${index+1}. ${label}">${index+1}</a>`;
}
export const laManga = {
  title:"La Manga ja Mar Menor – rannat, kartta ja majoitus | Espanjaopas",
  description:"Kumpi puoli La Mangasta sopii sinulle? Vertaa Mar Menorin ja Välimeren rantoja kartalla, valitse majoitus Gran Vían varrelta ja tarkista uimaveden laatu.",
  introduction:"Mar Menor on suolainen laguuni Espanjan kaakkoisrannikolla Murcian alueella. La Manga on kapea hiekkakannas, joka erottaa laguunin Välimerestä. Jos haluat kokeilla molempia rantoja kävellen, aloita Plaza Bohemian ympäristöstä.",
  includesLodging:true,
  links:'<a class="profile-link" href="#mar-menor">Rannat ja kartta</a><a href="#uimavesi">Uimaveden laatu</a>',
  html:`<section class="lm-coast" id="mar-menor" aria-labelledby="lm-title">
    <h2 id="lm-title">Mar Menor vai Välimeri?</h2>
    <p>La Mangan länsipuolella on Mar Menor ja idässä Välimeri. Plaza Bohemian pysäkiltä pääset molemmille rannoille, mutta ne eivät ole suoraan vastakkain.</p>
    <div class="lm-shores">
      <article><p class="eyebrow">Länsi · Mar Menor</p><h3>Cala del Pino</h3>
      <p>Noin 150 metriä pitkä hiekkapoukama avautuu länteen. Täällä voit katsella auringonlaskua laguunin yli. Etsi rantaa Gran Vían kilometrien 3 ja 4 kohdalta.</p>
      <a href="${map}-cala-del-pino">Pysäkiltä noin 1 km · 15 min kävellen →</a></article>
      <article><p class="eyebrow">Itä · Välimeri</p><h3>Playa Galúa</h3>
      <p>Jos haluat kävellä pitkään hiekalla, valitse lähes kilometrin mittainen Galúa. Rannalle pääsee Gran Vían kilometrin 2,5 kohdalta.</p>
      <a href="${map}-playa-galua">Pysäkiltä noin 500 m · 8 min kävellen →</a></article>
    </div>
    <p class="small-note">Matkat Plaza Bohemian pysäkiltä rannan tuntumaan perustuvat <a href="https://routing.openstreetmap.de/">OSRM:n kävelyreitteihin</a> (<a href="https://www.openstreetmap.org/copyright">© OpenStreetMapin tekijät</a>). Ajat on arvioitu 4 km:n tuntivauhdilla.</p>
  </section>
  <section class="lm-locations" aria-labelledby="majoitusalueet">
    <figure><div class="lm-map">
      <img src="/assets/costa-calida-map-la-manga.webp" width="950" height="1500" loading="lazy" decoding="async" alt="La Manga etelästä pohjoiseen. Entremares on alhaalla, Plaza Bohemia siitä pohjoiseen ja Tomás Maestren satama ylhäällä.">
      <span>Mar Menor</span><span>Välimeri</span>${areas.map(pin).join("")}
    </div><figcaption>Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja merkinnät Espanjaopas.</figcaption></figure>
    <div><h2 id="majoitusalueet">Missä päin La Mangaa kannattaa asua?</h2>
    <p>Katso majoitusilmoituksesta Gran Vían kilometriluku. Se kertoo, kuinka pitkällä kannaksella asunto sijaitsee. Kilometriluku kasvaa etelästä pohjoiseen. Valitse kartalta numero tai avaa pysäkkikartta alueen nimestä.</p>
    ${routeHelp}<div data-places="manga">${areas.map(([id,name,km,copy],i)=>`<article id="lm-${id}"><h3><span>${i+1}</span> <a href="${map}-${id}">${name} ↗</a></h3><strong>${km}</strong><p>${copy}</p>${areaWalks("manga",i)}</article>`).join("")}</div>
    <a href="${map}">Avaa suurempi kartta ja pysäkkitiedot →</a>
    ${hotelChoice("la-manga-del-mar-menor")}</div>
  </section>
  <section class="lm-water" id="uimavesi" aria-labelledby="lm-water-title">
    <p class="eyebrow">Rantakohtaiset näytteet</p><h2 id="lm-water-title">Miten tarkistan Mar Menorin uimaveden laadun?</h2>
    <p>La Mangan rannat kuuluvat kahteen kuntaan. Etsi uimavesiraportista juuri se ranta, jolle olet menossa. Saman kunnan rannat voivat olla eri puolilla kannasta.</p>
    <div class="lm-check">
      <div><label hidden for="lm-beach">Valitse ranta<select id="lm-beach">${beaches.map(([name,sea],i)=>`<option value="${i}">${name} · ${sea}</option>`).join("")}</select></label>
      <div aria-live="polite" aria-atomic="true">${beaches.map(([name,sea,town,point,slug])=>`<p data-lm-point><a href="${shore}${slug}/">${name} · ${sea} ↗</a><br>Kunta <strong>${town}</strong><br>Hae raportista <strong lang="es">${point}</strong><br><a class="lm-nayade" href="${nayade(town)}">NÁYADE · ${town} →</a></p>`).join("")}</div></div>
      <ol><li>Avaa <a href="https://www.murciasalud.es/en/web/sanidad-ambiental/aguas-de-bano-y-playas-de-la-region-de-murcia">MurciaSaludin uimavesiraportit</a>. Valitse kunnan alta uusin näytteenottoraportti (<i lang="es">Muestreo</i>).</li>
      <li>Etsi rannan nimi. Tarkista näytteen päivämäärä (<i lang="es">Fecha de muestreo</i>) ja tuore arvio (<i lang="es">Valoración provisional</i>). Vuosiluokitus voi koskea edellistä kautta.</li>
      <li>Vanha näyte ei kerro tämän päivän tilanteesta. Noudata rannalla olevia varoituksia, lippuja ja uimavalvojien ohjeita.</li></ol>
    </div>
    <p class="small-note">Rantojen nimet ja kunnat tarkistettu 15.12.2026. <a href="https://canalmarmenor.carm.es/laguna/calidad-de-las-aguas-de-bano/">Katso myös Murcian aluehallinnon uimavesitiedot</a>. Jos MurciaSalud ei avaudu, valitse rannan kohdalta NÁYADE. Kunta on valmiina. Hae kunnan rannat painikkeella <i lang="es">Buscar</i>. Tämän sivun <a href="#kuukausivertailu">merilämpötilat</a> kuvaavat Välimerta. Laguunin veden lämpötila voi poiketa niistä.</p>
    <script type="module" src="/assets/la-manga.mjs"></script>
  </section>
  <section class="lm-base" aria-labelledby="lm-bus"><h2 id="lm-bus">La Mangaan ilman autoa</h2>
    <p><a href="/kohteet/cartagena/#cartagena-paivassa">Cartagenasta</a> pääset <a href="https://www.transportesurbanoscartagena.es/linea/43">linjalla 43</a> Entremaresiin ja Plaza Bohemialle. Jos vuoro päättyy El Pedruchilloon ja jatkat pohjoiseen, tarkista vaihto <a href="https://www.transportesurbanoscartagena.es/tiempos-de-espera/linea/44">linjalle 44</a>. Valitse Tomás Maestren satamaan tai Veneziolaan menevä vuoro. Kaikki linjan 44 bussit eivät kulje satamaan asti.</p>
    <h3>Entä jos majoittuisit laguunin toiselle rannalle?</h3>
    <p>Jos haluat kävellä rantakatua pitkin keskustaan, katso <a href="/kohteet/los-alcazares/">Los Alcázaresin Manzanaresin rantaa</a>. Jos haluat yhdistää rantaan kävelyn suola-altailla, tutustu <a href="/kohteet/san-pedro-del-pinatar/">San Pedro del Pinatarin Lo Pagániin</a>. La Mangan etu on lyhyt matka laguunilta avomerelle Plaza Bohemian kohdalla.</p>
    <a href="/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/#valitse-tukikohta">Vertaa Los Alcázaresia ja San Pedro del Pinataria →</a>
  </section>`,
};
