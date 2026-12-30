import { bagRequest, choicePanel } from "./last-mile.mjs";
import { routes } from "../public/assets/airport-routes.mjs";

export const party = id => `<div class="ride-party" role="group" aria-label="Valitse matkustajamäärä" data-party="${id}">
  <button type="button" data-size="1">Yksin</button>
  <button type="button" data-size="2">Kahdestaan</button>
  <button type="button" data-size="4">Perhe (2 + 2)</button>
</div>`;

export const luggage = `<details class="ride-bags"><summary>Lastenistuimet, rattaat ja isot laukut</summary>
  <p>Laske lapset mukaan auton paikkamäärään. Ilmoita kuljettajalle lasten pituudet ja painot ja varmista istuinten saatavuus ja hinta. Kerro myös, montako laukkua ja millaiset rattaat mukaan tulee.</p>
  <p>Jos kävelisit asemalta, katso reitti majoituksen ovelle asti. Jyrkkä mäki tai portaat voivat tehdä lyhyestäkin matkasta raskaan. Kokeile silloin laskurissa myös taksia viimeiselle osuudelle.</p></details>`;

const tips = {
  alicante:"Jos jatkat Lucerosilta ratikalla, lisää koko seurueen ratikkaliput viimeiseen osuuteen. Jos kävelet hotellille, merkitse siihen 0.",
  malaga:"Kokeile ensin C1-junan hintaa ja lisää tarvittaessa taksi asemalta hotellille. Vertaa sitten Express-bussia, jos sen pysäkki on lähempänä.",
  marbella:"Laske mukaan kyyti linja-autoasemalta hotellille. Puerto Banúsiin jatkavan kannattaa verrata myös San Pedroon menevän vuoron pysäkkejä.",
  fuengirola: '<a href="https://www.renfe.com/es/es/cercanias/cercanias-malaga/tarifas/descuentos/ninos-y-jovenes">Renfen lähijunissa</a> yhdellä aikuisen lipulla matkustaa maksutta enintään kaksi alle 6-vuotiasta.',
  benidorm: 'Vertaa kävelymatkaa Avenida de Europalta ja linja-autoasemalta hotellille. Jos vain toiselta pysäkiltä tarvitset taksin, kokeile molempia hintoja.',
  calp: 'Hae vuoro nimellä Calpe. Jos vaihdat Benidormissa ja ostat kaksi lippua, laske molemmat mukaan. Lisää erikseen kyyti Calpen asemalta rannalle.'
};
export function pricePlan(id) {
  if(!tips[id]) return "";
  const rail=id==="fuengirola";
  const provider={alicante:"Vectalian",malaga:"Renfen",fuengirola:"Renfen",marbella:"Avanzan"}[id]||"Alsan";
  return `<div class="ride-plan" id="kyytihinta">
    <h3>${id==="malaga"?"Juna, bussi":rail?"Juna":"Bussi"} vai suora kyyti majoitukseen?</h3>${rail?'<p id="rail-chosen" hidden></p>':""}
    <p>${tips[id]}</p>
    <div id="ride-form" hidden>
      <p>Tarkista <a href="${routes[id][6]}" target="_blank" rel="noopener">${provider} hinta ↗</a> yhteen suuntaan. Jos liput ovat erihintaisia, syötä niiden yhteishinta.</p>
      ${party("ride")}
      <div class="ride-grid">
        <label for="ride-people">Matkustajia<select id="ride-people">${Array.from({length:12},(_,i)=>`<option${i===1?" selected":""}>${i+1}</option>`).join("")}</select></label>
        <label for="ride-ticket"><span id="ride-label">Lippu / henkilö (€)</span><input id="ride-ticket" inputmode="decimal" placeholder="Anna hinta"></label>
      </div>
      <label for="ride-group" class="ride-check"><input type="checkbox" id="ride-group"> Annan kaikkien lippujen yhteishinnan</label>${rail?'<button type="button" id="rail-child" hidden></button>':""}
      <div class="ride-grid">
        <label for="ride-onward">Pysäkiltä tai asemalta perille (€)<input id="ride-onward" inputmode="decimal" placeholder="0 jos kävelet"></label>
        <label for="ride-quote">Suora kyyti kentältä (€)<input id="ride-quote" inputmode="decimal" placeholder="Valinnainen"></label>
      </div>
      <p>Anna kyytien hinnat koko seurueelle lisämaksuineen. Jos muutat matkustajamäärää, syötä seurueen hinnat uudelleen.</p>
      <div class="ride-answer" role="status" aria-atomic="true"><strong id="ride-total"></strong><span id="ride-delta"></span></div>${rail?'<p class="mile-limit" id="ride-limit" role="status" hidden></p>':""}
    </div>
    ${rail?luggage.replace("</details>",bagRequest("Málaga")+"</details>"):luggage}${rail?choicePanel(true):""}
  </div>`;
}

export function early(id) {
  if(!routes[id]) return "";
  return `<details class="ride-plan" id="ride-early" hidden>
    <summary>Aamulento – milloin lähden majoituksesta?</summary>
    <p>Valitse <a href="${routes[id][6]}" target="_blank" rel="noopener">aikataulusta ↗</a> vuoro, jolla ehdit terminaaliin lentoyhtiön suosittelemaan aikaan. Ellei ensimmäinenkään vuoro ehdi, sovi nouto jo edellisenä iltana.</p>
    <div class="ride-grid">
      <label for="ride-time">${["fuengirola","malaga"].includes(id)?"Juna":"Bussi"} lähtee<input type="time" id="ride-time"></label>
      <label for="ride-walk">Matka pysäkille (min)<input type="number" min="0" max="720" id="ride-walk"></label>
      <label for="ride-margin">Varaa lisäksi (min)<input type="number" min="0" max="180" id="ride-margin" value="15"></label>
    </div>
    <p class="ride-answer" id="ride-start" role="status"></p></details>`;
}
