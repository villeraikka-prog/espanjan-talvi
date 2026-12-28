import { renderCoastMapSection } from "./coast-map.mjs";

const airportBuses = "https://www.aena.es/es/internacional-region-de-murcia/como-llegar/autobus.html";
const airportTimetables = "https://www.interbusmurcia.es/servicio-aeropuerto-2/";
const cartagenaBusInfo = "https://www.cartagena.es/plantillas/13.asp?idPaginaOriginal=1485&pt_idpag=1482";
const line43 = "https://www.transportesurbanoscartagena.es/linea/43";
const line44Stops = "https://www.transportesurbanoscartagena.es/tiempos-de-espera/linea/44";
const line46Route = "https://www.alsa.es/documents/21643679/36127710/linea-46-san-pedro-cabo-de-palos.pdf";
const line47Route = "https://www.alsa.es/documents/21643679/36127710/linea-47-san-pedro-cartagena-por-los-alcazares.pdf";
const movibus = "https://movibus.carm.es/";
const alcazaresInterbus = "https://www.interbusmurcia.es/mur-055-los-narejos-los-alcazares/";
const beachBus = "https://www.cartagena.es/detalle_noticias.asp?id=88594";
const cartagenaGuide = "/kohteet/cartagena/";
const laMangaGuide = "/kohteet/la-manga-del-mar-menor/";
const alcazaresGuide = "/kohteet/los-alcazares/";
const pinatarGuide = "/kohteet/san-pedro-del-pinatar/";
const mazarronGuide = "/kohteet/puerto-de-mazarron/";
const aguilasGuide = "/kohteet/aguilas/";
const line30Stops = "https://www.transportesurbanoscartagena.es/tiempos-de-espera/linea/30";
const mazarronArrival = "https://visitamazarron.com/page/show/como-llegar";
const mazarronTimetables = "https://visitamazarron.com/page/show/guias-y-horarios-descargas";
const busBam = "https://www.busbam.com/horarios/almeria-cartagena-alicante/";
const busBamStops = "https://www.busbam.com/taquillas/";
const interbusWest = "https://www.interbusmurcia.es/mur-026-aguilas-lorca-mazarron-bolnuevo/";
const aguilasCityBus = "https://www.aguilasmovilidad.com/horarios-y-rutas/";
const aguilasTourism = "https://www.turismoregiondemurcia.es/es/aguilas/";
const alcazaresPromenade = "https://turismo.losalcazares.es/paseo-maritimo/";
const pinatarTransit = "https://www.sanpedrodelpinatar.es/concejalias/transportes/";
const salinasGuide = "https://www.sanpedrodelpinatar.es/concejalias/turismo/lugares-de-interes/centro-de-visitantes-las-salinas/";

const cartagenaBusStation = {
  id: "linja-autoasema",
  name: "Cartagenan linja-autoasema",
  kind: "transfer",
  category: "Lentoasemabussin ja linjan 43 vaihtopaikka",
  coordinates: [-0.97723, 37.60288],
  description: "Interbusin lentoasemavuoro saapuu Avenida Trovero Marínin asemalle. La Mangaan lähdet samalta asemalta linjalla 43. Jätä vaihtoon aikaa ja tarkista lähtölaituri asemalta.",
  links: [[airportTimetables, "Interbusin lentoasemavuorot"], [line43, "Linjan 43 aikataulu"], [cartagenaBusInfo, "Kaupungin asematiedot"]],
};
const caboDePalos = {
  id: "cabo-de-palos",
  name: "Cabo de Palos (Policía Local)",
  kind: "transfer",
  category: "Bussipysäkki ja vaihtopaikka",
  coordinates: [-0.70373, 37.63314],
  description: "Cabo de Palosin kylän pysäkki poliisiaseman luona. Linja 43 tuo Cartagenasta ja linja 44 jatkaa La Mangan Gran Víaa pitkin. Tarkista, sopiiko vaihto täällä vai El Pedruchillossa paremmin omaan vuoroosi.",
  links: [[line43, "Linja 43 Cartagenasta"], [line44Stops, "Linjan 44 pysäkit ja lähtöarviot"]],
};
const pedruchillo = {
  id: "el-pedruchillo",
  name: "El Pedruchillo",
  kind: "transfer",
  category: "Bussipysäkki ja vaihtopaikka",
  coordinates: [-0.74207, 37.70552],
  description: "Cartagenasta tulevan linjan 43 tavallinen päätepysäkki. Linja 44 pysähtyy myös täällä ja jatkaa kohti Tomás Maestrea ja Veneziolaa. Tarkista paluusuunnan pysäkki ennen iltaretkeä.",
  links: [[line43, "Linjan 43 aikataulu"], [line44Stops, "Linjan 44 pysäkit ja lähtöarviot"]],
};
const alcazaresTownHall = {
  id: "ayuntamiento",
  name: "Los Alcázares – Ayuntamiento",
  kind: "transfer",
  category: "Keskustan bussipysäkki",
  coordinates: [-0.85229, 37.73927],
  description: "Avenida de la Libertadin pysäkki kaupungintalon kohdalla. Linja 47 kulkee tästä Cartagenan ja San Pedro del Pinatarin suuntiin. Tarkista kummalta puolelta katua oma vuorosi lähtee.",
  links: [[line47Route, "Linjan 47 reittikaavio (PDF)"], [movibus, "Movibúsin reittihaku"]],
};
const pinatarBusStation = {
  id: "linja-autoasema",
  name: "San Pedro del Pinatarin linja-autoasema",
  kind: "transfer",
  category: "Bussiasema",
  coordinates: [-0.78733, 37.83718],
  description: "Keskustan linja-autoasema. Linja 47 yhdistää aseman Lo Pagániin, Los Alcázaresiin ja Cartagenaan. Cabo de Palosiin tarkista linjan 46 vuoro.",
  links: [[line47Route, "Linjan 47 reittikaavio (PDF)"], [line46Route, "Linjan 46 reittikaavio (PDF)"], [pinatarTransit, "Kunnan liikenneohjeet"]],
};

