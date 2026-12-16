import { trainGuide } from "./train-guide.mjs";
import { almeriaArticle } from "./costa-almeria-map.mjs";
import { costaBlancaArticles, seasonalTravelArticles } from "./travel-guide-expansion.mjs";
import { economyBookingsLink } from "./economybookings-link.mjs";
import { renderInterhomeLink } from "./interhome-links.mjs";
import { benalmadenaBeachLink } from "./takeads-links.mjs";

export const articleDirectoryRoute = "/artikkelit/";

export const travelArticles = [
  almeriaArticle,
  {
    slug: "milloin-espanjaan",
    title: "Milloin Espanjaan?",
    pageTitle: "Milloin Espanjaan? Valitse vuodenaika matkan mukaan",
    description: "Milloin Espanjaan kannattaa matkustaa? Vertaa kevättä, kesää, syksyä ja talvea rantaloman, kaupunkiloman ja pidemmän oleskelun kannalta.",
    topic: "Matka-aika",
    lede: "Huhti–toukokuu sopii kaupunkilomalle ja kävelyyn. Jos haluat uida meressä, vertaile kesäkuuta ja syyskuuta. Talviaurinkoa etsivän kannattaa katsoa myös Kanariansaaria.",
    quickGuide: {
      id: "kuukausittain",
      heading: "Valitse kuukausi matkan mukaan",
      html: `<div class="table-wrap"><table class="travel-month-table">
          <caption>Esimerkit Manner-Espanjasta. Valitse vertailulinkki, niin kuukausi ja kohteet avautuvat valmiiksi.</caption>
          <thead><tr><th scope="col">Ajankohta</th><th scope="col">Mihin se sopii?</th><th scope="col">Avaa vertailu</th></tr></thead>
          <tbody>
            <tr><th scope="row">Tammi–maaliskuu</th><td>Kaupunkipäiviä ja pitkiä kävelyjä. Tarkista yön lämpötila, jos vuokraat asunnon.</td><td><a href="/?kuukausi=2&amp;kohteet=alicante,malaga#comparison-results">Helmikuu</a></td></tr>
            <tr><th scope="row">Huhti–toukokuu</th><td>Kaupunkiloma ilman autoa. Varaa aikaa kävelylle ja päiväretkille.</td><td><a href="/?kuukausi=5&amp;kohteet=alicante,malaga,valencia#comparison-results">Toukokuu</a></td></tr>
            <tr><th scope="row">Kesäkuu</th><td>Rantaloma. Vertaa meriveden lämpöä, jos uinti on matkan pääasia.</td><td><a href="/?kuukausi=6&amp;kohteet=alicante,guardamar-del-segura,fuengirola#comparison-results">Kesäkuu</a></td></tr>
            <tr><th scope="row">Heinä–elokuu</th><td>Rantaloma kuumimpaan aikaan. Tarkista majoituksen viilennys ja reitin varjoisuus.</td><td><a href="/?kuukausi=8&amp;kohteet=valencia,calp,fuengirola#comparison-results">Elokuu</a></td></tr>
            <tr><th scope="row">Syys–lokakuu</th><td>Rantapäiviä ja kaupunkiretkiä. Lokakuulle kannattaa suunnitella vaihtoehto rantapäivälle.</td><td><a href="/?kuukausi=9&amp;kohteet=torrevieja,guardamar-del-segura,fuengirola#comparison-results">Syyskuu</a></td></tr>
            <tr><th scope="row">Marras–joulukuu</th><td>Kaupunki- tai pidempi loma. Tarkista illan lämpötila ja talvikauden palvelut.</td><td><a href="/?kuukausi=11&amp;kohteet=alicante,malaga,torrevieja#comparison-results">Marraskuu</a></td></tr>
          </tbody>
        </table></div>`,
    },
    sections: [
      {
        id: "kevaalla",
        heading: "Kevät · kaupunkeja ja kävelyretkiä",
        html: `<p>Huhti–toukokuu on hyvä lähtökohta kaupunkilomalle, jolla haluat olla jalkeilla pitkään. Yhdistä <a href="/kohteet/valencia/">Valenciassa</a> vanhakaupunki ja Turian puisto tai sovita <a href="/kohteet/malaga/">Málagan</a> kaupunkilomaan sekä museo- että rantapäivä. Tarkista pääsiäisen aukioloajat ja kulkueiden vaikutus reitteihin, jos matka osuu Semana Santaan.</p>
        <p>Lämmin terassipäivä voi osua aikaan, jolloin merivesi tuntuu vielä viileältä. Jos haluat uida päivittäin, katso <a href="/meriveden-lampotila-espanjassa/">meriveden lämpötilat kuukausittain</a>.</p>`,
      },
      {
        id: "kesalla",
        heading: "Kesä · rantaloma ja majoituksen viilennys",
        html: `<p>Kesä–elokuussa valitse ensin ranta, jota haluat käyttää, ja vasta sitten majoitus. <a href="/kohteet/alicante/#majoitusalueet">Alicantessa</a> kaupungin Postiguet ja San Juanin rantavyöhyke sopivat erilaiseen lomaan. Jos matkustat lasten kanssa, tarkista kävelyreitin varjo ja helppo paluu asunnolle keskipäiväksi.</p>
        <p>Varmista ennen varausta, että ilmastointi on myös makuutilassa. Sijoita linnakäynti tai pitkä kävely aamuun, jos ennuste lupaa hellettä. Vielä avoimesta kohdevalinnasta kannattaa rajata vaihtoehtoja myös Pohjois-Espanjaan, jos viileämpi sää sopii lomaan paremmin.</p>`,
      },
      {
        id: "syksylla",
        heading: "Syksy · yhdistä ranta ja kaupunki",
        html: `<p>Vertaa syys–lokakuuta, jos haluat yhdistää rantapäiviä ja retkiä. Lokakuun lomalle voi valita tukikohdan, jossa viihdyt pilvisenäkin päivänä. <a href="/kohteet/fuengirola/">Fuengirolasta</a> vaihtoehto rantapäivälle on junaretki Málagaan. Torreviejassa voit suunnitella lyhyen rantakävelyn tai pidemmän retken <a href="/kohteet/torrevieja/#majoitusalueet">La Matan suunnalle</a>.</p>
        <h3>Rantaloma syyskuussa</h3>
        <p>Torreviejan Playa del Cura sopii, jos haluat majoittua rannan ja keskustan lähelle. Jos haluat yhdistää rantapäivään kävelyn dyynimetsässä, <a href="/kohteet/guardamar-del-segura/#rannat">vertaa Guardamarin rantoja</a>. Fuengirola on vaihtoehto, jos haluat yhdistää rannan ja Málagan-retken helposti samalla lomalla.</p>
        <p>Katso <a href="#kuukausittain">taulukon syyskuun vertailusta</a> meriveden lämpöä sekä eroa päivän ja yön lämpötilassa.</p>
        <p>Pidä säästä riippuva ohjelma joustavana ja tarkista <a href="https://www.aemet.es/es/eltiempo/prediccion/avisos">AEMETin säävaroitukset</a>. Katso myös, ovatko käyttämäsi kausipalvelut ja paluuyhteydet auki juuri matkapäivinäsi.</p>`,
      },
      {
        id: "talvella",
        heading: "Talvi · aurinkoisia päiviä ja käytännöllinen tukikohta",
        html: `<p>Jos tärkeintä on lämmin talvisää, ota Kanariansaaret mukaan vertailuun. Espanjan virallisissa kausikeskiarvoissa Las Palmasin tammi–maaliskuun yöt ovat selvästi lämpimämmät kuin Alicanten tai Málagan. Tässä oppaassa linkitetyt kohdeprofiilit ovat Manner-Espanjassa.</p>
        <p>Mantereella varaa talviviikolle tekemistä myös viileään päivään. Kuukaudeksi tai pidemmäksi aikaa lähtevän kannattaa kysyä asunnon lämmityksestä, auringon suunnasta ja sähköstä sekä selvittää kävelyreitti arjen palveluihin. Lue <a href="/talvehtiminen-espanjassa/">talvehtimisen suunnitteluopas</a>, kun olet rajannut kohteet.</p>`,
      },
      {
        id: "saa",
        heading: "Tarkista sää kolmella eri tasolla",
        html: `<ol class="numbered-list"><li>Vertaa ensin alueita <a href="https://www.spain.info/en/weather/">Espanjan virallisesta ilmasto-oppaasta</a>. Sama kuukausi voi tarkoittaa erilaista säätä Atlantin rannikolla, Välimeren rannikolla ja saarilla.</li>
        <li>Kun tiedät kohteen, tarkista kuukauden ilmastotiedot ja mittausasema. Katso esimerkiksi <a href="/kohteet/alicante/#vuodenajat">Alicanten</a>, <a href="/kohteet/malaga/#vuodenajat">Málagan</a> tai <a href="/kohteet/valencia/#vuodenajat">Valencian</a> vuodenaikaopas.</li>
        <li>Lähellä lähtöä katso oman paikkakuntasi <a href="https://www.aemet.es/es/eltiempo/prediccion/municipios">AEMET-ennuste</a> ja tarvittaessa <a href="https://www.aemet.es/es/eltiempo/prediccion/playas">rantaennuste</a>. Ilmastokeskiarvo auttaa valitsemaan kuukauden, ennuste auttaa valitsemaan päivän.</li></ol>
        <p>Voit kokeilla <a href="/?kuukausi=7#comparison-app">heinäkuun ilmastovertailua</a> ja vaihtaa sitten kuukauden samoille kohteille. Jos suunnittelet kevään kaupunkimatkaa, <a href="/espanja-ilman-autoa/#toukokuun-kaupunkiloma">katso toukokuun vaihtoehdot ilman autoa</a>.</p>
        <p>Vertaa <a href="/artikkelit/espanja-toukokuussa/">toukokuun</a> ja <a href="/artikkelit/espanja-syyskuussa/">syyskuun</a> säätä samoissa neljässä rannikkokohteessa. Jos olet rajannut matkan Välimeren rannikolle, <a href="/artikkelit/costa-blanca-vai-aurinkorannikko/">vertaa Costa Blancaa ja Aurinkorannikkoa</a>. Katso myös, <a href="/espanja-ilman-autoa/">missä pärjäät ilman autoa</a>.</p>`,
      },
    ],
  },
  {
    slug: "alicanten-lentokentalta-torreviejaan",
    title: "Alicanten lentokentältä Torreviejaan",
    pageTitle: "Alicanten lentokentältä Torreviejaan bussilla tai taksilla",
    description: "Näin pääset Alicanten lentokentältä Torreviejaan. Suoran bussin liput ja aikataulut, Torreviejan bussiasema, taksi ja paluumatkan suunnittelu.",
    topic: "Saapuminen",
    lede: "Alicante–Elchen lentoasemalta (ALC) pääsee Torreviejaan suoralla Avanzan bussilla. Aena arvioi matka-ajaksi noin 40 minuuttia. Tarkista vuoro omalle matkustuspäivällesi.",
    quickGuide: {
      id: "bussi-lyhyesti",
      heading: "Lähtöpaikka, liput ja paluubussi",
      html: `<div class="callout callout-compact"><ul>
          <li><strong>Lähtö kentältä.</strong> Seuraa lentokentän bussialueen opasteita ja etsi bussi, jonka määränpää on Torrevieja. <a href="https://www.aena.es/es/map.html?ca=ALC">Avaa Aenan terminaalikartta</a>.</li>
          <li><strong>Aikataulu ja liput.</strong> Valitse <a href="https://regular.autobusing.com/venta?empresa=costa-azul&amp;locale=es">Avanzan lippuhaussa</a> lähtöpaikaksi Alicante–Elchen lentoasema ja määränpääksi Torrevieja. Tarkista hinta ja viimeinen vuoro matkapäivällesi.</li>
          <li><strong>Saapuminen ja paluu.</strong> Torreviejan bussiaseman jalankulkuovi on osoitteessa Calle del Mar 40. <a href="https://www.google.com/maps/search/?api=1&amp;query=Calle+del+Mar+40%2C+Torrevieja">Katso sisäänkäynti kartalta</a> ja <a href="#paluumatka">tarkista paluuvuoro</a> ennen matkaa. <a href="/artikkelit/costa-blanca/#kartta-torrevieja">Avaa vaihtopaikat ja majoitusalueet kartalla</a>.</li>
        </ul></div>`,
    },
    sections: [
      {
        id: "bussilla",
        heading: "Suora bussi lentoasemalta Torreviejaan",
        html: `<ol class="numbered-list"><li>Valitse matkustuspäivä ja reitti lentoasemalta Torreviejaan <a href="https://regular.autobusing.com/venta?empresa=costa-azul&amp;locale=es">Avanzan lippuhaussa</a>. Tarkista vuoro ja lipun hinta samasta hausta. Nimen Costa Azul voi yhä nähdä reitin tiedoissa.</li>
        <li>Jätä lennon arvioidun laskeutumisen ja bussin väliin aikaa matkatavaroille ja terminaalissa liikkumiselle. Jos saavut illalla, tarkista päivän viimeinen lähtö ennen lipun ostamista.</li>
        <li>Etsi terminaalin bussialue ja varmista lähdöksi <strong>Torrevieja</strong>. C6 vie Alicanten kaupunkiin. <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html">Aenan bussisivu</a> listaa kentän eri yhteydet erikseen.</li></ol>`,
      },
      {
        id: "asemalta-majoitukseen",
        heading: "Torreviejan bussiasemalta majoitukseen",
        html: `<p>Kaupungin ilmoittama jalankulkijoiden sisäänkäynti on <strong>Calle del Mar 40</strong>. Bussien sisäänajo on Calle Antonio Machadon puolella. Merkitse karttaan jalankulkuovi ja majoituksen sisäänkäynti. <a href="https://torrevieja.es/es/otros-lugares-interes/estacion-autobuses-torrevieja">Kaupungin asematiedoissa</a> mainitaan myös taksitolppa.</p>
        <p>Jos majoitut keskustassa tai Playa del Curan tuntumassa, tarkista kävelyreitti ensin. <a href="https://hola-torrevieja.avanzagrupo.com/hc/es-es/articles/53579736916628-Zonas-urbanizaciones-y-puntos-de-inter%C3%A9s">Avanzan paikallisliikenneopas</a> listaa linjan 08 sekä bussiaseman että La Matan yhteydeksi. Tarkista pysäkki, kulkusuunta ja vuoro omalle matkapäivällesi. Jos odotus on pitkä tai laukkujen kanssa on hankala kävellä, tarkista taksin hinta. <a href="/artikkelit/torrevieja-majoitusalueet/">Vertaa Torreviejan majoitusalueita ilman autoa</a>.</p>`,
      },
      {
        id: "taksi",
        heading: "Taksi ja ennakkoon varattu kyyti",
        html: `<p>Katso <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/taxi.html">Aenan ohje lentoaseman viralliselle taksipalvelulle</a>. Pyydä arvio koko kyydistä tarkkaan osoitteeseen ja kerro matkustajien sekä matkatavaroiden määrä. Jos tarvitset lastenistuimen tai esteettömän auton, varmista saatavuus ennen lähtöä.</p>
        <p>Jos varaat kyydin etukäteen, tarkista vahvistuksesta kohtaamispaikka, lennon viivästymisehto ja kokonaishinta. Yksin matkustavalle suora bussi on luonteva ensimmäinen vaihtoehto, jos sen lähtö sopii lentoon. Useamman matkustajan kannattaa verrata bussilippujen ja mahdollisen jatkokyydin yhteishintaa koko seurueen taksimatkaan.</p>
        <p>Jos tarvitset autoa myös perillä, valitse noutopaikaksi Alicante–Elchen lentoasema (ALC). Tarkista vuokrahinnan lisäksi vakuuden määrä ja myöhäisen noudon ehdot. ${economyBookingsLink}.</p>`,
      },
      {
        id: "paluumatka",
        heading: "Tarkista myös paluuvuoro",
        html: `<p>Hae Torrevieja–lentoasema omalle päivällesi. Laske mukaan matka majoituksesta asemalle ja lentoyhtiön suosittelema saapumisaika terminaaliin. Jos ensimmäinen vuoro ei ehdi aamulentoon, varaa muu kyyti jo ennen lähtöpäivää.</p>
        <p>Kaupungin asematiedoissa kerrotaan, että paluusuunnan lippuja myydään ennakkoon Torreviejan asemalla. Käytä <a href="https://regular.autobusing.com/venta?empresa=costa-azul&amp;locale=es">liikennöitsijän hakua</a> vuorojen ja saatavuuden varmistamiseen. Jos haluat järjestää myös muut matkat ilman vuokra-autoa, katso <a href="/espanja-ilman-autoa/">autottoman Espanjan opas</a>.</p>
        <p>Jos lentosi viivästyi tai peruuntui, voit selvittää korvausmahdollisuutta erillisen palvelun kautta. <a href="https://addrevenue.io/t?a=984862&amp;c=3473446&amp;m=FI" rel="sponsored">Mainoslinkki · Peruutetut Lennot · Tarkista lentosi</a>.</p>`,
      },
    ],
  },
  {
    slug: "costa-blanca-vai-aurinkorannikko",
    title: "Costa Blanca vai Aurinkorannikko?",
    pageTitle: "Costa Blanca vai Aurinkorannikko? Vertaa lomakohteita",
    description: "Vertaa Costa Blancaa ja Aurinkorannikkoa rantaloman, autottoman matkan ja pidemmän oleskelun kannalta. Katso konkreettiset tukikohdat kummaltakin rannikolta.",
    topic: "Kohteen valinta",
    lede: "Aurinkorannikolla voit yöpyä rannan tuntumassa ja kulkea junalla Málagaan tai lentoasemalle. Costa Blancalla Alicante sopii kaupunkilomaan ja ratikkaretkille, Torrevieja rantapäiviin ja kävelyille.",
    sections: [
      {
        id: "tukikohta",
        heading: "Valitse tukikohta sen mukaan, millaisen loman haluat",
        html: `<h3>Kaupunkiloma, johon kuuluu ranta</h3>
        <p><a href="/kohteet/alicante/">Alicantessa</a> yhdistä keskustan kävelyt ja Postiguetin ranta. <a href="/kohteet/malaga/">Málagassa</a> valitse keskusta museoille ja kauppahallille tai katso majoitusta Malaguetan suunnalta, jos haluat aloittaa päivän rannalta.</p>
        <h3>Rantaloma ja yksi kaupunkiretki</h3>
        <p><a href="/kohteet/fuengirola/">Fuengirolassa</a> sovita yhteen ranta ja C1-juna valitsemalla majoitus keskustan tai Los Bolichesin aseman tuntumasta. Costa Blancalla <a href="/kohteet/torrevieja/">Torreviejan</a> keskustan ja Playa del Curan ympäristö tarjoaa rantapäiviä kävellen, mutta Alicanten-retkeä varten kannattaa tarkistaa bussin paluuvuoro.</p>
        <h3>Rauhallinen viikko kävellen</h3>
        <p>Costa Blancalla harkitse <a href="/kohteet/guardamar-del-segura/">Guardamaria</a>, jos haluat yhdistää dyynit, mäntymetsän ja rannan. Aurinkorannikolla vertaa Fuengirolan majoitusalueita kartalta ja valitse osoite, josta pääset omalle rantareitillesi ja asemalle myös jalkaisin.</p>
        <p>Vertaa loma-asuntoja samoille päiville ja katso osoitteet kartalta. ${renderInterhomeLink("costa-blanca", "rannikkovertailu-costa-blanca")} · ${renderInterhomeLink("costa-del-sol", "rannikkovertailu-aurinkorannikko")}.</p>`,
      },
      {
        id: "liikenne",
        heading: "Ilman autoa reitit ratkaisevat",
        html: `<p><strong>Costa Blanca.</strong> ALC-lentoasemalta kulkevat <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html">C6 Alicanten keskustaan ja erillinen bussi Torreviejaan</a>. Alicantesta voit jatkaa <a href="https://www.tramalacant.es/">TRAMilla</a> kohti El Campelloa ja Benidormia. Torreviejan suunta kannattaa suunnitella bussiyhteyksien varaan. <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/">Katso lentoasemareitti Torreviejaan</a> tai valitse tukikohta <a href="/artikkelit/costa-blanca/">Costa Blancan alueoppaasta</a>.</p>
        <p><strong>Aurinkorannikko.</strong> <a href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html">AGP-lentoaseman C1</a> yhdistää Málagan ja Fuengirolan samaan junalinjaan. <a href="https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas">Tarkista Renfen kartalta</a>, onko oma tukikohta radan varrella. La Cala de Mijasiin voit jatkaa bussilla Fuengirolasta. Lentoasemalta kulkee busseja Marbellaan, San Pedro Alcántaraan, Esteponaan ja Nerjaan. Esteponasta voit jatkaa M-240:llä Casares Costaan, Sabinillasiin ja La Duquesaan. Rincón de la Victoriaan, Torre del Mariin ja Torrox Costaan pääset bussilla Málagasta. <a href="/artikkelit/aurinkorannikko-ilman-autoa/#kartta">Avaa Aurinkorannikon autottoman matkailijan kartta</a>.</p>
        <p>Vertaa ensin yhtä oikeaa, ovelta ovelle ulottuvaa matkaa kumpaankin vaihtoehtoon. Lisää siihen matkatavarat, saapumisaika ja viimeinen kävelyosuus. <a href="/espanja-ilman-autoa/">Autottoman matkan oppaassa</a> on lisää tukikohtia ja päiväretkiä.</p>`,
      },
      {
        id: "vuodenajat",
        heading: "Vuodenaika ja oleskelun pituus",
        html: `<p><strong>Keväällä ja syksyllä</strong> suunnittele rantapäivän rinnalle kävely- tai kaupunkikohde. <strong>Kesällä</strong> majoituksen etäisyys omalle rannalle ja makuuhuoneen viilennys voivat ratkaista valinnan. <a href="/artikkelit/milloin-espanjaan/">Matka-aikaopas</a> auttaa sovittamaan suunnitelman vuodenaikaan.</p>
        <p><strong>Talvella ja muilla pitkillä oleskeluilla</strong> vertaa kahta oikeaa asuntoa. Merkitse kartalle ruokakauppa, asema tai pysäkki ja reitti, jota kävelisit mielelläsi lähes päivittäin. Kysy talveksi lämmityksestä ja kesäksi viilennyksestä. Katso ilmastosta <a href="/kohteet/alicante/#vuodenajat">Alicanten</a> ja <a href="/kohteet/malaga/#vuodenajat">Málagan</a> kuukausitiedot. Ne kuvaavat mittausasemia, joten tarkista myös oma paikkakunta.</p>`,
      },
      {
        id: "budjetti",
        heading: "Laske koko matkan hinta ennen varausta",
        html: `<p>Vertaa samalle ajalle lennot, lentoasemasiirrot, asunto ja arjen liikkuminen. Edullisempi asunto voi tarkoittaa enemmän bussimatkoja tai takseja. Kuukaudeksi jäävän kannattaa käyttää <a href="/vuokraus/">vuokrauksen tarkistuslistaa</a> ja merkitä omat tarjoukset <a href="/budjetti/">budjettilaskuriin</a>.</p>
        <p>Jos aiot tehdä useita retkiä paikkoihin, joihin bussi tai juna kulkee harvoin, vertaa vuokra-auton kokonaishintaa Alicanten ja Málagan lentoasemilta. Laske mukaan vakuutuksen omavastuu, polttoaine ja majoituksen pysäköinti. ${economyBookingsLink}.</p>
        <p>Jos vaihtoehdot ovat jo Alicanten maakunnassa, <a href="/alicante-vai-torrevieja/">Alicante vai Torrevieja?</a> auttaa vertailemaan kaupunkeja alueittain. Voit myös <a href="/#comparison-app">verrata 24 kohteen ilmasto- ja vuokratietoja</a>.</p>`,
      },
    ],
  },
  {
    slug: "aurinkorannikko-ilman-autoa",
    quickGuide: trainGuide,
    title: "Aurinkorannikko ilman autoa",
    pageTitle: "Aurinkorannikko ilman autoa – C1-junan pysäkit ja bussit",
    description: "Katso Málaga–Fuengirola-junan kaikki 17 pysäkkiä järjestyksessä. Valitse oikea suunta lentoasemalla ja etsi rantasi lähin asema tai bussipysäkki kartalta.",
    topic: "Aurinkorannikko",
    lede: "Málagan lentoasemalta pääset C1-junalla Fuengirolaan asti. Muille rannikon alueille kulkee busseja. Katso oppaasta, missä vaihdat ja miten pääset pysäkiltä majoitukselle.",
    sections: [
      {
        id: "lentoasemalta-perille",
        heading: "Valitse juna tai bussi ennen lähtöä",
        html: `<p><strong>Málagaan.</strong> Jää María Zambranolla, jos jatkat kaukojunaan. Centro-Alameda on hyvä lähtöpiste Sohoa ja vanhaakaupunkia kohti. Jos yövyt Pedregalejossa, katso vielä paikallisbussi majapaikkaan. <a href="#kartta-malaga">Avaa Málagan kartta</a> · <a href="/kohteet/malaga/#linnoitukset">Málagan nähtävyydet kävellen</a></p>
        <p><strong>Torremolinosiin.</strong> Keskustan asema sopii Calle San Miguelin ympäristöön. El Bajondillon ja La Carihuelan rantamajoitukseen kannattaa tarkistaa paluureitin mäet ja portaat. <a href="#kartta-torremolinos">Avaa Torremolinosin kartta</a> · <a href="https://turismotorremolinos.es/es/planifica/alojamiento/">Torremolinosin majoitusopas</a></p>
        <p><strong>Benalmádenaan.</strong> Valitse Arroyo de la Miel, jos majapaikkasi on keskustassa. Läntiselle rannikolle tarkista Torremuelle. Puerto Marinaan ja Santa Anan ranta-alueelle kannattaa tarkistaa jatkomatka asemalta. <a href="#kartta-benalmadena">Avaa Benalmádenan kartta</a> · <a href="https://www.thisisbenalmadena.travel/">Benalmádenan virallinen matkaopas</a></p>
        <p>Rantamajoituksesta kiinnostuneelle yksi esimerkki on Spirit Hotel Benalmádena Beach. Katso ennen varaamista, sopiiko nousu rantakadulta Arroyo de la Mielin asemalle seurueellesi. ${benalmadenaBeachLink}.</p>
        <p><strong>Fuengirolaan.</strong> Keskustaan ja sataman tuntumaan jatka pääteasemalle. Jos yövyt Los Bolichesissa, tarkista reitti tämän kaupunginosan omalta asemalta. <a href="#kartta-fuengirola">Avaa Fuengirolan kartta</a> · <a href="/kohteet/fuengirola/">Fuengirolan kohdeopas</a></p>
        <p><strong>Marbellaan.</strong> Lentoasemabussi vie vanhankaupungin pohjoispuolelle. Jos haluat asua lähellä sekä keskustan palveluja että rantaa, katso vanhankaupungin ja Paseo Marítimon välistä aluetta. Puerto Banúsin satamakortteleihin tarkista jatkobussi. <a href="#kartta-marbella">Avaa Marbellan kartta</a> · <a href="https://turismo.marbella.es/servicios/ruta-fotografica-de-marbella/casco-antiguo-de-marbella.html">Marbellan vanhankaupungin opas</a></p>
        <p><strong>Esteponaan.</strong> Lentoasemabussi saapuu Avenida del Litoralin asemalle keskustan itäpuolelle. Katso majoitusta vanhankaupungin ja La Radan välistä, jos haluat tehdä arjen matkat jalan, tai sataman suunnalta, jos Playa del Cristo on lähirantasi. <a href="#kartta-estepona">Avaa Esteponan kartta</a> · <a href="https://turismo.estepona.es/lugares/ruta-rincones-con-encanto/">Esteponan vanhankaupungin kävelyopas</a></p>
        <p><strong>Nerjaan.</strong> Tarkista Alsalta, sopiiko suora lentoasemavuoro saapumisaikaasi. Toinen vaihtoehto on jatkaa Málagan linja-autoasemalta Avenida de Pescialle. Vanhakaupunki ja La Torrecillan suunta sopivat, kun haluat liikkua jalan kaupungissa. Burrianan rannan tuntumasta kannattaa tarkistaa nousu keskustaan. <a href="#kartta-nerja">Avaa Nerjan kartta</a> · <a href="https://www.spain.info/es/destino/nerja/">Nerjan kohdeopas</a></p>
        <p><strong>Rincón de la Victoriaan.</strong> Jatka lentoasemalta ensin Málagan keskustaan ja vaihda M-160-bussiin Muelle Heredian terminaalissa. La Cala del Moral ja Rincónin keskusta ovat eri tukikohtia, joita El Cantalin rantareitti yhdistää. Valitse pysäkki majoitusosoitteen mukaan. <a href="#kartta-rincon-de-la-victoria">Avaa Rincón de la Victorian kartta</a> · <a href="https://www.turismoenrincon.es/descubre-rincon-de-la-victoria/rincon-de-la-victoria">Rincón de la Victorian kohdeopas</a></p>
        <p><strong>Torre del Mariin.</strong> Etsi Alsan vuoro Málagan linja-autoasemalta tai tarkista suora M-380. Paseo de Lariosin ympäristö sopii autottomalle, joka haluaa bussiaseman, kaupat ja rannan kävelymatkan päähän. Jos vietät enemmän aikaa rantakadulla, katso majakan suuntaa. <a href="#kartta-torre-del-mar">Avaa Torre del Marin kartta</a> · <a href="https://turismo.velezmalaga.es/localidades/torre-del-mar">Torre del Marin kohdeopas</a></p>
        <p><strong>Torrox Costaan.</strong> Tarkista Málagasta lähtevät Alsan vuorot rannikon Empalmen tai El Morchen pysäkille. Varmista pysäkin nimi, sillä Torrox Pueblo on sisämaassa. Ferrara ja majakan korttelit sopivat majoitukseen lähellä rantakatua. El Morchesta voit valita majoituksen oman rannan ja pysäkin tuntumasta. <a href="#kartta-torrox-costa">Avaa Torrox Costan kartta</a> · <a href="https://www.spain.info/es/destino/torrox/">Torroxin kohdeopas</a></p>
        <p><strong>La Cala de Mijasiin.</strong> Jatka lentoasemalta C1-junalla Fuengirolaan ja kävele bussiterminaaliin. Tarkista M-220 tai M-060B omalle matkapäivällesi. Keskustan ja Torreónin väliltä pääset jalan rannalle, kauppaan ja bussille. El Bombon suunnalla katso lähimmäksi pysäkiksi Torrenuevaa. <a href="#kartta-la-cala-de-mijas">Avaa La Cala de Mijasin kartta</a> · <a href="https://turismo.mijas.es/es/ocio/senda-litoral">Mijasin virallinen ranta- ja reittiopas</a></p>
        <p><strong>San Pedro Alcántaraan.</strong> Tarkista Avanzan L-628 lentoasemalta Terminal San Pedroon. Plaza de la Iglesian korttelit sopivat, jos arvostat keskustan palveluja ja bussiyhteyksiä. Nueva Alcántarasta pääset helpommin rantakadulle. <a href="#kartta-san-pedro-alcantara">Avaa San Pedro Alcántaran kartta</a> · <a href="https://turismo.marbella.es/servicios/ruta-fotografica-de-marbella/paseo-maritimo-de-san-pedro-alcantara.html">San Pedro Alcántaran rantakatuopas</a></p>
        <p><strong>Casares Costaan.</strong> Tarkista Esteponasta M-240:n tai L-77:n vuoro Cruce Casaresiin. Varmista, miltä Esteponan pysäkiltä oma vuorosi lähtee. Marina de Casaresista pääset rantareittiä Sabinillasiin. La Perla de la Bahía sopii, jos haluat yöpyä Playa Chican ja Torre de la Salin lähellä. <a href="#kartta-casares-costa">Avaa Casares Costan kartta</a> · <a href="https://www.casares.es/turismo/playas-2/">Casaresin rantaopas</a></p>
        <p><strong>Sabinillasiin ja La Duquesaan.</strong> Tarkista <a href="https://malaga.avanzagrupo.com/es/itinerarios-y-horarios/lineas/24o-m240-estepona-la-linea">Avanzan M-240 Esteponasta</a>. Sabinillas Centro sopii keskustaan, Puerto La Duquesa satamaan ja Castillo El Castillon ranta-alueelle. Jos teet usein ruokaostoksia jalan, aloita majoitushaku Sabinillasin keskustasta. <a href="#kartta-manilva">Avaa Manilvan rannikon kartta</a> · <a href="https://blog.visitacostadelsol.com/es/manilva">Manilvan kohdeopas</a></p>
        <p>Jos lentosi saapuu myöhään, tarkista viimeinen juna tai bussi ja vaihtoehtoinen kyyti etukäteen. <a href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html">Aenan junaohje</a> · <a href="https://siu.ctmam.ctan.es/es/horarios_lineas_tabla.php?linea=160">C1-junan aikataulu</a> · <a href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html">Aenan lentoasemabussit</a></p>`,
      },
      {
        id: "seuraava-askel",
        heading: "Kun valitset tukikohtaa",
        html: `<p>Merkitse ensin kartalle se ranta, jolle menisit useimpina päivinä. Vertaa sitten kahta oikeaa majoitusosoitetta sen mukaan, miten helposti pääset rannalle, kauppaan ja asemalle tai bussipysäkille. Jos harkitset myös Alicantea tai Torreviejaa, <a href="/artikkelit/costa-blanca-vai-aurinkorannikko/">vertaa Costa Blancaa ja Aurinkorannikkoa</a>. <a href="/espanja-ilman-autoa/">Espanja ilman autoa -opas</a> auttaa vertailemaan myös muita junalla tai bussilla saavutettavia tukikohtia.</p>
        <p>Jos etsit asuntoa Fuengirolan suunnalta tai muualta läntiseltä rannikolta, vertaa oman matka-aikasi vaihtoehtoja ja tarkista viimeinen osuus asemalta ovelle. ${renderInterhomeLink("costa-del-sol", "aurinkorannikko-opas")}.</p>`,
      },
    ],
  },
  {
    slug: "costa-calida-ilman-autoa",
    title: "Costa Cálida ilman autoa",
    pageTitle: "Costa Cálida ilman autoa – bussit ja rannat kartalla",
    description: "Suunnittele Costa Cálidan matka ilman autoa. Katso lentoasemayhteydet, bussipysäkit, majoitusalueet ja rannat kuudessa rannikon kohteessa.",
    topic: "Costa Cálida",
    lede: "Katso, miten pääset Murcian lentoasemalta Cartagenaan ja Costa Cálidan rannoille. Kartoista näet, missä voit yöpyä kävelymatkan päässä rannasta ja bussipysäkistä.",
    sections: [
      {
        id: "lentoasemalta-perille",
        heading: "Murcian lentoasemalta Cartagenaan ja rannikolle",
        html: `<p>Hae Interbusilta oman lentopäiväsi vuoro <strong>Murcian alueen lentoasemalta (RMU) Cartagenan linja-autoasemalle</strong>. Katso myös paluuvuoro ennen kuin varaat lennon. Jos bussi ei sovi lentoaikoihin, tarkista taksin saatavuus. <a href="https://www.interbusmurcia.es/servicio-aeropuerto-2/">Interbusin lentoasemavuorot</a> · <a href="https://www.aena.es/es/internacional-region-de-murcia/como-llegar/autobus.html">Aenan lentoasemabussit</a></p>
        <p>La Mangaan jatkat Cartagenan linja-autoasemalta linjalla <strong>43</strong>. Tavallinen päätepysäkki on El Pedruchillo. Jos yövyt siitä pohjoiseen, tarkista <strong>44</strong> ja sovita vaihto Cabo de Palosissa tai El Pedruchillossa päivän vuoroihin. Kesällä osa 43:n vuoroista voi jatkaa pidemmälle. <a href="https://www.transportesurbanoscartagena.es/linea/43">Linjan 43 aikataulu</a> · <a href="https://www.transportesurbanoscartagena.es/tiempos-de-espera/linea/44">Linjan 44 pysäkit ja lähtöarviot</a></p>
        <p>Los Alcázaresiin, Los Narejosiin ja San Pedro del Pinatariin etsi Cartagenasta <strong>linja 47</strong>. San Pedrossa jää Lo Pagánin Feria-pysäkillä, jos yövyt rannan tuntumassa. Keskustaan voit jatkaa linja-autoasemalle. Tarkista meno- ja paluuvuorosi erikseen. <a href="https://www.alsa.es/documents/21643679/36127710/linea-47-san-pedro-cartagena-por-los-alcazares.pdf">Linjan 47 reittikaavio (PDF)</a> · <a href="https://movibus.carm.es/">Movibúsin reittihaku</a></p>
        <p>Puerto de Mazarróniin ja Águilasiin katso Cartagenasta <strong>Bus BAMin rannikkovuoro</strong>. Puerto de Mazarróniin voit tarkistaa myös linjan 30. Jos vaihdat mieluummin Murcian kaupungissa, katso Interbusin MUR 026:n kohdekohtainen aikataulu. Sovita vaihto ja paluun aikataulu lentopäivääsi. <a href="https://www.busbam.com/horarios/almeria-cartagena-alicante/">Bus BAMin rannikkoreitti</a> · <a href="https://www.interbusmurcia.es/mur-026-aguilas-lorca-mazarron-bolnuevo/">Interbusin MUR 026:n aikataulut</a></p>
        <p>Jos lähdet Cartagenasta tai La Mangasta päiväksi sisämaahan, katso <a href="/kohteet/murcia/#rannikolta">bussit Murciaan ja kävelyreitti katedraalilta Segurajoelle</a>.</p>`,
      },
      {
        id: "majoitus-ja-rannat",
        heading: "Missä Costa Cálidalla kannattaa yöpyä ilman autoa?",
        html: `<p><strong>Cartagena.</strong> Valitse Plaza de San Franciscon korttelit, jos haluat museoihin, ravintoloihin ja ostoksille kävellen. Jos viivyt vain päivän, katso <a href="/kohteet/cartagena/#cartagena-paivassa">Cartagenan kävelyreitit satamasta roomalaiselle teatterille</a>. Cala Cortinaan pääsee satamasta kävelyreittiä pitkin. Kesän rantabussin tiedot julkaisee kaupunki. <a href="#kartta-cartagena">Avaa Cartagenan kartta</a> · <a href="/kohteet/cartagena/">Cartagenan kohdeopas</a></p>
        <p><strong>La Manga.</strong> Entremaresin suunnalla olet lähellä niemimaan eteläpäätä ja Cabo de Palosia. Katso <a href="/kohteet/la-manga-del-mar-menor/#mar-menor">kävelymatkat Plaza Bohemialta Galúan ja Cala del Pinon rannoille</a>. Tomás Maestren sataman tuntumassa tarkista kävelyreitti rannalle ja linjan 44 viimeinen paluuvuoro. <a href="#kartta-la-manga-del-mar-menor">Avaa La Mangan kartta</a> · <a href="/kohteet/la-manga-del-mar-menor/">La Mangan kohdeopas</a></p>
        <p><strong>Los Alcázares.</strong> La Encarnaciónin ympäristö sopii, jos haluat viettää aikaa vanhassa keskustassa ja Manzanaresin rannalla. Los Narejosissa voit etsiä majoitusta Río Nalónin ja rantakadun välistä. Pohjoinen Avenida de Cartagena -pysäkki palvelee eri kortteleita kuin kaupungintalon pysäkki. <a href="#kartta-los-alcazares">Avaa Los Alcázaresin kartta</a> · <a href="/kohteet/los-alcazares/">Los Alcázaresin kohdeopas</a></p>
        <p><strong>San Pedro del Pinatar.</strong> Plaza de la Constituciónin korttelit sopivat keskustassa asiointiin. Lo Pagánin sataman tuntumasta pääset kävellen Villananitosin ja La Puntican rannoille. Jos haluat myös Välimeren rannalle Torre Derribadaan, suunnittele matka sinne erikseen. <a href="#kartta-san-pedro-del-pinatar">Avaa San Pedro del Pinatarin kartta</a> · <a href="/kohteet/san-pedro-del-pinatar/">San Pedro del Pinatarin kohdeopas</a></p>
        <p><strong>Puerto de Mazarrón.</strong> Sataman ja kauppahallin välistä pääset keskustan rannalle ja linja-autoasemalle kävellen. Bahían ja La Islan suunnalla ranta on lähellä, mutta kauppareitti kannattaa tarkistaa osoitekohtaisesti. <a href="#kartta-puerto-de-mazarron">Avaa Puerto de Mazarrónin kartta</a> · <a href="/kohteet/puerto-de-mazarron/">Puerto de Mazarrónin kohdeopas</a> · <a href="/kohteet/puerto-de-mazarron/#kavelyt">Puerto de Mazarrónin rannat ja kävelyreitit</a></p>
        <p><strong>Águilas.</strong> Plaza de Españan korttelit sopivat, jos haluat keskustan palvelut ja La Colonian rannan lähelle. Levanten rantakortteleissa olet lähempänä linja-autoasemaa ja Las Deliciasin rantaa. <a href="#kartta-aguilas">Avaa Águilasin kartta</a> · <a href="/kohteet/aguilas/">Águilasin kohdeopas</a> · <a href="/kohteet/aguilas/#kavelyt">Águilasin rannat ja kävelyreitit</a></p>
        <p>Tarkista ennen varausta kävelyreitti lähimpään ruokakauppaan, rannalle ja paluusuunnan pysäkille. Lisää kohteita löydät <a href="/espanja-ilman-autoa/">Espanja ilman autoa -oppaasta</a>.</p>`,
      },
    ],
  },
  ...seasonalTravelArticles,
  ...costaBlancaArticles,
];
