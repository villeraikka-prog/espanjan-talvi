export const plannerRoute = "/minne-espanjaan/";
const monthNames = "Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const options = choices => choices.map(([value, name]) => `<option value="${value}">${name}</option>`).join("");
const monthOptions = options(monthNames.map((name,i) => [i+1, name]));
const thresholds = values => options([[0, "Ei alarajaa"], ...values.map(t => [t, t + " °C"])]);
const field = (id, label, list) => `<label for="${id}">${label}<select id="${id}">${list}</select></label>`;

const styles = [
  ["mix", "Kaupunki ja ranta", "M3 16V6h6v10M6 9v1m0 2v1m3-4h4v7m2-8a3 3 0 1 0 6 0 3 3 0 0 0-6 0M2 19q2 2 5 0t5 0 5 0 5 0"],
  ["beach", "Ranta ja ulkoilu", "M2 16l7-11 5 8 3-4 5 7H2ZM6 10l3 2 3-2M3 20q2 1 5 0t5 0 5 0 3 0"],
  ["quiet", "Rantarauha", "M3 13a9 9 0 0 1 18 0H3Zm5 0q1-9 4-9t4 9m-4 0v7m-6 0h12"],
  ["city", "Nähtävyydet", "M2 9l10-6 10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20"],
  ["food", "Ruoka ja ostokset", "M4 3v6q3 4 6 0V3M7 3v18m12 0V3q-5 2-5 11h5"],
  ["evening", "Iltaelämä", "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Zm-3-12v6m-3-3h6"]
];
const styleChoices = styles.map(([id,label,path]) =>
  `<label for="style-${id}"><input type="radio" name="style" id="style-${id}" value="${id}"${id==="mix"?" checked":""}><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>${label}</label>`
).join("");