const mazarronBusStation = {
  id: "linja-autoasema",
  name: "Puerto de Mazarrónin linja-autoasema",
  kind: "transfer",
  category: "Keskustan linja-autoasema",
  coordinates: [-1.26256, 37.56701],
  description: "Vía Axialin asema on Calle Sierra del Algarrobolla kauppahallin vieressä. Cartagenaan voit tarkistaa linjan 30 tai Bus BAMin vuoron. Águilasiin tarkista Bus BAM ja Murcian kaupunkiin Interbus.",
  links: [[mazarronArrival, "Aseman osoite kunnan saapumisoppaassa"], [busBam, "Bus BAMin rannikkoreitti"], [interbusWest, "Interbusin MUR 026:n aikataulut"], [mazarronTimetables, "Kunnan kokoamat bussiaikataulut"]],
};
const aguilasBusStation = {
  id: "linja-autoasema",
  name: "Águilasin linja-autoasema",
  kind: "transfer",
  category: "Linja-autoasema rautatieaseman vieressä",
  coordinates: [-1.57248, 37.40935],
  description: "Paseo de la Estaciónin asemalta lähtee Bus BAMin vuoroja Puerto de Mazarrónin ja Cartagenan suuntaan. Lorcaan ja Murcian kaupunkiin tarkista Interbus. Jos matkustat Renfen korvaavalla bussilla, tarkista sen lähtöpaikka erikseen.",
  links: [[busBamStops, "Bus BAMin lähtöpisteet"], [busBam, "Bus BAMin rannikkoreitti"], [interbusWest, "Interbusin MUR 026:n aikataulut"], ["https://www.renfe.com/es/es/cercanias/cercanias-murcia-alicante", "Renfen C2-linjan liikennetiedot"]],
};

