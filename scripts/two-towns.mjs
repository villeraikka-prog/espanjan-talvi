import { hotelSearch } from "../public/assets/hotel-search.mjs";
import {plan} from "./pair-plan.mjs";
import { renderInterhomeLink } from "./interhome-links.mjs";

const flights = [
  "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_pair_air_agp&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_pair_air_alc&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F"
];
const rides = {
  "fuengirola": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_pair_fuengirola&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-fuengirola",
  "torrevieja": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_pair_torrevieja&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-torrevieja"
};
const ad = (url,brand,label) => `<a href="${url.replaceAll("&","&amp;")}" target="_blank" rel="sponsored">Mainoslinkki · ${brand} · ${label}</a>`;

export const chooser = `<div id="town-choice" hidden>
  <div class="pair-plan">
    <label for="pair-nights">Öitä (1–180)<input id="pair-nights" inputmode="numeric" value="7"></label>
    ${["Aikuisia","Lapsia"].map((label,i)=>`<label for="pair-${i}">${label}<select id="pair-${i}">${Array.from({length:13},(_,n)=>n).filter(n=>n||i).map(n=>`<option${n===(i?0:2)?" selected":""}>${n}</option>`).join("")}</select></label>`).join("")}
    <label for="pair-move">Liikkuminen<select id="pair-move"><option value="">Avoin</option><option value="walk">Ilman autoa</option><option value="car">Autolla</option></select></label>
    <label for="pair-cap">Majoitusbudjetti koko ajalle (€)<input id="pair-cap" inputmode="decimal" placeholder="Valinnainen"></label>
  </div>
  <fieldset><legend>Mikä matkalla ratkaisee?</legend>
  <div class="town-chips">${[
    ["sea","Haluan lämpimän meren"],["mild","Haluan lämpimiä päiviä"],
    ["rent","Etsin edullista kuukausiasuntoa"],["trips","Teen retkiä junalla"],
    ["local","Kaipaan suomenkielistä toimintaa"],["airport","Haluan helpon kenttämatkan"]
  ].map(([id,text])=>`<label for="want-${id}"><input type="checkbox" value="${id}" id="want-${id}">${text}</label>`).join("")}</div></fieldset>
  <div class="town-verdict" role="status" aria-atomic="true"></div>
  <div class="pair-actions"><a href="#town-bill">Vertaa omia hintoja ↓</a><a href="#pari-haut">Hae tarjoukset ↓</a>
  <button type="button" class="trip-action" id="clear-wishes">Tyhjennä toiveet</button></div>
  <details class="guide-refs"><summary>Miten suositus syntyy?</summary>
  <p>Ilman autoa matkustaminen ja junaretket antavat yhdessä enintään yhden edun Fuengirolalle. Kuukausiasuntoa etsivälle Torreviejan alempi vuokrataso on etu vähintään 28 yön matkalla. Omat majoitushinnat lisämaksuineen korvaavat vuokratilaston, kun molemmat tarjoukset ovat tiedossa.</p>
  <p>Päivän ylimmästä lämpötilasta ja merivedestä saa kummastakin edun, jos ero on vähintään aste. Vertailu käyttää valitsemasi kuukauden keskiarvoja. Jos tiedät jo matkapäivät, <a href="/lomaviikon-saa/">katso, kuinka usein sää on vastannut toiveitasi juuri sillä viikolla</a>. Tasatilanteessa täydellisten hintojen edullisempi vaihtoehto ratkaisee. <a href="/meriveden-lampotila-espanjassa/#rantakausi">Vertaa Fuengirolan ja Torreviejan rantakautta</a>.</p>
  <p>Jos vain toinen majoitus mahtuu budjettiin, suosittelemme sitä. Jos kumpikin ylittää rajan, kerromme ylitykset. Mainoslinkit eivät vaikuta tulokseen.</p></details>
</div>`;

