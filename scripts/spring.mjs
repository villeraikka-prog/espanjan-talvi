import { mayWeeks,selector } from "./may.mjs";
import { springView } from "../public/assets/spring.mjs";
import { monthNames, format } from "../public/assets/weather-match.mjs";

const slugs = {3:"maaliskuussa",4:"huhtikuussa",5:"toukokuussa",6:"kesakuussa"};
const plans = {
  3: ["Maaliskuussa kävelylle vai uimaan?", "Málagassa päivän ylin on maaliskuussa 19,6 °C ja merivesi 15,3 °C. Jos voit siirtää loman huhtikuulle, saat keskimäärin 1,8 astetta lisää päivälämpöä. Meri lämpenee vain 0,8 astetta.", "Alicantessa"],
  4: ["Milloin meri lämpenee keväällä?", "Cádizissa meri on huhtikuussa 16,6-asteista ja Fuengirolassa 16,2-asteista. Jos haluat uida pidempään, mieti ensin, riittääkö sinulle 18 astetta vai odotatko 20-asteista vettä.", "Fuengirolassa"],
  5: ["Toukokuu vai kesäkuu rannalla?", "Torreviejassa kuukauden odotus nostaa meriveden keskiarvon 18,3 asteesta 21,6 asteeseen. Málagassa vesi jää kesäkuussakin hieman alle 20 asteen.", "Torreviejassa"],
  6: ["Mille rannikolle kesäkuussa?", "Alicantessa ja Fuengirolassa päivän ylin on keskimäärin noin 28 °C. Alicanten edustalla vesi on keskimäärin 2,3 astetta lämpimämpää.", "Benidormissa"]
};
const opts=(values,selected)=>values.map(n=>`<option value="${n}"${n===selected?" selected":""}>${n} °C</option>`).join("");
const esc=url=>url.replaceAll("&","&amp;");