// Extents match the IGNBaseTodo WMS exports in EPSG:4326, with longitude first.
const views = [
  {
    id: "yleiskuva", label: "Yleiskuva", image: "overview", title: "Murcian lentoasema ja rannikon vaihtopaikat",
    bounds: [-1.655, 37.360, -0.650, 37.895], dimensions: [1440, 960],
    alt: "Águilas ja Puerto de Mazarrón ovat rannikon länsiosassa, Cartagena niiden itäpuolella. Mar Menor ja La Manga sijaitsevat kauempana idässä.",
    intro: "Tarkista Interbusin lentoasemavuoro Cartagenaan. Cartagenasta pääset La Mangaan linjalla 43 ja Los Alcázaresiin sekä San Pedro del Pinatariin linjalla 47. Länteen Puerto de Mazarróniin ja Águilasiin tarkista Bus BAMin rannikkovuoro.",
    places: [
      {
        id: "lentoasema",
        name: "Murcian alueen lentoasema (RMU)",
        kind: "airport",
        coordinates: [-1.13133, 37.80448],
        description: "Interbus liikennöi lentoaseman ja Cartagenan linja-autoaseman välillä. Tarkista meno- ja paluuvuoron sopivuus lentoaikoihin, sillä vuoroja ei ole kaikille lennoille.",
        links: [[airportTimetables, "Interbusin lentoasemavuorot"], [airportBuses, "Aenan ohje lentoasemabusseihin"]],
      },
      { ...cartagenaBusStation, offset: [0, 0], links: [["#kartta-cartagena", "Cartagenan lähikartta"], ...cartagenaBusStation.links] },
      { ...caboDePalos, offset: [-5, 19], links: [["#kartta-la-manga-del-mar-menor-cabo-de-palos", "Cabo de Palos La Mangan kartalla"], ...caboDePalos.links] },
      { ...pedruchillo, offset: [2, 7], links: [["#kartta-la-manga-del-mar-menor", "La Mangan lähikartta"], ...pedruchillo.links] },
      { ...alcazaresTownHall, id: "los-alcazares", offset: [-9, -3], links: [["#kartta-los-alcazares", "Los Alcázaresin lähikartta"], ...alcazaresTownHall.links] },
      { ...pinatarBusStation, id: "san-pedro-del-pinatar", offset: [10, 1], links: [["#kartta-san-pedro-del-pinatar", "San Pedro del Pinatarin lähikartta"], ...pinatarBusStation.links] },
      { ...mazarronBusStation, id: "puerto-de-mazarron", links: [["#kartta-puerto-de-mazarron", "Puerto de Mazarrónin lähikartta"], ...mazarronBusStation.links] },
      { ...aguilasBusStation, id: "aguilas", offset: [4, -4], links: [["#kartta-aguilas", "Águilasin lähikartta"], ...aguilasBusStation.links] },
    ],
  },
  {
    id: "cartagena", label: "Cartagena", image: "cartagena", title: "Cartagenan asemat, vanhakaupunki ja Cala Cortina",
    bounds: [-1.008, 37.568, -0.952, 37.616], dimensions: [1200, 1000],
    alt: "Cartagenan asemat ovat vanhankaupungin itäpuolella. Cala Cortina on sataman itäpuolella, lähempänä satamalahden suuta.",
    intro: "Valitse Plaza de San Franciscon ympäristö keskustan arkeen tai Calle Mayorin satamanpuoleinen pää rantakävelyihin. Cala Cortinaan pääsee satamasta kävellen. Tarkista kesällä myös linja 12.",
    places: [
      { ...cartagenaBusStation, offset: [5, 16], links: [...cartagenaBusStation.links, [cartagenaGuide, "Cartagenan kohdeopas"]] },
      {
        id: "rautatieasema",
        name: "Cartagenan rautatieasema",
        kind: "transfer",
        category: "Rautatieasema",
        coordinates: [-0.97497, 37.60503],
        offset: [18, -14],
        description: "Juna-asema Plaza de Méxicolla. Tarkista junavuorot matkapäivälle. Jos jatkat La Mangaan bussilla 43, kävele Avenida Trovero Marínin linja-autoasemalle.",
        links: [["https://turismo.cartagena.es/como_llegar.asp", "Cartagenan kaupungin saapumisopas"], ["#kartta-cartagena-linja-autoasema", "Linja-autoasema kartalla"]],
      },
      {
        id: "plaza-de-san-francisco",
        name: "Vanhakaupunki ja Plaza de San Francisco",
        kind: "stay",
        coordinates: [-0.98417, 37.60203],
        offset: [-8, -16],
        description: "Hyvä lähtökohta, kun haluat kauppoihin, museoihin ja syömään kävellen. Jos suunnittelet päiväretkiä bussilla, katso kävelyreitti majapaikasta linja-autoasemalle.",
        links: [[cartagenaGuide + "#alue-1", "Yöpyminen Plaza de San Franciscon lähellä"], ["https://turismo.cartagena.es/alojamiento.asp?tipo=4", "Kaupungin majoitusopas"]],
      },
      {
        id: "satamakorttelit",
        name: "Calle Mayorin eteläpää ja satamaranta",
        kind: "stay",
        coordinates: [-0.98561, 37.59905],
        offset: [-8, 14],
        description: "Etsi majoitusta Calle Mayorin ja Plaza del Ayuntamienton ympäristöstä, jos haluat kävellä suoraan satamapromenadille. Täältä voit jatkaa rannikkoa pitkin kohti Cala Cortinaa.",
        links: [[cartagenaGuide + "#cartagena-paivassa", "Satamasta kävellen 2–6 tunnissa ja paluu laivalle"], ["https://turismo.cartagena.es/senderos.asp", "Kaupungin kävelyreitit ja Sendero Azul"]],
      },
      {
        id: "cala-cortina",
        name: "Cala Cortina",
        kind: "beach",
        coordinates: [-0.97707, 37.58144],
        description: "Cartagenan sataman itäpuolen uimaranta. Kävellen seuraa satamasta Sendero Azulia. Kesällä tarkista kaupungin rantabussi 12 ja sen lähtöpysäkki. Vuonna 2026 linja pysähtyi muun muassa Puertas de San Josélla.",
        links: [["https://turismo.cartagena.es/detalle_playas.asp?id=21", "Cala Cortinan rantaopas ja kävely-yhteys"], [beachBus, "Kaupungin tiedote kesän 2026 rantabussista"]],
      },
    ],
  },
  {
    id: "la-manga-del-mar-menor", label: "La Manga", image: "la-manga", title: "La Mangan bussit, majoitusalueet ja rannat",
    bounds: [-0.807, 37.611, -0.661, 37.794], dimensions: [950, 1500],
    alt: "La Manga erottaa Mar Menorin laguunin lännessä Välimerestä idässä. Cabo de Palos ja Entremares ovat etelässä, Tomás Maestre ja Veneziola pohjoisessa.",
    intro: "Etelässä Entremares on lähellä Cabo de Palosia. Plaza Bohemian kohdalla voit verrata rantoja molemmin puolin niemimaata. Tomás Maestren suunnalle ja Veneziolaan suunnittele jatko linjalla 44.",
    places: [
      { ...caboDePalos, offset: [22, 16] },
      {
        id: "entremares",
        name: "Entremares ja La Mangan eteläpää",
        kind: "stay",
        category: "Majoitusalue ja bussipysäkki",
        coordinates: [-0.71395, 37.64265],
        offset: [-21, 6],
        description: "Katso osoitteita Hotel Entremares -pysäkin tuntumasta, jos haluat asua lähellä niemimaan alkua ja Välimeren rantaa. Linjat 43 ja 44 pysähtyvät täällä. Tarkista kävelyreitti kaupalle ja paluusuunnan pysäkille.",
        links: [[laMangaGuide, "La Mangan kohdeopas"], [line44Stops, "Hotel Entremares ja muut linjan 44 pysäkit"]],
      },
      {
        id: "plaza-bohemia",
        name: "Plaza Bohemia",
        kind: "stay",
        category: "Majoitusalue ja bussipysäkki",
        coordinates: [-0.72478, 37.66339],
        offset: [-11, -12],
        description: "Katso majoitusta Plaza Bohemian ja Gran Vían ympäristöstä, jos haluat lähelle Galúan rantaa ja bussille kävellen. Pysäkki löytyy sekä linjan 43 että 44 reitiltä.",
        links: [[laMangaGuide + "#lm-plaza-bohemia", "Kävelyreitit aukion molemmille rannoille"], [line43, "Linjan 43 aikataulu"], [line44Stops, "Plaza Bohemian pysäkki linjalla 44"]],
      },
      {
        id: "playa-galua",
        name: "Playa Galúa",
        kind: "beach",
        category: "Välimeren ranta",
        coordinates: [-0.72202, 37.66171],
        offset: [28, 15],
        description: "Hiekkaranta niemimaan Välimeren puolella Plaza Bohemian tuntumassa. Jos varaat majoituksen Mar Menorin puolelta, tarkista reitti Gran Vían yli ennen varausta.",
        links: [["https://www.turismoregiondemurcia.es/es/playa/playa-galua-591/", "Galúan virallinen rantaopas"]],
      },
      {
        id: "cala-del-pino",
        name: "Cala del Pino",
        kind: "beach",
        category: "Mar Menorin ranta",
        coordinates: [-0.73262, 37.66687],
        offset: [-37, 22],
        description: "Pieni uimaranta Mar Menorin puolella Monte Blancon kohdalla. Tarkista kävelyreitti majoituksesta rannalle, etenkin jos kuljet lastenrattailla tai tarvitset loivan kulkureitin.",
        links: [["https://www.turismoregiondemurcia.es/es/playa/cala-del-pino-577/", "Cala del Pinon virallinen rantaopas"]],
      },
      { ...pedruchillo, offset: [-13, 0] },
      {
        id: "puerto-tomas-maestre",
        name: "Puerto Tomás Maestre",
        kind: "stay",
        coordinates: [-0.74221, 37.74552],
        offset: [20, -9],
        description: "Pohjoisempi tukikohta Mar Menorin puolella. Valitse osoite sataman tai Gran Vían bussipysäkin tuntumasta sen mukaan, liikutko useammin jalan vai bussilla. Tarkista palvelujen aukiolo omalle matkakuukaudelle.",
        links: [["https://www.turismoregiondemurcia.es/es/puerto_deportivo/puerto-deportivo-tomas-maestre-1285/", "Tomás Maestren satamaopas"], [line44Stops, "Puerto Tomás Maestren pysäkki linjalla 44"], [laMangaGuide + "#lm-puerto-tomas-maestre", "Satamasta Mistralin rannalle"]],
      },
      {
        id: "playa-mistral",
        name: "Playa Mistral",
        kind: "beach",
        category: "Mar Menorin ranta",
        coordinates: [-0.73924, 37.73653],
        offset: [-22, 2],
        description: "Mar Menorin ranta Tomás Maestren eteläpuolella. Alueen matkailutoimisto ohjaa rannalle linjalla 44. Tarkista päivän vuoro ja kävelyosuus omalta pysäkiltäsi.",
        links: [["https://www.turismoregiondemurcia.es/es/playa/playa%20mistral-696/", "Playa Mistralin rantaopas ja kulkuyhteydet"], [line44Stops, "Linjan 44 pysäkit"]],
      },
      {
        id: "veneziola",
        name: "Veneziola",
        kind: "transfer",
        category: "Bussipysäkki pohjoispäässä",
        coordinates: [-0.74677, 37.77229],
        description: "Linjan 44 pohjoispää. Jos harkitset majoitusta täältä, tarkista paluuvuoro ja kävelymatka pysäkille ennen varausta. Osa vuoroista voi päättyä jo Tomás Maestren kohdalle.",
        links: [[line44Stops, "Veneziola ja linjan 44 reittivaihtoehdot"]],
      },
    ],
  },
  {
    id: "los-alcazares", label: "Los Alcázares", image: "los-alcazares", title: "Los Alcázaresin pysäkit, majoitusalueet ja rannat",
    bounds: [-0.875, 37.724, -0.820, 37.779], dimensions: [1100, 1400],
    alt: "Los Alcázaresin keskusta ja Manzanares ovat etelässä, Los Narejos pohjoisessa. Mar Menor on rantakadun itäpuolella.",
    intro: "Valitse La Encarnaciónin korttelit, jos haluat vanhan keskustan ja rantakadun lähelle. Los Narejosissa vertaile Avenida Río Nalónin, rannan ja oman pysäkin välistä kävelyä.",
    places: [
      { ...alcazaresTownHall, offset: [-25, 3], links: [...alcazaresTownHall.links, [alcazaresGuide, "Los Alcázaresin kohdeopas"]] },
      {
        id: "narejos-avenida-cartagena",
        name: "Narejos – Avenida de Cartagena",
        kind: "transfer",
        category: "Los Narejosin bussipysäkki",
        coordinates: [-0.84446, 37.76400],
        offset: [-18, -6],
        description: "Linjat 46 ja 47 pysähtyvät täällä Los Narejosin pohjoisosassa. Katso kävelymatka pysäkiltä majapaikkaasi. Jos jatkat Murciaan, tarkista erikseen Interbusin linjan MUR 055 reitti ja lähtöpaikka.",
        links: [[line47Route, "Linjan 47 reittikaavio (PDF)"], [line46Route, "Linjan 46 reittikaavio (PDF)"], [alcazaresInterbus, "Interbusin MUR 055:n aikataulut"]],
      },
      {
        id: "la-encarnacion",
        name: "Vanha keskusta ja La Encarnación",
        kind: "stay",
        coordinates: [-0.84876, 37.73894],
        offset: [21, 15],
        description: "Katso majoitusta vanhan kylpylän ja Avenida Trece de Octubren väliltä, jos haluat kulkea keskustan palveluihin ja Manzanaresin rantaan jalan.",
        links: [[alcazaresGuide + "#alue-1", "Keskustan kävelyreitit"], [alcazaresPromenade, "Kunnan kuvaus rantapromenadista"]],
      },
      {
        id: "rio-nalon",
        name: "Los Narejos ja Avenida Río Nalón",
        kind: "stay",
        coordinates: [-0.84434, 37.75451],
        offset: [-16, -5],
        description: "Río Nalónin ja Avenida de la Libertadin ympäristössä on ravintoloita ja kauppoja. Valitse osoite, josta pääset sekä näihin palveluihin että Los Narejosin rannalle. Varmista aukiolo omalle matkakuukaudelle.",
        links: [[alcazaresGuide + "#alue-3", "Río Nalónilta rannalle ja kauppaan"], ["https://comercio.losalcazares.es/", "Kunnan kauppa- ja ravintolahakemisto"]],
      },
      {
        id: "playa-manzanares",
        name: "Playa Manzanares",
        kind: "beach",
        category: "Mar Menorin ranta",
        coordinates: [-0.84897, 37.74159],
        offset: [20, -17],
        description: "Vanhankaupungin ranta La Encarnaciónin ja Plaza de la Pescaderían kohdalla. Rantapromenadi jatkuu pohjoiseen kohti El Espejoa ja Los Narejosia.",
        links: [["https://turismo.losalcazares.es/puntos-de-interes/playa-manzanares/", "Manzanaresin rantaopas"], [alcazaresPromenade, "Rantapromenadi ja sen rannat"]],
      },
      {
        id: "playa-los-narejos",
        name: "Playa de Los Narejos",
        kind: "beach",
        category: "Mar Menorin ranta",
        coordinates: [-0.83484, 37.75432],
        offset: [13, 8],
        description: "Los Narejosin pitkä ranta Mar Menorilla. Jos yövyt lähempänä Río Nalónin ravintolakortteleita, tarkista kävelyreitti rannalle ja paluu lähimmältä bussipysäkiltä.",
        links: [["https://turismo.losalcazares.es/puntos-de-interes/playa-de-los-narejos/", "Los Narejosin rantaopas"]],
      },
    ],
  },
  {
    id: "san-pedro-del-pinatar", label: "San Pedro del Pinatar", image: "san-pedro-del-pinatar", title: "San Pedro del Pinatarin bussit, majoitusalueet ja rannat",
    bounds: [-0.808, 37.800, -0.742, 37.856], dimensions: [1200, 1300],
    alt: "San Pedro del Pinatarin keskusta ja linja-autoasema ovat luoteessa, Lo Pagán Mar Menorin rannalla lounaassa ja Torre Derribada Välimeren puolella idässä.",
    intro: "Yövy keskustassa, jos asioit usein kaupoissa tai liikut linja-autoasemalta. Lo Pagánin satamakorttelit sopivat rantapäiviin kävellen. Välimeren puolelle tarvitset erillisen reittisuunnitelman.",
    places: [
      { ...pinatarBusStation, offset: [9, -17], links: [...pinatarBusStation.links, [pinatarGuide, "San Pedro del Pinatarin kohdeopas"]] },
      {
        id: "lo-pagan-feria",
        name: "Lo Pagán – Feria",
        kind: "transfer",
        category: "Ranta-alueen bussipysäkki",
        coordinates: [-0.78597, 37.81710],
        offset: [-20, -20],
        description: "Linjojen 46 ja 47 pysäkki Lo Pagánin sataman tuntumassa. Valitse se, jos majapaikkasi on Villananitosin tai Explanadan suunnalla. La Puntican eteläpäässä tarkista myös Hotel Neptunon pysäkki.",
        links: [[line47Route, "Linjan 47 reittikaavio (PDF)"], [movibus, "Movibúsin reittihaku"]],
      },
      {
        id: "plaza-constitucion",
        name: "Keskusta ja Plaza de la Constitución",
        kind: "stay",
        coordinates: [-0.79127, 37.83490],
        offset: [-18, 13],
        description: "Katso majoitusta aukion ja linja-autoaseman välistä, jos haluat kävellä keskustan palveluihin ja tehdä päiväretkiä bussilla. Tarkista Lo Pagánin bussivuorot erikseen, jos käyt usein rannalla.",
        links: [[pinatarGuide + "#alue-1", "Keskustasta rannalle ja asemalle"], [pinatarTransit, "Kunnan liikenneohjeet"]],
      },
      {
        id: "lo-pagan-satama",
        name: "Lo Pagánin satamakorttelit",
        kind: "stay",
        coordinates: [-0.78547, 37.81563],
        offset: [20, 4],
        description: "Explanada de Lo Pagánin tuntumasta voit kävellä satamaan sekä Villananitosin ja La Puntican rannoille. Katso majoitusta rantakadun ja Feria-pysäkin välistä, jos teet myös bussiretkiä.",
        links: [[pinatarGuide + "#alue-2", "Lo Pagánin kävelyreitit"], ["https://www.sanpedrodelpinatar.es/concejalias/turismo/puertos/club-nautico-lo-pagan/", "Lo Pagánin sataman sijainti"]],
      },
      {
        id: "playa-villananitos",
        name: "Playa de Villananitos",
        kind: "beach",
        category: "Mar Menorin ranta",
        coordinates: [-0.78412, 37.81898],
        offset: [20, -14],
        description: "Ranta Lo Pagánin sataman pohjoispuolella. Rantakatu jatkuu Molino de Quintínin myllylle, josta alkaa La Motan kävelyreitti.",
        links: [["https://www.sanpedrodelpinatar.es/concejalias/turismo/playas/playa-de-villananitos/", "Villananitosin rantaopas"]],
      },
      {
        id: "playa-la-puntica",
        name: "Playa de La Puntica",
        kind: "beach",
        category: "Mar Menorin ranta",
        coordinates: [-0.78671, 37.81432],
        offset: [-16, 19],
        description: "Lo Pagánin eteläinen ranta Santiago de la Riberan suuntaan. Rantaa reunustaa käveltävä rantakatu. Tarkista, kumpi on majapaikalta lähempänä, Feria vai Hotel Neptuno.",
        links: [["https://www.sanpedrodelpinatar.es/concejalias/turismo/playas/playa-de-la-puntica/", "La Puntican rantaopas"]],
      },
      {
        id: "las-salinas",
        name: "Centro de Visitantes Las Salinas",
        kind: "outdoors",
        category: "Luontokeskus",
        coordinates: [-0.77839, 37.83462],
        offset: [18, 10],
        description: "Luontokeskus flamingoveistosten liikenneympyrän tuntumassa. Kunnan reittioppaasta voit valita kävelyn suola-altaille. Tarkista reitti luontokeskukselle omasta majoituksesta.",
        links: [[salinasGuide, "Luontokeskus Las Salinas"], ["https://www.sanpedrodelpinatar.es/concejalias/turismo/lugares-de-interes/", "Kunnan luontokohteet ja reitit"]],
      },
      {
        id: "torre-derribada",
        name: "Playa de Torre Derribada",
        kind: "beach",
        category: "Välimeren ranta",
        coordinates: [-0.75875, 37.82713],
        description: "Ranta Salinasin luonnonpuiston Välimeren puolella. Kunnan mukaan rannalle pääsee kävellen myös El Mojónin rannalta. Tarkista pääsy lähtöpaikasta ja koko paluureitti ennen retkeä.",
        links: [["https://www.sanpedrodelpinatar.es/concejalias/turismo/playas/playa-de-torre-derribada/", "Torre Derribadan rantaopas"]],
      },
    ],
  },
  {
    id: "puerto-de-mazarron", label: "Puerto de Mazarrón", image: "puerto-de-mazarron", title: "Puerto de Mazarrónin pysäkit, majoitusalueet ja rannat",
    bounds: [-1.306, 37.539, -1.235, 37.588], dimensions: [1200, 1040],
    alt: "Puerto de Mazarrónin linja-autoasema on satamakorttelien luoteispuolella. El Rihuete on idässä, Bahía ja Playa Grande lännessä.",
    intro: "Aloita sataman ja kauppahallin välisistä kortteleista, jos haluat rannalle, kauppoihin ja bussille kävellen. Bahían suunnalla voit asua lähempänä rantaa. Tarkista silloin kävelyreitti kauppaan ja lähimmälle pysäkille.",
    places: [
      { ...mazarronBusStation, offset: [-19, -19], links: [...mazarronBusStation.links, [mazarronGuide, "Puerto de Mazarrónin kohdeopas"]] },
      {
        id: "los-colegios",
        name: "Los Colegios",
        kind: "transfer",
        category: "Linjan 30 bussipysäkki",
        coordinates: [-1.25289, 37.57268],
        offset: [-5, -18],
        description: "Pysäkki El Rihueten rannan pohjoispuolella. Jos majoitus on Puerto de Mazarrónin itäpäässä, vertaa kävelyä tälle pysäkille ja linja-autoasemalle. Hae oikea ajosuunta operaattorin pysäkkilistasta.",
        links: [[line30Stops, "Los Colegios ja muut linjan 30 pysäkit"]],
      },
      {
        id: "playa-grande-pysakki",
        name: "Playa Grande (pysäkki)",
        kind: "transfer",
        category: "Länsipuolen bussipysäkki",
        coordinates: [-1.28977, 37.56330],
        description: "Pysäkki keskustan länsipuolella Bolnuevon suunnalla. Kaikki linjan 30 vuorot eivät jatka linja-autoasemalta Playa Grandeen. Tarkista, että valitsemasi lähtö palvelee tätä pysäkkiä.",
        links: [[line30Stops, "Playa Grande ja linjan 30 reittivaihtoehdot"], [mazarronTimetables, "Kunnan kokoamat bussiaikataulut"]],
      },
      {
        id: "satamakorttelit",
        name: "Sataman ja kauppahallin korttelit",
        kind: "stay",
        coordinates: [-1.25975, 37.56559],
        offset: [3, 29],
        description: "Etsi majoitusta kauppahallin (Plaza de Abastos) ja sataman väliltä. Täältä voit hoitaa ruokaostokset, käydä keskustan rannalla ja nousta kaukoliikenteen bussiin ilman erillistä kyytiä.",
        links: [[mazarronGuide, "Puerto de Mazarrónin kohdeopas"], [mazarronArrival, "Kunnan kartta ja aseman sijainti"]],
      },
      {
        id: "bahia-la-isla",
        name: "Bahía ja La Isla",
        kind: "stay",
        coordinates: [-1.27092, 37.55991],
        offset: [-1, -12],
        description: "Etsi osoitteita Bahían ja La Islan rantojen väliltä, jos ranta on tärkeämpi kuin lyhyt kävely linja-autoasemalle. Katso ennen varausta, missä lähin omaan arkeen sopiva ruokakauppa on.",
        links: [[mazarronGuide, "Puerto de Mazarrónin kohdeopas"], ["https://visitamazarron.com/beaches/3", "Bahían rannan sijainti"]],
      },
      {
        id: "playa-del-puerto",
        name: "Playa del Puerto",
        kind: "beach",
        coordinates: [-1.25766, 37.56594],
        offset: [36, 19],
        description: "Keskustan hiekkaranta sataman itäpuolella. Rantakadulta pääset kävellen kohti El Rihuetea, joten molempiin rantoihin voi tutustua yhdellä kävelyllä.",
        links: [["https://visitamazarron.com/beaches/6", "Playa del Puerton virallinen rantaopas"]],
      },
      {
        id: "el-rihuete",
        name: "Playa del Rihuete",
        kind: "beach",
        coordinates: [-1.25410, 37.57020],
        offset: [43, -1],
        description: "Ranta Playa del Puerton itäpuolella saman rantakadun varrella. Jos palaat linjalla 30, katso jalankulkureitti rannalta Los Colegiosin pysäkille.",
        links: [["https://visitamazarron.com/beaches/1", "El Rihueten virallinen rantaopas"], ["#kartta-puerto-de-mazarron-los-colegios", "Los Colegiosin pysäkki kartalla"]],
      },
      {
        id: "playa-bahia",
        name: "Playa de Bahía",
        kind: "beach",
        coordinates: [-1.27489, 37.55826],
        offset: [-4, 16],
        description: "Hiekkaranta keskustan lounaispuolella. Keskustasta kävellessä voit yhdistää käyntiin La Islan rannan. Bussilla palatessa tarkista pysäkki ja vuoro ennen lähtöä.",
        links: [["https://visitamazarron.com/beaches/3", "Bahían virallinen rantaopas"]],
      },
    ],
  },
  {
    id: "aguilas", label: "Águilas", image: "aguilas", title: "Águilasin pysäkit, majoitusalueet ja rannat",
    bounds: [-1.610, 37.385, -1.535, 37.432], dimensions: [1200, 950],
    alt: "Águilasin vanha keskusta on Ponienten ja Levanten lahtien välissä. La Colonia ja Poniente ovat lännessä, linja-autoasema, Las Delicias ja El Hornillo idässä.",
    intro: "Águilasissa voit majoittua vanhan keskustan palvelujen tuntumaan tai Levanten rannalle lähemmäs linja-autoasemaa. Kaupunkibussilla pääset myös keskustan ulkopuolelle. Tarkista meno ja paluu omalle viikonpäivällesi.",
    places: [
      { ...aguilasBusStation, offset: [-4, -32], links: [...aguilasBusStation.links, [aguilasGuide, "Águilasin kohdeopas"]] },
      {
        id: "paseo-de-parra-pysakki",
        name: "Paseo de Parra (Mapfre)",
        kind: "transfer",
        category: "Kaupunkibussipysäkki",
        coordinates: [-1.57761, 37.40644],
        offset: [11, 2],
        description: "Levanten rantakadun pysäkki Paseo de Parran alkupäässä. Liikennöitsijän reitillä L on tästä yhteyksiä Calabardinan ja Calarreonan suuntiin. Tarkista viikonpäivä, ajosuunta ja paluuvuoro.",
        links: [[aguilasCityBus, "Águilas Movilidadin kaupunkibussit"]],
      },
      {
        id: "plaza-de-espana",
        name: "Vanhakaupunki ja Plaza de España",
        kind: "stay",
        coordinates: [-1.58249, 37.40452],
        offset: [-10, -30],
        description: "Valitse Plaza de Españan ja Conde de Arandan korttelit, jos haluat asioida keskustassa jalan. Voit kävellä kauppahalliin Calle Isabel la Católicalle tai jatkaa La Colonian rannalle.",
        links: [[aguilasGuide, "Águilasin kohdeopas"], ["https://www.turismoregiondemurcia.es/es/ruta/aguilas-ciudad-ilustrada-2481/", "Vanhankaupungin virallinen kävelyreitti"], ["https://www.turismoregiondemurcia.es/es/mercados_de_abastos/", "Kauppahallin osoite alueen hakemistossa"]],
      },
      {
        id: "levante-las-delicias",
        name: "Levanten rantakorttelit ja Las Delicias",
        kind: "stay",
        coordinates: [-1.56689, 37.40931],
        offset: [16, -32],
        description: "Katso majoitusta linja-autoaseman ja Las Deliciasin välisistä kortteleista, jos haluat kulkea rannalle ja aluebusseille jalan. Vanhankaupungin ravintoloihin voit kävellä Levanten rantakatua pitkin.",
        links: [[aguilasGuide, "Águilasin kohdeopas"], [aguilasTourism, "Murcian alueen Águilas-opas"]],
      },
      {
        id: "la-colonia",
        name: "Playa de la Colonia",
        kind: "beach",
        coordinates: [-1.58526, 37.40305],
        offset: [1, 16],
        description: "Keskustan hiekkaranta Ponienten lahden itäpäässä. Plaza de Españan suunnalta voit kävellä rannalle kaupunkikorttelien läpi ja jatkaa rantakatua länteen.",
        links: [["https://www.turismoregiondemurcia.es/es/playa/playa-de-la-colonia-612/", "La Colonian virallinen rantaopas"]],
      },
      {
        id: "poniente",
        name: "Playa de Poniente",
        kind: "beach",
        coordinates: [-1.59379, 37.40025],
        offset: [-10, 4],
        description: "Ponienten lahden ranta La Coloniasta länteen. Voit yhdistää molemmat rannat samaan kävelyyn. Jos majoitut lähempänä Ponienten länsipäätä, katso kävelyreitti erikseen keskustaan ja linja-autoasemalle.",
        links: [["https://www.turismoregiondemurcia.es/es/playa/playa-de-las-delicias-596/", "Ponienten virallinen rantaopas"]],
      },
      {
        id: "las-delicias",
        name: "Playa de las Delicias",
        kind: "beach",
        coordinates: [-1.56766, 37.40716],
        offset: [16, 22],
        description: "Levanten lahden hiekkaranta venesataman itäpuolella. Rantakatu yhdistää sen keskustan suuntaan. Linja-autoasema on rannan länsipäästä sisämaahan päin.",
        links: [["https://www.turismoregiondemurcia.es/es/playa/playa-las-delicias-660/", "Las Deliciasin virallinen rantaopas"]],
      },
      {
        id: "el-hornillo",
        name: "Playa del Hornillo",
        kind: "beach",
        coordinates: [-1.56047, 37.41093],
        offset: [34, 1],
        description: "Poukama Las Deliciasin itäpuolella. Jos jatkat rannalle jalkaisin Levantelta, katso etukäteen myös nousut ja varsinainen sisäänkäynti. Alueen matkailuopas esittelee lisäksi Hornillon kävelyreitin.",
        links: [["https://www.turismoregiondemurcia.es/es/playa/-playa-de-el-hornillo-614/", "El Hornillon virallinen rantaopas"], [aguilasTourism, "Hornillon kävelyreitti Águilas-oppaassa"]],
      },
    ],
  },
];

