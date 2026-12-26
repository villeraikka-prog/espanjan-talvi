import { party, luggage } from "./ride-plan.mjs";
import { directions, rides, returnPlan } from "./transfer-areas.mjs";
import { compareTransfer, transferText } from "../public/assets/transfer.mjs";

const example = transferText(compareTransfer({people:2, ticket:"7", onward:"0", quote:"", night:false}));
function result(key,label) {
  return `<div data-fare="${key}"><span${key==="pickup"?' id="fare-kind"':""}>${label}</span><strong>${example[key][0]}</strong><small>${example[key][1]}</small></div>`;
}
export const transferGuide = {
  id: "kuljetuslaskuri",
  heading: "Bussi vai taksi? Laske matkan hinta",
  html: `${directions}
    <div id="fare-inputs" hidden>
      <h3 id="fare-area"></h3><p id="fare-note"></p>
      ${party("fare")}
      <label for="fare-group" class="ride-check"><input type="checkbox" id="fare-group"> Annan kaikkien L40-lippujen yhteishinnan</label>
      <div class="fare-fields">
        <div><label for="fare-people">Matkustajia</label><select id="fare-people">${[1,2,3,4,5,6].map(n=>`<option value="${n}"${n===2?" selected":""}>${n}</option>`).join("")}</select></div>
        <div><label id="fare-label" for="fare-ticket">L40-lippu €/hlö</label><input id="fare-ticket" inputmode="decimal" value="7" aria-describedby="fare-help"></div>
        <div><label for="fare-onward">Jatkomatka yhteensä €</label><input id="fare-onward" inputmode="decimal" value="0" aria-describedby="fare-help"></div>
        <div><label for="fare-time">Taksi kentältä</label><select id="fare-time"><option value="day">Päivä klo 7–21</option><option value="night">Yö klo 21–7</option></select></div>
        <div><label for="fare-quote">Oma kyytitarjous €</label><input id="fare-quote" inputmode="decimal" placeholder="Valinnainen" aria-describedby="fare-help"></div>
      </div>
      <p id="fare-help">Laske hinta yhteen suuntaan. Merkitse jatkomatkalle koko seurueen paikallisliput yhteensä tai taksin hinta asemalta. Jos kävelette, merkitse 0 €. Suoran kyydin tarjous korvaa esimerkkihinnan. Lisää siihen kaikki lisämaksut. Jos muutat matkustajamäärää, syötä seurueen hinnat uudelleen.</p>
      <button id="fare-reset" type="button">Palauta esimerkkihinnat</button>
    </div>
    <p id="fare-fallback">Esimerkki kahdelle matkustajalle Torreviejan keskustaan päivällä. Bussilippu maksaa 7 € ja asemalta jatketaan kävellen.</p>
    <p id="fare-pending" role="status" hidden></p>
    <p id="fare-error" role="alert" hidden></p>
    <div id="fare-results" role="status" aria-atomic="true">
      <div class="fare-prices">${result("bus","Bussi ja jatkokyyti")}${result("taxi","Kenttätaksi")}${result("pickup",example.kind)}</div>
      <p id="fare-verdict">${example.verdict}</p>
    </div>
    <p class="fare-sources">Hintaesimerkit tarkistettu 21.12.2026 · <a href="#bussilla">L40-bussilippu</a> · <a href="#taksi">Taksin ja ennakkokyydin hinnat</a>. Varmista hinta omalle osoitteellesi ennen varausta.</p>
    ${luggage}
    ${rides}
    ${returnPlan}`,
};
