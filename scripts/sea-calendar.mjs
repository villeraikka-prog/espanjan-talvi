import {beachSeason} from "./beach-season.mjs";
import {swimPair} from "./swim-pair.mjs";
import { DESTINATION_SEA_TEMPERATURES, DESTINATION_STATIONS, noaaOisstCellUrl } from "../public/assets/area-comparison.mjs";
import { seaTemperatureForMonth } from "../public/assets/sea-temperature.mjs";

const months = "Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const round = value => Math.round(value * 10) / 10;
const fi = value => value.toFixed(1).replace(".", ",");

export function seaCalendar(destinations, stations, escapeHtml, photoById) {
  const regions = new Map();
  const sources = [];
  const credits = [];
  const data = destinations.map(({ id, name, regionId, regionName }) => {
    regions.set(regionId, regionName);
    const cell = DESTINATION_SEA_TEMPERATURES.get(id);
    const station = stations.get(DESTINATION_STATIONS.get(id).stationId);
    const year = months.map((_, i) => {
      const sea = seaTemperatureForMonth(cell, i + 1);
      const [, high, , rain] = station.monthly[i].values;
      if (![sea, high, rain].every(Number.isFinite)) throw new Error(`Missing weather for ${id} in month ${i + 1}`);
      return [round(sea), round(high), rain];
    });
    const grid = noaaOisstCellUrl(cell.latitude, cell.longitude, 1);
    sources.push(`<li><strong>${escapeHtml(name)}</strong> · <a href="${escapeHtml(grid)}">${escapeHtml(cell.place)} (tammikuu)</a> · <a href="${escapeHtml(station.sourceUrl)}">${escapeHtml(station.name)}</a>, ${escapeHtml(station.period)}</li>`);
    const photo = photoById.get(id);
    const { display, sourceUrl, license, licenseUrl, modification } = photo.credit;
    const terms = licenseUrl ? `<a href="${escapeHtml(licenseUrl)}">${escapeHtml(license)}</a>` : escapeHtml(license);
    credits.push(`<li>${escapeHtml(name)} · <a href="${escapeHtml(sourceUrl)}">${escapeHtml(display)}</a> · ${terms}. ${escapeHtml(modification)}</li>`);
    return { id, name, regionId, year, thumbnail: photo.srcset.split(" ")[0].replace(/\.jpg$/, ".webp") };
  });
  const sorted = data.sort((a, b) => a.name.localeCompare(b.name, "fi"));
  const value = (id, m) => fi(data.find(row => row.id === id).year[m - 1][0]);
  const option = (id, name) => `<option value="${id}">${escapeHtml(name)}</option>`;
  const rows = sorted.map(({ id, name, year }) => `<tr><th scope="row"><a href="/kohteet/${id}/#kuukausivertailu">${escapeHtml(name)}</a></th>${year.map(([sea]) =>
    `<td class="sea-tone-${[16, 18, 20, 22, 24].filter(min => sea >= min).length}">${fi(sea)}</td>`).join("")}</tr>`);
  return `${beachSeason(data,months,regions,photoById,escapeHtml)}
      <section class="sea-search" id="haku" aria-labelledby="sea-title" hidden>
        ${[...months.map((_,i)=>i+1),...data.map(d=>d.id)].map(key=>`<span hidden id="haku-${key}"></span>`).join("")}
        <p class="eyebrow">Merivesihaku</p>
        <h2 id="sea-title">Missä ja milloin vesi on tarpeeksi lämmintä?</h2>
        <div class="sea-filters">
          <label for="sea-place">Vertaa<select id="sea-place"><option value="">Kohteita samassa kuussa</option><optgroup label="Kuukaudet kohteessa">${sorted.map(d => option(d.id, d.name)).join("")}</optgroup></select></label>
          <label for="sea-month">Kuukausi<select id="sea-month">${months.map((m, i) => option(i + 1, m)).join("")}</select></label>
          <label for="sea-region">Alue<select id="sea-region"><option value="">Kaikki alueet</option>${[...regions].map(([id, name]) => option(id, name)).join("")}</select></label>
          <label for="sea-min">Merivesi vähintään<select id="sea-min"><option value="0">Ei alarajaa</option>${Array.from({ length: 12 }, (_, i) => option(i + 15, (i + 15) + " °C")).join("")}</select></label>
          <label for="sea-high">Päivälämpö vähintään<select id="sea-high"><option value="0">Ei alarajaa</option>${[15, 18, 20, 22, 24, 26, 28, 30].map(t => option(t, t + " °C")).join("")}</select></label>
          <label for="sea-sort">Järjestys<select id="sea-sort"><option value="sea">Lämpimin meri ensin</option><option value="air">Lämpimin ilma ensin</option><option value="rain">Vähiten sadetta ensin</option><option value="name">Aakkosjärjestys</option></select></label>
          <button type="button" class="sea-clear" id="sea-reset">Palauta oletukset</button>
        </div>
        <div class="sea-actions"><p id="sea-summary" role="status"></p>
          <a id="sea-compare" class="profile-link" href="/#comparison-app">Vertaa kohteita</a></div>
        <p id="sea-nearest" hidden></p>
        <div id="sea-matches"></div>
        <p class="small-note">Päivälämpö on päivän ylimpien lämpötilojen keskiarvo. Sademäärä kertoo, paljonko koko kuukauden aikana yleensä sataa. Haku käyttää taulukossa näkyviä lukuja.</p>
      </section>
      ${swimPair()}
      <section id="kalenteri" class="sea-calendar" aria-labelledby="calendar-title">
        <p class="eyebrow">24 kohdetta · 12 kuukautta</p>
        <h2 id="calendar-title">Meriveden lämpötila kuukausittain</h2>
        <p>Siniset sävyt kertovat viileämmästä ja lämpimät sävyt lämpimämmästä vedestä. Kohteen nimestä pääset vertaamaan myös kahta kuukautta keskenään.</p>
        <p class="sea-hint">Vieritä taulukkoa sivulle nähdäksesi lisää kuukausia →</p>
        <div class="sea-scroll" role="region" aria-label="Vuosikalenteri, vieritä sivusuunnassa" tabindex="0">
          <table><caption>Meren pintalämpötila (°C), 1991–2020</caption>
          <thead><tr><th scope="col">Kohde</th>${months.map(m => `<th scope="col"><abbr title="${m}">${m.slice(0, -3)}</abbr></th>`).join("")}</tr></thead>
          <tbody>${rows.join("\n          ")}</tbody></table>
        </div>
        <p class="small-note">Murcian kohdalla veden lämpö kuvaa lähirannikkoa. Mar Menorin luvut kuvaavat Välimeren puolta. Yksittäinen ranta tai laguuni voi olla lämpimämpi tai viileämpi.</p>
      </section>
      <div class="article-layout">
        <article class="prose">
          <section id="uintikausi"><h2>Milloin Espanjassa on lämmintä uida?</h2>
            <h3>Toukokuu vai syyskuu uimareissulle?</h3>
            <p>Jos pidät vähintään 22-asteisesta vedestä, valitse Alicantessa mieluummin syyskuu. Meri on siellä <a href="/artikkelit/espanja-toukokuussa/">toukokuussa</a> keskimäärin ${value("alicante", 5)} °C ja <a href="/artikkelit/espanja-syyskuussa/">syyskuussa</a> ${value("alicante", 9)} °C. Meri lämpenee ilmaa hitaammin ja säilyttää kesän lämpöä pitkälle syksyyn. <a href="/artikkelit/espanja-lokakuussa/#saa">Vertaa lokakuun uimavesiä</a>.</p>
            <p>Jos loma osuu alkukesään, <a href="/artikkelit/espanja-kesakuussa/#rantapaiva">vertaa kesäkuun rantoja</a>. <a href="/artikkelit/espanja-huhtikuussa/">Huhtikuun lomalle</a> kannattaa selvittää jo ennen varausta, onko majoituspaikan allas lämmitetty.</p>
            <h3>Kuinka pitkään rantakausi jatkuu Espanjassa?</h3>
            <p>Alicantessa toukokuu ja lokakuu tuntuvat päivisin melko samanlaisilta. Päivän ylin on toukokuussa keskimäärin 24,1 °C ja lokakuussa 24,9 °C. Uimarille ero on suurempi. Lokakuussa vesi on vielä ${value("alicante",10)} °C, marraskuussa enää ${value("alicante",11)} °C. <a href="#rantakausi">Kokeile omaa lämpörajaasi</a> ennen kuin valitset matkakuukauden.</p>
            <h3>Onko merivesi lämpimämpää Málagassa vai Torreviejassa?</h3>
            <p>Elokuussa Torreviejan edustalla on keskimäärin ${value("torrevieja", 8)} °C ja Málagan edustalla ${value("malaga", 8)} °C. Lokakuussa vastaavat luvut ovat ${value("torrevieja", 10)} ja ${value("malaga", 10)} °C. <a href="/?kuukausi=10&amp;kohteet=torrevieja,malaga#comparison-results">Vertaa myös lokakuun sateita ja yölämpöä</a>.</p>
            <h3>Voiko Espanjassa uida huhtikuussa?</h3>
            <p>Jos uit mielelläsi viileässä vedessä, vertaa esimerkiksi Alicantea (${value("alicante", 4)} °C) ja Cádizia (${value("cadiz", 4)} °C). Jos toivot vähintään 22-asteista vettä, huhtikuun keskiarvo jää sen alle kaikissa näissä 24 kohteessa.</p>
            <h3>Miten valitsen hotellin, jos lapsi haluaa uida joka päivä?</h3>
            <p>Kysy ennen varausta, mikä allas lämmitetään, onko se auki matkapäivinä ja saavatko lapset käyttää sitä. Hotellin lämmitetty allas voi olla sisällä kylpylässä, vaikka kuvissa näkyy iso ulkoallas. Tarkista myös, maksetaanko uinnista erikseen.</p>
            <p>Jos allashotelli maksaa 20 € enemmän yöltä, kuudelta yöltä lisähintaa kertyy 120 €. Vertaa sitä koko perheen uimahallikäyntien ja matkojen hintaan. <a href="/budjetti/#majoitusraja">Laske, paljonko hotellista voit maksaa</a>.</p>
            <h3>Millainen merivesi on talvella?</h3>
            <p>Helmikuun keskiarvo on Fuengirolassa ${value("fuengirola", 2)} °C ja Valenciassa ${value("valencia", 2)} °C. Jos haluat uida lämpimässä vedessä joka päivä, kysy ennen varausta, lämmitetäänkö majoituspaikan allasta talvella.</p>
          </section>
          <section id="aineisto"><h2>Mistä luvut tulevat?</h2>
            <p>Meriveden luvut ovat NOAA:n OISST-aineistosta vuosilta 1991–2020. Kukin luku kuvaa 0,25 × 0,25 asteen merialuetta. Lähekkäisillä kohteilla voi olla sama lukema, jos ne kuuluvat samaan ruutuun. Etusivulla meriveden lämpö on pyöristetty kokonaisasteisiin.</p>
            <p>Ilman lämpötila ja sademäärä ovat Espanjan ilmatieteen laitoksen AEMETin sääasemilta. Usea kohde voi jakaa saman vertailuaseman. Esimerkiksi Huelvan ilman lämpö mitataan kaupungissa ja meriveden lämpö Atlantilla.</p>
            <details><summary>Merialueet, sääasemat ja mittausjaksot</summary><ul>${sources.join("")}</ul></details>
            <details><summary>Hakutulosten valokuvat ja lisenssit</summary><ul>${credits.join("")}</ul></details>
          </section>
        </article>
        <aside class="article-rail"><nav aria-label="Suunnittele matkaa"><p class="eyebrow">Matkan suunnittelu</p><ul>
          <li><a href="/artikkelit/milloin-espanjaan/#saakalenteri?kohde=kaikki&amp;water=22&amp;air=0&amp;heat=0">Milloin meri on vähintään 22-asteinen? Vertaa myös ilmaa ja sateita</a></li>
          <li><a href="/artikkelit/milloin-espanjaan/#lampimimmat">Missä päivät ja yöt ovat lämpimimmät?</a></li>
          <li><a href="/artikkelit/costa-blanca-vai-aurinkorannikko/">Costa Blanca vai Aurinkorannikko?</a></li>
          <li><a href="/artikkelit/costa-de-almeria-ilman-autoa/">Costa de Almería ilman autoa</a></li>
          <li><a href="/minne-espanjaan/">Etsi kohde sään ja kulkutavan mukaan</a></li><li><a href="/kohteet/">Kaikki kohdeoppaat</a></li>
        </ul></nav></aside>
      </div>
      <script type="application/json" id="sea-data">${JSON.stringify({ months, data }).replaceAll("<", "\\u003c")}</script>
      <script type="module" src="/assets/sea-search.mjs"></script>
      <script type="module" src="/assets/swim-pair.mjs"></script>`;
}
