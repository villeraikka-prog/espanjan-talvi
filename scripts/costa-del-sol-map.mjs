import { renderCoastMapSection } from "./coast-map.mjs";

const malagaProfile = "/kohteet/malaga/";
const fuengirolaProfile = "/kohteet/fuengirola/";
const airportTrains = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html";
const cercanias = "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas";
const c1Timetable = "https://siu.ctmam.ctan.es/es/horarios_lineas_tabla.php?linea=160";


const torremolinosCenter = "https://turismotorremolinos.es/es/descubre/areas/zona-centro/";
const torremolinosAlamos = "https://turismotorremolinos.es/es/descubre/areas/los-alamos-area/";
const torremolinosCarihuela = "https://turismotorremolinos.es/es/descubre/areas/la-carihuela-area/";
const benalmadenaGuide = "https://www.thisisbenalmadena.travel/blog/post/que-ver-en-benalmdena-en-uno-dos-o-tres-das-rutas-para-descubrirla-a-tu-ritmo/";
const benalmadenaBeaches = "https://en.thisisbenalmadena.travel/things-to-do/beaches/?page=1";
const benalmadenaBus = "https://www.benalmadena.es/transporte-urbano/";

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


const torremolinosStation = {
  id: "asema",
  name: "Torremolinos, Plaza de la Nogalera",
  kind: "transfer",
  category: "Asema ja majoitusalue",
  coordinates: [-4.49956, 36.62258],
  description: "C1 pysähtyy keskustassa Plaza de la Nogaleran alla. Majoitu aseman tai Calle San Miguelin tuntumaan, jos käyt usein junalla ja haluat palvelut kävelymatkan päähän.",
  links: [[torremolinosCenter, "Torremolinosin keskustan opas"], [c1Timetable, "C1-junan aikataulu"]],
};
const arroyoStation = {
  id: "arroyo-de-la-miel",
  name: "Benalmádena–Arroyo de la Miel",
  kind: "transfer",
  category: "Asema ja majoitusalue",
  coordinates: [-4.53652, 36.59908],
  description: "C1 pysähtyy Arroyo de la Mielin keskustassa. Aseman ympäristö sopii junaretkiin ja päivittäiseen asiointiin. Rannalta palatessa tarkista nousu tai paikallisbussi, esimerkiksi M-103:n reitti.",
  links: [[benalmadenaGuide, "Benalmádenan virallinen matkaopas"], [c1Timetable, "C1-junan aikataulu"], [benalmadenaBus, "Benalmádenan paikallisbussit"]],
};

