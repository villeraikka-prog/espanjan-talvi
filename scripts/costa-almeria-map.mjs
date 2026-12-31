import { renderCoastMapSection } from "./coast-map.mjs";

const airport = ["https://www.aena.es/es/almeria/como-llegar/autobus.html", "Aenan lentoasemabussi"];
const surbus = ["https://www.surbusalmeria.es/tiempos-de-espera/linea/30", "Linjan 30 pysäkit suunnittain"];
const line30 = ["https://www.surbusalmeria.es/linea/30", "Linjan 30 aikataulu"];
const cta = "https://siu.ctal.es/es/horarios_origen_destino.php?";
const west = [cta + "ida=10&vuelta=116", "Almería → Roquetas (Urba)"];
const westBack = [cta + "ida=116&vuelta=10", "Urba → Almería"];
const ejido = [cta + "ida=10&vuelta=26", "Almería → El Ejido"];
const ejidoBack = [cta + "ida=26&vuelta=10", "El Ejido → Almería"];
const local11 = ["https://www.culturaelejido.com/bus-urbano-linea-11/", "Linja 11 pysäkeittäin"];
const local21 = ["https://www.culturaelejido.com/bus-urbano-linea-21/", "Linjan 21 reitti ja vuorot"];
const bam = ["https://www.busbam.com/horarios/almeria-cartagena-alicante/", "BAMin vuorot Almerían ja Veran välillä"];
const baraza = ["https://autocaresbaraza.com/", "Autocares Barazan aikatauluhaku"];
const guide = (id, name) => [`/kohteet/${id}/`, name + " – majoitus ja liikkuminen"];
const detail = (id, label) => ["#kartta-" + id, label + " kartalla"];
const town = (id, label, coords, description, links, offset) => ({
  id, name: label, coordinates: coords, kind: "stay", description, offset,
  links: [detail(id, label), ...links, guide(id, label)],
});
const station = {
  id: "intermodal", name: "Estación Intermodal", kind: "transfer", coordinates: [-2.4555, 36.8352],
  description: "Seutubussien aikatauluissa aseman nimi on Estación Intermodal. Katso linjan lisäksi päätepysäkki, sillä Roquetasin keskustaan ja rantahotelleille on eri matka.",
  links: [west, ejido, bam],
};
const views = [
  {
    id: "rannikko", label: "Koko rannikko", title: "Länteen vai itään Almeríasta?",
    intro: "Roquetas ja Almerimar ovat Almerían länsipuolella. Vera on idässä, matkalla kohti Cartagenaa.",
    bounds: [-3, 36.57, -1.675, 37.326], alt: "Costa de Almería El Ejidosta Veran rannikolle.",
    places: [
      town("almeria", "Almería", [-2.464, 36.84], "Jos teet useita päiväretkiä bussilla, etsi asuntoa keskustan ja Intermodal-aseman väliltä. Silloin pääset aamulla asemalle kävellen.", [line30], [8, -24]),
      town("roquetas-de-mar", "Roquetas de Mar", [-2.616, 36.747], "Rantalomalle kannattaa hakea pysäkkejä nimellä Urba. Aguadulce, vanha keskusta ja Playa Serena ovat eri alueita.", [west], [15, 13]),
      town("almerimar", "Almerimar", [-2.798, 36.697], "Sataman ympäristössä ranta ja ravintolat ovat kävelymatkan päässä. Tarkista erikseen bussinvaihto El Ejidossa.", [ejido], [-9, 0]),
      town("vera", "Vera", [-1.868, 37.245], "Jos haluat asua meren äärellä, hae Vera Playaa. Kaukobussin nimi Vera viittaa yleensä sisämaan taajamaan.", [bam]),
    ],
  },
  {
    id: "almeria", label: "Almería", title: "Almerían lentoasema ja keskusta",
    intro: "Valitse kentällä bussin 30 suunta Almería. Retamar on vastakkainen suunta.",
    bounds: [-2.49, 36.812, -2.35, 36.892], alt: "Almerían keskusta lännessä ja lentoasema idässä.",
    places: [
      { id: "lei", name: "Almerían lentoasema (LEI)", kind: "airport", coordinates: [-2.371, 36.847],
        description: "Katso ensin, mikä lähtö sopii lentosi saapumisaikaan. Jos jatkat seutubussilla, jätä aikaa myös matkatavaroille ja siirtymiseen asemalle.", links: [airport, line30, surbus] },
      station,
      { id: "keskusta", name: "Vanha keskusta", kind: "stay", coordinates: [-2.469, 36.84], offset: [-17, -25],
        description: "Katedraalin ympäristö sopii kävelylomalle. Jos suunnittelet retkeä rannikolle, katso kävely asemalle omalta oveltasi ennen kuin valitset päivän ensimmäisen vuoron.", links: [guide("almeria", "Almería"), surbus] },
    ],
  },
  {
    id: "roquetas-de-mar", label: "Roquetas de Mar", title: "Roquetas de Mar ja Playa Serena",
    intro: "Hae linjan M-330 aikataulusta Urba – Plaza Colón tai Urba – Mercadona. Kumpi on lähempänä asuntoasi?",
    bounds: [-2.67, 36.704, -2.558, 36.768], alt: "Roquetas de Marin rantakaupunginosat ja Playa Serena.",
    places: [
      { id: "colon", name: "Plaza de Colón", kind: "transfer", category: "Urba · M-330", coordinates: [-2.617, 36.7422],
        description: "Aukio auttaa paikantamaan Urba-alueen pohjoisosan. Tarkista pysäkin puoli paluumatkalle sekä viimeinen sopiva lähtö Almeríaan.", links: [west, westBack] },
      { id: "serena", name: "Playa Serena", kind: "beach", coordinates: [-2.635, 36.718],
        description: "Ranta jatkuu pitkälle lounaaseen. Mittaa matka laukun kanssa katuja pitkin hotellin sisäänkäynnille. Rantapromenadin puolella ei välttämättä ole sisäänkäyntiä.", links: [west, guide("roquetas-de-mar", "Roquetas de Mar")] },
    ],
  },
  {
    id: "almerimar", label: "Almerimar", title: "El Ejidon asemalta Almerimarin satamaan",
    intro: "Avaa sekä seutubussin että paikallisbussin aikataulu. Tarkista molemmista sama viikonpäivä.",
    bounds: [-2.868, 36.664, -2.646, 36.791], alt: "El Ejidon keskusta ja Almerimarin venesatama sen eteläpuolella.",
    places: [
      { id: "el-ejido", name: "El Ejidon linja-autoasema", kind: "transfer", coordinates: [-2.808, 36.7731],
        description: "Almeríasta voit tulla esimerkiksi M-370:llä. Paikallislinjan pysäkkiluettelossa asema on Estación de Autobuses. Lue kellonaika sen riviltä, sillä bussi voi lähteä muualta.", links: [ejido, local11, local21] },
      { id: "satama", name: "Puerto de Almerimar", kind: "stay", coordinates: [-2.798, 36.697],
        description: "Etsi linjan 11 pysäkeistä Calle del Faro – Puerto de Almerimar. Satama-altaat voivat pidentää kävelyä, jos asunto on vastarannalla. Tarkista paluureitti El Ejidon kautta.", links: [local11, ejidoBack, guide("almerimar", "Almerimar")] },
    ],
  },
  {
    id: "vera", label: "Vera", title: "Vera Pueblo ja Vera Playa",
    intro: "Kaukobussista rannalle on vielä paikallisbussimatka. Pyydä vuokranantajalta lähimmän pysäkin nimi.",
    bounds: [-1.91, 37.19, -1.77, 37.27], alt: "Vera Pueblo sisämaassa ja Vera Playa rannikolla.",
    places: [
      { id: "pueblo", name: "Vera Pueblo", kind: "transfer", category: "Linja-autoasema", coordinates: [-1.8712, 37.2523],
        description: "Etsi BAMin Almería–Cartagena-aikataulusta Vera. Tarkista jatkoyhteys rannalle Barazan hausta erikseen. Palatessa tarvitset vaihtoajan ennen Almerían vuoroa.", links: [bam, baraza] },
      { id: "playa", name: "Vera Playa", kind: "stay", coordinates: [-1.811, 37.218],
        description: "Vesipuisto on maamerkki rannikon keskivaiheilla. Etsi paikallisbussin aikataulusta Parque Acuático Vera tai Rotonda Vera Natura ja vertaa sijaintia asuntosi osoitteeseen.", links: [baraza, guide("vera", "Vera")] },
    ],
  },
];

