import { routes } from "../public/assets/airport-routes.mjs";

export const compareLink = id => `<a class="profile-link" href="/espanja-ilman-autoa/?reitti=${id}#kuljetusvertailu">Laske koko seurueen matkakulut →</a>`;
export const routeLink = id => `<a href="/artikkelit/${routes[id][2]}/">${routes[id][1]} · ${routes[id][3]}</a>`;
const amount = (id,label,value="") => `<label for="air-${id}">${label}<input type="text" inputmode="decimal" id="air-${id}" value="${value}" placeholder="Anna hinta" maxlength="9"></label>`;
export const airportPanel = `<section id="kuljetusvertailu" aria-labelledby="air-title">
  <p class="eyebrow">Alicante ja Málaga · 7 reittiä</p>
  <h2 id="air-title">Lentokentältä majoitukseen</h2>
  <p>Vertaa yhdensuuntaisen matkan hintaa ovelle asti. Lisää taksin, ennakkokyydin tai vuokra-auton tarjous, jos haluat verrata sitä bussiin tai junaan.</p>
  <div id="air-form" hidden>
    <div class="air-row">
      <label for="air-port">Lentoasema<select id="air-port"><option value="ALC">Alicante (ALC)</option><option value="AGP">Málaga (AGP)</option></select></label>
      <label for="air-place">Määränpää<select id="air-place"></select></label>
      <label for="air-people">Matkustajia<select id="air-people">${Array.from({length:12},(_,i)=>`<option${i===1?" selected":""}>${i+1}</option>`).join("")}</select></label>
    </div>
    <div class="air-grid">
      <div>
        <label for="air-mode" id="air-mode-label" hidden>Yhteys keskustaan<select id="air-mode"><option value="rail">C1-juna</option><option value="bus">Express-bussi</option></select></label>
        <div class="air-row">
          ${amount("ticket","Lippu / henkilö (€)")}
          ${amount("last","Jatkokyyti yhteensä (€)","0")}
        </div>
        <label for="air-group"><input type="checkbox" id="air-group"> Syötän kaikkien lippujen yhteishinnan</label>
        <a class="air-skip" href="#air-summary">Katso hinnat ↓</a>
        <p id="air-note"></p>
        <a id="air-guide"></a>
        <details id="air-quotes"><summary>Lisää muut kyydit ja vuokra-auto</summary>
          <p>Syötä koko seurueen hinnat lisämaksuineen. Jos tarvitset kaksi autoa, laske molemmat mukaan. Vuokra-autolle merkitse tämän matkan osuus vuokrasta, polttoaineesta ja pysäköinnistä.</p>
          <div class="air-row">${amount("taxi","Taksi (€)")}${amount("ride","Ennakkokyyti (€)")}${amount("car","Vuokra-auto (€)")}</div>
        </details>
        <details><summary>Milloin ehdin pysäkille?</summary>
          <div class="air-row"><label for="air-time">Laskeutuminen paikallista aikaa<input type="time" id="air-time"></label>
          <label for="air-delay">Laukkujen nouto ja kävely<select id="air-delay">${[15,30,45,60,90,120].map(t=>`<option value="${t}"${t===45?" selected":""}>${t} min</option>`).join("")}</select></label></div>
          <label for="air-bags"><input id="air-bags" type="checkbox"> Mukana on isoja laukkuja</label>
          <p role="status" id="air-ready"></p>
          <a id="air-schedule" target="_blank" rel="noopener">Tarkista vuorot uudessa välilehdessä ↗</a>
        </details>
      </div>
      <div class="air-total" tabindex="-1" id="air-summary">
        <p class="eyebrow">Yksi suunta</p>
        <h3 id="air-name"></h3>
        <div role="status" aria-atomic="true" id="air-results"></div>
        <button type="button" id="air-reset">Palauta alkuarvot</button>
      </div>
    </div>
    <p class="small-note">Esitäytetyt hinnat ovat esimerkkejä. Tarkista lähde reittioppaasta. Reitin vaihto tyhjentää tarjoukset.</p>
  </div>
  <h3>Reittioppaat ja lippujen hinnat</h3>
  <nav aria-label="Lentoasemien reittioppaat" class="air-links">${["ALC","AGP"].map(port=>`<div><strong>${port==="ALC"?"Alicanten":"Málagan"} lentoasemalta</strong>${Object.keys(routes).filter(id=>routes[id][0]===port).map(routeLink).join("")}</div>`).join("")}</nav>
</section>
<script type="module" src="/assets/airport-compare.mjs"></script>`;
