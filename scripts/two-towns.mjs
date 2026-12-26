import { hotelSearch } from "../public/assets/hotel-search.mjs";
import { renderInterhomeLink } from "./interhome-links.mjs";

const rides = {
  "fuengirola": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_pair_fuengirola&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-fuengirola",
  "torrevieja": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_pair_torrevieja&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-torrevieja"
};
const ad = (url,brand,label) => `<a href="${url.replaceAll("&","&amp;")}" rel="sponsored">Mainoslinkki · ${brand} · ${label}</a>`;

export const chooser = `<div id="town-choice" hidden>
  <fieldset><legend>Mikä matkalla ratkaisee?</legend>
  <p>Valitse yksi tai useampi toive. Voit vaihtaa kuukautta yllä.</p>
  <div class="town-chips">${[
    ["walk","Liikun ilman autoa"],["mild","Haluan lämpöä"],["kids","Matkustan lasten kanssa"],
    ["rent","Etsin edullista kuukausiasuntoa"],["local","Kaipaan suomenkielisiä palveluja"],
    ["airport","Haluan helpon lentokenttämatkan"],["sea","Uin meressä"],["trips","Teen päiväretkiä"]
  ].map(([id,text])=>`<label for="want-${id}"><input type="checkbox" value="${id}" id="want-${id}">${text}</label>`).join("")}</div></fieldset>
  <div class="town-verdict" role="status" aria-atomic="true"></div>
  <button type="button" class="trip-action" id="clear-wishes">Tyhjennä toiveet</button>
  <details class="guide-refs"><summary>Miten suositus syntyy?</summary>
  <p>Jos liikut ilman autoa tai teet päiväretkiä, junayhteys puoltaa Fuengirolaa. Jos etsit asuntoa kuukaudeksi, edullisempi vuokrataso puoltaa Torreviejaa. Vertaamme ilman ja meriveden lämpötiloja erikseen. Lämpimämpi kohde saa edun, kun eroa on vähintään yksi aste.</p>
  <p>Jos edut menevät tasan, suosittelemme molempia. Lasten kanssa matkustamisesta, suomenkielisistä palveluista ja kenttämatkoista saat vinkit kumpaankin kaupunkiin. Hintalaskuri vertaa omia tarjouksiasi erikseen.</p></details>
</div>`;

const rows = [
  ["stay","Majoitus koko ajalta"],["fees","Sähkö, siivous ja muut lisät"],
  ["ride","Kenttäkyydit meno–paluu"],["local","Muut matkat perillä"]
];
export const costs = `<section class="guide-block" id="kulut">
  <h2>Kumpi tulee halvemmaksi?</h2>
  <p>Hae hinnat samoille päiville ja samalle seurueelle. Katso Los Bolichesissa kävelymatka asemalle ja Playa del Curalla matka linja-autoasemalta ovelle.</p>
  <div class="town-deals">${["fuengirola","torrevieja"].map((id,i)=>{
    const hotel=hotelSearch(id,"eo-pair-"+id);
    const city=i?"Torrevieja":"Fuengirola";
    return `<div><h3>${city}</h3>
      ${ad(hotel.href,"Expedia",city+" · hotellit")}
      ${renderInterhomeLink(id,"talvipari-"+id)}
      <p><a href="/artikkelit/${i?"alicanten-lentokentalta-torreviejaan":"malagan-lentokentalta-fuengirolaan"}/#ehdinko">${i?"Ehdinkö Alicanten kentältä bussiin?":"Ehdinkö Málagan kentältä junaan?"}</a></p>
      <a href="/espanja-ilman-autoa/?reitti=${id}#kuljetusvertailu">Laske matka majoitukseen ja takaisin</a>
      ${ad(rides[id],"Kiwitaxi",i?"Alicanten kenttä – Torrevieja":"Málagan kenttä – Fuengirola")}
    </div>`;
  }).join("")}</div>
  <p><a href="/budjetti/#lomabudjetti">Laske koko loman hinta lentoineen ja ruokineen →</a></p>
  <div id="town-bill" hidden>
    <h3>Majoitus ja liikkuminen yhteensä</h3>
    <p>Kirjoita euroina koko seurueen kulut koko matkalta. Laske myös paluumatka kentälle. Merkitse 0, jos kulu sisältyy hintaan. Tyhjä kenttä jää pois summasta.</p>
    <div class="town-prices"><span></span><strong>Fuengirola</strong><strong>Torrevieja</strong>
    ${rows.map(([key,label])=>`<span>${label}</span>${["Fuengirola","Torrevieja"].map((city,i)=>`<label for="bill-${key}-${i}"><span>${city} · ${label} (€)</span><input id="bill-${key}-${i}" inputmode="decimal" placeholder="€" maxlength="8"></label>`).join("")}`).join("")}</div>
    <div class="town-verdict" role="status" aria-atomic="true"></div>
    <button class="trip-action" id="bill-reset" type="button">Tyhjennä hinnat</button>
  </div>
</section>`;

export const community = `<h3>Mistä löydän suomenkielistä toimintaa?</h3>
  <p>Los Bolichesissa toimii <a href="https://merimieskirkko.fi/taalla-toimimme/ulkomaan-toimipaikat/espanjan-merimieskirkko/">Aurinkorannikon suomalainen seurakunta</a>. Torreviejassa <a href="https://www.costablancasuomiseura.es/uusisivu/jasenopas/">Costa Blanca Suomi-Seura</a> järjestää toimintaa suomalaisille. Tarkista ennen asunnon varaamista matka juuri siihen paikkaan, jossa aiot käydä viikoittain.</p>
  <p class="season-note">Yhteystiedot tarkistettu 21.12.2026.</p>`;
