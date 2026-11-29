import { renderCoastMapSection } from "./coast-map.mjs";

const malagaProfile = "/kohteet/malaga/";
const fuengirolaProfile = "/kohteet/fuengirola/";
const airportTrains = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html";
const airportBuses = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html";
const cercanias = "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas";
const c1Timetable = "https://siu.ctmam.ctan.es/es/horarios_lineas_tabla.php?linea=160";


const torremolinosCenter = "https://turismotorremolinos.es/es/descubre/areas/zona-centro/";
const torremolinosAlamos = "https://turismotorremolinos.es/es/descubre/areas/los-alamos-area/";
const torremolinosCarihuela = "https://turismotorremolinos.es/es/descubre/areas/la-carihuela-area/";
const benalmadenaGuide = "https://www.thisisbenalmadena.travel/blog/post/que-ver-en-benalmdena-en-uno-dos-o-tres-das-rutas-para-descubrirla-a-tu-ritmo/";
const benalmadenaBeaches = "https://en.thisisbenalmadena.travel/things-to-do/beaches/?page=1";
const benalmadenaBus = "https://www.benalmadena.es/transporte-urbano/";
const marbellaBuses = "https://turismo.marbella.es/descubre/movilidad/autobuses.html";
const marbellaOldTown = "https://turismo.marbella.es/servicios/ruta-fotografica-de-marbella/casco-antiguo-de-marbella.html";
const puertoBanus = "https://turismo.marbella.es/servicios/ruta-fotografica-de-marbella/muelle-de-honor-de-puerto-banus.html";
const marbellaEsteponaBus = "https://malaga.avanzagrupo.com/es/itinerarios-y-horarios/lineas/079-l79-marbella-estepona";
const esteponaBuses = "https://malaga.avanzagrupo.com/es/transporte-urbano-de-estepona";
const esteponaOldTown = "https://turismo.estepona.es/lugares/ruta-rincones-con-encanto/";
const esteponaPort = "https://turismo.estepona.es/lugares/puerto-deportivo/";
const nerjaBus = "https://www.alsa.com/en/coach/malaga-nerja";
const nerjaLocalBus = "https://visitanerja.es/establecimientos/autobus-urbano-linea-azul/";
const nerjaGuide = "https://visitanerja.es/atracciones/balcon-de-europa/";
const rinconBus = "https://siu.ctmam.ctan.es/es/horarios_lineas_tabla.php?linea=19";
const rinconGuide = "https://www.turismoenrincon.es/descubre-rincon-de-la-victoria/rincon-de-la-victoria";
const rinconBeaches = "https://turismoenrincon.es/descubre-rincon-de-la-victoria/playas";
const laCalaGuide = "https://turismoenrincon.es/descubre-rincon-de-la-victoria/la-cala-del-moral";
const elCantal = "https://www.turismoenrincon.es/al-aire-libre-rincon-de-la-victoria/acantilados";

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

const marbellaBusStation = {
  id: "linja-autoasema",
  name: "Marbellan linja-autoasema",
  kind: "transfer",
  category: "Linja-autoasema",
  coordinates: [-4.89238, 36.51986],
  description: "Avanzan lentoasemabussi saapuu Avenida del Trapichen asemalle vanhankaupungin pohjoispuolelle. Jos yövyt rannalla, tarkista asemalta jatkobussi tai kävelyreitti matkatavaroiden kanssa.",
  links: [[airportBuses, "Aenan lentoasemabussit"], [marbellaBuses, "Marbellan bussit ja asemat"]],
};
const esteponaBusStation = {
  id: "linja-autoasema",
  name: "Esteponan linja-autoasema",
  kind: "transfer",
  category: "Linja-autoasema",
  coordinates: [-5.12722, 36.43049],
  description: "Avenida del Litoralin asema on Palacio de Congresosin vieressä keskustan itäpuolella. Jos yövyt vanhassakaupungissa tai sataman lähellä, tarkista jatko majapaikkaan ja paikallisbussin lähin pysäkki.",
  links: [[airportBuses, "Aenan lentoasemabussit"], ["https://malaga.avanzagrupo.com/es/destinos/estepona", "Avanzan Esteponan asematiedot"], [esteponaBuses, "Esteponan paikallisbussit"]],
};