export function renderCostaAlmeriaMapSection() {
  return renderCoastMapSection({
    views: views.map(view => ({ ...view, image: view.id === "rannikko" ? "overview" : view.id.replace("-de-mar", ""), dimensions: [1120, 800] })),
    assetPrefix: "costa-almeria-map",
    heading: "Costa de Almería kartalla",
    comparisonHeading: "Vertaa kohteita ennen varausta",
    comparisonLinks: [
      ["/?kuukausi=9&amp;kohteet=almeria,roquetas-de-mar,almerimar,vera#comparison-results", "Syyskuu neljässä kohteessa"],
      ["/espanja-ilman-autoa/", "Liikkuminen 24 kohteessa"],
    ],
  });
}

export const winterBaseGuide = "/artikkelit/costa-de-almeria-ilman-autoa/#talviasunto-ilman-autoa";
export const winterBaseProfiles = {
  almeria: "Valitse Almerían keskusta, jos haluat kauppahalliin ja vanhaankaupunkiin kävellen sekä suoran bussin lentokentälle. Jos haluat rannalle joka aamu, katso El Zapillon asuntoja tai vertaa Almerimarin satamaa ja Roquetasin Urbaa.",
  almerimar: "Almerimarissa venesatama jakaa rannikon kahtia. Lännessä Ponienten ranta jatkuu dyyneille, idässä Levanten rantakatu seuraa merta koko rannan pituudelta. Sataman lähellä voit vaihtaa rantaa vaikka joka päivä.",
  "roquetas-de-mar": "Roquetas de Mar sopii lomalle, jolla kävelet aamulla rantaa pitkin ja vietät iltapäivän uimassa. Santa Anan linnan kupeessa on kalasatama, Playa Serenan takana taas alkavat suola-altaat. Majoituspaikka ratkaisee, kumpaan pääset helpommin kävellen.",
};