const rows = [
  ["stay","Majoitus"],["fees","Majoituksen lisämaksut"],
  ["flight","Meno-paluulennot laukkuineen"],["ride","Kenttämatkat meno–paluu"],
  ["local","Muu liikkuminen"],["other","Ruoka, retket ja muut menot"]
];
export const costs = `<section class="guide-block" id="kulut">
  <h2>Kumpi tulee halvemmaksi?</h2>
  <p>Hae hinnat samoille päiville ja samalle seurueelle. Katso Los Bolichesissa kävelymatka asemalle ja Playa del Curalla matka linja-autoasemalta ovelle.</p>
  <p>Jos pohdit kahta osoitetta samassa kaupungissa, vertaa ensin <a href="/kohteet/fuengirola/#sijaintikulut">Fuengirolan asemanseutuja</a> tai <a href="/artikkelit/torrevieja-majoitusalueet/#sijaintikulut">Torreviejan ranta-alueita</a>. Merkitse paikalliset kyydit kohtaan ”Muu liikkuminen” ja kenttämatkat omalle rivilleen.</p>
  <div id="town-bill" hidden>
    <h3>Vertaa kahta tarjousta</h3>
    <p>Anna hinnat euroina koko seurueelle. Lisää esimerkiksi siivous ja sähkö majoituksen lisämaksuihin. Merkitse 0, jos kulua ei ole tai se sisältyy jo hintaan.</p>
    <label class="pair-unit" for="pair-unit">Majoituksen hinta<select id="pair-unit"><option value="trip">Koko ajalta</option><option value="night">Yöltä</option></select></label>
    <p id="pair-context"></p>
    <div class="town-prices"><span></span><strong>Fuengirola</strong><strong>Torrevieja</strong>
    ${rows.map(([key,label])=>`<span>${label}</span>${["Fuengirola","Torrevieja"].map((city,i)=>`<label for="bill-${key}-${i}"><span>${city} · ${label} (€)</span><input id="bill-${key}-${i}" inputmode="decimal" placeholder="€" autocomplete="off"></label>`).join("")}`).join("")}</div>
    <div class="town-verdict" role="status" aria-atomic="true"></div>
    <div class="pair-actions"><a href="#vertailu">Muuta matkan tietoja ↑</a><a href="#matkasuunnitelma">Katso majoitus ja matka perille ↓</a></div>
    <button class="trip-action" id="bill-reset" type="button">Tyhjennä hinnat</button>
  </div>
  ${plan(false)}
  <h3 id="pari-haut">Tarkista hinnat omille päivillesi</h3>
  <p>Jos asunnosta peritään kiinteä siivousmaksu, laske, <a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/#laskuri">monenko yön jälkeen asunto tulee hotellia halvemmaksi</a>.</p>
  <p>Haut avautuvat uuteen välilehteen. Valitse päivät ja matkustajat hakupalvelussa. Voimme saada mainoslinkkien kautta tehdyistä varauksista palkkion.</p>
  <div class="town-deals">${["fuengirola","torrevieja"].map((id,i)=>{
    const hotel=hotelSearch(id,"eo-pair-"+id);
    const city=i?"Torrevieja":"Fuengirola";
    return `<div id="pair-${id}"><h3>${city}</h3>
      <a target="_blank" href="${i?"/artikkelit/torrevieja-majoitusalueet/":"/kohteet/fuengirola/#aluevalitsin"}" class="pair-area">${i?"Torreviejan majoitusalueet":"Fuengirolan aluevalitsin"}</a>
      ${ad(flights[i],"Kiwi.com",i?"Helsinki–Alicante":"Helsinki–Málaga")}
      ${ad(hotel.href,"Expedia",city+" · hotellit")}
      ${renderInterhomeLink(id,"talvipari-"+id).replace('rel="sponsored"','target="_blank" rel="sponsored"')}
      <p><a target="_blank" href="/artikkelit/${i?"alicanten-lentokentalta-torreviejaan":"malagan-lentokentalta-fuengirolaan"}/#ehdinko">${i?"Ehdinkö Alicanten kentältä bussiin?":"Ehdinkö Málagan kentältä junaan?"}</a></p>
      <a target="_blank" href="/espanja-ilman-autoa/?reitti=${id}#kuljetusvertailu">Laske matka majoitukseen ja takaisin</a>
      ${ad(rides[id],"Kiwitaxi",i?"Alicanten kenttä – Torrevieja":"Málagan kenttä – Fuengirola")}
      <a class="pair-back" hidden href="#bill-stay-${i}">Syötä hinnat laskuriin ↑</a>
    </div>`;
  }).join("")}</div>
  <p><a href="/budjetti/?kohde=fuengirola&amp;verrokki=torrevieja#tarjousvertailu">Vertaa matkatarjouksia laukkuineen ja kenttäkyyteineen →</a></p>
</section>`;

export const community = `<h3>Mistä löydän suomenkielistä toimintaa?</h3>
  <p>Los Bolichesissa toimii <a href="https://merimieskirkko.fi/taalla-toimimme/ulkomaan-toimipaikat/espanjan-merimieskirkko/">Aurinkorannikon suomalainen seurakunta</a>. Torreviejassa <a href="https://www.costablancasuomiseura.es/uusisivu/jasenopas/">Costa Blanca Suomi-Seura</a> järjestää toimintaa suomalaisille. Tarkista ennen asunnon varaamista matka juuri siihen paikkaan, jossa aiot käydä viikoittain.</p>
  <p class="season-note">Yhteystiedot tarkistettu 21.12.2026.</p>`;