export function alcazaresLocator(){
  const view=views.find(v=>v.id==="los-alcazares");
  const [west,south,east,north]=view.bounds;
  const points=[
    ["playa-manzanares","Manzanares","Vanhan keskustan ranta. La Encarnaciónin kortteleista kävelet rantakadulle ja kaupungintalon pysäkille."],
    ["playa-los-narejos","Los Narejos","Pohjoisempi ranta. Katso majoitusta rannan ja Avenida de la Libertadin väliltä, jos haluat uimaan kävellen."],
    ["rio-nalon","Río Nalón","Ravintolakadulta pääset Los Narejosin rannalle. Kysy ennen varausta, avautuuko makuuhuone kadulle."]
  ];
  const pins=points.map(([key,label],i)=>{
    const [lon,lat]=view.places.find(p=>p.id===key).coordinates;
    const pos=(n)=>n.toFixed(2)+"%";
    return `<a href="#alue-${i+1}" aria-label="${i+1}. ${label}" style="left:${pos(100*(lon-west)/(east-west))};top:${pos(100*(north-lat)/(north-south))}">${i+1}</a>`;
  }).join("");
  return `<section class="lagoon-guide" id="rannat-kartalla" aria-labelledby="lagoon-title">
    <div><h2 id="lagoon-title">Los Alcázaresin rannat ja palvelut kartalla</h2>
    <p>Ayuntamiento-pysäkiltä on noin 500 metriä Manzanaresin rantaan. Siitä voit kävellä rantakatua Las Palmerasin kautta Los Narejosin rannalle. Kävelymatka rannalta toiselle on noin 2,1 km.</p>
    <p>Valitse kartalta tai luettelosta lähtöpaikka, niin löydät reitit rannalle, kauppaan ja bussille. <a href="/kohteet/la-manga-del-mar-menor/#ranta-los-alcazares">Katso myös kävelyaika pysäkiltä rantaan.</a></p>
    <ol>${points.map(([,label,note],i)=>`<li><a href="#alue-${i+1}">${label}</a> ${note}</li>`).join("")}</ol>
    <p><a href="/artikkelit/costa-calida-ilman-autoa/#kartta-los-alcazares">Katso pysäkit ja bussiyhteydet</a> · <a href="#vesi-manzanares">Manzanaresin uimavesi</a></p></div>
    <figure><div><img src="/assets/costa-calida-map-los-alcazares.webp" alt="${view.alt}" loading="lazy" decoding="async" width="1100" height="1400">${pins}</div>
    <figcaption>Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja merkit Espanjaopas.</figcaption></figure>
  </section>`;
}
export const westViews = views.filter(view => ["aguilas","puerto-de-mazarron"].includes(view.id));
export const laMangaView = views.find(view => view.id === "la-manga-del-mar-menor");

export function renderCostaCalidaMapSection() {
  return renderCoastMapSection({
    views,
    assetPrefix: "costa-calida-map",
    heading: "Costa Cálida ilman autoa kartalla",
    comparisonHeading: "Vertaa kaupunki- ja rantatukikohtaa",
    comparisonLinks: [
      ["/?kohteet=cartagena,la-manga-del-mar-menor#comparison-results", "Vertaa Cartagenaa ja La Mangaa"],
      ["/?kohteet=los-alcazares,san-pedro-del-pinatar#comparison-results", "Vertaa Los Alcázaresia ja San Pedro del Pinataria"],
      ["/?kohteet=puerto-de-mazarron,aguilas#comparison-results", "Vertaa Puerto de Mazarrónia ja Águilasia"],
    ],
  });
}
