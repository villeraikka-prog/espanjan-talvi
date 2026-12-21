import { trips } from "../public/assets/trip-data.mjs";
import { travelNotes } from "../public/assets/travel-notes.mjs";
import { routes } from "../public/assets/airport-routes.mjs";

const urls={
  "spain": "https://tp.media/r?campaign_id=143&marker=770258&p=4354&sub_id=eo_nocar_spain&trs=617588&u=https%3A%2F%2Fwww.autoeurope.eu%2Fcar-rental-spain%2F",
  "benidorm": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_benidorm&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fterra-natura-benidorm-tickets-l153862%2F",
  "alc": "https://tp.media/r?campaign_id=143&marker=770258&p=4354&sub_id=eo_nocar_alc&trs=617588&u=https%3A%2F%2Fwww.autoeurope.eu%2Fcar-rental%2Fcar-rental-spain%2Fcar-rental-alicante%2F",
  "agp": "https://tp.media/r?campaign_id=143&marker=770258&p=4354&sub_id=eo_nocar_agp&trs=617588&u=https%3A%2F%2Fwww.autoeurope.eu%2Fcar-rental-malaga-airport%2F",
  "lei": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_nocar_lei&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falmeria",
  "cadiz": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_cadiz&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fcadiz-attractions-c66051%2Ftickets-for-hop-on-hop-off-bus-cadiz-p1004042%2F",
  "almeria": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_almeria&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fcabo-de-gata-nijar-natural-park-tickets-l170758%2F",
  "fuengirola": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_fuengirola&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fbioparc-fuengirola-tickets-l146001%2F",
  "torrevieja": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_torrevieja&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Ftorrevieja-attractions-c65854%2Ftickets-for-aquopolis-torrevieja-skip-the-ticket-line-p977807%2F",
  "valencia": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_valencia&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fvalencia-attractions-c65847%2Ftickets-for-oceanografic-of-valencia-p976058%2F",
  "murcia": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_murcia&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fterra-natura-murcia-tickets-l169141%2F",
  "alicante": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_alicante&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fsanta-barbara-castle-l245982%2F",
  "cartagena": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_cartagena&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fcartagena-attractions-c267870%2Ftickets-for-museum-of-the-roman-theatre-of-cartagena-p1066782%2F",
  "malaga": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_nocar_malaga&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fmuseo-picasso-malaga-tickets-l149376%2F"
};
// Outings are suggestions. No fixed route, ticket or travel time is implied.
const stops={
  alicante:["Santa Bárbaran linna","El Campello","Playa de San Juan"],
  torrevieja:["Aquopolis (kesäkausi)","La Mata","Los Locos"],
  benidorm:["Terra Natura","Altea","Ponienten ranta"],
  "orihuela-costa":["Zenia Boulevard","Cabo Roig","Torrevieja"],
  "guardamar-del-segura":["Dyynit ja mäntymetsä","Torrevieja","Alicante"],
  denia:["Dénian linna","Les Marines","Jávea"],
  "javea-xabia":["Arenalin ranta","Satama","Vanhakaupunki"],
  calp:["Peñón de Ifachin juurelle","Vanhakaupunki","Altea"],
  malaga:["Picasso-museo","Fuengirola","Benalmádena"],
  fuengirola:["Bioparc","Málagan keskusta","Sohailin linna"],
  cartagena:["Roomalainen teatteri","Mar Menor","Murcia"],
  "los-alcazares":["Los Narejos","Cartagena","Manzanaresin ranta"],
  "san-pedro-del-pinatar":["Lo Pagán","Suola-altaat","Cartagena"],
  "la-manga-del-mar-menor":["Cabo de Palos","Cartagena","Mar Menorin ranta"],
  "puerto-de-mazarron":["Bahían ranta","Bolnuevo","Cartagena"],
  aguilas:["La Colonia","Las Delicias","Castillo de San Juan"],
  almeria:["Cabo de Gata","Alcazaba","El Zapillo"],
  "roquetas-de-mar":["Aguadulce","Almería","Santa Anan linna"],
  almerimar:["Playa Poniente","El Ejido","Almería"],
  vera:["Vera Playa","Vera Pueblo","Garrucha"],
  valencia:["Oceanogràfic","Albufera","Cabanyalin ranta"],
  murcia:["Terra Natura","Katedraaliaukio","Cartagena"],
  cadiz:["Kiertoajelu","La Caleta","La Victoria"],
  huelva:["Odielin suisto","Punta Umbría","Keskustan kauppahalli"]
};
const cars={alc:"Alicante",agp:"Málagan lentoasema",lei:"Almería",spain:"Espanja"};
const cities=[...trips].sort((a,b)=>a.name.localeCompare(b.name,"fi"));
function ad(key){
  const partner=key==="lei"?"EconomyBookings":cars[key]?"Auto Europe":"Tiqets";
  const label=cars[key]?"Autovuokra · "+cars[key]:stops[key][0]+" · "+trips.find(t=>t.id===key).name;
  return `<a href="${urls[key].replaceAll("&","&amp;")}" rel="sponsored" target="_blank" referrerpolicy="no-referrer" data-week-ad="${key}" hidden><small>Mainoslinkki · ${partner}</small>${label} ↗</a>`;
}
const amount=(key,label,value)=>`<label for="wk-${key}">${label}<input type="text" inputmode="decimal" id="wk-${key}" value="${value}" autocomplete="off"></label>`;
import {fares,line,intro} from "../public/assets/trip-prices.mjs";
const names={alicante:"Alicante",torrevieja:"Torrevieja",malaga:"Málaga",fuengirola:"Fuengirola",valencia:"Valencia",almeria:"Almería"};
export const weekTest=`<section class="week-test" id="autottomuustesti" aria-labelledby="wk-title">
  <p class="eyebrow">Seitsemän päivän autottomuustesti</p>
  <h2 id="wk-title">Kannattaako Espanjassa vuokrata auto viikoksi?</h2>
  <p>Jos kävelet rannalle ja teet yhden junaretken, auton voi usein jättää vuokraamatta. Kokeile, miten toinen retki tai myöhäisen lennon taksikyyti muuttaa viikon hintaa.</p>
  <noscript><h3>Lippujen hinnat kuudessa kohteessa</h3><p>${intro}</p>${Object.entries(fares).map(([id,items])=>`<h4>${names[id]}</h4>${items.map(item=>`<p>${line(item)}</p>`).join("")}`).join("")}<p class="wk-example"><strong>Laskuesimerkki kahdelle.</strong> Kenttämatkat 40 €, paikallisliikenne 12 €, retkimatkat 40 € ja taksi 18 € tekevät yhteensä 110 €. Jos polttoaineeseen ja pysäköintiin kuluu 50 €, auton viikkovuokran pitäisi jäädä alle 60 euron, jotta auto säästäisi rahaa.</p></noscript>
  <div id="wk-tool" hidden>
    <div class="wk-top">
      <label for="wk-city">Majoituskohde<select id="wk-city" autocomplete="off">${cities.map(t=>`<option value="${t.id}" data-trips="${stops[t.id].join("|")}" data-region="${t.region}">${t.name}</option>`).join("")}</select></label>
      <label for="wk-people">Matkustajia<select id="wk-people" autocomplete="off">${Array.from({length:12},(_,i)=>`<option${i===1?" selected":""}>${i+1}</option>`).join("")}</select></label>
      <label for="wk-children">Joista lapsia<select id="wk-children">${Array.from({length:12},(_,i)=>`<option>${i}</option>`).join("")}</select></label>
      <button type="button" id="wk-reset">Palauta esimerkki</button>
    </div>
    <div id="wk-route">${cities.map(t=>`<div data-base="${t.id}" hidden><p>${travelNotes[t.id].day}</p><a href="/kohteet/${t.id}/">Kohdeopas · ${t.name}</a>${travelNotes[t.id].map?' · <a href="'+travelNotes[t.id].map+'">Pysäkit kartalla</a>':""}${routes[t.id]?' · <a href="/artikkelit/'+routes[t.id][2]+'/">Kentältä perille</a>':""}</div>`).join("")}</div>
    <p id="wk-import" role="status" hidden></p><p><a href="/artikkelit/autonvuokraus-espanjassa/#laskuri">Vertaa kahta vuokra-autoa ja tuo viikon kulut testiin</a></p>
    <p class="wk-note">Esimerkkihinnat ovat kuvitteellisia ja samat kaikissa kohteissa. Vaihda ne omiin hintoihisi. Tarkista myös retkipäivän paluuyhteys.</p>
    <div id="wk-prices" class="fare-panel" hidden></div>
    <a id="wk-quick" href="#wk-output"></a>
    <div class="wk-columns">
      <div>
        <h3>Minne lähdet viikon aikana?</h3>
        <p>Merkitse päivän bussi-, juna- ja ratikkaliput yhteensä yhdelle hengelle, myös paluumatka. Kävelypäivä maksaa 0 €. Jätä kenttämatkat ja taksit tästä pois.</p>
        <div class="wk-head" aria-hidden="true"><span aria-label="Päivä">Pvä</span><span>Ohjelma</span><span>€/hlö</span></div>
        ${Array.from({length:7},(_,i)=>`<div class="wk-day"><b>${i+1}</b><label class="wk-sr" for="wk-day${i}">Päivän ${i+1} ohjelma</label><select id="wk-day${i}" autocomplete="off"></select><label class="wk-sr" for="wk-cost${i}">Päivä ${i+1}, liput euroina henkilöltä</label><input id="wk-cost${i}" type="text" inputmode="decimal" autocomplete="off"></div>`).join("")}
        <p class="wk-note">Jos ostat viikkolipun, merkitse sen hinta vain ensimmäiselle käyttöpäivälle. Merkitse muille lipun kattamille päiville 0 €.</p>
      </div>
      <div>
        <h3>Koko seurueen kulut</h3>
        <p>Anna nämä summat koko viikolta euroina. Laske kukin matka vain kerran.</p>
        <div class="wk-box">
          <h4>Ilman autoa</h4>
          ${amount("airport","Kentältä majoitukseen ja takaisin",40)}
          ${amount("taxi","Muut taksit yhteensä",18)}
          <a id="wk-air-link" href="#kuljetusvertailu">Laske meno ja paluu kentälle ↓</a>
        </div>
        <div class="wk-box">
          <h4>Auto kentältä koko viikoksi</h4>
          ${amount("rent","Vuokra vakuutuksineen",175)}
          ${amount("fuel","Polttoaine tai lataus",30)}
          ${amount("park","Pysäköinti ja tietullit",20)}
          ${amount("extra","Muut kulut, kuten lastenistuimet",0)}
        </div>
      </div>
    </div>
    <div id="wk-output" role="status" aria-atomic="true"></div>
    <p id="wk-advice"></p>
    <details><summary>Miten vertailu toimii?</summary><p>Ilman autoa lasketaan seitsemän päivän liput kerrottuna matkustajamäärällä sekä koko seurueen kenttämatkat ja taksit. Jos lippujen hinnat vaihtelevat iän mukaan, jaa päivän lippusumma matkustajamäärällä. Tarkista tulos senttien pyöristysten varalta.</p>
    <p>Autovaihtoehdossa yksi vuokra kattaa koko seurueen ja molemmat kenttämatkat. Jos tarvitset kaksi autoa, laske molempien kulut yhteen. Lisää auton kanssa tarvittavat muut kyydit lisäkuluihin. Päiväretkien pääsyliput, lennot ja majoitus jäävät vertailun ulkopuolelle.</p></details>
    <div class="wk-top"><label for="wk-mode">Vie lomabudjettiin<select id="wk-mode"><option value="foot">Autoton viikko</option><option value="car">Vuokra-auto kuluineen</option></select></label>
    <p>Valinta korvaa viikon liikkumiskulut. Kaikille lasketaan sama lipun hinta.</p></div>
    <p id="wk-notice" role="status"></p><p><a id="wk-budget" href="/budjetti/#lomabudjetti">Laske koko lomabudjetti →</a> · <a href="#vertailu">Vertaa 24 kohteen yhteyksiä ↓</a></p>
    <details id="wk-offers"><summary>Tarkista hinnat omille päivillesi</summary><h3>Viikon autonvuokra ja retket</h3>
      <p>Tarkista noutopaikka, palautusaika ja vakuutukset. Lisää mahdolliset pääsyliput lomabudjettiin erikseen. Tarkista retken lähtöpaikka ja kausi ennen ostoa.</p>
      <div class="wk-ads">${Object.keys(urls).map(ad).join("")}</div>
    </details>
  </div>
</section>`;
