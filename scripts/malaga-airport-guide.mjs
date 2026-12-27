import { pricePlan } from "./ride-plan.mjs";
const schedule = "https://horarioscercanias.renfe.com/";
const routeMap = "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas";
const fares = "https://www.renfe.com/es/en/cercanias/cercanias-malaga/tarifas/billetes";
const airport = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html";
const taxi = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/taxi.html";

import { agp_c1_ilta } from "./travelpayouts-links.mjs";
export const malagaAirportGuide = {
  slug: "malagan-lentokentalta-fuengirolaan",
  title: "Málagan lentokentältä Fuengirolaan",
  pageTitle: "Málagan lentokentältä Fuengirolaan junalla – C1, liput ja asemat",
  description: "C1-juna Málagan lentoasemalta Fuengirolaan vie noin 34 minuuttia. Valitse asema, vertaa junan ja taksin hintaa ja laske lähtöaika aamulennolle.",
  topic: "Saapuminen · Málaga–Costa del Sol (AGP)",
  lede: "Málagan lentoasemalta pääset Fuengirolaan suoralla C1-junalla. Matka pääteasemalle kestää noin 34 minuuttia. Jos majoitut Los Bolichesissa, Torreblancassa tai Carvajalissa, voit jäädä pois aiemmin.",
  jumps: [["asemalle", "Näin löydät junalle"], ["liput", "Liput ja aikataulu"], ["jaamispaikka", "Valitse asema"], ["myohaan", "Myöhäinen saapuminen"], ["paluu", "Paluu kentälle"]],
  quickGuide: {
    id: "reitti-lyhyesti",
    heading: "Oikea juna yhdellä silmäyksellä",
    html: `<ol><li><strong>Lähtö:</strong> seuraa junaopasteita Aeropuerto-asemalle.</li>
    <li><strong>Suunta:</strong> C1 · Fuengirola. Vastakkaiseen suuntaan kulkeva juna vie <a href="/artikkelit/malagan-lentokentalta-keskustaan/">Málagan keskustaan</a>.</li>
    <li><strong>Saapuminen:</strong> valitse asema majoituksen osoitteen mukaan. Laske junamatkan lisäksi odotus ja kävely asemalta.</li></ol>
    <p><a class="profile-link" href="${schedule}">Tarkista vuorot Renfeltä</a></p>`,
  },
  sections: [
    {
      id: "asemalle",
      heading: "Mistä C1-juna lähtee Málagan lentoasemalla?",
      html: `<p>Kun olet saanut laukkusi, seuraa junan tai <em>Tren / Cercanías</em> -opasteita lentoaseman <strong>Aeropuerto</strong>-asemalle. Katso lähtönäytöltä <strong>Fuengirola</strong>. C1 kulkee myös vastakkaiseen suuntaan kohti Málagan keskustaa, joten pelkkä linjanumero ei riitä.</p>
      <p>Matka Fuengirolan pääteasemalle kestää <a href="${airport}">Aenan junaohjeen</a> mukaan noin 34 minuuttia. Siihen ei sisälly laukkujen noutoa, junan odotusta eikä matkaa asemalta majoitukseen.</p>`,
    },
    {
      id: "liput",
      heading: "Näin ostat lipun ja tarkistat aikataulun",
      html: `<p>Avaa <a href="${schedule}">Renfen Cercanías-aikatauluhaku</a>. Valitse alueeksi Málaga, lähtöasemaksi <strong>Aeropuerto</strong> ja määränpääksi oma asemasi. Tarkista vuoro matkapäivälle, etenkin jos saavut illalla tai pyhäpäivänä.</p>
      <p>Kertalipun saa Renfen mukaan aseman lippuautomaatista tai lipunmyynnistä. <a href="${fares}">Renfen hinnastossa</a> Málagan lähijunien kertalippu maksaa vyöhykkeistä riippuen 1,80–3,60 €. Tämä on koko verkon hintahaarukka, ei lupaus juuri sinun asemavälisi hinnasta. Tarkista oman matkan hinta automaatilta. Renfe tarjoaa myös <a href="https://www.renfe.com/es/es/promociones/pago-sin-contacto-malaga">lähimaksun Cronos-lukijalla</a>.</p>`,
    },
    {
      id: "jaamispaikka",
      heading: "Millä asemalla kannattaa jäädä pois?",
      html: `<p><a href="${routeMap}">Asemat Renfen kartalla</a> ovat kentältä tultaessa tässä järjestyksessä. Tarkista kävelyreitti majoituksen sisäänkäynnille, ei pelkkää etäisyyttä linnuntietä.</p>
      <div class="table-wrap"><table class="travel-month-table"><caption>Fuengirolan neljä asemaa lentoasemalta tultaessa</caption>
        <thead><tr><th scope="col">Asema</th><th scope="col">Milloin jäädä pois?</th></tr></thead>
        <tbody>
        <tr><th scope="row">Carvajal</th><td>Osoite on Carvajalin rannan tuntumassa. Tarkista nousut etenkin isojen laukkujen kanssa.</td></tr>
        <tr><th scope="row">Torreblanca</th><td>Majoitut Torreblancassa. Katso, kulkeeko reitti rannalle vai rinteeseen.</td></tr>
        <tr><th scope="row">Los Boliches</th><td>Majoitut Los Bolichesissa. Keskustan pääteaseman kautta kiertäminen pidentää usein kävelyä.</td></tr>
        <tr><th scope="row">Fuengirola</th><td>Majoitut keskustassa, sataman tuntumassa tai jatkat keskustasta toisella kyydillä.</td></tr>
        </tbody></table></div>
      <p><a href="/kohteet/fuengirola/#rantakartta">Katso Fuengirolan asemat ja rannat kartalla</a>. Jos matkustat lasten kanssa talvella, <a data-next="ski-pools" href="/artikkelit/hiihtoloma-espanjassa/#allas">vertaa neljän hotellin asemia ja uima-altaiden ikärajoja</a>.</p>`,
    },
    {
      id: "myohaan",
      heading: "Entä jos saavut viimeisen junan jälkeen?",
      html: `<p>Vertaa viimeistä lähtöä aikaan, jolloin pääset terminaalista asemalle. Esimerkiksi jos junaan on laskeutumisen jälkeen vain 25 minuuttia ja ruumalaukut ovat vielä noutamatta, älä laske pelkän junan varaan.</p>
      <p>Jos jatkat Marbellaan, tarkista ensin <a href="/artikkelit/malagan-lentokentalta-marbellaan/">suora bussi lentoasemalta</a>.</p>
      <p>Katso <a href="${taxi}">Aenan ohjeesta virallinen taksipysäkki</a> tai sovi ennakkokyyti. Kysy kokonaishinta majapaikan osoitteeseen ja kerro etukäteen, jos tarvitset lastenistuimen tai tavallista enemmän tilaa laukuille. Jos majoitus vaatii avainten noudon, tarkista myös, miten se toimii myöhään illalla.</p>${pricePlan("fuengirola")}${agp_c1_ilta}`,
    },
    {
      id: "paluu",
      heading: "Fuengirolasta takaisin lentoasemalle",
      html: `<p>Valitse Renfen haussa lähtöpaikaksi majoituksesi lähin asema ja määränpääksi <strong>Aeropuerto</strong>. Paluusuunta on <strong>Málaga Centro Alameda</strong>. Jää pois lentoasemalla, älä jatka Málagan keskustaan asti.</p>
      <p>Jos lentosi lähtee aamulla, tarkista ensin, mihin aikaan lentoyhtiö neuvoo saapumaan kentälle. Laske siitä taaksepäin matka junalta lähtöselvitykseen, junamatka ja kävely majapaikasta asemalle. Jos päivän ensimmäinen juna tulee liian myöhään, sovi kyyti jo edellisiltana.</p>
      <p><a href="/kohteet/fuengirola/">Fuengirolan kohdeopas</a> · <a href="/artikkelit/aurinkorannikko-ilman-autoa/">Aurinkorannikko ilman autoa</a></p>`,
    },
  ],
};
