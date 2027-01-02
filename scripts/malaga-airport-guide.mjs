import {airportPocket} from "./airport-pocket.mjs";
import { railMap } from "./last-mile.mjs";
import { pricePlan } from "./ride-plan.mjs";
const schedule = "https://horarioscercanias.renfe.com/";
const routeMap = "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas";
const fares = "https://www.renfe.com/es/en/cercanias/cercanias-malaga/tarifas/billetes";
const airport = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html";
const taxi = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/taxi.html";

import { agp_c1_ilta, fueAirportReturn } from "./travelpayouts-links.mjs";
export const malagaAirportGuide = {
  slug: "malagan-lentokentalta-fuengirolaan",
  title: "Málagan lentokentältä Fuengirolaan",
  pageTitle: "Málagan lentokentältä Fuengirolaan – C1-junan hinta ja asemat",
  description: "C1-juna vie Málagan lentokentältä Fuengirolaan 34 minuutissa. Lippu maksaa noin 2,05–2,70 € asemasta riippuen. Tarkista junan suunta ja paluu kentälle.",
  topic: "Saapuminen · Málaga–Costa del Sol (AGP)",
  lede: "Valitse Málagan lentoaseman Aeropuerto-asemalla C1-juna Fuengirolan suuntaan. Matka pääteasemalle kestää noin 34 minuuttia ja kertalippu maksaa noin 2,70 €. Jos yövyt Los Bolichesissa, jää pois yhtä asemaa aiemmin.",
  jumps: [["ovelle","Laske hinta"],["asemalle", "Näin löydät junalle"], ["liput", "Liput ja aikataulu"], ["jaamispaikka", "Valitse asema"], ["myohaan", "Myöhäinen saapuminen"], ["paluu", "Paluu kentälle"]],
  quickGuide: {
    id: "reitti-lyhyesti",
    heading: "Junamatkan hinta ja lähin asema",
    html: airportPocket("fuengirola")+`<p>Jos näytöllä lukee <a href="/artikkelit/malagan-lentokentalta-keskustaan/">Málaga Centro Alameda</a>, juna on menossa vastakkaiseen suuntaan. <a href="#asemalle">Näin löydät laiturille</a>.</p>`,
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
      <p>Kertalipun saa Renfen mukaan aseman lippuautomaatista tai lipunmyynnistä. <a href="${fares}">Renfen hinnastossa</a> Málagan lähijunien kertalippu maksaa vyöhykkeistä riippuen 1,80–3,60 €. Haarukka kattaa koko verkon. Tarkista oman matkan hinta automaatilta.</p>
      <p><strong>Maksatko lähimaksulla?</strong> Näytä samaa korttia tai puhelinta Cronos-lukijalle sekä lähtöasemalla että perillä. Jos jätät matkan lopuksi leimaamatta, <a href="${fares}">Renfe voi veloittaa kaikkien vyöhykkeiden hinnan</a>.</p>`,
    },
    {
      id: "jaamispaikka",
      heading: "Millä asemalla kannattaa jäädä pois?",
      html: `<p>Valitse kartalta asema, niin näet lipun hinnan ja esimerkin kävelymatkasta. <a href="${routeMap}">Fuengirolan neljä asemaa</a> ovat kentältä tultaessa Carvajal, Torreblanca, Los Boliches ja keskustan pääteasema Fuengirola.</p>
      ${railMap}
      <p><a href="/kohteet/fuengirola/#rantakartta">Katso Fuengirolan asemat ja rannat kartalla</a>. <a href="/kohteet/fuengirola/#sijaintikulut">Vertaa myös viikon liikkumiskuluja eri asemien lähellä</a>. Jos et ole vielä varannut hotellia, <a href="/artikkelit/malaga-vai-fuengirola/">katso, milloin kannattaa yöpyä Málagassa ja milloin Fuengirolassa</a>. Jos matkustat lasten kanssa talvella, <a data-next="ski-pools" href="/artikkelit/hiihtoloma-espanjassa/#allas">vertaa neljän hotellin asemia ja uima-altaiden ikärajoja</a>.</p>
      ${pricePlan("fuengirola")}<div id="suora-kyyti">${agp_c1_ilta}<p>Anna haussa hotellin osoite. Tarkista ennen varausta, sisältyvätkö laukut ja lastenistuimet hintaan ja miten pitkään kuljettaja odottaa, jos lento myöhästyy. <a href="#ride-quote">Vertaa tarjousta junaan ja jatkokyytiin</a>.</p></div>`,
    },
    {
      id: "myohaan",
      heading: "Entä jos saavut viimeisen junan jälkeen?",
      html: `<p>Vertaa viimeistä lähtöä aikaan, jolloin pääset terminaalista asemalle. Esimerkiksi jos junaan on laskeutumisen jälkeen vain 25 minuuttia ja ruumalaukut ovat vielä noutamatta, älä laske pelkän junan varaan.</p>
      <p>Jos harkitset edullista iltalentoa, <a href="#kyytivalinta">laske, paljonko suora kyyti maksaisi junaa enemmän</a>. Jos jatkat Marbellaan, tarkista ensin <a href="/artikkelit/malagan-lentokentalta-marbellaan/">suora bussi lentoasemalta</a>.</p>
      <p>Katso <a href="${taxi}">Aenan ohjeesta virallinen taksipysäkki</a> tai sovi ennakkokyyti. Kysy kokonaishinta majapaikan osoitteeseen ja kerro etukäteen, jos tarvitset lastenistuimen tai tavallista enemmän tilaa laukuille. Jos majoitus vaatii avainten noudon, tarkista myös, miten se toimii myöhään illalla.</p><p><a href="#suora-kyyti">Tarkista suoran kyydin hinta</a>.</p>`,
    },
    {
      id: "paluu",
      heading: "Fuengirolasta takaisin lentoasemalle",
      html: `<p>Valitse Renfen haussa lähtöpaikaksi majoituksesi lähin asema ja määränpääksi <strong>Aeropuerto</strong>. Paluusuunta on <strong>Málaga Centro Alameda</strong>. Jää pois lentoasemalla, älä jatka Málagan keskustaan asti.</p>
      <p>Jos lähdet Carvajalista, tarkista myös nousu rannalta asemalle matkalaukkujen kanssa. Katso ennen aamulennon varaamista, mihin aikaan lentoyhtiö neuvoo saapumaan kentälle. Laske siitä taaksepäin matka junalta lähtöselvitykseen, junamatka ja kävely majapaikasta asemalle. Jos päivän ensimmäinen juna tulee liian myöhään, sovi kyyti jo edellisiltana.</p>
      <p><a href="#ride-early" id="early-link" hidden>Laske lähtöaika majoituksesta</a></p>
      <p><a href="/kohteet/fuengirola/">Fuengirolan kohdeopas</a> · <a href="/artikkelit/aurinkorannikko-ilman-autoa/">Aurinkorannikko ilman autoa</a></p>`,
      returnOffer:fueAirportReturn+'<p><a href="#rt-direct">Lisää paluukyydin hinta meno–paluuvertailuun</a></p>',
    },
  ],
};
