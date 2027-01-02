import { veraGuide } from "./vera.mjs";
import { cityWalks } from "./city-walks.mjs";

function walk(city, stops) {
  const points = stops.map(place => place + ", " + city + ", España");
  const params = new URLSearchParams({
    api: "1", origin: points[0], destination: points.at(-1),
    waypoints: points.slice(1, -1).join("|"), travelmode: "walking",
  });
  return "https://www.google.com/maps/dir/?" + params.toString().replaceAll("&", "&amp;");
}

const pin = place => "https://www.google.com/maps/search/?api=1&amp;query=" + encodeURIComponent(place + ", Torrevieja, España");

export const cityDays = {
  huelva: {
    title: "Huelva, Espanja – nähtävyydet ja kävelyreitti | Espanjaopas",
    walkHeading: "Huelva – nähtävyydet ja päivä kaupungissa",
    description: "Mitä Huelvassa kannattaa nähdä? Kävele Plaza de las Monjasilta vanhalle malmilaiturille, tutustu englantilaiskortteliin ja valitse yöpaikka retkiesi mukaan.",
    introduction: "Huelva on satamakaupunki Lounais-Espanjassa, Tinto- ja Odieljokien suistossa. Aloita päivä keskustan aukioilta ja säästä vanha malmilaituri iltaan. Jos haluat uimaan Atlanttiin, varaa aikaa matkalle Punta Umbríaan.",
    links: '<a href="#huelva-paivassa">Kävelyreitti</a>',
    first: `<section class="destination-profile-section city-days" id="huelva-paivassa">
      <p class="eyebrow">Huelva kävellen</p>
      <h2>Huelvan nähtävyydet keskustasta jokirantaan</h2>
      <p>Jos ehdit nähdä vain yhden paikan, valitse Muelle del Tinto. Nimi viittaa kaivosyhtiöön, mutta vanha rautalaituri kurottaa Odieljokeen. Auringon laskiessa näet laiturilta suiston vastarannalle.</p>
      <div class="city-pair">
        <article><span>Pari tuntia</span><h3>Plaza de las Monjas ja laituri</h3>
        <p>Juo kahvit Plaza de las Monjasilla ja suuntaa joelle. Kävele laiturin päähän asti. Jos aikaa jää, jatka rantaa pitkin Paseo de la Rían näköalapaikoille.</p>
        <a href="${walk("Huelva",["Plaza de las Monjas","Muelle de la Compañía Rio Tinto","Paseo de la Ría"])}">Aukiolta laiturille ja rantaan ↗</a></article>
        <article><span>Koko päivä</span><h3>Barrio Reina Victoria ja jokiranta</h3>
        <p>Aloita englantilaiskorttelista. Kaivosyhtiön työntekijöille rakennetut talot ja pienet puutarhat ovat yhä asuinkäytössä. Palaa keskustaan lounaalle ja jatka iltapäivällä laiturille.</p>
        <a href="${walk("Huelva",["Barrio Reina Victoria","Plaza de las Monjas","Muelle de la Compañía Rio Tinto","Paseo de la Ría"])}">Korttelista keskustan kautta joelle ↗</a></article>
      </div>
      <p class="small-note">Reitit avautuvat Google Mapsissa. Huelvan matkailutoimiston oppaat · <a href="https://turismo.huelva.es/puntos-de-interes/barrio-reina-victoria/">Reina Victoria</a> · <a href="https://turismo.huelva.es/puntos-de-interes/muelle-de-la-compania-rio-tinto/">Muelle del Tinto</a> · <a href="https://turismo.huelva.es/puntos-de-interes/paseo-de-la-ria/">Paseo de la Ría</a></p>
      <h3>Kannattaako Huelvassa yöpyä?</h3>
      <p>Jos haluat viipyä laiturilla iltaan ja lähteä aamulla Odielin kosteikoille, valitse <a href="#majoitusalueet">hotelli keskustasta</a>. Tarkista erikseen, miten pääset luontoretkesi lähtöpaikalle. Rantakävelytie kulkee kaupungin puolella jokea.</p>
      <p>Jos haluat yhdistää kaupunkikävelyn ja uinnin samana päivänä, katso myös <a href="/kohteet/cadiz/#cadiz-paivassa">Cádizin kävelyreitti La Caletan rannalle</a>.</p>
    </section>`,
    html: "",
  },
  almerimar: {
    walkHeading: "Almerimar – venesatama ja rannat",
    title: "Almerimar talvella – satama, rannat ja matka Suomesta | Espanjaopas",
    description: "Missä Almerimarissa kannattaa asua ilman autoa? Vertaa satamaa ja rantoja, katso kaupan ja apteekin sijainnit sekä matka Almerían lentoasemalta.",
    links: '<a class="profile-link" href="#satama-arki">Talvi ja saapuminen</a><a href="#satamakavely">Satamasta rannalle</a><a href="#auto">Tarvitsetko auton?</a>',
    html: `<section class="destination-profile-section city-days" id="satamakavely">
      <p class="eyebrow">Kävelylle venesatamasta</p>
      <h2>Almerimarin rannat – Poniente vai Levante?</h2>
      <p>Calle del Farolta pääset venesatamaan. Valitse sataman länsipuoli, jos haluat kävellä dyyneille, ja itäpuoli, jos haluat pysyä rantakadulla. Satama jää rantojen väliin, joten et pääse hiekkarantaa pitkin suoraan toiselta toiselle.</p>
      <div class="city-pair">
        <article><span>← Länteen satamasta</span><h3>Playa Poniente</h3>
          <p>Suunnista matkailutoimistolle Edificio Jaleon viereen. Tästä alkaa Paseo Marítimo de Poniente. Rannan alkupäässä on kesäisin rantabaareja ja vuokrattavia aurinkovarjoja. Kauempana satamasta maisema vaihtuu dyyneiksi.</p>
          <a href="${walk("Almerimar, El Ejido", ["Calle del Faro", "Oficina de Turismo de Almerimar", "Playa de Poniente"])}">Kävelyreitti matkailutoimiston kautta ↗</a>
        </article>
        <article><span>Itään satamasta →</span><h3>Playa Levante</h3>
          <p>Valitse Levante, jos haluat seurata rantaviivaa koko matkan. Paseo Marítimo de Levante kulkee rannan päästä päähän. Levantella on myös liikuntarajoitteisille tarkoitettu kulkuväylä veteen. Varmista matkailutoimistosta ennen lähtöä, mitä palveluja on tarjolla lomasi aikana.</p>
          <a href="${walk("Almerimar, El Ejido", ["Calle del Faro", "Paseo Marítimo de Levante", "Playa de Levante"])}">Kävelyreitti Levanten rantakadulle ↗</a>
        </article>
      </div>
      <p class="small-note">Kävelyreitit avautuvat Google Mapsissa. El Ejidon matkailutoimiston oppaat · <a href="https://turismo.elejido.es/index.php/puerto-deportivo/">Venesatama</a> · <a href="https://turismo.elejido.es/index.php/playa-poniente/">Poniente</a> · <a href="https://turismo.elejido.es/index.php/playa-levante/">Levante</a></p>
      <p><strong>Vertaatko kahta hotellia?</strong> Etsi <a href="#aluekartta">aluekartalta</a> ensin oma rantasi. Tarkista sitten kävelyreitti hotellin ovelta rantaan. Satama-altaan vastarannalla näkyvä ravintola voi olla pitkän kiertomatkan päässä. <a href="#aluehaut">Katso Almerimarin majoitusvaihtoehdot</a>.</p>
      <h3 id="auto">Tarvitsetko Almerimarissa auton?</h3>
      <p><strong>Sataman lähikortteleissa pärjäät yleensä kävellen.</strong> Jos haluat joka päivä retkelle eri puolille rannikkoa, vuokra-auto helpottaa lähtöjä. Esimerkiksi päiväretkellä Almeríaan vaihdat bussia El Ejidossa sekä mennessä että palatessa.</p>
      <details><summary>Bussilla satamaan ja Almeríaan</summary>
        <p>El Ejidosta tullessa etsi <a href="https://www.culturaelejido.com/bus-urbano-linea-11/">linjan 11 pysäkkiluettelosta</a> Calle del Faro – Puerto de Almerimar. Taulukon ensimmäinen kellonaika kertoo lähdön reitin alusta. Katso sataman aika pysäkin omalta riviltä.</p>
        <p>Jos jatkat Almeríaan, tarkista ensin <a href="/artikkelit/costa-de-almeria-ilman-autoa/#kartta-almerimar-el-ejido">vaihto El Ejidon asemalla</a>. Jos paluubussi ei sovi illallissuunnitelmiisi, vertaa <a href="/artikkelit/roquetas-de-mar-vai-almerimar/">Roquetas de Marin suoraa yhteyttä</a>.</p>
      </details>
      <details><summary>Talvikävely tai linturetki Punta Entinasiin</summary>
        <p>Tuulisena talvipäivänä voit lyhentää rantalenkkiä ja jäädä lounaalle satamaan. Tyynellä säällä ota kiikarit mukaan ja suuntaa Punta Entinas-Sabinarin kosteikoille. Muuttomatkalla pysähtyvien lintujen joukossa voi nähdä flamingoja.</p>
        <p>Almerimarin puolella etsi Calle Roquetasin luota opasteita polulle <em>Marismas de Punta Entinas</em>. <a href="/kohteet/roquetas-de-mar/#cerrillos">Salinas de Cerrillosin reitti</a> alkaa suojelualueen toiselta laidalta Roquetas de Marista.</p>
        <p><a href="https://turismo.elejido.es/index.php/punta-entinas-sabinar/">El Ejidon luontopolut ja saapumisohjeet</a></p>
      </details>
      <p class="small-note">Reittitiedot tarkistettu 16.12.2026. <a href="/meriveden-lampotila-espanjassa/#haku-almerimar">Almerimarin merivesi kuukausittain</a></p>
    </section>`,
  },
  vera: veraGuide(walk),
  ...cityWalks(walk),
  malaga: {
    links: '<a class="profile-link" href="#linnoitukset">Alcazaba ja Gibralfaro</a>',
    html: `<section class="destination-profile-section city-days" id="linnoitukset">
      <p class="eyebrow">Málagan nähtävyydet</p>
      <h2>Alcazaba vai Gibralfaron linna?</h2>
      <div class="city-pair">
        <article><span>Vanhakaupunki · 7 €</span><h3>Alcazaba</h3>
          <p>Jos ehdit vain yhteen kohteeseen ja haluat nähdä palatsin sisäpihoja ja puutarhoja, valitse Alcazaba. Sisäänkäynti on roomalaisen teatterin vieressä osoitteessa Calle Alcazabilla 2.</p>
          <a href="${walk("Málaga", ["Mercado Central de Atarazanas", "Catedral de Málaga", "Teatro Romano de Málaga", "Calle Alcazabilla 2"])}">Kauppahallilta katedraalin kautta Alcazabaan ↗</a>
        </article>
        <article><span>Kukkulan laella · 7 €</span><h3>Castillo de Gibralfaro</h3>
          <p>Linnan muureilta näet sataman ja kaupungin kattojen yli merelle. Kävely ylös kestää noin 20 minuuttia (Paseo de Don Juan Temboury). Jos mäki tuntuu raskaalta, nouse keskustasta bussilla 35 ja kävele alas.</p>
          <a href="https://alcazabaygibralfaro.malaga.eu/es/donde-estamos/">Kaupungin saapumisohjeet ↗</a>
        </article>
      </div>
      <details><summary>Molemmat samalla lipulla · 10 €</summary>
        <p>Kahdelta aikuiselta yhteisliput maksavat 20 € ja erilliset liput 28 €. Sunnuntaisin klo 14 alkaen kumpaankin pääsee maksutta.</p>
        <p>Kohteilla on omat sisäänkäynnit. Jos aloitat linnasta, kävele alas Alcazaballe ajoissa. Viimeinen sisäänpääsy on tuntia ennen sulkemista eli marras–maaliskuussa klo 17 ja huhti–lokakuussa klo 19.</p>
        <p>Aikuisten normaalihinnat tarkistettu 16.12.2026. <a href="https://alcazabaygibralfaro.malaga.eu/es/visitas/horarios-y-tarifas">Tarkista hinnat ja poikkeusajat kaupungin sivuilta</a>.</p>
      </details>
      <details><summary>Päiväretki junalla ja kävellen</summary>
        <p>Jää C1-junasta <a href="/artikkelit/aurinkorannikko-ilman-autoa/#kartta-malaga-centro-alameda">Centro-Alamedan asemalla</a>. Kävele Atarazanasin kauppahallilta katedraalille ja jatka roomalaiselle teatterille. Jos aikaa on vain pari tuntia, päätä kävely tähän ja jätä linnakierros toiseen kertaan.</p>
        <p>Jos sinulla on koko päivä, käy Alcazabassa ennen lounasta. Valitse iltapäiväksi joko nousu Gibralfarolle tai tasaisempi kävely sataman kautta rannalle.</p>
        <p><a href="${walk("Málaga", ["Calle Alcazabilla 2", "Muelle Uno", "Playa de la Malagueta"])}">Kävelyreitti Muelle Unon kautta rannalle ↗</a> · <a href="/elinkustannukset/#ruokakori">Málagan ruokakauppahintoja</a></p>
      </details>
    </section>`,
  },
  torrevieja: {
    links: '<a class="profile-link" href="#suolajarvi">Suolajärvi ja La Mata</a>',
    html: `<section class="destination-profile-section city-days" id="suolajarvi">
      <p class="eyebrow">Torreviejan nähtävyydet</p>
      <h2>Vaaleanpunainen suolajärvi vai La Matan laguuni?</h2>
      <div class="city-pair">
        <article><span>Laguna de Torrevieja · noin 1 h</span><h3>Suolajärvi pienoisjunalla</h3>
          <p>Vaaleanpunaisen järven rannalla tuotetaan suolaa. Pienoisjuna lähtee suolatehtaan portilta (Calle Portalicos) ja palaa samaan paikkaan. Matkaan sisältyy pysähdys järvellä.</p>
          <p>Järvessä ei saa uida eikä suolaa saa kerätä. Pysy <a href="https://turismo.torrevieja.es/es/que-hacer/las-salinas">sallituilla reiteillä</a>.</p>
          <a href="${pin("Salinas de Torrevieja, Calle Portalicos")}">Pienoisjunan lähtöpaikka kartalla ↗</a>
        </article>
        <article><span>Laguna de La Mata · kävellen</span><h3>Luontopolut ja linnut</h3>
          <p>Jos haluat kulkea omaan tahtiin ja pysähtyä tarkkailemaan lintuja, suuntaa pohjoiselle laguunille. Lähde merkityille poluille luontokeskukselta (Antigua Casa Forestal, N-332, km 64,5).</p>
          <p><a href="/artikkelit/costa-blanca/#kartta-torrevieja-la-mata">La Matan uimaranta</a> on meren puolella. Valitse kartasta luontokeskus, kun olet menossa laguunille.</p>
          <a href="${pin("Centro de Interpretación del Parque Natural de las Lagunas de La Mata y Torrevieja")}">Luontokeskus kartalla ↗</a>
        </article>
      </div>
      <details><summary>Suolajärven liput ja perhehinta</summary>
        <p>Pienoisjunan peruslippu maksaa aikuiselta 10 € ja 2–12-vuotiaalta 9 €. Kahdelle aikuiselle ja kahdelle lapselle perhelippu maksaa 32,50 € ja erilliset liput 38 €. Perhelipun saa vain paikan päältä.</p>
        <p>Hinnat tarkistettu 16.12.2026. Verkkokauppa voi periä käsittelymaksun. <a href="https://www.visitasalinasdetorrevieja.com/es/tren-turistico/">Tarkista päivän lähdöt ja hinnat</a> tai katso <a href="https://turismo.torrevieja.es/es/poi/parque-natural-de-las-lagunas-de-la-mata-torrevieja">luonnonpuiston vierailuohjeet</a>.</p>
      </details>
      <details><summary>Keskustasta kävellen Playa del Curalle</summary>
        <p>Jos haluat pysyä keskustassa, lähde Plaza de la Constituciónilta kohti merta. Käänny Hombre del Mar -patsaalla vasemmalle ja seuraa Paseo Juan Aparicion rantakatua Playa del Curalle. Paluumatkalla voit poiketa keskustan meri- ja suolamuseossa.</p>
        <p><a href="${walk("Torrevieja", ["Plaza de la Constitución", "Monumento al Hombre del Mar", "Paseo Juan Aparicio", "Playa del Cura"])}">Avaa rantakävely Google Mapsissa ↗</a> · <a href="/artikkelit/torrevieja-majoitusalueet/">Vertaa majoitusta rantojen lähellä</a></p>
      </details>
    </section>`,
  },
};