const nerjaBusStation = {
  id: "avenida-pescia",
  name: "Avenida de Pescia, Nerjan bussipysäkki",
  kind: "transfer",
  category: "Kaukoliikenteen bussipysäkki",
  coordinates: [-3.87726, 36.75130],
  description: "Alsan bussit pysähtyvät Avenida de Pescialla keskustan pohjoislaidalla. Katso ensin suora vuoro lentoasemalta. Jos sopivaa vuoroa ei ole, etsi yhteys Málagan linja-autoasemalta.",
  links: [[nerjaBus, "Alsan Málaga–Nerja-reitti"], [airportBuses, "Aenan lentoasemabussit"]],
};
const rinconTownHall = {
  id: "ayuntamiento",
  name: "Ayuntamiento, Rincónin keskusta",
  kind: "transfer",
  category: "Keskustan bussipysäkki",
  coordinates: [-4.28521, 36.71516],
  description: "M-160 pysähtyy Ayuntamiento-pysäkillä Málagan suuntaan. Jos yövyt keskustan rantakadun varrella, tarkista tämä pysäkki paluumatkaa varten. Málagasta tullessa vertaa Iglesia- ja Jardines de la Estación -pysäkkejä majoitusosoitteesi mukaan.",
  links: [[rinconBus, "M-160:n aikataulu ja pysäkit"], [rinconGuide, "Rincón de la Victorian kohdeopas"]],
};