export function plannerContent(photos, escapeHtml) {
  const credits = [...photos].map(([id, photo]) => {
    const { display, sourceUrl, license, licenseUrl, modification } = photo.credit;
    const terms = licenseUrl ? `<a href="${escapeHtml(licenseUrl)}">${escapeHtml(license)}</a>` : escapeHtml(license);
    return `<li><a href="/kohteet/${id}/">${escapeHtml(photo.name)}</a> · <a href="${escapeHtml(sourceUrl)}">${escapeHtml(display)}</a> · ${terms}. ${escapeHtml(modification)}</li>`;
  }).join("");
  return `<section class="trip-paper" id="valitsin" aria-labelledby="finder-title">
        <p class="eyebrow">Kohdevalitsin · 24 vaihtoehtoa</p>
        <h2 id="finder-title">Millaiselle lomalle haluat?</h2>
        <form id="trip-finder" hidden>
          <fieldset class="trip-styles"><legend>Valitse loman pääasia</legend>
            ${styleChoices}
          </fieldset>
          <div class="trip-fields trip-basics">
            ${field("trip-month","Lähtökuukausi",monthOptions)}
            ${field("trip-length","Matkan kesto",options([["week","Noin viikko"],["fortnight","Kaksi viikkoa"],[1,"1 kuukausi"],...[2,3,4,5,6].map(n=>[n,n+" kuukautta"])]))}
            ${field("trip-car","Liikkuminen",options([["no","Ilman autoa"],["yes","Auto käytössä"]]))}
          </div>
          <details id="trip-extras">
            <summary>Sää, vuokra ja muut toiveet <span id="extra-count"></span></summary>
          <fieldset class="trip-weather">
            <legend>Millaisesta säästä pidät?</legend>
            <p class="small-note">Valitse yksi esimerkki tai yhdistä useita säärajoja alla.</p>
            <div class="trip-actions">
              <button type="button" class="trip-action" data-weather="20,25,0,0">Päivisin 20–25 °C</button>
              <button type="button" class="trip-action" data-weather="0,0,22,0">Uimavesi vähintään 22 °C</button>
              <button type="button" class="trip-action" data-weather="0,0,0,20">Sadetta enintään 20 mm/kk</button>
              <button type="button" class="trip-action" data-weather="0,0,0,0">Ei säärajoja</button>
            </div>
            <div class="trip-fields">
              ${field("trip-air","Päivällä vähintään", thresholds([15,18,20,22,24,26,28,30]))}
              ${field("trip-heat","Päivällä enintään",options([[0,"Ei ylärajaa"],...[18,20,22,24,25,26,28,30,32].map(t=>[t,t+" °C"])]))}
              ${field("trip-water","Merivesi vähintään",thresholds([16,18,20,22,24,26]))}
              ${field("trip-rain","Sadetta enintään",options([[0,"Ei ylärajaa"],...[10,20,30,40,50,60,80,100].map(t=>[t,t+" mm/kk"])]))}
            </div>
            <p id="weather-count" role="status"></p>
            <p class="small-note">Vertailu perustuu pitkän ajan kuukausikeskiarvoihin. Päivälämpötila tarkoittaa päivän ylintä lämpötilaa. Sademäärä ei kerro sadepäivien määrää. Jos valitset merivedelle alarajan, sisämaassa sijaitseva Murcia jää pois.</p>
          </fieldset>
          <div class="trip-fields">
            ${field("trip-cost","Edullinen pitkäaikaisvuokra",options([[0,"Ei vaikuta valintaani"],[2,"Melko tärkeä"],[4,"Erittäin tärkeä"]]))}
          </div>
          <fieldset class="trip-interests"><legend>Mitä muuta arvostat?</legend>
            ${[["beach","Rannat ja luonto"],["walk","Käveltävyys"],["city","Museot ja nähtävyydet"],["food","Ravintolat ja ostokset"],["evening","Iltaelämä"]].map(([id,name])=>`<label for="wish-${id}"><input type="checkbox" id="wish-${id}" value="${id}"> ${name}</label>`).join("")}
          </fieldset>
          </details>
          <div class="trip-actions"><button type="submit" class="trip-action trip-primary">Näytä sopivimmat kohteet →</button><button type="reset" class="trip-action">Nollaa valinnat</button><a href="#pisteytys">Miten pisteet lasketaan?</a></div>
        </form>
        <noscript><p>Haku ja suosikkien tallennus edellyttävät JavaScriptiä. Katso alta <a href="#matkatavat">suositukset eri matkoille</a> ja <a href="/meriveden-lampotila-espanjassa/#kalenteri">vuosikalenteri</a>.</p></noscript>
      </section>
      <section id="suositukset" tabindex="-1" aria-labelledby="trip-heading" hidden>
        <p class="eyebrow">Sinun valinnoillasi</p><h2 id="trip-heading"></h2>
        <div id="trip-message" role="status"></div>
        <div id="trip-cards" class="trip-cards"></div>
        <div class="trip-actions" id="trip-links"></div>
      </section>
      <section id="oma-matka" class="trip-paper" tabindex="-1" aria-labelledby="plan-heading">
        <p class="eyebrow">Matkasuunnitelma</p><h2 id="plan-heading">Oma matka</h2>
        <p class="plan-intro">Valitse seurue ja kohde. Voit laskea matkakulut, tallentaa suunnitelman tai vertailla 2–4 suosikkia. Lisää suosikkeja kohdeoppaista tai hakutuloksista.</p>
        <div id="saved-plan" hidden>
          <div class="trip-fields">${field("plan-month","Matkakuukausi",monthOptions)}
            <label for="remember-plan" class="save-local"><input id="remember-plan" type="checkbox"> Muista suosikit ja kuukausi tällä laitteella</label></div>
          <p class="small-note plan-notice" id="plan-storage"></p><section id="journey" hidden>
  <div id="my-fields" class="trip-fields"></div>
  <p><a href="#valitsin">Muuta säätoiveita ja liikkumistapaa ↑</a></p>
  <p id="my-summary"></p>
  <p id="my-warn"></p>
  <div class="trip-actions"><a class="trip-action" id="my-profile">Kohdeopas</a><a class="trip-action" id="my-week">Viikon liikkumiskulut</a><a class="trip-action trip-primary" id="my-money">Lomabudjetti</a></div>
  <p class="small-note">Viikkotesti laskee aina seitsemän päivää. Laite muistaa erikseen tallennetun suunnitelman kuluineen myös välilehden sulkemisen jälkeen. Muut saman selaimen käyttäjät voivat nähdä sen. Uusi tallennus korvaa vanhan.</p>
  <div class="trip-actions"><button type="button" class="trip-action" id="my-use">Käytä tässä välilehdessä</button><button type="button" class="trip-action" id="my-save">Tallenna laitteelle</button><button type="button" class="trip-action" id="my-copy">Kopioi suunnitelma kuluineen</button></div>
  <textarea id="my-text" aria-label="Kopioitava suunnitelma" hidden readonly></textarea>
  <p id="my-status" role="status"></p>
</section>
          <p id="plan-summary" role="status"></p><div id="plan-list"></div>
          <div class="trip-actions">
            <a class="trip-action trip-primary" id="compare-plan" hidden>Vertaa valittuja</a>
            <a class="trip-action" id="resume-plan" hidden>Palaa edelliseen vertailuun</a>
            <button type="button" class="trip-action" id="print-plan">Tulosta suunnitelma</button>
            <button type="button" class="trip-action" id="clear-plan">Tyhjennä suunnitelma</button>
          </div>
          <div id="clear-confirm" class="trip-actions" hidden><strong>Poistetaanko suosikit, matkavalinnat ja tallennettu lomabudjetti myös laitteelta?</strong><button class="trip-action" type="button" id="clear-ok">Poista kaikki</button><button class="trip-action" type="button" id="clear-no">Peruuta</button></div>
        </div>
        <p class="trip-next"><a href="/meriveden-lampotila-espanjassa/#haku">Etsi uintikuukausi</a> · <a href="/vuokraus/#vertailu">Vertaa asuntoja</a> · <a href="/budjetti/">Laske matkabudjetti</a></p>
      </section>
      <div class="article-layout">
        <article class="prose">
          <section id="matkatavat"><h2>Minne Espanjaan kannattaa matkustaa?</h2>
            <p><a href="/kohteet/#lomatoiveet">Tutki lomakohteita kartalla ja vertaa kahdeksaa lomatyyppiä.</a></p>
            <h3>Minne Espanjaan ilman autoa?</h3>
            <p>Jos haluat junalla kentältä lähelle rantaa, aloita <a href="/kohteet/fuengirola/">Fuengirolasta</a>. <a href="/kohteet/malaga/">Málaga</a> sopii paremmin, jos vietät useamman päivän museoissa ja vanhassakaupungissa. Katso <a href="/artikkelit/aurinkorannikko-ilman-autoa/#c1">C1-junan asemat järjestyksessä</a>.</p>
            <h3>Missä viettäisin talven?</h3>
            <p>Jos kävely rannalla kuuluu jokaiseen aamuun, vertaa <a href="/kohteet/almerimar/">Almerimarin satamaa</a> ja <a href="/kohteet/los-alcazares/">Los Alcázaresin rantapromenadia</a>. Jos kaipaat enemmän kaupunkielämää, tutustu <a href="/kohteet/almeria/">Almeríaan</a>. Talveksi kannattaa selvittää myös asunnon lämmitys ja ilta-auringon suunta.</p>
            <h3>Milloin kannattaa lähteä rantalomalle?</h3>
            <p>Jos lähtöaika on vielä avoin, <a href="/artikkelit/milloin-espanjaan/#saakalenteri?kohde=kaikki">etsi säätoiveisiisi sopivat kuukaudet</a>. Jos lämpimässä meressä uiminen ratkaisee, kokeile haussa syyskuuta ja vähintään 22-asteista vettä. Vertaa tulosta <a href="/artikkelit/espanja-kesakuussa/#rantapaiva">kesäkuun uimakeleihin</a>. <a href="/meriveden-lampotila-espanjassa/">Merivesikalenterissa</a> voit selata kaikkia kuukausia rinnakkain.</p>
          </section>
          <section id="pisteytys"><h2>Miten kohdevalitsin toimii?</h2>
            <p>Viikon ja kahden viikon matkoilla vertaamme lähtökuukauden keskiarvoja. Pidemmillä matkoilla jokaisen kuukauden on täytettävä kaikki säärajat. Näet päivälämpötilojen vaihteluvälin, viileimmän kuukauden meriveden lämpötilan ja sateisimman kuukauden sademäärän. Kuukauden keskiarvo voi peittää ison eron alku- ja loppukuun välillä. <a href="/lomaviikon-saa/">Vertaa lomaviikkojen säätä</a> Alicantessa, Málagassa, Murciassa ja Valenciassa.</p>
            <p>Espanjan sää ${[1,2,3,5,9].map(n=>{const m=monthNames[n-1].toLowerCase();return `<a href="/artikkelit/espanja-${m}ssa/">${m}ssa</a>`;}).join(" · ")}.</p>
            <p>Käytämme kohdeoppaiden AEMET- ja NOAA/OISST-aineistoja. Murcian ja Huelvan luvut kuvaavat lähirannikkoa, Mar Menorin luvut Välimeren puolta. Jos haluat rannalle kävellen, katso myös majoituksen sijainti.</p>
            <p>Kohde saa 0–100 pistettä. Mitä tärkeämpi asia on sinulle, sitä enemmän se vaikuttaa tulokseen. Jaamme <a href="/toimitusperiaatteet/">tähtiarviot</a> viidellä, jotta niitä voi verrata vuokrasta saatavaan arvoon. Laskemme valittujen tekijöiden painotetun keskiarvon, kerromme sen sadalla ja pyöristämme lähimpään kokonaislukuun. Tasapisteissä vertaamme matkan viileimmän kuukauden päivälämpötilaa. Lämpimämpi kohde tulee ensin. Jos lämpötilakin on sama, näytämme kohteet aakkosjärjestyksessä.</p>
            <ul><li>Loman pääasia saa painon 3. Yhdistelmälomassa ranta ja kulttuuri saavat kumpikin painon 1. Jokainen lisätoive kasvattaa sen painoa kahdella. Jos asetat merivedelle lämpörajan, rantojen paino kasvaa yhdellä.</li>
            <li>Rauhallisessa rantalomassa rantojen ja vähäisen iltatarjonnan paino on kummallakin 2. Iltatarjonnan arvo saadaan vähentämällä yöelämän arvosana kuudesta. Se ei kerro tietyn kadun melusta.</li>
            <li>Ilman autoa käveltävyyden paino on 2 ja joukkoliikenteen 3. Auton kanssa käveltävyyden paino on 1 ja joukkoliikenteen 0.</li>
            <li>Vuokratason paino on 0, 2 tai 4. Edullisin <a href="/vuokraus/#vuokrahinta">syyskuun 2026 pyyntihintaindeksi</a> saa arvon 1 ja kallein 0. Väliin jäävät arvot suhteutetaan hintaeroon. Indeksi kuvaa pitkäaikaisia vuokria. Lomamajoituksen hinta voi olla aivan toinen.</li></ul>
            <details><summary>Kohdekuvien lähteet ja lisenssit</summary><ul>${credits}</ul></details>
          </section>
        </article>
        <aside class="article-rail"><nav aria-label="Matkasuunnittelu"><p class="eyebrow">Jatka suunnittelua</p><ul>
          <li><a href="/kohteet/#kohdepari">Vertaa kahta lomakohdetta</a></li><li><a href="/espanja-ilman-autoa/#autottomuustesti">Testaa lomaviikko ilman autoa</a></li><li><a href="/talvehtiminen-espanjassa/">Talvehtiminen Espanjassa</a></li>
          <li><a href="#valitsin">Muuta valintoja</a></li></ul></nav></aside>
      </div>
      <script type="module" src="/assets/planner.mjs"></script>`;
}