// Extents match the IGNBaseTodo WMS exports in EPSG:4326, with longitude first.
const views = [
  {
    id: "yleiskuva", label: "Yleiskuva", image: "overview", title: "Lentoasema ja C1-asemat",
    bounds: [-4.704, 36.511, -4.367, 36.753], dimensions: [1000, 900],
    alt: "Málaga koillisessa, lentoasema ja Torremolinos sekä Benalmádena välissä ja Fuengirola lounaassa.",
    intro: "C1 yhdistää lentoaseman Málagan keskustaan, Torremolinosiin, Benalmádenaan ja Fuengirolaan. Lentoasemalta Torremolinosiin ja Benalmádenaan lähdet Fuengirolan suuntaan.",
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
      { ...torremolinosStation, id: "torremolinos", offset: [16, -3], links: [["#kartta-torremolinos", "Torremolinosin lähikartta"], ...torremolinosStation.links] },
      { ...arroyoStation, id: "benalmadena", offset: [-17, 12], links: [["#kartta-benalmadena", "Benalmádenan lähikartta"], ...arroyoStation.links] },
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
  {
    id: "torremolinos", label: "Torremolinos", image: "torremolinos", title: "Torremolinosin C1-asemat ja ranta-alueet",
    bounds: [-4.531, 36.600, -4.425, 36.657], dimensions: [1200, 800],
    alt: "C1-asemat sisämaassa Los Álamosista El Pinilloon. Rannikolla ovat Los Álamosin ranta, El Bajondillo ja La Carihuela.",
    intro: "Valitse keskusta, jos käyt usein junalla. El Bajondillo ja La Carihuela sopivat rantapainotteiseen lomaan. Keskustan ja rannan välisellä kävelyllä on korkeuseroa.",
    places: [
      { ...torremolinosStation, offset: [16, -24] },
      {
        id: "los-alamos-asema",
        name: "Los Álamosin juna-asema",
        kind: "transfer",
        coordinates: [-4.48549, 36.64478],
        offset: [20, -16],
        description: "Katso tämä C1-pysäkki, jos yövyt Los Álamosin alueella. Tarkista kävelyreitti erikseen, sillä samanniminen ranta on rannikon puolella ja sen sisäänkäyntejä on useita.",
        links: [[c1Timetable, "C1-junan aikataulu"], [torremolinosAlamos, "Los Álamosin alueopas"]],
      },
      {
        id: "la-colina",
        name: "La Colinan juna-asema",
        kind: "transfer",
        coordinates: [-4.49260, 36.64190],
        offset: [-9, -14],
        description: "La Colina palvelee keskustan pohjoispuolen asuinkortteleita. Jos majoituksesi on Los Álamosin ja Playamarin suunnalla, vertaa tätä asemaa Los Álamosin asemaan osoitteen perusteella.",
        links: [[c1Timetable, "C1-junan aikataulu"], [torremolinosAlamos, "Los Álamosin alueopas"]],
      },
      {
        id: "montemar-alto",
        name: "Montemar Alton juna-asema",
        kind: "transfer",
        coordinates: [-4.50950, 36.61365],
        offset: [-3, -37],
        description: "C1-asema Parque de la Baterían tuntumassa. Jos majoitut Montemarin ja La Carihuelan välissä, tarkista nousu rannalta asemalle ennen kuin valitset tämän pysäkin.",
        links: [[c1Timetable, "C1-junan aikataulu"], [torremolinosCarihuela, "La Carihuelan alueopas"]],
      },
      {
        id: "el-pinillo",
        name: "El Pinillon juna-asema",
        kind: "transfer",
        coordinates: [-4.51536, 36.60986],
        offset: [-18, -10],
        description: "Torremolinosin C1-pysäkki Benalmádenan puoleisissa asuinkortteleissa. Valitse se majoitusosoitteen perusteella ja tarkista kävely rannalle erikseen.",
        links: [[c1Timetable, "C1-junan aikataulu"], ["https://turismotorremolinos.es/es/planifica/alojamiento/", "Torremolinosin majoitusopas"]],
      },
      {
        id: "el-bajondillo",
        name: "El Bajondillo",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.49587, 36.61981],
        offset: [45, 1],
        description: "Rantamajoituksen vaihtoehto keskustan alapuolella. Kaupungin oppaan mukaan rannalle pääsee keskustasta katuja ja portaita pitkin. Tarkista paluureitin nousu etenkin laukkujen kanssa.",
        links: [["https://turismotorremolinos.es/es/descubre/areas/el-bajondillo-area/", "El Bajondillon alueopas"]],
      },
      {
        id: "la-carihuela",
        name: "La Carihuela",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.50436, 36.60728],
        offset: [22, 3],
        description: "Valitse majoitus rantakadun ja palveluiden tuntumasta, jos haluat tehdä päivän tavalliset matkat jalan. Junamatkaa varten tarkista reitti rannalta asemalle erikseen.",
        links: [[torremolinosCarihuela, "La Carihuelan alueopas"], ["https://turismotorremolinos.es/es/descubre/lugares-de-interes/la-senda-litoral/", "Senda Litoralin rantareitti"]],
      },
      {
        id: "los-alamos-ranta",
        name: "Playa de Los Álamos",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.48221, 36.63787],
        offset: [33, 8],
        description: "Pitkä ranta keskustasta koilliseen. Jos valitset majoituksen täältä, katso sekä kävelyreitti rannalle että yhteys Los Álamosin tai La Colinan asemalle.",
        links: [[torremolinosAlamos, "Los Álamosin alueopas"], ["https://turismotorremolinos.es/es/descubre/playas/playas-accesibles/", "Kaupungin rantojen esteettömyystiedot"]],
      },
    ],
  },
  {
    id: "benalmadena", label: "Benalmádena", image: "benalmadena", title: "Benalmádenan C1-asemat ja rantatukikohdat",
    bounds: [-4.589, 36.564, -4.491, 36.616], dimensions: [1200, 800],
    alt: "Torremuelle lännessä, Arroyo de la Miel sisämaassa ja Puerto Marina Benalmádenan rannikon itäpäässä.",
    intro: "Arroyo de la Miel sopii, kun haluat junan ja keskustan palvelut lähelle. Rantapäiviin sopivat Puerto Marinan sekä Santa Anan ja Bil Bilin korttelit. Tarkista rantamajoituksesta paluureitti asemalle.",
    places: [
      { ...arroyoStation, offset: [-15, -25] },
      {
        id: "torremuelle",
        name: "Torremuellen juna-asema",
        kind: "transfer",
        coordinates: [-4.56708, 36.58230],
        offset: [-15, -17],
        description: "Benalmádenan läntinen C1-asema. Valitse se Torremuellen majoitukseen osoitteen perusteella. Suunnittele Puerto Marinaan oma yhteys ja katso paikallisbussin reitti.",
        links: [[c1Timetable, "C1-junan aikataulu"], [benalmadenaBus, "Benalmádenan paikallisbussit"]],
      },
      {
        id: "puerto-marina",
        name: "Puerto Marina",
        kind: "stay",
        coordinates: [-4.51220, 36.59610],
        offset: [24, 1],
        description: "Satamatukikohta ravintoloiden ja rantakadun äärellä. Jos saavut C1-junalla, tarkista jatkoyhteys satamaan ja paluumatka asemalle ennen varausta.",
        links: [["https://www.thisisbenalmadena.travel/descubre/puerto-deportivo/", "Puerto Marinan opas"], [benalmadenaBus, "Benalmádenan paikallisbussit"]],
      },
      {
        id: "santa-ana",
        name: "Playa de Santa Ana",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.52347, 36.59208],
        offset: [17, 15],
        description: "Hiekkaranta Puerto Marinan suunnan ja Bil Bilin välissä. Rantamajoitusta vertaillessa katso kävely rannalle ja ostoksille sekä pysäkki, jolta palaat asemalle.",
        links: [[benalmadenaBeaches, "Benalmádenan rantaopas"]],
      },
      {
        id: "bil-bil",
        name: "Playa de Bil Bil",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.52822, 36.58938],
        offset: [-10, 27],
        description: "Ranta Castillo El Bil Bilin vieressä. Täältä voit kulkea rantakatua kohti Santa Anaa. Vertaa rannalta ja Arroyo de la Mielistä löytyviä majapaikkoja sen mukaan, käytätkö useammin rantaa vai junaa.",
        links: [["https://en.thisisbenalmadena.travel/explore/3-benalmadenas/benalmadena-costa/", "Benalmádena Costan alueopas"], [benalmadenaBeaches, "Benalmádenan rantaopas"]],
      },
      {
        id: "playa-bonita",
        name: "Playa Bonita",
        kind: "beach",
        coordinates: [-4.56188, 36.57906],
        offset: [15, 19],
        description: "Torremuellen suunnan suojaisa ranta. Jos majoitut läntisellä rannikolla, tarkista reitti rannan sisäänkäynniltä omalle pysäkillesi.",
        links: [["https://www.thisisbenalmadena.travel/listing/playa-bonita/25351102/", "Playa Bonitan rantatiedot"], [benalmadenaBus, "Benalmádenan paikallisbussit"]],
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
