import { renderCoastMapSection } from "./coast-map.mjs";

const malagaProfile = "/kohteet/malaga/";
const fuengirolaProfile = "/kohteet/fuengirola/";
const airportTrains = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html";
const cercanias = "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas";
const c1Timetable = "https://siu.ctmam.ctan.es/es/horarios_lineas_tabla.php?linea=160";

const centroAlameda = {
  id: "centro-alameda",
  name: "Málaga Centro-Alameda",
  kind: "transfer",
  coordinates: [-4.42657, 36.71541],
  description: "C1-junan pääteasema Málagan keskustan puolella. Valitse tämä asema, jos majapaikkasi on lähempänä Sohoa, kauppahallia tai vanhaakaupunkia. Tarkista kävelyreitti osoitteeseesi.",
  links: [[malagaProfile, "Málagan kohdeopas"], [c1Timetable, "C1-junan aikataulu"]],
};
const fuengirolaStation = {
  id: "asema",
  name: "Fuengirolan juna-asema",
  kind: "transfer",
  coordinates: [-4.62398, 36.54181],
  description: "C1-junan pääteasema Fuengirolan keskustassa. Valitse tämä pysäkki, jos yövyt keskustassa tai sataman eteläpuolella. Jos yövyt Los Bolichesissa, jää pois yhtä asemaa aiemmin.",
  links: [[fuengirolaProfile, "Fuengirolan kohdeopas"], [c1Timetable, "C1-junan aikataulu"]],
};