function walkingRoute(origin, destination) {
  return `https://www.google.com/maps/dir/?api=1&amp;origin=${encodeURIComponent(origin)}&amp;destination=${encodeURIComponent(destination)}&amp;travelmode=walking`;
}

const sunday21 = local21[0] + "?franja=sabado-domingo-y-festivos&amp;salida=2";
const winterBaseSection = {
  id: "talviasunto-ilman-autoa",
  heading: "Kolme paikkaa talviasunnolle ilman autoa",
  html: `<p>Almerían keskustassa voit hoitaa asiat kävellen. Almerimarissa ja Roquetas de Marissa pääset asumaan lähemmäs rantaa, mutta matka lentoasemalta kestää pidempään. Katso reitit kartalta ja tarkista vielä kävelymatka pysäkiltä omalle ovellesi.</p>
    <div class="destination-fit-grid winter-base-grid">
      <article><h3><a href="/kohteet/almeria/#majoitusalueet">Almería · Rambla Obispo Orberá</a></h3>
        <p><strong>Kauppa ja pysäkki.</strong> Kävele Ramblalta <a href="${walkingRoute("Rambla Obispo Orberá, Almería", "Mercado Central, Almería")}">Mercado Centraliin</a> tai <a href="${walkingRoute("Mercado Central, Almería", "Colegio La Salle, Almería")}">kauppahallilta La Sallen suuntaan</a>. Kenttäbussin lähtöpysäkki on Gregorio Marañón – La Salle.</p>
        <p><strong>Lentokentälle sunnuntaina.</strong> Suora L30. Valitse <a href="${line30[0]}">Surbusin talviaikataulusta</a> sunnuntain tai pyhäpäivän vuoro.</p>
      </article>
      <article><h3><a href="/kohteet/almerimar/#alue-1">Almerimar · Mercadonan ympäristö</a></h3>
        <p><strong>Kauppa ja pysäkki.</strong> <a href="${walkingRoute("Puerto Deportivo de Almerimar", "Mercadona, Almerimar")}">Satamasta Mercadonaan</a> on kävelyreitti. Kaupan kohdalla Avenida Arquitecto Julián Lagunalla on linjan 21 pysäkki.</p>
        <p><strong>Lentokentälle sunnuntaina.</strong> Varaa kaksi vaihtoa, ensin El Ejidossa ja sitten Almeríassa. Tarkista <a href="${sunday21}">linja 21 El Ejidoon</a>, <a href="${ejidoBack[0].replaceAll("&", "&amp;")}">seutubussi Almeríaan</a> ja <a href="${line30[0]}">L30 kentälle</a>. Varmista, että paikallisbussi jättää sinut lähelle seutubussin lähtöpysäkkiä.</p>
      </article>
      <article><h3><a href="/kohteet/roquetas-de-mar/#urba">Roquetas de Mar · Urba</a></h3>
        <p><strong>Kauppa ja pysäkki.</strong> <a href="${walkingRoute("Plaza de Colón, Roquetas de Mar", "Mercadona Urbanización, Roquetas de Mar")}">Plaza de Colónilta pääset kävellen Mercadonaan</a>. Almeríaan päin pysäkit ovat eri nimisiä. Hae paluusuunnasta esimerkiksi Urba – Hotel Sabinal.</p>
        <p><strong>Lentokentälle sunnuntaina.</strong> Yksi vaihto Almeríassa. Tarkista <a href="${westBack[0].replaceAll("&", "&amp;")}">M-330:n sunnuntaivuorot</a> ja <a href="${line30[0]}">L30:n jatkoyhteys kentälle</a>.</p>
      </article>
    </div>
    <p class="small-note">Reitit tarkistettu 15.12.2026. Aikataulut voivat muuttua pyhinä. Tarkista myös kaupan sunnuntaiaukiolo erikseen.</p>
    <p><a class="choice-link winter-base-link" href="/?kohteet=almeria,almerimar,roquetas-de-mar#comparison-results">Vertaa kolmen kohteen säätä ja vuokratasoa</a></p>`,
};

