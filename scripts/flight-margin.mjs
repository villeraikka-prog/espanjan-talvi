import {offer} from "./booking-choice.mjs";
import {routes} from "../public/assets/airport-routes.mjs";

const backLinks={
  "marbella": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_back_marbella&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fmarbella-malaga-airport",
  "benidorm": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_back_benidorm&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fbenidorm-alicante-airport",
  "alicante": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_back_alicante&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-alicante-airport",
  "calp": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_back_calp&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fcalp-alicante-airport",
  "malaga": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_back_malaga&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fmalaga-malaga-airport"
};
const returnNotes={
  benidorm:["Benidormista Alicanten kentälle","Jos hotelli on Levantessa, tarkista lähtöpaikka lipusta. Avenida de Europa ja linja-autoasema ovat eri noutopaikkoja."],
  calp:["Calpista Alicanten kentälle","La Fossan ja Arenal-Bolin rannat ovat eri puolilla niemeä. Käytä noutopaikkana majoituksen osoitetta ja tarkista, kattaako tarjous matkan lentoasemalle asti."],
  alicante:["Alicanten keskustasta kentälle","Jos asut vanhankaupungin kävelykadulla, sovi nouto lähimmälle kadulle, jolle autolla pääsee."],
  malaga:["Málagan keskustasta kentälle","Jos juna ei ehdi ajoissa, tarkista myös Express-bussi. Sovi aikainen nouto hotellin ovelle tai lähimmälle autolla saavutettavalle kadulle."],
  marbella:["Marbellasta Málagan kentälle","Jos hotellisi on Puerto Banúsissa tai San Pedro de Alcántarassa, tarkista hinta omasta osoitteestasi. Marbellan keskustan tarjous ei välttämättä kata noutoa sieltä."]
};
const returnChecks={
  calp:"Jos vaihdat Benidormissa, käytä viimeisen bussin saapumisaikaa Alicanten kentälle.",
  benidorm:"Katso kentälle saapumisen kellonaika juuri siltä vuorolta, jonka lähtöpysäkille pääset hotellistasi.",
  alicante:"Etsi C6:n aikataulusta saapumisaika Aeropuerto-pysäkille. Käytä arviota vain, jos vuorolle ei ilmoiteta saapumisaikaa.",
  malaga:"Vertaa C1-junan Aeropuerto-asemalle saapumista Express-bussin saapumiseen. Varaa junalta aikaa myös siirtymiseen terminaaliin.",
  marbella:"Käytä Aeropuerto de Málaga -pysäkin aikaa. Kun lähdet San Pedrosta, laske mukaan mahdollinen vaihto Marbellassa.",
  fuengirola:"Katso C1-junan saapumisaika Aeropuerto-asemalle, vaikka junan pääteasema on Málaga Centro Alameda.",
  torrevieja:"Katso L40:n saapumisaika lentoasemalle. Jos varaat kyydin bussiasemalle, tarkista ensin, että ehdit valitsemaasi bussiin."
};

export function returnPlan(id){
  const [port,,,,,,schedule]=routes[id];
  const note=returnNotes[id];
  const target=note?"#paluukyyti":id==="fuengirola"?"#paluuhaku":"#kuljetuslaskuri";
  return `<div class="ride-plan flight-plan" id="paluulento" hidden>
    <h3>Ehdinkö paluulennolle?</h3>
    <p>${returnChecks[id]} <a href="${schedule.replaceAll("&","&amp;")}" target="_blank" rel="noopener">Tarkista aikataulu ↗</a></p>
    <p>Käytä paikallisia aikoja. Tarkista lentoyhtiöltä, kuinka aikaisin sinun pitää olla kentällä. Laskuri ei seuraa viivästyksiä.</p>
    <div class="ride-grid">
      <label for="flight-time">Lennon lähtö · ${port}<input type="time" id="flight-time"></label>
      <label for="flight-lead">Kentällä ennen lentoa (min)<input type="text" inputmode="numeric" id="flight-lead" maxlength="3" placeholder="Lentoyhtiön ohje"></label>
      <label for="flight-arrival">${id==="fuengirola"?"Juna":id==="torrevieja"?"Bussi":"Kyyti"} perillä kentällä<input type="time" id="flight-arrival"></label>
    </div>
    <label for="flight-previous" class="ride-check"><input type="checkbox" id="flight-previous">Saavun kentälle lentoa edeltävänä päivänä</label>
    <p class="ride-answer" id="flight-result" role="status" aria-atomic="true"></p>
    <p id="flight-options" hidden><a href="${target}">${id==="torrevieja"?"Valitse alue ja tarkista paluukyyti ↑":"Vertaa myös suoraa kyytiä kentälle ↓"}</a></p>
  </div>`+(note?`<div id="paluukyyti">${offer(backLinks[id],"Kiwitaxi","Tarkista hinta · "+note[0],note[1])}</div>`:"");
}
