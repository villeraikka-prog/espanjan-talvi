export const articleDirectoryRoute = "/artikkelit/";

export const travelArticles = [
  {
    slug: "milloin-espanjaan",
    title: "Milloin Espanjaan?",
    pageTitle: "Milloin Espanjaan? Valitse vuodenaika matkan mukaan",
    description: "Milloin Espanjaan kannattaa matkustaa? Vertaa kevättä, kesää, syksyä ja talvea rantaloman, kaupunkiloman ja pidemmän oleskelun kannalta.",
    topic: "Matka-aika",
    lede: "Jos haluat kävellä paljon, harkitse huhti–toukokuuta. Jos matkan pääasia on uiminen meressä, aloita kesästä. Talven aurinkoisia päiviä varten kannattaa verrata sekä kohteita että majoituksia. Valitse kuukausi sen mukaan, mitä aiot tehdä useimpina matkapäivinä.",
    sections: [
      {
        id: "kevaalla",
        heading: "Kevät · kaupunkeja ja kävelyretkiä",
        html: `<p>Huhti–toukokuu on hyvä lähtökohta kaupunkilomalle, jolla haluat olla jalkeilla pitkään. Yhdistä <a href="/kohteet/valencia/">Valenciassa</a> vanhakaupunki ja Turian puisto tai sovita <a href="/kohteet/malaga/">Málagan</a> kaupunkilomaan sekä museo- että rantapäivä. Tarkista pääsiäisen aukioloajat ja kulkueiden vaikutus reitteihin, jos matka osuu Semana Santaan.</p>
        <p>Lämmin terassipäivä voi osua aikaan, jolloin merivesi tuntuu vielä viileältä. Jos tavoitteesi on uida päivittäin, tarkista veden lämpötila erikseen ja harkitse allasta varalle.</p>`,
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
        <p>Torreviejan Playa del Cura sopii, jos haluat majoittua rannan ja keskustan lähelle. <a href="/kohteet/guardamar-del-segura/">Guardamarissa</a> voit yhdistää rantapäivän dyyni- ja mäntymetsäkävelyyn. Fuengirola on vaihtoehto, jos haluat yhdistää rannan ja Málagan-retken helposti samalla lomalla.</p>
        <p><a href="/?kuukausi=9&amp;kohteet=torrevieja,guardamar-del-segura,fuengirola#comparison-app">Vertaa Torreviejaa, Guardamaria ja Fuengirolaa syyskuussa</a> ja katso etenkin meriveden lämpöä sekä eroa päivän ja yön lämpötilassa.</p>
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
        <p>Jos olet jo rajannut matkan Välimeren rannikolle, <a href="/artikkelit/costa-blanca-vai-aurinkorannikko/">vertaa Costa Blancaa ja Aurinkorannikkoa</a>. Katso myös, <a href="/espanja-ilman-autoa/">missä pärjäät ilman autoa</a>.</p>`,
      },
    ],
  },
  {
    slug: "alicanten-lentokentalta-torreviejaan",
    title: "Alicanten lentokentältä Torreviejaan",
    pageTitle: "Alicanten lentokentältä Torreviejaan bussilla tai taksilla",
    description: "Näin pääset Alicanten lentokentältä Torreviejaan. Suoran bussin liput ja aikataulut, Torreviejan bussiasema, taksi ja paluumatkan suunnittelu.",
    topic: "Saapuminen",
    lede: "Alicante–Elchen lentoasemalta (ALC) pääsee Torreviejaan suoralla bussilla. Aena arvioi matka-ajaksi noin 40 minuuttia. Jos suora vuoro ei sovi lentoosi tai jatkoyhteys majoitukseen on hankala, vertaile taksia ja ennakkoon varattavaa kyytiä.",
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
        <p>Jos majoitut keskustassa tai Playa del Curan tuntumassa, tarkista kävelyreitti ensin. La Mataan mennessä katso <a href="https://turismo.torrevieja.es/es/planifica/como-desplazarse">paikallisbussin</a> lähtöpysäkki juuri La Matan suuntaan. <a href="https://torrevieja.es/es/noticias/2026-10-26-lineas-1-2-autobus-urbano-conectaran-directamente-centro-sin-transbordo">Torreviejan 26.10.2026 julkaisema reittitiedote</a> listaa linjalle 8 pysähdyksen aseman vieressä keskustaan päin, ja pysäkit La Matan suuntaan on lueteltu erikseen. Tarkista reitti matkapäivällesi tai harkitse taksia, jos kävely laukkujen kanssa on hankala. <a href="/kohteet/torrevieja/#majoitusalueet">Vertaa Torreviejan majoitusalueita</a>.</p>`,
      },
      {
        id: "taksi",
        heading: "Taksi ja ennakkoon varattu kyyti",
        html: `<p>Katso <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/taxi.html">Aenan ohje lentoaseman viralliselle taksipalvelulle</a>. Pyydä arvio koko kyydistä tarkkaan osoitteeseen ja kerro matkustajien sekä matkatavaroiden määrä. Jos tarvitset lastenistuimen tai esteettömän auton, varmista saatavuus ennen lähtöä.</p>
        <p>Jos varaat kyydin etukäteen, tarkista vahvistuksesta kohtaamispaikka, lennon viivästymisehto ja kokonaishinta. Yksin matkustavalle suora bussi on luonteva ensimmäinen vaihtoehto, jos sen lähtö sopii lentoon. Useamman matkustajan kannattaa verrata bussilippujen ja mahdollisen jatkokyydin yhteishintaa koko seurueen taksimatkaan.</p>`,
      },
      {
        id: "paluumatka",
        heading: "Tarkista myös paluuvuoro",
        html: `<p>Hae Torrevieja–lentoasema omalle päivällesi. Laske mukaan matka majoituksesta asemalle ja lentoyhtiön suosittelema saapumisaika terminaaliin. Jos ensimmäinen vuoro ei ehdi aamulentoon, varaa muu kyyti jo ennen lähtöpäivää.</p>
        <p>Kaupungin asematiedoissa kerrotaan, että paluusuunnan lippuja myydään ennakkoon Torreviejan asemalla. Käytä <a href="https://regular.autobusing.com/venta?empresa=costa-azul&amp;locale=es">liikennöitsijän hakua</a> vuorojen ja saatavuuden varmistamiseen. Jos haluat järjestää myös muut matkat ilman vuokra-autoa, katso <a href="/espanja-ilman-autoa/">autottoman Espanjan opas</a>.</p>`,
      },
    ],
  },
  {
    slug: "costa-blanca-vai-aurinkorannikko",
    title: "Costa Blanca vai Aurinkorannikko?",
    pageTitle: "Costa Blanca vai Aurinkorannikko? Vertaa lomakohteita",
    description: "Vertaa Costa Blancaa ja Aurinkorannikkoa rantaloman, autottoman matkan ja pidemmän oleskelun kannalta. Katso konkreettiset tukikohdat kummaltakin rannikolta.",
    topic: "Kohteen valinta",
    lede: "Valitse Aurinkorannikolta Málagan ja Fuengirolan junakäytävä, jos haluat yhdistää rantatukikohdan, kaupunkiretket ja junan lentoasemalle. Costa Blancalla Alicante on hyvä lähtökohta kaupunkiin ja ratikkaretkille, Torrevieja taas suuntaa loman enemmän rantaan ja oman majoitusalueen arkeen.",
    sections: [
      {
        id: "tukikohta",
        heading: "Valitse tukikohta sen mukaan, millaisen loman haluat",
        html: `<h3>Kaupunkiloma, johon kuuluu ranta</h3>
        <p><a href="/kohteet/alicante/">Alicantessa</a> yhdistä keskustan kävelyt ja Postiguetin ranta. <a href="/kohteet/malaga/">Málagassa</a> valitse keskusta museoille ja kauppahallille tai katso majoitusta Malaguetan suunnalta, jos haluat aloittaa päivän rannalta.</p>
        <h3>Rantaloma ja yksi kaupunkiretki</h3>
        <p><a href="/kohteet/fuengirola/">Fuengirolassa</a> sovita yhteen ranta ja C1-juna valitsemalla majoitus keskustan tai Los Bolichesin aseman tuntumasta. Costa Blancalla <a href="/kohteet/torrevieja/">Torreviejan</a> keskustan ja Playa del Curan ympäristö tarjoaa rantapäiviä kävellen, mutta Alicanten-retkeä varten kannattaa tarkistaa bussin paluuvuoro.</p>
        <h3>Rauhallinen viikko kävellen</h3>
        <p>Costa Blancalla harkitse <a href="/kohteet/guardamar-del-segura/">Guardamaria</a>, jos haluat yhdistää dyynit, mäntymetsän ja rannan. Aurinkorannikolla vertaa Fuengirolan majoitusalueita kartalta ja valitse osoite, josta pääset omalle rantareitillesi ja asemalle myös jalkaisin.</p>`,
      },
      {
        id: "liikenne",
        heading: "Ilman autoa reitit ratkaisevat",
        html: `<p><strong>Costa Blanca.</strong> ALC-lentoasemalta kulkevat <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html">C6 Alicanten keskustaan ja erillinen bussi Torreviejaan</a>. Alicantesta voit jatkaa <a href="https://www.tramalacant.es/">TRAMilla</a> kohti El Campelloa ja Benidormia. Torreviejan suunta kannattaa suunnitella bussiyhteyksien varaan. <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/">Katso lentoasemareitti Torreviejaan</a>.</p>
        <p><strong>Aurinkorannikko.</strong> <a href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html">AGP-lentoaseman C1</a> yhdistää Málagan ja Fuengirolan samaan junalinjaan. <a href="https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas">Tarkista Renfen kartalta</a>, onko oma tukikohta radan varrella. Junan ulkopuolelle jääviin kohteisiin tarvitset muun yhteyden.</p>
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
        <p>Jos vaihtoehdot ovat jo Alicanten maakunnassa, <a href="/alicante-vai-torrevieja/">Alicante vai Torrevieja?</a> auttaa vertailemaan kaupunkeja alueittain. Voit myös <a href="/#comparison-app">verrata 24 kohteen ilmasto- ja vuokratietoja</a>.</p>`,
      },
    ],
  },
];
