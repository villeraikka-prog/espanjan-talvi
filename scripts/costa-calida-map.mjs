import { renderCoastMapSection } from "./coast-map.mjs";

const airportBuses = "https://www.aena.es/es/internacional-region-de-murcia/como-llegar/autobus.html";
const airportTimetables = "https://www.interbusmurcia.es/servicio-aeropuerto-2/";
const cartagenaBusInfo = "https://www.cartagena.es/plantillas/13.asp?idPaginaOriginal=1485&pt_idpag=1482";
const line43 = "https://www.transportesurbanoscartagena.es/linea/43";
const line44Stops = "https://www.transportesurbanoscartagena.es/tiempos-de-espera/linea/44";
const beachBus = "https://www.cartagena.es/detalle_noticias.asp?id=88594";
const cartagenaGuide = "/kohteet/cartagena/";
const laMangaGuide = "/kohteet/la-manga-del-mar-menor/";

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

// Extents match the IGNBaseTodo WMS exports in EPSG:4326, with longitude first.
const views = [
  {
    id: "yleiskuva", label: "Yleiskuva", image: "overview", title: "Murcian lentoasema ja rannikon vaihtopaikat",
    bounds: [-1.185, 37.545, -0.665, 37.850], dimensions: [1200, 900],
    alt: "Murcian lentoasema on luoteessa, Cartagenan linja-autoasema lounaassa ja Cabo de Palos La Mangan eteläpäässä idässä.",
    intro: "Katso Interbusin vuoro Murcian lentoasemalta Cartagenaan. La Mangaan jatkat Cartagenasta linjalla 43. Jos majapaikkasi on El Pedruchillosta pohjoiseen, suunnittele myös jatko linjalla 44.",
    places: [
      {
        id: "lentoasema",
        name: "Murcian alueen lentoasema (RMU)",
        kind: "airport",
        coordinates: [-1.13133, 37.80448],
        description: "Interbus liikennöi lentoaseman ja Cartagenan linja-autoaseman välillä. Tarkista meno- ja paluuvuoron sopivuus lentoaikoihin, sillä vuoroja ei ole kaikille lennoille.",
        links: [[airportTimetables, "Interbusin lentoasemavuorot"], [airportBuses, "Aenan ohje lentoasemabusseihin"]],
      },
      { ...cartagenaBusStation, offset: [0, -7], links: [["#kartta-cartagena", "Cartagenan lähikartta"], ...cartagenaBusStation.links] },
      { ...caboDePalos, offset: [-12, 12], links: [["#kartta-la-manga-del-mar-menor-cabo-de-palos", "Cabo de Palos La Mangan kartalla"], ...caboDePalos.links] },
      { ...pedruchillo, offset: [-6, -8], links: [["#kartta-la-manga-del-mar-menor", "La Mangan lähikartta"], ...pedruchillo.links] },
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
        links: [[cartagenaGuide, "Cartagenan kohdeopas"], ["https://turismo.cartagena.es/alojamiento.asp?tipo=4", "Kaupungin majoitusopas"]],
      },
      {
        id: "satamakorttelit",
        name: "Calle Mayorin eteläpää ja satamaranta",
        kind: "stay",
        coordinates: [-0.98561, 37.59905],
        offset: [-8, 14],
        description: "Etsi majoitusta Calle Mayorin ja Plaza del Ayuntamienton ympäristöstä, jos haluat kävellä suoraan satamapromenadille. Täältä voit jatkaa rannikkoa pitkin kohti Cala Cortinaa.",
        links: [[cartagenaGuide, "Cartagenan kohdeopas"], ["https://turismo.cartagena.es/senderos.asp", "Kaupungin kävelyreitit ja Sendero Azul"]],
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
        links: [[laMangaGuide, "La Mangan kohdeopas"], [line43, "Linjan 43 aikataulu"], [line44Stops, "Plaza Bohemian pysäkki linjalla 44"]],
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
        links: [["https://www.turismoregiondemurcia.es/es/puerto_deportivo/puerto-deportivo-tomas-maestre-1285/", "Tomás Maestren satamaopas"], [line44Stops, "Puerto Tomás Maestren pysäkki linjalla 44"], [laMangaGuide, "La Mangan kohdeopas"]],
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
];

export function renderCostaCalidaMapSection() {
  return renderCoastMapSection({
    views,
    assetPrefix: "costa-calida-map",
    heading: "Costa Cálida ilman autoa kartalla",
    comparisonHeading: "Vertaa kaupunki- ja rantatukikohtaa",
    comparisonLinks: [
      ["/?kohteet=cartagena,la-manga-del-mar-menor#comparison-app", "Vertaa Cartagenaa ja La Mangaa"],
    ],
  });
}