export function springPanel(month,place,options,adjacent) {
  const view=springView(place,month,22,20);
  const [title,lead,city]=plans[month];
  return `<section class="sp-panel" id="matka-aika" data-month-window="${month}" data-spring aria-labelledby="mw-title">
    <header><p class="eyebrow">Maaliskuusta kesäkuuhun · Manner-Espanja</p>
      <h2 id="mw-title">${title}</h2><p>${lead}</p>
    </header>
    ${month===5?selector+mayWeeks:""}<div class="sp-controls" hidden>
      <label for="mw-place">Kohde<select id="mw-place">${options}</select></label>
      <label for="spring-day">Päivän ylin vähintään<select id="spring-day">${opts([18,20,22,24,26,28,30],22)}</select></label>
      <label for="mw-limit">Merivesi vähintään<select id="mw-limit">${opts([16,18,20,22,24,26],20)}</select></label>
    </div>
    <div class="sp-columns">
      <div>
        <table class="sp-grid">
          <caption><span data-sp-city>${place.name}</span> · pitkän ajan keskiarvot</caption>
          <thead><tr><th scope="col">Kuukausi</th><th scope="col">Päivä</th><th scope="col">Meri</th><th scope="col">Raja täyttyy</th></tr></thead>
          <tbody>${view.rows.map(({m,day,sea,label,match})=>`<tr${match?' class="sp-match"':""}>
            <th scope="row">${m===month?`<span aria-current="page">${monthNames[m-1]}</span>`:`<a href="/artikkelit/espanja-${slugs[m]}/">${monthNames[m-1]}</a>`}</th>
            <td class="sp-air">${day}</td><td class="sp-sea">${sea}</td><td class="sp-pass">${label}</td>
          </tr>`).join("")}</tbody>
        </table>
        <noscript>Vertailun rajat ovat 22 °C päivällä ja 20 °C meressä.</noscript>
        <p class="sp-note">Päivä tarkoittaa päivän ylimpien lämpötilojen keskiarvoa. <span data-sp-caveat>${view.caveat}</span> Katso matkan alla <a href="https://www.aemet.es/es/eltiempo/prediccion/playas">AEMETin rantaennuste</a>.</p>
        <details><summary>Yölämpötilat ja sateet kolmen kuukauden ajalta</summary><div class="mw-weather">
${adjacent}
          <p data-swim-result>${view.swim}</p>
        </div></details>
      </div>
      <div class="sp-side">
        <div class="sp-result" role="status" aria-atomic="true">
          <p class="eyebrow" data-sp-timing>${view.timing}</p>
          <h3 data-sp-answer>${view.answer}</h3>
          <p data-sp-pool>${view.pool}</p>
        </div>
        <div data-sp-elsewhere${view.other.length?"":" hidden"}>
          <p>Näissä rantakohteissa molemmat rajat täyttyvät ${monthNames[month-1].toLowerCase()}ssa. Luku kertoo meriveden lämpötilan.</p>
          <div data-sp-places>${view.other.map(t=>`<a href="/kohteet/${t.id}/?kuukausi=${month}#kuukausivertailu">${t.name} · ${format(t.year[month-1][2])} °C</a>`).join("")}</div>
        </div>
        <nav aria-label="Jatka säävertailusta">
          <a data-sp-calendar href="${esc(view.calendar)}">Vertaa koko vuotta näillä lämpörajoilla →</a>
          <a data-sp-budget href="${view.budget}">${view.city} · majoitus ja matkan hinta →</a>
          <a href="/minne-espanjaan/?kuukausi=${month}#valitsin">Etsi kohde omilla säätoiveilla →</a>
        </nav>
      </div>
    </div>
    <div class="sp-pool" id="lammitetty-allas">
      <h3>Paljonko lämmitetystä altaasta kannattaa maksaa?</h3>
      <p>Jos majoitusten hintaero on 90 € ja uit kolmena päivänä, maksat altaasta 30 € uintipäivältä. Vertaa samaa huonetyyppiä, aterioita ja peruutusehtoja. Lisää hintaan mahdollinen allasmaksu.</p>
      ${month===5?`<details><summary>Kaksi hotellia, joissa on lämmitetty allas</summary>
        <p><a href="https://www.servigroup.com/es/hotel-la-zenia-orihuela-costa/wellness/">La Zenia</a> sijaitsee Torreviejan eteläpuolella Orihuela Costassa ja <a href="https://www.servigroup.com/es/hotel-diplomatic-benidorm/wellness/">Diplomatic</a> Benidormissa. Molemmissa lämmitetty allas kuuluu maksulliseen kylpylään. Alle 13-vuotiaat eivät pääse kylpylään. Tarkista nuorten saattajasäännöt hotellilta.</p>
        <p>Hotellit tarjoavat omilla sivuillaan vähintään kolmen yön varaukseen yhden maksuttoman käynnin henkeä kohti. Varmista toukokuun aukiolo, ehdot ja lisäkäyntien hinnat ennen varausta.</p>
      </details>`:""}<details><summary>Laske hintaero ja kysy hotellilta espanjaksi</summary>
        <form class="sp-cost" hidden autocomplete="off">
          <label for="sp-basic">Ilman allasta (€)<input type="text" inputmode="decimal" id="sp-basic" maxlength="10" placeholder="Koko majoitus"></label>
          <label for="sp-heated">Lämmitetty allas (€)<input type="text" inputmode="decimal" id="sp-heated" maxlength="10" placeholder="Koko majoitus"></label>
          <label for="sp-days">Uintipäiviä viikossa<select id="sp-days">${[1,2,3,4,5,6,7].map(n=>`<option${n===3?" selected":""}>${n}</option>`).join("")}</select></label>
          <output for="sp-basic sp-heated sp-days"></output><button type="reset">Tyhjennä</button>
        </form>
        <p>Kerro matkapäiväsi ja kysy, onko allas silloin auki ja lämmitetty, mikä on veden lämpötila ja sisältyykö käyttö hintaan.</p>
        <blockquote lang="es">¿Estará abierta y climatizada la piscina durante nuestra estancia? ¿A qué temperatura estará el agua? ¿Está incluido el acceso en el precio?</blockquote>
      </details>
      <a class="sp-price" href="#viikon-hinta">Katso viikon hinta kahdelle ${city} →</a>
    </div>
    <script type="module" src="/assets/spring.mjs"></script>${month===5?'<script type="module" src="/assets/may.mjs"></script>':""}
  </section>`;
}