// Extents match the IGNBaseTodo WMS exports in EPSG:4326, with longitude first.
const views = [
  {
    id: "yleiskuva", label: "Yleiskuva", image: "overview", title: "Lentoasema ja C1-junan pääteasemat",
    bounds: [-4.704, 36.511, -4.367, 36.753], dimensions: [1000, 900],
    alt: "Málaga koillisessa, sen lentoasema kaupunkien välissä ja Fuengirola lounaassa.",
    intro: "Málagan lentoasema on samalla lähijunalinjalla kuin Málagan keskusta ja Fuengirola. Katso junan määränpää ennen junaan nousua.",
    places: [
      {
        id: "lentoasema",
        name: "Málagan lentoasema (AGP)",
        kind: "airport",
        coordinates: [-4.49019, 36.67770],
        description: "Seuraa terminaalista Cercanías-junan opasteita. Valitse C1-juna kohti Málaga Centro-Alamedaa tai Fuengirolaa sen mukaan, kummalla puolella lentoasemaa yövyt.",
        links: [[airportTrains, "Aenan ohje junalle"], [c1Timetable, "C1-junan aikataulu"], [cercanias, "Renfen lähijunakartta"]],
      },
      centroAlameda,
      fuengirolaStation,
    ],
  },
  {
    id: "malaga", label: "Málaga", image: "malaga", title: "Málagan asemat, vanhakaupunki ja rannat",
    bounds: [-4.455, 36.691, -4.365, 36.739], dimensions: [1200, 800],
    alt: "Málagan asemat ja vanhakaupunki lännessä, La Malagueta sataman vieressä ja Pedregalejo itärannikolla.",
    intro: "Yövy vanhassakaupungissa, jos haluat kävellä museoihin ja kauppahallille. La Malaguetassa ranta on vieressä. Pedregalejosta keskustaan kannattaa katsoa bussireitti.",
    places: [
      {
        id: "maria-zambrano",
        name: "Málaga María Zambrano",
        kind: "transfer",
        coordinates: [-4.43236, 36.71162],
        offset: [-14, 18],
        description: "Lentoaseman C1 pysähtyy täällä. Valitse María Zambrano, jos jatkat kaukojunaan. Tarkista jatkojunan laituri erikseen, sillä lähijunilla on omat laiturinsa.",
        links: [[malagaProfile, "Málagan kohdeopas"], ["https://www.renfe.com/es/es/inspirate/estaciones/malaga-maria-zambrano", "Renfen asematiedot"]],
      },
      { ...centroAlameda, offset: [-6, -14] },
      {
        id: "vanhakaupunki",
        name: "Centro Histórico ja Calle Larios",
        kind: "stay",
        coordinates: [-4.42186, 36.72129],
        offset: [20, -30],
        description: "Plaza de la Constitución on hyvä lähtöpiste, kun etsit majoitusta vanhastakaupungista. Täältä voit suunnata jalan kauppahallille, katedraalille ja satamaan.",
        links: [[malagaProfile, "Málagan kohdeopas"], ["https://www.juntadeandalucia.es/cultura/agendaculturaldeandalucia/espacios/malaga-plaza-de-la-constitucion", "Plaza de la Constitución"]],
      },
      {
        id: "la-malagueta",
        name: "La Malagueta",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.41090, 36.71640],
        offset: [17, 22],
        description: "Kaupunkiranta sataman itäpuolella. Majoitu rannan tuntumaan, jos haluat uimaan tai rantakävelylle heti aamulla. Katso matka keskustaan sataman kautta.",
        links: [[malagaProfile, "Málagan kohdeopas"], ["https://www.malaga.eu/la-ciudad/playas/la-malagueta/index.html", "La Malaguetan rantatiedot"]],
      },
      {
        id: "pedregalejo",
        name: "Pedregalejo ja Las Acacias",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.37419, 36.72007],
        description: "Rantakaupunginosa keskustasta itään. Jos yövyt täällä, tarkista EMT:n bussit keskustaan Avenida Juan Sebastián Elcanon pysäkeiltä ja katso myös paluuvuoro.",
        links: [[malagaProfile, "Málagan kohdeopas"], ["https://www.malaga.eu/la-ciudad/playas/pedregalejo-las-acacias/index.html", "Pedregalejon rantatiedot"], ["https://navega.emtmalaga.es/lineas", "EMT:n linjat ja pysäkit"]],
      },
    ],
  },
  {
    id: "fuengirola", label: "Fuengirola", image: "fuengirola", title: "Fuengirolan asemat, keskusta ja rannat",
    bounds: [-4.657, 36.520, -4.582, 36.560], dimensions: [1200, 800],
    alt: "Fuengirolan keskusta ja pääranta etelässä, Los Bolichesin asema ja ranta pohjoisempana.",
    intro: "Keskustassa on helppo yhdistää asema, ostokset ja rantakävely. Los Bolichesissa voit valita majoituksen läheltä sekä omaa C1-asemaa että rantaa.",
    places: [
      { ...fuengirolaStation, offset: [-28, -19] },
      {
        id: "los-boliches-asema",
        name: "Los Bolichesin juna-asema",
        kind: "transfer",
        coordinates: [-4.61459, 36.55460],
        offset: [-20, 5],
        description: "Lentoasemalta tuleva C1 pysähtyy Los Bolichesissa ennen Fuengirolan pääteasemaa. Tarkista osoitteestasi, kumpi asema antaa helpomman kävelyreitin.",
        links: [[fuengirolaProfile, "Fuengirolan kohdeopas"], [cercanias, "Renfen lähijunakartta"], [c1Timetable, "C1-junan aikataulu"]],
      },
      {
        id: "keskusta",
        name: "Keskusta ja Plaza de la Constitución",
        kind: "stay",
        coordinates: [-4.62342, 36.53883],
        offset: [-25, 25],
        description: "Aukion ympäristö sopii, jos haluat kävellä kauppoihin, asemalle ja rantaan. Vertaa reittiä asunnon ovelta sekä päivittäiseen ruokakauppaan että junalle.",
        links: [[fuengirolaProfile, "Fuengirolan kohdeopas"], ["https://www.juntadeandalucia.es/aaiicc/agendaculturaldeandalucia/espacios/plaza-de-la-constitucion-de-fuengirola", "Plaza de la Constitución"]],
      },
      {
        id: "playa-fuengirola",
        name: "Playa de Fuengirola",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.62159, 36.53729],
        offset: [23, 18],
        description: "Keskustan hiekkaranta Paseo Marítimo Rey de Españan varrella. Valitse majoitus täältä, jos haluat päästä jalan sekä rannalle että keskustan palveluihin.",
        links: [[fuengirolaProfile, "Fuengirolan kohdeopas"], ["https://mapas.fuengirola.es/es/playas-de-fuengirola/resource/r/playa-fuengirola", "Keskustan rantatiedot"]],
      },
      {
        id: "los-boliches-ranta",
        name: "Los Boliches ja Las Gaviotas",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.61201, 36.55262],
        offset: [24, 6],
        description: "Pitkä rantavyöhyke keskustasta pohjoiseen. Valitse rannan osuus ensin ja tarkista vasta sitten kävely lähimmälle C1-asemalle sekä arjen ostoksille.",
        links: [[fuengirolaProfile, "Fuengirolan kohdeopas"], ["https://mapas.fuengirola.es/es/playas-de-fuengirola/resource/r/playa-los-boliches-las-gaviotas", "Los Bolichesin rantatiedot"]],
      },
    ],
  },
];

export function renderCostaDelSolMapSection() {
  return renderCoastMapSection({
    views,
    assetPrefix: "costa-del-sol-map",
    heading: "Aurinkorannikko ilman autoa kartalla",
    comparisonHeading: "Vertaa kahta tukikohtaa",
    comparisonLinks: [
      ["/?kohteet=malaga,fuengirola#comparison-app", "Vertaa Málagaa ja Fuengirolaa"],
    ],
  });
}
