function walk(city, stops) {
  const points = stops.map(place => place + ", " + city + ", España");
  const params = new URLSearchParams({
    api: "1", origin: points[0], destination: points.at(-1),
    waypoints: points.slice(1, -1).join("|"), travelmode: "walking",
  });
  return "https://www.google.com/maps/dir/?" + params.toString().replaceAll("&", "&amp;");
}

const pin = place => "https://www.google.com/maps/search/?api=1&amp;query=" + encodeURIComponent(place + ", Torrevieja, España");

function trail(stops, split = stops.length) {
  return `<ol class="day-trail" aria-label="Kävelyreitin pysähdykset">${stops.map((stop, i) =>
    `<li${i >= split ? ' class="day-extra"' : ""}><b aria-hidden="true">${i + 1}</b>${stop}</li>`
  ).join("")}</ol>`;
}

export const cityDays = {
  almerimar: {
    title: "Almerimar talvella – satama, rannat ja matka Suomesta | Espanjaopas",
    description: "Missä Almerimarissa kannattaa asua ilman autoa? Vertaa satamaa ja rantoja, katso kaupan ja apteekin sijainnit sekä matka Almerían lentoasemalta.",
    links: '<a class="profile-link" href="#satama-arki">Talvi ja saapuminen</a><a href="#satamakavely">Satamasta rannalle</a><a href="#auto">Tarvitsetko auton?</a>',
    html: `<section class="destination-profile-section city-days" id="satamakavely">
      <p class="eyebrow">Almerimarin rannat</p>
      <h2>Satamasta länteen vai itään?</h2>
      <p>Aloita Calle del Farolta ja kävele alas venesatamaan. Kierrä satama-altaan reunaa pitkin ravintolaterassien ohi. Kahvitauon jälkeen voit jatkaa rantaa pitkin kahteen suuntaan.</p>
      <div class="city-pair">
        <article><span>← Länteen satamasta</span><h3>Playa Poniente</h3>
          <p>Suunnista matkailutoimistolle Edificio Jaleon viereen. Tästä alkaa Paseo Marítimo de Poniente. Rannan alkupäässä on kesäisin rantabaareja ja vuokrattavia aurinkovarjoja. Kauempana satamasta maisema vaihtuu dyyneiksi.</p>
          <a href="${walk("Almerimar, El Ejido", ["Calle del Faro", "Oficina de Turismo de Almerimar", "Playa de Poniente"])}">Kävelyreitti matkailutoimiston kautta ↗</a>
        </article>
        <article><span>Itään satamasta →</span><h3>Playa Levante</h3>
          <p>Valitse Levante, jos haluat seurata rantaviivaa koko matkan. Paseo Marítimo de Levante kulkee rannan päästä päähän. Voit pysähtyä lounaalle matkan varrella ja palata satamaan samaa rantakatua.</p>
          <a href="${walk("Almerimar, El Ejido", ["Calle del Faro", "Paseo Marítimo de Levante", "Playa de Levante"])}">Kävelyreitti Levanten rantakadulle ↗</a>
        </article>
      </div>
      <p class="small-note">Kävelyreitit avautuvat Google Mapsissa. El Ejidon matkailutoimiston oppaat · <a href="https://turismo.elejido.es/index.php/puerto-deportivo/">Venesatama</a> · <a href="https://turismo.elejido.es/index.php/playa-poniente/">Poniente</a> · <a href="https://turismo.elejido.es/index.php/playa-levante/">Levante</a></p>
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
  vera: {
    title: "Vera Playa vai Vera Pueblo? Rannat ja bussit | Espanjaopas",
    description: "Missä Vera Playan naturistiranta sijaitsee? Vertaa kolmea rantaa ja katso, kuinka kauan bussimatka Vera Pueblosta rannikolle kestää.",
    introduction: "Vera Pueblossa majoitut sisämaassa vanhan keskustan aukioiden lähellä. Jos haluat kävellä aamulla uimaan, etsi asuntoa Vera Playasta. Rannikolla valintaa helpottaa lähimmän rannan nimi.",
    links: '<a class="profile-link" href="#vera-playa">Vera Playan rannat</a><a href="#rantabussi">Bussi rannalle</a>',
    html: `<section class="destination-profile-section city-days" id="vera-playa">
      <p class="eyebrow">Vera Playa pohjoisesta etelään</p>
      <h2>Mikä Vera Playan rannoista sopii sinulle?</h2>
      <p>Veran naturistiranta sijaitsee <strong>El Playazon pohjoisosassa</strong>. Jos haluat uida uimapuvussa, suuntaa El Playazon eteläosaan, Puerto Reyhin tai Las Marinasiin. Jos varaat loma-asunnon, tarkista myös oman taloyhtiösi uima-altaan käytännöt.</p>
      <dl class="vera-coast">
        <div><dt>El Playazo</dt><dd>Yli kaksi kilometriä hiekkarantaa. Tarkista, mihin kohtaan rantaa asunnolta pääsee kävellen. Pelkkä nimi El Playazo ei vielä kerro, kummassa päässä olet.</dd></div>
        <div><dt>Puerto Rey</dt><dd>Rauhallinen vaihtoehto, jos haluat viettää päivän uimalla ja lukemalla. Bussipysäkki löytyy aikataulusta samalla nimellä kuin ranta.</dd></div>
        <div><dt>Las Marinas-Bolaga</dt><dd>Valitse eteläisin ranta, jos haluat kävellä rantapromenadilla Garruchan suuntaan. Toisessa päässä rantaa maisema vaihtuu Antasjoen suistoksi.</dd></div>
      </dl>
      <p class="small-note">Veran kunnan oppaat · <a href="https://www.vera.es/turismo/index.php?page=playas&amp;subpage=index">Rannat ja rantakamerat</a> · <a href="https://www.vera.es/turismo/index.php?page=vivelo&amp;subpage=naturismo">Naturistialueen sijainti</a></p>
      <h3 id="rantabussi">Vera Pueblosta rannalle bussilla</h3>
      <p>Valitse Barazan linja 2 Mojácar Playan suuntaan. Aikataulun lähtöpaikka <strong>Vera</strong> tarkoittaa sisämaan keskustaa. <strong>Pueblo Laguna</strong> on eri pysäkki rannikolla.</p>
      <div class="vera-bus"><table>
        <caption>Matka Verasta rannikon pysäkeille</caption>
        <thead><tr><th scope="col">Pysäkki</th><th scope="col">Menomatka</th></tr></thead>
        <tbody>${[["Rotonda Vera Natura",16],["Parque Acuático Vera",18],["Puerto Rey",20],["Pueblo Laguna",25]].map(([place,time])=>`<tr><th scope="row">${place}</th><td>${time} min</td></tr>`).join("")}</tbody>
      </table></div>
      <p class="small-note"><a href="https://autocaresbaraza.com/">Tarkista matkapäiväsi vuorot Barazalta</a>. Matka-ajat perustuvat <a href="https://autocaresbaraza.com/wp-content/uploads/2026/07/linea2.pdf">14.9.–31.12.2026 voimassa olevaan aikatauluun (PDF)</a>. Kävely pysäkiltä rannalle tulee lisäksi.</p>
      <details><summary>Miten pääsen takaisin keskustaan?</summary>
        <p>Etsi paluumatkalle suunta <em>Vuelta → Vera</em>. Esimerkiksi Puerto Reystä matka Veran keskustaan kestää noin 20 minuuttia. Jos jatkat kaukobussilla, jätä vaihtoon aikaa.</p>
        <p><a href="/artikkelit/costa-de-almeria-ilman-autoa/#kartta-vera-pueblo">Veran linja-autoasema kartalla</a></p>
      </details>
      <details><summary>Kävely Vera Pueblon aukioilla</summary>
        <p>Aloita Plaza Mayorilta, jonka suihkulähdettä varjostavat vanhat viikunapuut. Aukion laidalla näet Encarnaciónin kirkon ja kaupungintalon. Jatka Plaza de la Verjalle ja päätä kävely Plaza del Mercadolle. Aukion suihkulähteessä on kaupan jumalan Merkuriuksen patsas.</p>
        <p><a href="${walk("Vera, Almería", ["Plaza Mayor", "Plaza de la Verja", "Plaza del Mercado"])}">Avaa kävely Google Mapsissa ↗</a> · <a href="https://www.vera.es/turismo/index.php?page=rutas&amp;subpage=plazas">Kaupungin koko aukiokierros</a></p>
      </details>
    </section>`,
  },
  murcia: {
    title: "Murcia – nähtävyydet ja kävelyreitti 3 tai 6 tunniksi | Espanjaopas",
    description: "Mitä nähdä Murciassa päivässä? Kävele katedraalilta Real Casinolle ja tapaksille, jatka Seguran varteen ja katso bussit Cartagenasta ja La Mangasta.",
    introduction: "Murcian vanhankaupungin ehtii kiertää aamupäivässä. Jos tulet rannikolta koko päiväksi, jatka lounaan jälkeen Segurajoen vartta pitkin Malecónin puutarhaan.",
    links: '<a class="profile-link" href="#murcia-paivassa">Murcia päivässä</a><a href="#rannikolta">Bussilla rannikolta</a>',
    html: `<section class="destination-profile-section city-days" id="murcia-paivassa">
      <p class="eyebrow">Murcian nähtävyydet kävellen</p>
      <h2>Mitä ehdit nähdä Murciassa 3 tai 6 tunnissa?</h2>
      <p>Laske aika katedraalilta alkaen. Jos käyt sisällä sekä katedraalissa että Real Casinossa, valitse pidempi kierros.</p>
      ${trail(["Katedraali", "Real Casino", "Plaza de las Flores", "Puente Viejo", "Malecón"], 3)}
      <div class="city-pair">
        <article><span>3 tuntia · pysähdykset 1–3</span><h3>Katedraalilta tapaksille</h3>
          <p>Aloita Plaza del Cardenal Bellugalta. Aukion vastalaidalta näet kerralla koko katedraalin barokkijulkisivun. Jatka Calle Traperíaa pitkin Real Casinolle.</p>
          <p>Jos valitset yhden sisäkohteen, käy katsomassa Real Casinon tanssisali. Kävele sen jälkeen Plaza de las Floresille lounaalle.</p>
          <a href="${walk("Murcia", ["Plaza del Cardenal Belluga", "Real Casino de Murcia", "Plaza de las Flores"])}">Avaa 3 tunnin reitti Google Mapsissa ↗</a>
        </article>
        <article><span>6 tuntia · jatka pisteisiin 4 ja 5</span><h3>Seguran sillalle ja puistoon</h3>
          <p>Kävele lounaan jälkeen Plaza de las Floresilta vanhalle kivisillalle. Kartoissa sillan nimenä voi olla Puente Viejo tai Puente de los Peligros.</p>
          <p>Palaa sillalta vanhankaupungin puolelle ja seuraa jokea länteen kohti Jardín del Malecónia. Kävele puutarhan vieressä kulkevaa Paseo del Malecónia niin pitkälle kuin paluubussin aikataulu sallii.</p>
          <a href="${walk("Murcia", ["Plaza de las Flores", "Puente de los Peligros", "Jardín del Malecón", "Paseo del Malecón"])}">Avaa lounaan jälkeinen kävely ↗</a>
        </article>
      </div>
      <details><summary>Real Casinon liput ja aukioloajat</summary>
        <p>Real Casino de Murcia on historiallinen seuratalo. Kuuden euron normaalilippuun sisältyy ääniopastus. Tavallinen vierailuaika on klo 10.30–19. Elokuussa aukioloajat muuttuvat.</p>
        <p><a href="https://realcasinomurcia.com/visitas/">Tarkista vierailuajat ja hinnat</a> · <a href="https://www.turismodemurcia.es/es/ruta-de-la-catedral-a-alfonso-x">Murcian matkailutoimiston kävelyreitti</a></p>
      </details>
      <details><summary>Mitä tilata Plaza de las Floresilla?</summary>
        <p>Kokeile aluksi <em>marineraa</em>. Rapean leipärenkaan päällä on majoneesipohjaista perunasalaattia ja suolattu sardellifilee. Jos haluat mukaasi jotain suolaista paluumatkalle, kysy leipomosta paikallista lihapiirakkaa nimeltä <em>pastel de carne</em>.</p>
        <p><a href="https://www.turismodemurcia.es/es/ruta-gastronomica">Murcian ruokakierros ja paikalliset herkut</a></p>
      </details>
      <h3 id="rannikolta">Päiväretki Cartagenasta tai La Mangasta</h3>
      <p>Avaa Interbusin <a href="https://www.interbusmurcia.es/mur-083-cartagena-murcia-la-manga-murcia/">MUR-083-aikataulut</a>. Cartagenasta lähtiessäsi katso taulukkoa Murcia – Cartagena. La Mangasta tai Cabo de Palosista valitse La Manga – Cabo de Palos – Murcia.</p>
      <p>Varaa aikaa myös <a href="${walk("Murcia", ["Estación de Autobuses de Murcia", "Plaza de las Flores", "Plaza del Cardenal Belluga"])}">kävelyyn linja-autoasemalta katedraalille</a>. Jos paluuseen jää vähän aikaa, jätä jokikävely väliin ja palaa lounasaukiolta suoraan asemalle.</p>
      <p><a href="/artikkelit/costa-calida-ilman-autoa/#kartta-cartagena-linja-autoasema">Cartagenan linja-autoasema kartalla</a> · <a href="/kohteet/la-manga-del-mar-menor/#mar-menor">La Mangan rannat</a> · <a href="/artikkelit/espanja-maaliskuussa/">Murcian sää maaliskuussa</a></p>
      <p class="small-note">Lipun hinta ja reittitiedot tarkistettu 16.12.2026. Tarkista meno- ja paluuvuorot omalle matkapäivällesi.</p>
    </section>`,
  },
  cadiz: {
    title: "Cádiz – nähtävyydet, rannat ja päiväretki Sevillasta | Espanjaopas",
    description: "Kävele Cádizin asemalta katedraalin ja kauppahallin kautta La Caletan rannalle. Vertaa rantoja ja katso junayhteys Sevillasta sekä pysäköintivinkit.",
    introduction: "Cádizissa voit aloittaa päivän kauppahallin kalatiskeiltä ja päättää sen Atlantin rannalla. Päiväretkellä La Caleta sopii vanhankaupungin kierrokseen. Jos viihdyt rannalla aamusta iltaan, tutustu myös Playa de la Victoriaan.",
    links: '<a class="profile-link" href="#cadiz-paivassa">Cádiz päivässä</a><a href="#rannat">Rantojen vertailu</a>',
    html: `<section class="destination-profile-section city-days" id="cadiz-paivassa">
      <p class="eyebrow">Cádizin nähtävyydet kävellen</p>
      <h2>Asemalta vanhankaupungin läpi La Caletaan</h2>
      <p>Jos haluat nähdä kaupungin Torre Taviran näköalatasanteelta, <a href="https://torretavira.com/reservas">varaa käyntiaika etukäteen</a>. Torni on lähellä kauppahallia, joten voit vaihtaa niiden järjestystä varauksen mukaan.</p>
      ${trail(["Cádizin asema", "Katedraali", "Kauppahalli", "Torre Tavira", "La Caleta"])}
      <p>Lähde asemalta kohti Plaza de San Juan de Diosia. Jatka aukiolta katedraalille ja kulje Plaza de las Floresin kautta <a href="https://turismo.cadiz.es/es/node/16985">Mercado Centralin kauppahalliin</a>. Jos haluat nähdä kalakauppiaat työssään, tarkista myyntipäivät ja tule aamulla.</p>
      <p>Tornilta pääset La Viñan kujia pitkin La Caletaan. Varaa aikaa myös paluuseen, sillä asema on vanhankaupungin toisella laidalla.</p>
      <p class="day-directions"><a href="${walk("Cádiz", ["Estación de tren de Cádiz", "Catedral de Cádiz", "Mercado Central de Abastos", "Torre Tavira", "Playa de la Caleta"])}">Avaa kävelyreitti Google Mapsissa ↗</a> <a href="${walk("Cádiz", ["Playa de la Caleta", "Plaza de San Juan de Dios", "Estación de tren de Cádiz"])}">Takaisin asemalle ↗</a></p>
      <details><summary>Torre Tavira · 45 minuuttia ja 173 porrasta</summary>
        <p>Tornin pimeässä huoneessa näet kaupungin kadut ja liikenteen heijastettuina valkoiselle pinnalle. Vierailu kestää noin 45 minuuttia, ja normaalilippu maksaa 8 €. Jos portaat tuntuvat raskailta, jätä torni väliin ja jatka kauppahallilta suoraan rannalle.</p>
        <p><a href="https://torretavira.com/horarios-tarifas-y-localizacion">Tarkista hinnat ja viimeinen sisäänpääsy</a></p>
      </details>
      <h3 id="rannat">La Caleta vai Playa de la Victoria?</h3>
      <div class="city-pair">
        <article><span>Uimatauko kaupunkipäivään</span><h3>La Caleta</h3>
          <p>Pieni ranta jää Santa Catalinan ja San Sebastiánin linnoitusten väliin. Täällä ehdit pulahtaa mereen ja palata La Viñan kortteleihin syömään. Pitkälle kävelylle kannattaa jatkaa rantakatua pitkin.</p>
          <a href="https://turismo.cadiz.es/es/node/16370">La Caletan rantatiedot ↗</a>
        </article>
        <article><span>Koko päivä meren äärellä</span><h3>Playa de la Victoria</h3>
          <p>Victoriassa on 2,8 kilometriä rantaa ja leveä rantapromenadi ravintoloineen. Jos tulet vain päiväksi, valitse Victoria pitkää rantakävelyä varten ja lyhennä vanhankaupungin kierrosta.</p>
          <a href="/meriveden-lampotila-espanjassa/#haku-cadiz">Katso Cádizin meriveden lämpötila</a>
        </article>
      </div>
      <details><summary>Päiväretki Sevillasta junalla</summary>
        <p>Hae <a href="https://www.renfe.com/es/es/inspirate/rutas/sevilla-cadiz">Renfen junat Sevilla Santa Justasta Cádiziin</a>. Valitse määränpääksi Cádiz, kun haluat aloittaa kävelyn vanhankaupungin vierestä. Tarkista paluujuna ennen kuin varaat tornikäynnin.</p>
      </details>
      <details><summary>Autolla Cádiziin · missä pysäköidä?</summary>
        <p>Jos seuraat yllä olevaa kävelyreittiä, <a href="https://www.saba.es/es/parking-cadiz/parking-saba-estacion-tren-cadiz">rautatieaseman pysäköintihalli</a> on heti lähtöpisteessä. Toinen vaihtoehto on <a href="https://www.interparking.es/es/aparcamientos/cadiz/canalejas/">Canalejas Avenida del Puertolla</a>. Sieltä voit kävellä suoraan Plaza de San Juan de Diosille.</p>
        <p>Jos yövyt vanhassakaupungissa, pyydä majapaikalta ajo-ohje ja pysäköintihinta ennen matkaa. Tarkista myös <a href="https://institucional.cadiz.es/delegaci%C3%B3n-de-movilidad-7">kaupungin ajantasaiset liikennerajoitukset</a>.</p>
      </details>
      <p class="small-note">Tornin hinta ja reittitiedot tarkistettu 16.12.2026. <a href="https://turismo.cadiz.es/es/taxonomy/term/1454">Cádizin kaupungin rantatiedot</a> · <a href="/artikkelit/espanja-tammikuussa/">Cádizin sää tammikuussa</a></p>
    </section>`,
  },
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