// Extents match the IGNBaseTodo WMS exports in EPSG:4326, with longitude first.
const views = [
  {
    id: "yleiskuva", label: "Yleiskuva", image: "overview", title: "Lentoasema, C1-asemat ja bussiyhteydet",
    bounds: [-5.235, 36.360, -3.780, 36.900], dimensions: [1440, 700],
    alt: "Lännessä Estepona, Marbella ja C1:n rannikkokohteet. Málaga ja lentoasema ovat keskellä, Rincón de la Victoria ja Nerja idässä.",
    intro: "C1 yhdistää lentoaseman Málagan keskustaan ja Fuengirolaan. Marbellaan, Esteponaan ja Nerjaan voit etsiä bussivuoroa lentoasemalta. Rincón de la Victoriaan voit jatkaa Málagasta M-160-bussilla.",
    places: [
      {
        id: "lentoasema",
        name: "Málagan lentoasema (AGP)",
        kind: "airport",
        coordinates: [-4.49019, 36.67770],
        offset: [-9, -25],
        description: "C1 kulkee lentoasemalta Málagan keskustaan tai Fuengirolan suuntaan. Aenan bussioppaasta löydät lentoasemayhteydet Marbellaan, Esteponaan ja Nerjaan.",
        links: [[airportTrains, "Aenan ohje junalle"], [c1Timetable, "C1-junan aikataulu"], [cercanias, "Renfen lähijunakartta"], [airportBuses, "Aenan lentoasemabussit"]],
      },
      { ...centroAlameda, offset: [18, 15] },
      { ...fuengirolaStation, offset: [-7, 27] },
      { ...torremolinosStation, id: "torremolinos", offset: [6, 31], links: [["#kartta-torremolinos", "Torremolinosin lähikartta"], ...torremolinosStation.links] },
      { ...arroyoStation, id: "benalmadena", offset: [-39, -13], links: [["#kartta-benalmadena", "Benalmádenan lähikartta"], ...arroyoStation.links] },
      { ...marbellaBusStation, id: "marbella", offset: [0, 10], links: [["#kartta-marbella", "Marbellan lähikartta"], ...marbellaBusStation.links] },
      { ...esteponaBusStation, id: "estepona", offset: [0, -4], links: [["#kartta-estepona", "Esteponan lähikartta"], ...esteponaBusStation.links] },
      { ...nerjaBusStation, id: "nerja", offset: [-5, 0], links: [["#kartta-nerja", "Nerjan lähikartta"], ...nerjaBusStation.links] },
      { ...rinconTownHall, id: "rincon-de-la-victoria", offset: [29, 20], links: [["#kartta-rincon-de-la-victoria", "Rincón de la Victorian lähikartta"], ...rinconTownHall.links] },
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
  {
    id: "marbella", label: "Marbella", image: "marbella", title: "Marbellan bussipysäkit, vanhakaupunki ja rannat",
    bounds: [-4.977, 36.472, -4.866, 36.532], dimensions: [1200, 800],
    alt: "Puerto Banús lännessä, Marbellan linja-autoasema pohjoisessa ja vanhakaupunki sekä La Venus ja La Fontanilla rannikolla.",
    intro: "Vanhankaupungin ja Paseo Marítimon väli sopii, jos haluat kävellä sekä palveluihin että rannalle. Puerto Banús on oma tukikohtansa lännessä. Sieltä voit kulkea bussilla Marbellan keskustaan tai Esteponaan.",
    places: [
      { ...marbellaBusStation, offset: [-10, -4] },
      {
        id: "ricardo-soriano",
        name: "Ricardo Soriano – Casco Antiguo",
        kind: "transfer",
        category: "Keskustan bussipysäkki",
        coordinates: [-4.88690, 36.50955],
        offset: [-37, 4],
        description: "Avanzan L-79:n pysäkki vanhankaupungin laidalla Esteponan suuntaan. Paluumatkalle tarkista oikea pysäkki erikseen, sillä reitti kulkee keskustassa eri katuja eri suuntiin.",
        links: [[marbellaEsteponaBus, "L-79:n reitti ja aikataulu"], [marbellaBuses, "Marbellan paikallisbussit"]],
      },
      {
        id: "casco-antiguo",
        name: "Casco Antiguo ja Plaza de los Naranjos",
        kind: "stay",
        coordinates: [-4.88427, 36.51036],
        offset: [17, -18],
        description: "Vanhakaupunki sopii tukikohdaksi, jos haluat ravintolat, keskustan kaupat ja La Venuksen rannan kävelymatkan päähän. Tarkista majoituksen sisäänkäynti, jos saavut kävelykadulle matkatavaroiden kanssa.",
        links: [[marbellaOldTown, "Marbellan vanhankaupungin opas"]],
      },
      {
        id: "la-venus",
        name: "Playa de la Venus",
        kind: "beach",
        coordinates: [-4.88693, 36.50657],
        offset: [24, 30],
        description: "Keskustan ranta huvivenesataman itäpuolella. Valitse tämä ranta, jos yövyt vanhassakaupungissa ja haluat kävellä rannalle Parque de la Alamedan suunnalta.",
        links: [["https://turismo.marbella.es/vive/mar/playas/la-venus.html", "La Venuksen rantatiedot"]],
      },
      {
        id: "la-fontanilla",
        name: "La Fontanilla ja Paseo Marítimo",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.89482, 36.50712],
        offset: [-25, 34],
        description: "Ranta keskustan länsilaidalla rantakadun varrella. Hae majoitusta tältä suunnalta, jos rantakävely on päivän tärkein meno. Vertaa myös reittiä asunnolta Avenida Ricardo Sorianon bussipysäkeille.",
        links: [["https://turismo.marbella.es/vive/mar/playas/la-fontanilla.html", "La Fontanillan rantatiedot"], [marbellaBuses, "Marbellan paikallisbussit"]],
      },
      {
        id: "puerto-banus-pysakki",
        name: "Puerto Banúsin bussipysäkki",
        kind: "transfer",
        category: "Bussipysäkki",
        coordinates: [-4.95705, 36.48904],
        offset: [-10, -23],
        description: "L-79 pysähtyy Puerto Banúsissa matkalla Marbellan ja Esteponan välillä. Jos suuntaat sataman kortteleihin, katso kävelyreitti oikean ajosuunnan pysäkiltä.",
        links: [[marbellaEsteponaBus, "L-79:n reitti ja aikataulu"], [marbellaBuses, "Marbellan paikallisbussit"]],
      },
      {
        id: "puerto-banus",
        name: "Puerto Banúsin satamakorttelit",
        kind: "stay",
        coordinates: [-4.95360, 36.48470],
        offset: [22, 7],
        description: "Sataman ympäristö sopii, jos vietät iltaa ravintoloissa ja haluat kulkea lähirannoille tai ostoksille jalan. Jos käyt usein Marbellan vanhassakaupungissa, tarkista bussin paluuvuoro.",
        links: [[puertoBanus, "Puerto Banúsin satamaopas"], [marbellaEsteponaBus, "Bussit Marbellaan ja Esteponaan"]],
      },
    ],
  },
  {
    id: "estepona", label: "Estepona", image: "estepona", title: "Esteponan bussipysäkit, vanhakaupunki ja rannat",
    bounds: [-5.177, 36.402, -5.109, 36.440], dimensions: [1200, 800],
    alt: "Esteponan linja-autoasema idässä, vanhakaupunki ja La Rada keskellä sekä satama ja Playa del Cristo lännessä.",
    intro: "Plaza de las Floresin ja La Radan väli sopii, kun haluat rannan ja keskustan palvelut lähelle. Sataman suunnalta pääset jalan Playa del Cristolle. Tarkista kummassakin tapauksessa jatkomatka linja-autoasemalta.",
    places: [
      { ...esteponaBusStation },
      {
        id: "juan-carlos-i",
        name: "Avenida Juan Carlos I",
        kind: "transfer",
        category: "Keskustan bussipysäkki",
        coordinates: [-5.15007, 36.42429],
        offset: [-20, -15],
        description: "Täältä lähtevät L-79 Marbellaan ja paikallisbussi E-2 sairaalan suuntaan. Katso tätä pysäkkiä erityisesti silloin, kun yövyt keskustassa ja teet päiväretken Marbellaan.",
        links: [[marbellaEsteponaBus, "L-79:n reitti ja aikataulu"], [esteponaBuses, "Esteponan paikallisbussit"]],
      },
      {
        id: "puerta-del-mar",
        name: "Puerta del Marin bussipysäkki",
        kind: "transfer",
        category: "Bussipysäkki",
        coordinates: [-5.15862, 36.41795],
        offset: [-25, -23],
        description: "Tarkista E-2:n Puerta del Marin pysäkki, jos yövyt sataman tuntumassa ja haluat bussilla keskustaan tai sairaalalle. Varmista aikataulusta myös paluusuunnan pysäkki.",
        links: [["https://malaga.avanzagrupo.com/es/itinerarios-y-horarios/lineas/e2-e2-avenida-juan-carlos-i-hospital-bermuda-beach", "E-2:n pysäkit ja aikataulu"]],
      },
      {
        id: "casco-antiguo",
        name: "Vanhakaupunki ja Plaza de las Flores",
        kind: "stay",
        coordinates: [-5.14540, 36.42590],
        offset: [14, -24],
        description: "Aukion ympäristö sopii majoitukseen, jos haluat kävellä ravintoloihin, keskustan kaupoille ja La Radan rannalle. Vanhankaupungin kävelyreitti alkaa samalta aukiolta.",
        links: [[esteponaOldTown, "Esteponan vanhankaupungin kävelyopas"]],
      },
      {
        id: "la-rada",
        name: "Playa de la Rada ja Avenida de España",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-5.14196, 36.42472],
        offset: [24, 19],
        description: "Keskustaa reunustava pitkä ranta sopii, jos haluat yhdistää rantapäivän asiointiin jalan. Valitse majoitus sen rantaosuuden mukaan, jolla aiot käydä useimmin.",
        links: [["https://turismo.estepona.es/lugares/playa-de-la-rada/", "La Radan rantatiedot"]],
      },
      {
        id: "puerto-deportivo",
        name: "Puerto Deportivo",
        kind: "stay",
        coordinates: [-5.15964, 36.41511],
        offset: [13, 26],
        description: "Sataman ympäristössä ravintolat ja Playa del Cristo ovat lähellä. Keskustassa asiointia varten vertaa rantakatua pitkin kulkevaa kävelyreittiä ja bussia Puerta del Marin pysäkiltä.",
        links: [[esteponaPort, "Esteponan satamaopas"], [esteponaBuses, "Esteponan paikallisbussit"]],
      },
      {
        id: "playa-del-cristo",
        name: "Playa del Cristo",
        kind: "beach",
        coordinates: [-5.16532, 36.41573],
        offset: [-14, 7],
        description: "Poukamaranta sataman länsipuolella. Jos aiot käydä täällä useimpina päivinä, vertaa sataman lähimajoituksia keskustan La Radan rannan vaihtoehtoihin.",
        links: [["https://turismo.estepona.es/lugares/playa-del-cristo/", "Playa del Criston rantatiedot"]],
      },
    ],
  },
  {
    id: "nerja", label: "Nerja", image: "nerja", title: "Nerjan bussipysäkit, keskusta ja rannat",
    bounds: [-3.900, 36.733, -3.853, 36.763], dimensions: [1200, 800],
    alt: "Avenida de Pescian kaukoliikenteen pysäkki pohjoisessa, La Torrecilla lännessä, Balcón de Europa keskellä ja Burriana idässä.",
    intro: "Vanhakaupunki sopii, jos haluat illalliselle ja rannalle jalan. La Torrecillan suunnalla ranta on lähellä myös keskustan länsipuolella. Burrianasta keskustaan palatessa kannattaa katsoa kävelyreitin nousu.",
    places: [
      { ...nerjaBusStation, offset: [-8, -12] },
      {
        id: "el-chaparil",
        name: "El Chaparil, paikallisbussi",
        kind: "transfer",
        category: "Paikallisbussin lähtöpysäkki",
        coordinates: [-3.88480, 36.74526],
        offset: [-22, -10],
        description: "Nerjan paikallisbussin (Línea Azul) lähtö- ja päätepysäkki keskustan länsipuolella. Tarkista vuorot kaupungin oppaasta. Málagaan lähtevää Alsan bussia varten mene Avenida de Pescialle.",
        links: [[nerjaLocalBus, "Paikallisbussin pysäkkitiedot ja aikataulu"]],
      },
      {
        id: "balcon-de-europa",
        name: "Vanhakaupunki ja Balcón de Europa",
        kind: "stay",
        coordinates: [-3.87551, 36.74433],
        offset: [-15, 21],
        description: "Katso majoitusta Balcón de Europan ja vanhankaupungin kävelykatujen ympäriltä, jos haluat ravintolat ja keskustan pienet rannat lähelle. Tarkista viimeinen osuus bussipysäkiltä laukkujen kanssa.",
        links: [[nerjaGuide, "Balcón de Europan virallinen opas"], ["https://www.spain.info/es/destino/nerja/", "Nerjan kohdeopas"]],
      },
      {
        id: "la-torrecilla",
        name: "Playa de la Torrecilla",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-3.88359, 36.74172],
        offset: [-27, 24],
        description: "Keskustan länsipuolen kaupunkiranta. Vertaile rannan ja El Chaparilin välisiä majapaikkoja, jos haluat kävellä sekä uimaan että keskustan palveluihin.",
        links: [["https://www.spain.info/es/playa/torrecilla/", "La Torrecillan rantatiedot"]],
      },
      {
        id: "calahonda",
        name: "Playa de Calahonda",
        kind: "beach",
        coordinates: [-3.87514, 36.74494],
        offset: [24, 17],
        description: "Pieni poukama Balcón de Europan alapuolella. Katso kulkureitti alas rannalle etukäteen, jos haluat välttää jyrkkiä osuuksia.",
        links: [["https://www.spain.info/es/playa/calahonda-nerja/", "Calahondan rantatiedot"]],
      },
      {
        id: "burriana",
        name: "Playa de Burriana",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-3.86636, 36.75040],
        offset: [14, 4],
        description: "Rantakadun ympäristö sopii, jos vietät useimmat päivät rannalla. Jos käyt usein vanhassakaupungissa, vertaa eri majoitusosoitteiden kävelyreittejä ja nousua rannalta.",
        links: [["https://visitanerja.es/atracciones/playa-de-burriana/", "Burrianan virallinen rantaopas"]],
      },
    ],
  },
  {
    id: "rincon-de-la-victoria", label: "Rincón de la Victoria", image: "rincon-de-la-victoria", title: "Rincón de la Victorian bussipysäkit ja rannat",
    bounds: [-4.330, 36.698, -4.255, 36.741], dimensions: [1200, 800],
    alt: "La Cala del Moral lännessä, El Cantal sen ja Rincónin keskustan välissä sekä Gran Sol keskustan pohjoispuolella.",
    intro: "Valitse Rincónin keskustasta majoitus Avenida del Mediterráneon ja rantakadun välistä, jos haluat bussin ja rannan lähelle. La Cala del Moral on toinen käveltävä tukikohta. Rantareitti yhdistää alueet El Cantalin tunnelien kautta.",
    places: [
      {
        id: "iglesia-la-cala",
        name: "Iglesia La Cala (Serramar)",
        kind: "transfer",
        category: "Bussipysäkki",
        coordinates: [-4.30785, 36.71530],
        offset: [-12, -24],
        description: "M-160:n pysäkki La Cala del Moralin keskustassa. Katso reittikartasta pysäkin puoli: vastasuunnan pysäkki on hieman eri kohdassa Avenida de Málagalla.",
        links: [[rinconBus, "M-160:n aikataulu ja pysäkit"], [laCalaGuide, "La Cala del Moralin alueopas"]],
      },
      {
        id: "posada-del-mar",
        name: "Posada del Mar (La Aurora)",
        kind: "transfer",
        category: "Bussipysäkki",
        coordinates: [-4.29209, 36.71611],
        offset: [-8, -20],
        description: "M-160:n pysäkki Rincónin keskustan länsilaidalla. Tarkista tämä pysäkki, jos majoituksesi on El Cantalin ja keskustan välisellä rantaosuudella.",
        links: [[rinconBus, "M-160:n aikataulu ja pysäkit"], [elCantal, "El Cantalin rantareitti"]],
      },
      { ...rinconTownHall, offset: [2, 21] },
      {
        id: "gran-sol",
        name: "Gran Sol (Cotomar)",
        kind: "transfer",
        category: "Bussin päätepysäkki",
        coordinates: [-4.28018, 36.71765],
        offset: [20, -31],
        description: "M-160:n Cotomarin päätepysäkki. Käytä sitä, jos majoituksesi on Gran Solin ympäristössä. Tarkista majoitusosoitteen korkeusero rantaan ja sopiva kävelyreitti ennen varausta.",
        links: [[rinconBus, "M-160:n aikataulu ja pysäkit"]],
      },
      {
        id: "la-cala-del-moral",
        name: "La Cala del Moral",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.30550, 36.71420],
        offset: [-10, 22],
        description: "Yövy Avenida de Málagan ja rantakadun välissä, jos haluat yhdistää rantapäivän bussiretkeen Málagaan. Idässä El Cantalin rantareitti vie jalan Rincónin puolelle.",
        links: [[laCalaGuide, "La Cala del Moralin alueopas"], [elCantal, "El Cantalin rantareitti"]],
      },
      {
        id: "playa-rincon",
        name: "Playa de Rincón ja Paseo Virgen del Carmen",
        kind: "beach",
        category: "Ranta ja majoitusalue",
        coordinates: [-4.28083, 36.71417],
        offset: [27, 22],
        description: "Rincónin keskustan pitkä ranta ja kävelykatu. Valitse majapaikka sen mukaan, haluatko olla lähellä keskustan pysäkkejä vai El Cantalin suuntaan jatkuvaa rantareittiä.",
        links: [[rinconBeaches, "Rincón de la Victorian rantaopas"], ["https://turismoenrincon.es/paseo-maritimo-virgen-del-carmen-de-rincon-de-la-victoria", "Paseo Virgen del Carmenin opas"]],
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