export const almeriaArticle = {
  slug: "costa-de-almeria-ilman-autoa",
  title: "Costa de Almería ilman autoa",
  pageTitle: "Costa de Almería ilman autoa – talviasunto ja bussit",
  description: "Katso Almería, Roquetas de Mar, Almerimar ja Vera Playa kartalla. Vertaa majoitusalueita, bussinvaihtoja ja sunnuntain yhteyksiä lentokentälle.",
  topic: "Andalusia · bussit ja majoitus",
  lede: "Valitse Almerían keskusta, Almerimarin satama tai Roquetasin rantakaupunginosa sen mukaan, mitä haluat tehdä kävellen. Katso myös bussit lentokentältä ja reitti Vera Playaan.",
  quickGuide: {
    id: "reitit", heading: "Miten pääsen Almeríasta rannalle?",
    html: `<p>Aloita Estación Intermodalilta. Jos saavut lentäen, katso ensin <a href="#lentokentalta">vaihto lentoasemabussista</a>.</p>
      <div class="table-wrap"><table class="travel-month-table"><caption>Reittiesimerkkejä Almerían asemalta. Kohteen nimi avaa paikalliskartan.</caption>
      <thead><tr><th scope="col">Kohde</th><th scope="col">Ensimmäinen bussi</th><th scope="col">Miten jatkat?</th></tr></thead>
      <tbody><tr><th scope="row"><a href="#kartta-roquetas-de-mar">Roquetas de Mar</a></th><td>M-330</td><td>Valitse Urba-alueen pysäkki asunnon mukaan.</td></tr>
      <tr><th scope="row"><a href="#kartta-almerimar">Almerimar</a></th><td>M-370 El Ejidoon</td><td>Tarkista linjan 11 tai 21 pysäkit.</td></tr>
      <tr><th scope="row"><a href="#kartta-vera">Vera Playa</a></th><td>BAM Veran asemalle</td><td><a href="/kohteet/vera/#vera-kulut">Vertaa rantabussia Garruchaan ja Mojácariin</a>.</td></tr></tbody></table></div>`,
  },
  sections: [
    {id:"majoitus-ja-matkat", heading:"Kannattaako rannasta maksaa enemmän?",
      html:`<p>Jos uit joka aamu, laske paljonko rannalle ja takaisin kulkeminen maksaisi viikon aikana. Jos taas teet retkiä eri puolille rannikkoa, aseman lähellä yöpyminen voi säästää kaksi paikallisbussimatkaa retkipäivää kohti.</p>
      <h3>Almerían keskustasta vai Almerimarin satamasta?</h3>
      <p>Vertaile yhtä pitkää lomaa molemmissa. Jos satamassa säästät majoituksesta 15 € yöltä, viikon säästö on 105 €. Kun ylimääräiset kyydit maksavat 80 €, autoon jää 25 €. <a href="/artikkelit/almeria-vai-almerimar/#matkahinta">Laske hinta omilla tarjouksillasi</a>.</p>
      <h3>Vera Playa, Garrucha vai Mojácar?</h3>
      <p>Jos syöt iltaisin Garruchan satamassa, kokeile ensin majoitusta kävelymatkan päästä. Vertaa sitä rantahotelliin ja lisää iltojen paluukyydit. <a href="/kohteet/vera/#vera-kulut">Vertaa kolmen alueen hintoja ja matka-aikoja</a>.</p>` },
    winterBaseSection,
    { id: "lentokentalta", heading: "Almerían lentokentältä keskustaan bussilla 30",
      html: `<p><a href="#kartta-almeria">Almerían keskustan kartasta</a> näet, missä asema sijaitsee. <a href="${surbus[0]}">Surbusin pysäkkiluettelossa</a> kentältä kaupunkiin tuleva suunta päättyy pysäkille Gregorio Marañón – La Salle. Estación Intermodal on merkitty kentälle päin kulkevaan suuntaan. Varaa siis aikaa kävelyyn tai vaihtoon La Sallelta asemalle.</p>
      <p>Jos lento saapuu myöhään, tarkista ensin päivän viimeinen jatkoyhteys. Jos et ehdi siihen, vertaa yötä Almeríassa ja taksimatkaa suoraan majapaikkaan.</p>` },
    { id: "paivaretket", heading: "Kaksi päiväretkeä ilman autoa",
      html: `<h3>Almeríasta Roquetasiin rantapäiväksi</h3>
      <p>Matkusta aamulla M-330:llä Urbaan ja kävele rantaa pitkin kohti Playa Serenaa. Palaa Almeríaan Playa Serena – Paseo Golf -pysäkiltä. <a href="/kohteet/roquetas-de-mar/#m330">Vertaa meno- ja paluupysäkkejä</a> ja tarkista <a href="${westBack[0].replaceAll("&", "&amp;")}">Urba–Almería-paluuvuorot</a> ennen lähtöä.</p>
      <h3>Almerimarista Almerían vanhaankaupunkiin</h3>
      <p>Lähde <a href="/kohteet/almerimar/#satamakavely">Almerimarin satamasta</a> paikallisbussilla El Ejidoon ja vaihda siellä Almeríaan menevään bussiin. Kävele asemalta katedraalille ja jatka vanhankaupungin kujia Alcazaban suuntaan. Jos vaihtoon jää palatessa vain muutama minuutti, lähde Almeríasta yhtä vuoroa aiemmin. <a href="/kohteet/almeria/">Katso Almerían nähtävyydet ja kävelyreitit</a>.</p>` },
    { id: "paluu", heading: "Riittääkö vaihtoaika sunnuntaina?",
      html: `<p>Valitse ensin se bussi, jolla ehdit lennolle. Katso sen jälkeen, millä vuorolla pääset asunnolta vaihtopaikalle. Almerimarissa tarkistettavia välejä on kolme: satamasta El Ejidoon, sieltä Almeríaan ja asemalta kentälle.</p>
      <p>Seutubussien taulukoissa <strong>L–V</strong> tarkoittaa maanantaista perjantaihin, <strong>S–D–F</strong> lauantaita, sunnuntaita ja pyhäpäiviä. <strong>L–D</strong> tarkoittaa jokaista viikonpäivää. Tarkista myös päiväkohtaiset poikkeukset.</p>
      <p>Valitsetko talviasuntoa? Katso kävelymatkat kauppaan ja rannalle <a href="/kohteet/almeria/#aluekartta">Almerían aluekartalta</a> tai <a href="/kohteet/almerimar/#aluekartta">Almerimarin sataman ympäriltä</a>.</p>
      <p><a href="/kohteet/vera/#vera-vertailu">Vera Playa, Garrucha vai Mojácar ilman autoa?</a> <a href="/kohteet/vera/#majoitusalueet">Vertaa keskustaa ja Veran ranta-alueita kartalla</a>. <a href="/kohteet/vera/#rantabussi">Katso linjan 2 matka-ajat pysäkkien välillä</a> ja tarkista <a href="${baraza[0]}">oman matkasi vuorot Barazalta</a>.</p>
      <p class="small-note">Reittitiedot tarkistettu 13.12.2026. Kartan merkit näyttävät alueet ja vaihtopaikat likimääräisesti. Tarkista lähtölaituri paikan päällä.</p>` },
    { id: "majoitus", heading: "Mistä kannattaa vuokrata asunto ilman autoa?",
      html: `<p>Viikon rantalomalla rantaan vievä kävelytie voi ratkaista valinnan. Kuukauden oleskelulla kannattaa miettiä myös kauppamatkoja. Pääsetkö takaisin ruokakassien kanssa, jos bussi ei enää kulje?</p>
      <p><a href="/vuokraus/#vertailu">Vertaa asuntojen kokonaiskuluja</a> ja katso <a href="/meriveden-lampotila-espanjassa/#haku-almeria">Almerían meriveden lämpö kuukausittain</a>. Jos jatkat Verasta pohjoiseen, tutustu myös <a href="/artikkelit/costa-calida-ilman-autoa/">Costa Cálidan bussireitteihin</a>.</p>` },
  ],
};
