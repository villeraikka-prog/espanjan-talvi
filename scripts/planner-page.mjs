export const plannerRoute = "/minne-espanjaan/";
const monthNames = "Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const options = choices => choices.map(([value, name]) => `<option value="${value}">${name}</option>`).join("");
const monthOptions = options(monthNames.map((name,i) => [i+1, name]));
const thresholds = values => options([[0, "Ei alarajaa"], ...values.map(t => [t, t + " °C"])]);
const field = (id, label, list) => `<label for="${id}">${label}<select id="${id}">${list}</select></label>`;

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
          <div class="trip-fields">
            ${field("trip-month","Lähtökuukausi",monthOptions)}
            ${field("trip-length","Matkan kesto",options([["week","Noin viikko"],["fortnight","Kaksi viikkoa"],[1,"1 kuukausi"],...[2,3,4,5,6].map(n=>[n,n+" kuukautta"])]))}
            ${field("trip-style","Loman pääasia",options([["mix","Sekä kaupunkia että rantaa"],["beach","Ranta ja ulkoilu"],["quiet","Rauhallinen rantaloma"],["city","Kaupunki ja nähtävyydet"],["food","Ruoka ja ostokset"],["evening","Iltaelämä"]]))}
            ${field("trip-air","Päivällä vähintään", thresholds([15,18,20,22,24,26,28,30]))}
            ${field("trip-water","Uinti meressä",options([[0,"Ei ratkaise valintaa"],...[16,18,20,22,24,26].map(t=>[t,"Vesi vähintään "+t+" °C"])]))}
            ${field("trip-car","Liikkuminen",options([["no","Ilman autoa"],["yes","Auto käytössä"]]))}
            ${field("trip-cost","Kuinka tärkeä edullinen vuokra on?",options([[0,"Ei vaikuta valintaani"],[2,"Melko tärkeä"],[4,"Erittäin tärkeä"]]))}
          </div>
          <fieldset class="trip-interests"><legend>Mitä muuta arvostat?</legend>
            ${[["beach","Rannat ja luonto"],["walk","Käveltävyys"],["city","Museot ja nähtävyydet"],["food","Ravintolat ja ostokset"],["evening","Iltaelämä"]].map(([id,name])=>`<label for="wish-${id}"><input type="checkbox" id="wish-${id}" value="${id}"> ${name}</label>`).join("")}
          </fieldset>
          <p class="small-note">Lämpörajat koskevat jokaista valittua kuukautta. Viikon ja kahden viikon matkoilla käytämme lähtökuukauden keskiarvoja. Muut valinnat vaikuttavat järjestykseen.</p>
          <div class="trip-actions"><button type="submit" class="trip-action trip-primary">Näytä sopivimmat kohteet →</button><button type="reset" class="trip-action">Palauta oletukset</button><a href="#pisteytys">Miten pisteet lasketaan?</a></div>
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
        <p class="plan-intro">Lisää suosikkeja kohdeoppaista tai hakutuloksista. Valitse alta 2–4 kohdetta vertailuun tai tulosta kaikki suosikkisi.</p>
        <div id="saved-plan" hidden>
          <div class="trip-fields">${field("plan-month","Matkakuukausi",monthOptions)}
            <label for="remember-plan" class="save-local"><input id="remember-plan" type="checkbox"> Muista suosikit ja kuukausi tällä laitteella</label></div>
          <p class="small-note plan-notice" id="plan-storage"></p>
          <p id="plan-summary" role="status"></p><div id="plan-list"></div>
          <div class="trip-actions">
            <a class="trip-action trip-primary" id="compare-plan" hidden>Vertaa valittuja</a>
            <a class="trip-action" id="resume-plan" hidden>Palaa edelliseen vertailuun</a>
            <button type="button" class="trip-action" id="print-plan">Tulosta suunnitelma</button>
            <button type="button" class="trip-action" id="clear-plan">Tyhjennä suunnitelma</button>
          </div>
          <div id="clear-confirm" class="trip-actions" hidden><strong>Poistetaanko suosikit ja matkavalinnat?</strong><button class="trip-action" type="button" id="clear-ok">Poista kaikki</button><button class="trip-action" type="button" id="clear-no">Peruuta</button></div>
        </div>
        <p class="trip-next"><a href="/meriveden-lampotila-espanjassa/#haku">Etsi uintikuukausi</a> · <a href="/vuokraus/#vertailu">Vertaa asuntoja</a> · <a href="/budjetti/">Laske matkabudjetti</a></p>
      </section>
      <div class="article-layout">
        <article class="prose">
          <section id="matkatavat"><h2>Minne Espanjaan kannattaa matkustaa?</h2>
            <h3>Minne Espanjaan ilman autoa?</h3>
            <p>Jos haluat junalla kentältä lähelle rantaa, aloita <a href="/kohteet/fuengirola/">Fuengirolasta</a>. <a href="/kohteet/malaga/">Málaga</a> sopii paremmin, jos vietät useamman päivän museoissa ja vanhassakaupungissa. Katso <a href="/artikkelit/aurinkorannikko-ilman-autoa/#c1">C1-junan asemat järjestyksessä</a>.</p>
            <h3>Missä viettäisin talven?</h3>
            <p>Jos kävely rannalla kuuluu jokaiseen aamuun, vertaa <a href="/kohteet/almerimar/">Almerimarin satamaa</a> ja <a href="/kohteet/los-alcazares/">Los Alcázaresin rantapromenadia</a>. Jos kaipaat enemmän kaupunkielämää, tutustu <a href="/kohteet/almeria/">Almeríaan</a>. Talveksi kannattaa selvittää myös asunnon lämmitys ja ilta-auringon suunta.</p>
            <h3>Milloin kannattaa lähteä rantalomalle?</h3>
            <p>Jos lämpimässä meressä uiminen ratkaisee, kokeile haussa syyskuuta ja vähintään 22-asteista vettä. Vertaa tulosta toukokuuhun. <a href="/meriveden-lampotila-espanjassa/">Merivesikalenterissa</a> voit selata kaikkia kuukausia rinnakkain.</p>
          </section>
          <section id="pisteytys"><h2>Miten kohdevalitsin toimii?</h2>
            <p>Päivän ylimmän lämpötilan ja meriveden kuukausikeskiarvojen pitää yltää valitsemiisi rajoihin. Viikon ja kahden viikon matkoilla käytämme lähtökuukauden tietoja. Pidemmillä matkoilla näet jakson viileimmät kuukausiarvot. Ilman ja veden viilein kuukausi voi olla eri. Sää ja vesi voivat yksittäisenä päivänä poiketa keskiarvoista.</p>
            <p>Käytämme kohdeoppaiden AEMET- ja NOAA/OISST-aineistoja. Murcian ja Huelvan luvut kuvaavat lähirannikkoa, Mar Menorin luvut Välimeren puolta. Jos haluat rannalle kävellen, katso myös majoituksen sijainti.</p>
            <p>Sopivuus on painotettu keskiarvo asteikolla 0–100. Jaamme kunkin <a href="/toimitusperiaatteet/">toimituksellisen arvion</a> viidellä, kerromme painolla ja jaamme summan painojen summalla. Lopuksi kerromme sadalla ja pyöristämme. Tasatuloksissa lämpimämpi päivälämpö ratkaisee, sen jälkeen aakkosjärjestys.</p>
            <ul><li>Loman pääasia saa painon 3. Yhdistelmälomassa ranta ja kulttuuri saavat kumpikin painon 1. Jokainen lisätoive kasvattaa sen painoa kahdella. Jos asetat merivedelle lämpörajan, rantojen paino kasvaa yhdellä.</li>
            <li>Rauhallisessa rantalomassa rantojen ja vähäisen iltatarjonnan paino on kummallakin 2. Iltatarjonnan arvo saadaan vähentämällä yöelämän arvosana kuudesta. Se ei kerro tietyn kadun melusta.</li>
            <li>Ilman autoa käveltävyyden paino on 2 ja joukkoliikenteen 3. Auton kanssa käveltävyyden paino on 1 ja joukkoliikenteen 0.</li>
            <li>Vuokratason paino on 0, 2 tai 4. Edullisin <a href="/vuokraus/#vuokrahinta">syyskuun 2026 pyyntihintaindeksi</a> saa arvon 1 ja kallein 0. Väliin jäävät arvot suhteutetaan hintaeroon. Indeksi kuvaa pitkäaikaisia vuokria. Lomamajoituksen hinta voi olla aivan toinen.</li></ul>
            <details><summary>Kohdekuvien lähteet ja lisenssit</summary><ul>${credits}</ul></details>
          </section>
        </article>
        <aside class="article-rail"><nav aria-label="Matkasuunnittelu"><p class="eyebrow">Jatka suunnittelua</p><ul>
          <li><a href="/kohteet/">Kaikki 24 kohdetta</a></li><li><a href="/espanja-ilman-autoa/">Espanja ilman autoa</a></li><li><a href="/talvehtiminen-espanjassa/">Talvehtiminen Espanjassa</a></li>
          <li><a href="#valitsin">Muuta valintoja</a></li></ul></nav></aside>
      </div>
      <script type="module" src="/assets/planner.mjs"></script>`;
}
