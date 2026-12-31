import { locationCost } from "./location-cost.mjs";
import { routes } from "./fuengirola-routes.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";

const areas = [
  ["Keskusta","Fuengirola","Fuengirolan keskusta","553248633937777995","centro",
   "Pääteasemalta ehdit torille kahville ennen kuin jatkat satamaan. Sohailiin on selvästi pidempi matka. Varaa voimia myös paluuseen.",
   ["Plaza de la Constitución","Venesatama","Playa de Fuengirola","Bioparc","Miramarin ostoskeskus","Sohailin linna"]],
  ["Los Boliches","Los Boliches","Los Bolichesin ranta","6222126","boliches",
   "Asemalta pääset muutamassa minuutissa suomalaiselle seurakuntakodille. Se on osoitteessa Avenida de las Salinas 3. Rannalle lähdet asemalta toiseen suuntaan.",
   ["Los Bolichesin ranta","Suomalainen seurakuntakoti"]],
  ["Torreblanca","Torreblanca","Torreblancan ranta","6231703","torreblanca",
   "Jos vietät päivät rannalla, etsi majoitusta radan ja meren välistä. Ylempänä rinteessä kotimatkasta voi tulla raskas kauppakassien kanssa.",
   ["Torreblancan ranta"]],
  ["Carvajal","Carvajal","Carvajalin ranta","6355789","carvajal",
   "Ranta näyttää kartalla olevan aivan aseman vieressä. Kävelytie kiertää, ja paluumatkalla asemalle on nousua. Tarkista kulku myös hotellin ovelle.",
   ["Carvajalin ranta"]]
];
const priorities = [
  ["Ilman autoa",0,"Keskustassa pääset junalta kävellen kauppoihin, satamaan ja Bioparciin."],
  ["Suomalaiset palvelut",1,"Los Bolichesissa seurakuntakodin kahvila ja kirjasto ovat noin 200 metrin päässä asemalta.",1],
  ["Lasten kanssa",0,"Bioparciin on pääteasemalta alle kilometri. Jos vietätte useimmat päivät rannalla, vertaile myös Los Bolichesia.",3],
  ["Rauhallinen ilta",3,"Carvajal on kauempana keskustan iltamenoista. Kysy huoneen sijainti suhteessa rataan ja rantakadun ravintoloihin."],
  ["Rantaloma",2,"Torreblancassa voit asua rantakadun varrella ja käydä keskustassa junalla. Tarkista, kummalla puolella rataa majoitus on."],
  ["Vähän mäkiä",1,"Etsi huonetta Los Bolichesin aseman ja meren välistä. Tarkista vielä portaat ja sisäänkäynti ennen varausta."],
  ["Junalla Málagaan",3,"Carvajalista junamatka Málagaan on näistä neljästä lyhin. Jos nousu rannalta mietityttää, valitse Los Boliches."]
];
const escape = s=>s.replaceAll("&","&amp;");
function panel([name,station,label,region,id,tip,places],i) {
  const hotel = new URL(hotelSearch("fuengirola","eo-fue-"+id).href);
  hotel.searchParams.set("url","https://www.expedia.fi/Hotel-Search?destination="+encodeURIComponent(label+", Fuengirola, Espanja")+"&regionId="+region);
  return `<article id="fue-${id}">
    <h3>${station} · C1-asema</h3>
    <ul>${places.map((place,j)=>{
      const {m,points,origin,end}=routes[i][j];
      const url="https://www.google.com/maps/dir/?api=1&amp;origin="+origin+"&amp;destination="+end+"&amp;travelmode=walking";
      return `<li><a href="${url}" data-route="${points}"><span>${place}</span><b>${m.toLocaleString("fi-FI")} m</b></a></li>`;
    }).join("")}</ul>
    <p>${tip} <a href="#majoitus-${i+1}">Lue lisää alueesta</a></p>
    <p><a href="/artikkelit/malagan-lentokentalta-fuengirolaan/#juna-${id}">Málagan lentoasemalta tänne · vertaa junaa ja suoraa kyytiä</a></p>
    <a class="fue-ad" href="${escape(hotel.href)}" target="_blank" rel="sponsored" referrerpolicy="no-referrer"><small>Mainoslinkki · Expedia</small>Vertaa hotelleja · ${label} ↗</a>
    <p><a data-lc-area="${name}" href="#sijaintikulut">Vertaa alueen matkakuluja ↓</a></p>
  </article>`;
}
const bike="https://tp.media/r?campaign_id=57&marker=770258&p=1767&sub_id=eo_fue_bike&trs=617588&u=https%3A%2F%2Fbikesbooking.com%2Fen%2Frent-a-bicycle-in-Fuengirola%2F";
export const fueGuide = `<section class="fue" id="fuengirola-kartta">
  <p class="eyebrow">Costa del Sol · Neljä asemaa</p>
  <h2>Fuengirolan nähtävyydet kartalla</h2>
  <p>Bioparciin on Fuengirolan pääteasemalta noin 900 metriä. Los Bolichesissa rannalle on asemalta noin 400 metriä. Valitse alue ja katso kävelymatka asemalta perille.</p>
  <div id="aluevalitsin"><noscript>Valitse alue alta. Kävelyohjeet avautuvat Google Mapsissa.</noscript><div class="fue-choice" hidden>
    <label for="fue-goal">Mikä on lomallasi tärkeintä?</label>
    <select id="fue-goal"><option value="">Valitse toive</option>${priorities.map(([text,i,reason,j=0],n)=>`<option value="${n}" data-area="${i}" data-place="${j}" data-tip="${reason}">${text}</option>`).join("")}</select>
    <p role="status"></p></div>
  </div>
  <nav aria-label="Fuengirolan alueet">${areas.map(([name,,,,id])=>`<a href="#fue-${id}">${name}</a>`).join("")}</nav>
  <div class="fue-grid">
    <div>
      <svg viewBox="0 0 1400 1500" role="img" aria-label="C1-asemat Fuengirolan keskustasta koilliseen">
        <image href="/assets/fuengirola-ign.webp" width="1400" height="1500"/>
        <g id="fue-stops">${areas.map(([name],i)=>{
          const [x,y]=routes[i][0].points.split(" ")[0].split(",").map(Number);
          return `<g data-stop="${i}" transform="translate(${x} ${y})"><rect x="-435" y="-49" width="435" height="98" rx="24" fill="#123e3c"/><text x="-229" y="19" text-anchor="middle" fill="white" font-size="56" font-weight="700">${name}</text><circle r="26" fill="#123e3c" stroke="white" stroke-width="10"/></g>`;
        }).join("")}</g>
        <g id="fue-line"></g>
      </svg>
      <div class="fue-caption" hidden><button type="button">Koko kaupunki</button><span aria-live="polite"></span></div>
      <a class="fue-go" hidden>Katso kävelyohjeet Google Mapsissa ↗</a>
    </div>
    <div class="fue-list">${areas.map(panel).join("")}</div>
  </div>
  <p><a href="/artikkelit/malagan-lentokentalta-fuengirolaan/#meno-paluu">Junalla hotelliin ja taksilla takaisin? Laske molempien kenttämatkojen hinta</a>.</p>
  <details><summary>Miten matkat on arvioitu?</summary><p>Matkat alkavat aseman lähimmältä kävelytieltä ja päättyvät kohteen tuntumaan. Rannoilla päätepiste on rannan lähellä, ei vesirajassa. Matkat on pyöristetty 50 metrin tarkkuuteen. Portaita, työmaita ja reitin esteettömyyttä ei ole tarkistettu paikan päällä. Google Maps voi ehdottaa eri reittiä.</p></details>
  <small>Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), rajattu. Reitit © <a href="https://www.openstreetmap.org/copyright">OpenStreetMapin tekijät</a> · <a href="https://routing.openstreetmap.de/">OSRM</a> · 21.12.2026</small>
  <h3>Pyörällä Fuengirolassa</h3><p>Tarkista noutopaikka ja pyörän koko ennen varausta. <a href="${escape(bike)}" rel="sponsored" target="_blank" referrerpolicy="no-referrer">Mainoslinkki · BikesBooking · Pyöränvuokraus Fuengirolassa ↗</a></p>
</section>
${locationCost(true)}`;
