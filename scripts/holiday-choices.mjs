import { alcazaresLocator } from "./costa-calida-map.mjs";
import { areaWalks, routeHelp, waterGuide } from "./area-walks.mjs";
import { hotelChoice } from "./expedia-links.mjs";
// Each comparison answers a distinct travel decision. The climate renderer uses the same
// station and rent series as the destination pages. A regional comparison shows examples.
export const marMenorPairRoute = "/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/#valitse-tukikohta";
export const marMenorStayProfiles = {
  "los-alcazares": {
    title: "Los Alcázares – rannat kartalla, majoitus ja palvelut",
    description: "Keskusta vai Los Narejos? Katso Los Alcázaresin rannat kartalla, vertaa majoitusalueita ja löydä kävelyreitit ruokakauppaan ja bussipysäkille.",
    introduction: "Valitse Los Alcázaresin vanha keskusta, jos haluat Manzanaresin rannalle ja kaupungintalon bussipysäkille kävellen. Los Narejos sopii, jos vietät päiväsi pohjoisemmalla rannalla ja iltasi Río Nalónin ravintoloissa.",
  },
  "san-pedro-del-pinatar": {
    title: "San Pedro del Pinatar – mutakylvyt, rannat ja nähtävyydet",
    description: "Löydä Lo Pagánin mutakylvyt, flamingot ja myllyt kartalta. Katso kävelyreitit, vertaa majoitusalueita ja suunnittele päiväretki Torreviejasta bussilla.",
    introduction: "Lo Pagánin rantakatu vie satamasta mutakylvyille. Sieltä voit jatkaa kävellen kahden vanhan myllyn välistä reittiä Mar Menorin rannalla. Jos haluat nähdä flamingoja, suuntaa Las Salinasin suola-altaille. Keskusta on kätevin tukikohta bussiretkiin.",
  },
};

function walk(origin, destination) {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=walking`;
}

const marMenorWalks = {
  "rio-nalon": {
    origin: "Avenida Río Nalón, Los Alcázares",
    stops: [
      ["Ranta · Los Narejos", "Playa de Los Narejos, Los Alcázares"],
      ["Ruokakauppa · Lidl", "Avenida Cartagena 27, Los Alcázares"],
      ["Bussi · Avenida de Cartagena", "37.76400,-0.84446"],
    ],
  },
  "las-salinas": {
    origin: "Centro de Visitantes Las Salinas, San Pedro del Pinatar",
    stops: [
      ["Ranta · Torre Derribada", "Playa de la Torre Derribada, San Pedro del Pinatar"],
      ["Keskusta · Plaza de la Constitución", "Plaza de la Constitución, San Pedro del Pinatar"],
      ["Bussi · linja-autoasema", "Estación de Autobuses, San Pedro del Pinatar"],
    ],
  },
  "la-encarnacion": {
    origin: "Balneario La Encarnación, Los Alcázares",
    stops: [
      ["Ranta: Manzanares", "Playa de Manzanares, Los Alcázares"],
      ["Ruokakauppa: Dialprix", "Dialprix Avenida Trece de Octubre, Los Alcázares"],
      ["Bussi: Ayuntamiento", "Ayuntamiento, Los Alcázares"],
    ],
  },
  "playa-los-narejos": {
    origin: "Hotel 525, Avenida Río Nalón, Los Alcázares",
    stops: [
      ["Ranta: Los Narejos", "Playa de Los Narejos, Los Alcázares"],
      ["Ruokakauppa: Lidl", "Avenida Cartagena 27, Los Alcázares"],
      ["Bussi: Avenida de Cartagena", "37.76400,-0.84446"],
    ],
  },
  "plaza-constitucion": {
    origin: "Plaza de la Constitución, San Pedro del Pinatar",
    stops: [
      ["Ranta: Villananitos", "Playa de Villananitos, San Pedro del Pinatar"],
      ["Ruokakauppa: Consum", "Consum Calle Alcalde José Tárraga, San Pedro del Pinatar"],
      ["Bussi: linja-autoasema", "Estación de Autobuses, San Pedro del Pinatar"],
    ],
  },
  "lo-pagan-satama": {
    origin: "Explanada de Lo Pagán, San Pedro del Pinatar",
    stops: [
      ["Ranta: Villananitos", "Playa de Villananitos, San Pedro del Pinatar"],
      ["Ruokakauppa: Romería del Carmen 139", "Avenida Romería de la Virgen del Carmen 139, San Pedro del Pinatar"],
      ["Bussi: Lo Pagán – Feria", "37.81710,-0.78597"],
    ],
  },
};

import { marinaPair } from "./marina-alta.mjs";

export const pairs = [
  marinaPair,
  {
    slug:"almeria-vai-almerimar", name:"Almería vai Almerimar?", title:"Almería vai Almerimar talvella? Vertaa kuluja ja autoilua",
    teaser:"Vanhankaupungin kujat vai venesataman rauha? Sama sääasema, erilainen arki.",
    summary:"Valitse Almería tai Almerimar lomatoiveidesi mukaan. Laske, miten vuokra-auto ja kenttäkyydit vaikuttavat loman hintaan. Vertaa säätä ja vuokria.",
    topic:"Costa de Almería", month:1,
    lead:"Valitse Almería, jos haluat tehdä retkiä bussilla ja lähteä illalla vanhaankaupunkiin. Almerimar sopii paremmin, jos hyvä päivä alkaa rantakävelyllä ja päättyy satamaan.",
    sides:[
      ["almeria","Kun ohjelma vaihtuu sään mukaan","Aloita Alcazaban rinteeltä ja laskeudu lounaalle vanhaankaupunkiin. Sateella voit vaihtaa linnoituksen museoon. El Zapillon rantakortteleista matka vanhaankaupunkiin pitenee.","keskusta","Vanha keskusta"],
      ["almerimar","Kun haluat asua veden äärellä","Sataman toiselle puolelle on lyhyt matka linnuntietä. Kävelyreitti kiertää satama-altaiden ympäri. Etsi kartalta oma reittisi Playa Ponientelle ja lähimpään ruokakauppaan.","satama","Venesatama"],
    ],
    question:"Miten pääsen lentokentältä kotiovelle?",
    story:"Almerían lentoasemalta pääset kaupunkiin linjalla 30. Almerimariin jatkat Almeríasta ensin El Ejidoon ja sieltä paikallisbussilla sataman suuntaan. Jos lento saapuu illalla, aloita suunnittelu viimeisestä El Ejidosta lähtevästä bussista.",
    tip:"Jos piipahdat kaupungissa vain kerran kuussa, satama on hyvä tukikohta. Jos aiot käydä siellä joka toinen päivä, säästät Almeríassa monta vaihtoa.",
    note:"Kohteilla on sama sääasema. Meriveden luvut ovat eri mittausruuduista. Asteen kymmenyksen ero kertoo vain vähän yksittäisestä uintipäivästä.",
    route:["costa-de-almeria-ilman-autoa/#kartta-almerimar-el-ejido","Katso vaihto El Ejidossa"], related:"roquetas-de-mar-vai-almerimar",
  },
  {
    slug:"los-alcazares-vai-san-pedro-del-pinatar",name:"Los Alcázares vai San Pedro del Pinatar?",title:"Los Alcázares vai San Pedro del Pinatar? Rannat ja majoitus",
    teaser:"Yksi pitkä rantapromenadi vai retkiä suola-altaille ja avomerelle?",
    summary:"Valitse Los Alcázaresin rantapromenadi tai Lo Pagánin rantakorttelit. Vertaa majoitusalueita, kävelyä kauppaan ja busseja Mar Menorilla.",
    topic:"Mar Menor",month:3,
    lead:"Los Alcázaresissa voit kävellä rantaa pitkin vanhasta keskustasta Los Narejosiin. San Pedro del Pinatarin Lo Pagán sopii paremmin, jos haluat käydä myös mutakylvyillä ja Las Salinasin suola-altailla.",
    placeSectionId:"valitse-tukikohta",
    sides:[
      ["los-alcazares","Los Alcázares: rantakävelyt joka päivä","La Encarnaciónin ympäristöstä pääset kävellen Manzanaresin rannalle ja vanhan keskustan palveluihin. Jos haluat viettää päiväsi Los Narejosin rannalla, etsi asuntoa Río Nalónin suunnalta.","la-encarnacion","La Encarnación"],
      ["san-pedro-del-pinatar","San Pedro del Pinatar: rantaa ja luontoretkiä","Lo Pagánissa pääset Villananitosin rannalle kävellen. Las Salinasin luontokeskus ja Torre Derribadan ranta ovat erillisiä retkikohteita. Jos käyt usein ostoksilla keskustassa tai lähdet linja-autoasemalta, vertaa myös keskustan asuntoja.","lo-pagan-satama","Lo Pagánin satama"],
    ],
    question:"Mitä pysäkkiä kannattaa etsiä?",
    story:"Los Alcázaresissa kaupungintalon pysäkki palvelee keskustaa. Los Narejosin suunnalla etsi Avenida de Cartagena. San Pedron linja-autoasema on sisämaassa, ja rannalle tähtäävän kannattaa etsiä vuoroa Lo Pagániin.",
    tip:'Jos haluat kävellä samana päivänä laguunilta Välimeren rantaan, <a href="/kohteet/la-manga-del-mar-menor/#mar-menor">vertaa myös La Mangan rantoja</a>. Jos suunnittelet retkeä Cartagenaan, tarkista myös kävelymatka majapaikasta linjan 47 pysäkille.',
    note:"Kummankin ilman lämpötila tulee Murcian asemalta sisämaasta. Meriveden lämpötila on Välimeren puolelta. Se ei kuvaa matalan Mar Menorin uintivettä.",
    route:["costa-calida-ilman-autoa/#kartta-san-pedro-del-pinatar-las-salinas","Etsi luontokeskus ja rannat kartalta"],related:"costa-blanca-vai-costa-calida",
  },
  {
    slug:"fuengirola-vai-torrevieja",name:"Fuengirola vai Torrevieja?",title:"Fuengirola vai Torrevieja? Hinnat, sää ja arki ilman autoa",
    teaser:"Vertaa kahta majoitustarjousta ja katso, miten kenttämatkat muuttavat hintaa.",
    summary:"Kumpi on halvempi, Torrevieja vai Fuengirola? Laske majoitus ja kenttäkyydit yhteen. Vertaa merivettä, talvisäätä ja liikkumista ilman autoa.",
    topic:"Costa del Sol ja Costa Blanca",month:1,
    lead:"Valitse Fuengirola, jos haluat tehdä junalla retkiä Málagaan. Torreviejassa vuokrataso on alempi ja Playa del Curan rannalle voi kävellä keskustasta. Tammikuussa päivälämpötiloissa on vain asteen kymmenyksen ero.",
    sides:[
      ["fuengirola","Kun Málagaan tekee mieli usein","Los Bolichesissa voit etsiä asunnon aseman ja meren välistä. Pitkän päivän jälkeen junalta on mukava kävellä kotiin ilman bussinvaihtoa.","los-boliches-asema","Los Bolichesin asema"],
      ["torrevieja","Kun ranta on olohuoneesi","Playa del Cura yhdistää keskustan ja uimarannan. La Mata sopii pidemmälle kävelylle, mutta keskustaan kulkevan bussin aikataulu alkaa merkitä enemmän.","playa-del-cura","Playa del Cura"],
    ],
    question:"Mitä halvempaan vuokraan sisältyy?",
    story:"Torreviejan ilmoitusten neliöhinta on tässä aineistossa alempi. Pyydä silti molemmista asunnoista hinta samoille päiville. Lisää sähkö, lämmitys, loppusiivous ja matka lentoasemalta. Laske myös, montako taksimatkaa tarvitset myöhäisinä iltoina.",
    tip:"Jos lähtölento on aikaisin, vertaa Fuengirolan ensimmäistä C1-junaa ja Torreviejan lentokenttäbussia. Lisää varasuunnitelman hinta vain siihen vaihtoehtoon, jossa yhteys ei sovi.",
    note:"Fuengirolan sääasema on Málagan lentoasemalla, Torreviejan Alicante-Elchen lentoasemalla. Sademäärä kertoo kuukauden vesimäärän, ei sadepäivien lukumäärää.",
    route:["alicanten-lentokentalta-torreviejaan/","Torreviejan lentokenttäbussi ja paluumatka"],related:"malaga-vai-alicante",
  },
  {
    slug:"malaga-vai-alicante",name:"Málaga vai Alicante?",title:"Málaga vai Alicante? Kaupunkiloma ja rannat ilman autoa",
    teaser:"Miten mahdutat rantakävelyn ja museot yhteen viikonloppuun?",
    summary:"Málaga vai Alicante viikonlopuksi? Vertaa museopäivää, rannalle kävelyä, lentoasemayhteyksiä ja säätä. Katso kartalta, mihin majoittua.",
    topic:"Kaupunkiloma",month:3,
    lead:"Valitse Málaga, kun museot ja retket junalla ovat matkan pääasia. Alicantessa voit mahduttaa kauppahallin, linnan ja Postiguetin rannan samaan päivään.",
    sides:[
      ["malaga","Museokierros ja iltapäivä satamassa","Aloita vanhankaupungin museoista ja jatka sataman kautta La Malaguetalle. Jos haluat seuraavana aamuna junaan, etsi asuntoa myös Centro Alamedan läheltä.","centro-alameda","Centro Alameda"],
      ["alicante","Linnalta suoraan rannalle","Käy ensin Santa Bárbaran linnassa. Rinteeltä näet, miten lähellä Postiguet on vanhaakaupunkia. Jos kaipaat pitkää rantapäivää, lähde ratikalla Playa de San Juanille.","postiguet","Postiguet"],
    ],
    question:"Kumpi on helpompi lyhyellä lomalla?",
    story:"Málagan lentoasemalta C1 vie keskustan tuntumaan. Alicanten lentoasemalta C6-bussi kulkee kaupunkiin. Kahden yön matkalla kannattaa katsoa myös viimeinen kävelyosuus pysäkiltä hotelliin. Rannan nimi varauksessa ei vielä kerro, ehditkö kävellä aamupalalta museoon.",
    tip:"Varaa sadepäiväksi Málagassa yksi museo ja Alicantessa kauppahalli sekä sisäkohde. Aurinkoisena päivänä voit vaihtaa järjestystä ja aloittaa rannalta.",
    note:"Málagassa mittaukset tehdään lentoasemalla ja Alicantessa kaupungin asemalla. Lähekkäiset päivälämpötilat voivat peittää selvän eron kuukausisateessa.",
    route:["alicante-ilman-autoa/","Näin liikut Alicantessa ilman autoa"],related:"fuengirola-vai-torrevieja",
  },
  {
    slug:"roquetas-de-mar-vai-almerimar",name:"Roquetas de Mar vai Almerimar?",title:"Roquetas de Mar vai Almerimar? Rantaloma ilman autoa",
    teaser:"Vertaa Playa Serenaa ja satamakortteleita sekä bussimatkaa Almeríaan.",
    summary:"Playa Serena vai Almerimarin venesatama? Katso kartalta, missä bussista jäädään pois ja miten pääset Almeríaan ilman vuokra-autoa.",
    topic:"Costa de Almería",month:9,
    lead:"Playa Serenassa voit lähteä Roquetas de Marin rannalta kävellen kohti luonnonsuojelualuetta. Almerimarissa venesataman ravintolat jäävät kahden uimarannan väliin.",
    sides:[
      ["roquetas-de-mar","Rantakorttelit ja suora bussi","Jos majapaikan osoitteessa lukee Urbanización, vertaa sitä Plaza de Colónin aukioon. Playa Serena ja pohjoisempana sijaitseva Aguadulce ovat saman kunnan eri laidoilla.","serena","Playa Serena"],
      ["almerimar","Satama ja kaksi rantaa","Playa Poniente jää sataman länsipuolelle ja Levante itään. Valitse puoli, jolta pääset omalle rannallesi kiertämättä ensin satama-altaita.","satama","Puerto de Almerimar"],
    ],
    question:"Miten päiväretki Almeríaan onnistuu?",
    story:"Roquetasin Urbanizaciónista voit etsiä suoraa bussivuoroa Almeríaan. Almerimarista tavallinen reitti kulkee El Ejidon kautta. Katso ensin, milloin viimeinen paikallisbussi lähtee El Ejidosta. Valitse sitten Almeríasta vuoro, jolta ehdit vaihtaa siihen.",
    tip:"Jos aiot käydä Almeríassa monta kertaa viikon aikana, etsi ensin yhteys Roquetasin ranta-alueelle. Jos viihdyt satamassa koko viikon, vaihdolla on merkitystä lähinnä tulo- ja lähtöpäivänä.",
    note:"Molempien sääluvut ovat Almerían lentoasemalta. Luvut eivät erottele rantojen tuulisuutta tai sitä, kuinka aurinkoinen parveke on illalla.",
    route:["costa-de-almeria-ilman-autoa/#kartta-roquetas-de-mar-colon","Katso Plaza de Colón kartalta"],related:"almeria-vai-almerimar",
  },
  {
    slug:"costa-blanca-vai-costa-calida",name:"Costa Blanca vai Costa Cálida?",title:"Costa Blanca vai Costa Cálida? Talvi, rannat ja hinnat",
    teaser:"Neljä esimerkkikohdetta kahdelta rannikolta. Missä pärjäät ilman autoa?",
    summary:"Kummalle rannikolle talveksi? Vertaa Alicanten ja Torreviejan arkea Cartagenaan ja Los Alcázaresiin. Katso sää, vuokrataso ja liikenneyhteydet.",
    topic:"Kaksi rannikkoa",month:2,
    lead:"Alicantesta pääset Costa Blancan rantakaupunkeihin ratikalla. Costa Cálidalla voit yhdistää Cartagenan vanhankaupungin ja Los Alcázaresin rantakadun bussilla.",
    sides:[
      ["alicante","Kaupunki ja rantaretkiä","Alicantessa voit jäädä lähelle Postiguetia ja tehdä ratikalla retken rannikkoa pitkin. Jos valitset Torreviejan, suunnittele matkat bussien mukaan. Alicanten ratikka ei vie sinne.","luceros","Alicante · Luceros","Costa Blanca"],
      ["cartagena","Satama vai laguunin ranta?","Cartagenan keskustasta on lyhyt matka roomalaiseen teatteriin. Jos haluat lähteä aamu-uinnille suoraan ovelta, tutustu myös Los Alcázaresin rantakortteleihin.","satamakorttelit","Cartagena · satama","Costa Cálida"],
    ],
    extra:["torrevieja","los-alcazares"],
    question:"Onko Costa Cálida edullisempi?",
    story:"Tässä nelikossa Cartagenan ja Los Alcázaresin vuokrataso on kumpaakin Costa Blancan esimerkkiä alempi. Asunto rantakadulla voi silti maksaa enemmän kuin asunto toisella rannikolla sivukadun varrella. Vertaa asuntoja samalla etäisyydellä palveluista.",
    tip:"Vertaa ensin kahta kaupunkia, Alicantea ja Cartagenaa. Jos kumpikin tuntuu liian vilkkaalta, vaihda pariksi Torrevieja ja Los Alcázares. Näin erotat paikkakunnan koon vaikutuksen rannikon valinnasta.",
    note:"Taulukossa on kaksi esimerkkiä kummaltakin rannikolta. Arvot koskevat nimettyjä kohteita. Mar Menorin kohdalla meriveden luku kuvaa viereistä Välimerta.",
    route:["costa-calida-ilman-autoa/","Bussit Cartagenasta rannalle"],related:"los-alcazares-vai-san-pedro-del-pinatar",
  },
];

// Pin suffixes refer to the published transport maps. For places outside these four
// regions the area links point to the city or regional tourism service instead.
export const coasts = {
  "costa-blanca": ["alicante","torrevieja","benidorm","orihuela-costa","guardamar-del-segura","denia","javea-xabia","calp"],
  "costa-calida-ilman-autoa": ["cartagena","los-alcazares","san-pedro-del-pinatar","la-manga-del-mar-menor","puerto-de-mazarron","aguilas"],
  "costa-de-almeria-ilman-autoa": ["almeria","almerimar","roquetas-de-mar","vera"],
  "aurinkorannikko-ilman-autoa": ["malaga","fuengirola"],
};
export function coastFor(id) {
  return Object.keys(coasts).find(slug => coasts[slug].includes(id));
}
export function localMap(id,pin) {
  return `/artikkelit/${coastFor(id)}/#kartta-${id}${pin ? "-" + pin : ""}`;
}
const areas = {
  almeria:[
    ["Vanha keskusta","Aloita asunnon haku katedraalin ympäristöstä, jos haluat lähteä illalliselle kävellen. Alcazabaa kohti kadut nousevat. Jos saavut matkalaukkujen kanssa, selvitä, pääseekö taksi ovelle.","keskusta"],
    ["El Zapillo","Valitse rantakatu, jos aamu alkaa lenkillä meren äärellä. Vertaa paluumatkaa keskustasta illalla ja kysy, avautuuko makuuhuone kävelykadulle vai sisäpihalle.","https://www.turismodealmeria.org/wp-content/uploads/2025/10/sol-y-playa.pdf#page=5"],
    ["Estación Intermodal","Aseman ympäristö säästää aamulla aikaa, jos liikut usein muualle rannikolle. Katso ennen varausta, mistä juuri sinun bussisi lähtee.","intermodal"],
  ],
  almerimar:[
    ["Puerto de Almerimar","Sataman ympäriltä löydät ravintoloita ja kauppoja. Katso lähikauppaan johtava kävelyreitti kartalta. Vastapäiseen kortteliin voi joutua kiertämään koko satama-altaan ympäri.","satama"],
    ["Playa Poniente","Jos haluat sekä uimarannan että sataman ravintolat lähelle, etsi majoitusta rantakadun itäpäästä. Talvella kannattaa katsoa myös suojaisampi kävelyreitti sisäkatuja pitkin.","https://turismo.elejido.es/index.php/playa-poniente/"],
    ["Playa Levante","Täällä voit lähteä aamulenkille suoraan rantakadulle. Jos käyt satamassa joka ilta, valitse rannan länsipää.","https://turismo.elejido.es/index.php/playa-levante/"],
  ],
  "los-alcazares":[
    ["La Encarnación ja Manzanares","Aloita kävely La Encarnaciónilta. Jos jatkat Cartagenaan, etsi pysäkin nimellä Ayuntamiento.","la-encarnacion"],
    ["Los Narejos","Reitit alkavat Hotel 525:n luota. Vertaa oman majapaikkasi sijaintia Avenida de Cartagenan pysäkkiin ennen kuin valitset bussivuoron.","playa-los-narejos"],
    ["Río Nalón","Käytä ravintolakatua lähtöpisteenä, jos haluat käydä illallisella jalan. Kauppareitti vie sisämaan suuntaan ja rantareitti laguunille.","rio-nalon"],
  ],
  "san-pedro-del-pinatar":[
    ["Plaza de la Constitución","Keskusta sopii, jos käyt usein asioilla ja lähdet bussilla naapurikaupunkeihin. Päivittäiseen rantalenkkiin tarvitset täältä enemmän aikaa.","plaza-constitucion"],
    ["Lo Pagán ja Villananitos","Aloita sataman läheltä, jos haluat kävellä rantaa pitkin aamuisin. Villananitos ja La Puntica ovat laguunin puolella.","lo-pagan-satama"],
    ["Las Salinasin suunta","Jos lähdet aamulla linturetkelle, tarkista ensin kävelyreitti luontokeskukselle. Avomeren Torre Derribada on eri puolella suola-altaita kuin Lo Pagán.","las-salinas"],
  ],
  cartagena:[
    ["Plaza de San Francisco","Kun haluat syödä iltaisin vanhassakaupungissa, etsi asuntoa aukion ympäriltä. Selvitä myös, miten lähelle ovea pääset taksilla.","plaza-de-san-francisco"],
    ["Satamakorttelit","Valitse sataman lähikadut, jos roomalainen teatteri ja rantapromenadi ovat matkan pääasia. Uimaan lähtö Cala Cortinaan vaatii oman reittinsä.","satamakorttelit"],
    ["Asemien ympäristö","Varhainen lähtö tai useat bussiretket puoltavat majoitusta asemien tuntumassa. Vertaa iltakävelyä keskustasta kotiin ennen päätöstä.","linja-autoasema"],
  ],
  "puerto-de-mazarron":[
    ["Satama ja Playa del Puerto","Ilman autoa etsisin asuntoa kauppahallin (Plaza de Abastos) ja sataman väliltä. Silloin sekä Calle Sierra del Algarrobon linja-autoasema että keskustan ranta ovat kävelymatkan päässä.","satamakorttelit"],
    ["Bahía ja La Isla","Jos viihdyt enimmäkseen rannalla, vertaa näiden kahden rannan välisiä kortteleita. Asemalta Bahían suuntaan on lähes kaksi kilometriä, joten tarkista myös matka lähikauppaan.","bahia-la-isla"],
    ["El Rihuete","El Rihuetelta voit kävellä rantakatua pitkin satamaan syömään. Jos aiot käydä Cartagenassa, tarkista linjan 30 pysäkkiluettelosta, kulkeeko vuorosi Los Colegiosin kautta.","el-rihuete"],
  ],
  aguilas:[
    ["Plaza de España","Valitse keskusaukion ja Calle Conde de Arandan ympäristö, jos haluat kävellä aamulla kauppahalliin ja illalla syömään. La Colonia on rannoista lähimpänä.","plaza-de-espana"],
    ["Levante ja Las Delicias","Jos teet monta bussiretkeä, katso ensin Paseo de la Estaciónin ja rannan väliset korttelit. Sieltä pääset asemalle käymättä vanhankaupungin kautta.","levante-las-delicias"],
    ["La Colonia","Etsi asuntoa lahden itäpäästä, jos käyt usein keskusaukiolla. Mitä pidemmälle länteen Paseo de la Constituciónia seuraat, sitä pidempi on paluumatka keskustasta.","la-colonia"],
  ],
  vera:[
    ["Vera Pueblo","Jos aiot tehdä bussiretkiä Almeríaan tai Cartagenaan, vertaa matkaa asunnolta linja-autoasemalle. Plaza Mayorin ympärillä asut keskellä vanhaakaupunkia.","pueblo"],
    ["Vera Playa","Ilman autoa tärkeintä on, että asunnolta pääsee kävellen lähikauppaan, bussipysäkille ja rannalle. Tarkista myös, mistä pääset ulos loma-asuntoalueelta.","playa"],
  ],
  benidorm:[
    ["Vanhakaupunki","Lyhyellä lomalla saat molemmat rannat, tapasbaarit ja sataman kävelymatkan päähän. Jos portaat hankaloittavat kulkua, etsi huone sataman puolelta ja tarkista reitti vastaanottoon.","vanhakaupunki"],
    ["Levante","Länsipäästä pääset iltaisin nopeasti vanhaankaupunkiin. Idässä Rincón de Loix sopii myös Serra Geladan poluille lähtevälle. Jos nukut kevyesti, kysy, avautuuko makuuhuone baarikadulle vai sisäpihalle.","levante"],
    ["Poniente","Sataman puoleisessa päässä voit käydä vanhassakaupungissa syömässä joka ilta. Kauempana lännessä on yleensä rauhallisempaa, mutta paluumatka pitenee. Tarkista myös nousu rantakadulta hotellille.","poniente"],
  ],
  "orihuela-costa":[
    ["La Zenia","Ostoskeskus ja uimaranta ovat eri puolilla isoa tietä. Etsi jalankulkijalle sopiva ylitys, vaikka molemmat näyttäisivät olevan lähellä.","la-zenia"],
    ["Playa Flamenca","Vertaa kulkua rannalle ja Playa Flamencan palveluihin. Uima-altaan vieressä oleva portti ei välttämättä ole jalankulkijoiden uloskäynti.","playa-flamenca"],
    ["Cabo Roig","Jos rantapolku on syy tulla tänne, etsi asunnon lähin pääsy polulle. Etsi myös paluureitti ravintoloilta illalla.","cabo-roig"],
  ],
  "guardamar-del-segura":[
    ["Keskusta","Valitse keskustan kadut, jos haet ostokset kävellen ja lähdet bussilla muualle. Meren suuntaan voit kiertää Reina Sofían puiston kautta.","keskusta"],
    ["Playa Centre","Rantakortteleista pääset nopeasti hiekalle. Jos viivyt talven, vertaa paluumatkaa keskustasta ostoskassien kanssa.","playa-centre"],
  ],
  denia:[
    ["Keskusta","Valitse vanhan keskustan ja sataman väli, jos käyt syömässä ulkona ja teet päiväretkiä. Linja-autoasema ja ratikkapysäkki ovat eri paikoissa.","keskusta"],
    ["Punta del Raset","Aloita sataman pohjoispuolelta, jos haluat hiekkarannan ja mahdollisuuden kävellä kaupunkiin. Las Marinasin osoitteissa etäisyys keskustaan vaihtelee.","punta-raset"],
    ["Marineta Cassiana","Sataman eteläpuoli houkuttelee, jos suuntaat aamuisin kohti Les Rotesia. Mittaa iltakävely takaisin keskustasta.","marineta-cassiana"],
  ],
  "javea-xabia":[
    ["Vanhakaupunki","Valitse historiallinen keskusta kauppahallin ja kujien vuoksi. Rannalle ja erityisesti takaisin ylämäkeen kannattaa suunnitella kyyti.","vanhakaupunki"],
    ["Satama ja La Grava","Satamasta voi aloittaa aamun veden äärellä. La Grava on kivikkoinen, joten hiekkarantaa etsivälle Arenal on osuvampi.","satama-la-grava"],
    ["Arenal","Hiekkarannan lähellä viihdyt, jos päivä kuluu rannalla ja rantakadulla. Katso talvella ruokakauppa ja vuorot vanhaankaupunkiin.","arenal"],
  ],
  calp:[
    ["Vanhakaupunki","Kujat ja illallispaikat ovat lähellä. Ennen varausta selvitä, paljonko rannalta palatessa pitää nousta.","vanhakaupunki"],
    ["Arenal-Bol","Hyvä lähtökohta, kun haluat sekä hiekkarannan että kävelymatkan keskustaan. Vertaa rantakadun ja sisempien katujen asuntoja.","arenal-bol"],
    ["La Fossa","Valitse kallion toinen puoli, jos haluat aamuisin tälle rannalle. Päivittäinen käynti vanhassakaupungissa vie enemmän aikaa.","la-fossa"],
  ],
  murcia:[
    ["Katedraalin ympäristö","Katedraalin lähellä voit poiketa huoneeseen lepäämään ennen illallista Plaza de las Floresilla. Jos yöunet häiriintyvät helposti, pyydä huonetta sisäpihan puolelta.","https://www.turismodemurcia.es/es/que-ver-visitar"],
    ["Segurajoen varsi ja Malecón","Jos haluat aamulenkille heti ovelta, etsi majoitusta Puente Viejon ja Malecónin puutarhan väliltä. Tarkista kartasta, kummalla puolella jokea majoitus on.","https://www.turismodemurcia.es/es/paseo-del-malecon"],
  ],
  cadiz:[
    ["La Viña ja La Caleta","La Viñassa pääset illalliselta kävellen majapaikkaan ja aamulla La Caletaan uimaan. Jos saavut junalla isojen laukkujen kanssa, katso etukäteen, kuinka pitkä matka asemalta on ovelle.","https://turismo.cadiz.es/es/visitas-y-paseos-por-la-ciudad"],
    ["Playa de la Victoria","Valitse rantapromenadin lähikorttelit, jos aiot uida joka päivä. Vanhaankaupunkiin on täältä pidempi matka, joten tarkista paluubussit, jos syöt illalla La Viñassa.","https://turismo.cadiz.es/ver/playa"],
  ],
  huelva:[
    ["Plaza de las Monjas","Aukion ja Calle Ricon ympäristö sopii, kun etsit keskustan kauppoja ja kahviloita. Vertaile kulkua asemalle, jos teet päiväretkiä.","https://turismo.huelva.es/wp-content/uploads/2026/11/ca428b3a-3f7e-456d-8ef6-acd704b53142.pdf#page=36"],
    ["Paseo de la Rían suunta","Katso reitti asunnolta rantakävelylle Muelle del Tinton luo. Paseo seuraa jokisuistoa. Varaa uimarannalle oma retki.","https://en.andalucia.org/places-to-visit/huelva/huelva/"],
  ],
};

const winters = {
  alicante:"Jos talviaamusi alkaa kauppahallista, kokeile reittiä sinne Postiguetilta ja Playa de San Juanilta. Jälkimmäisessä ratikan tai bussin odotus voi muuttaa koko aamun aikataulun.",
  fuengirola:"Jos asut useamman kuukauden, vertaa aseman ja meren väliä Torreblancan rinteeseen. Katso kotimatkan nousu myös silloin, kun palaat kaupasta painavien kassien kanssa.",
  malaga:"Kumpaa tarvitset viikossa useammin, rantaa vai lähijunaa? Jos suunnittelet monta retkeä länteen, vertaa asunnolta kävelyä Centro Alamedaan ja María Zambranolle.",
  torrevieja:"Jos harkitset eteläpuolen asuntoa, etsi myös Playa de los Náufragos. Vertaa reittiä keskustaan ja bussiasemalle samaan aikaan päivästä kuin tavallisesti liikut.",
  valencia:"Kokeile kahta reittiä, aamulla rannalle ja illalla takaisin vanhastakaupungista. Jos käyt rannalla vain viikonloppuna, keskustan puolelta voi kertyä vähemmän matkoja.",
};
export function lodging(id, escape) {
  if (!areas[id]) {
    if (!winters[id]) throw new Error("Missing lodging advice for " + id);
    return `<p class="stay-advice"><strong>Talveksi kaupunkiin?</strong> ${winters[id]}</p>`;
  }
  const marMenor = marMenorStayProfiles[id];
  const heading = marMenor ? (id === "los-alcazares" ? "Majoitus Los Alcázaresissa: keskusta vai Los Narejos?" : "Majoitus San Pedro del Pinatarissa: keskusta vai Lo Pagán?") : "Missä kannattaa majoittua?";
  return `${id==="los-alcazares"?alcazaresLocator():""}<section class="destination-profile-section" aria-labelledby="majoitusalueet">
    <div class="section-heading"><h2 id="majoitusalueet">${id === "benidorm" ? "Missä majoittua Benidormissa – Levante vai Poniente?" : heading}</h2>${marMenor || ["almeria","almerimar","cartagena"].includes(id) ? routeHelp : ""}</div>
    <div class="stay-areas"${marMenor || ["almeria","almerimar","cartagena"].includes(id) ? ` data-places="${id}"` : ""}>${areas[id].map(([title,copy,ref],index)=>{
      const local = !ref.startsWith("https:");
      const href = local ? localMap(id,ref) : ref;
      const route = marMenorWalks[ref];
      const walks = route ? `<ul class="mar-menor-walks" aria-label="Kävelyreitit"><li><span>Lähtöpaikka: ${escape(route.origin.split(",")[0])}</span></li>${route.stops.map(([label, place])=>`<li><a href="${escape(walk(route.origin, place))}">${escape(label)}</a></li>`).join("")}</ul>` : "";
      return `<article id="alue-${index+1}"><h3>${title}</h3><p>${copy}</p>${walks || areaWalks(id,index)}<a href="${escape(href)}" aria-label="${title} · ${local ? "näytä kartalla" : "alueen matkailutiedot"}">${local ? "Näytä kartalla →" : "Alueen matkailutiedot ↗"}</a></article>`;
    }).join("")}</div>${hotelChoice(id)}${marMenor ? `${waterGuide(id)}<p class="small-note">Tarkista vielä oman matkapäiväsi bussivuorot ja kaupan aukioloajat.</p><p><a class="choice-link winter-base-link" href="${marMenorPairRoute}">Vertaa Los Alcázaresia ja San Pedro del Pinataria</a></p><p><a href="/kohteet/la-manga-del-mar-menor/#mar-menor">La Manga – Mar Menorin ja Välimeren rannat kartalla</a></p>` : ""}</section>`;
}

export const months = [
  {
    slug:"espanja-tammikuussa", name:"Espanja tammikuussa", title:"Espanja tammikuussa – sää ja lämpimimmät kohteet",
    teaser:"Leudot yöt, vähäinen sade vai lämpimät päivät? Katso, missä ero tuntuu.",
    summary:"Alicantessa päivän ylin on tammikuussa keskimäärin 17 °C. Vertaa sadetta, yölämpöä ja merivettä sekä suunnittele viikko Málagassa ilman autoa.",
    lead:"Manner-Espanjassa tammikuu sopii kaupunkilomaan ja kävelyretkiin. Alicantessa päivän ylin on keskimäärin 17 °C ja merivesi noin 15 °C. Almeríassa sataa kuukaudessa noin kolmannes Málagan sademäärästä.",
    month:1, ids:["alicante","almeria","malaga","cadiz"],
    question:"Miten tammikuun sää vaihtelee rannikolla?",
    answer:"Vertailun kahdeksalla sääasemalla Manner-Espanjassa päivän ylimmän lämpötilan keskiarvo on 16–17 °C. Alicantessa se on 17 °C ja Almeríassa 16,9 °C. Cádizissa yön alin on keskimäärin 9,4 °C, Alicantessa 6,3 °C. Kanariansaaret eivät ole mukana.",
    plans:[
      ["Kävelyloma Alicantessa","Käy aamulla kauppahallissa ja jätä Santa Bárbaran linnan nousu valoisaan aikaan. Jos viivyt yhden yön, Postiguetin ja vanhankaupungin väli säästää siirtymiä.","/artikkelit/alicante-ilman-autoa/","Alicante kävellen ja ratikalla"],
      ["Kuukausi Almeríassa","Almerían asemalla tammikuun sademäärä on 24 mm ja Málagan asemalla 69 mm. Jos aiot kävellä joka päivä, valitse Almeríassa ensin vanhankaupungin kujien ja rantakadun väliltä.","/artikkelit/almeria-vai-almerimar/","Kaupunki vai venesatama?"],
      ["Leudot illat Cádizissa","Aloita kauppahallista ja jatka La Viñan kujilta La Caletan rantaan. Jos Atlantilla tuulee, palaa sisäkatuja. Leuto yö ulkona ei kerro, miten hyvin asunto pysyy lämpimänä.","/kohteet/cadiz/#majoitusalueet","Cádizin kaksi majoitusaluetta","/kohteet/cadiz/#cadiz-paivassa","Kävely asemalta La Caletaan"],
    ],
    swim:"Tammikuussa merivesi on vertailun 24 kohteessa keskimäärin 14,3–15,7 °C. Jos haluat uida pitkään ja vesi tuntuu sinusta liian viileältä, varmista ennen varausta, että hotellin allas lämmitetään myös talvella.",
    nextText:"Jos toivot lämpimämpää uintivettä, helmikuuhun odottaminen ei auta. Alicanten edustalla meri on helmikuussa hieman tammikuuta viileämpi.", next:2,
  },
  {
    slug:"espanja-helmikuussa", name:"Espanja helmikuussa", title:"Espanja helmikuussa – sää ja lämpimimmät lomakohteet",
    teaser:"Vietä talvilomaviikko junan varrella tai tee kävelyretkiä kaupungissa.",
    summary:"Missä helmikuussa on lämpimintä? Vertaa Murcian, Fuengirolan ja Alicanten lämpötiloja, sadetta ja merivettä. Katso viikon hiihtolomaohjelma.",
    lead:"Helmikuussa päivän ylin on Murciassa keskimäärin 18,4 °C ja Fuengirolan vertailuasemalla 17,7 °C. Fuengirolassa meri on noin 15-asteinen. Uimista kaipaavalle lapsiperheelle lämmitetty allas voi ratkaista hotellivalinnan.",
    month:2, ids:["fuengirola","alicante","cartagena","valencia"],
    question:"Mihin helmikuun talvilomalla ilman autoa?",
    answer:"Fuengirolassa voit kulkea junalla, Alicanten keskustassa kävellen. Päivän ylimmät lämpötilat ovat lähes samat. Helmikuussa Málagan lentoasemalla sataa keskimäärin 60 mm ja Alicantessa 22 mm. Käytämme lentoaseman tietoja myös Fuengirolan vertailussa. Koko kuukauden sademäärästä ei voi päätellä oman lomaviikon säätä.",
    plans:[
      ["Viikko junan varrella","Varaa majoitus läheltä Los Bolichesin asemaa. Jätä aurinkoisin päivä rantakävelylle ja matkusta pilvisenä aamuna Málagaan museoihin. Junalla pääset myös lentoasemalle.","/artikkelit/aurinkorannikko-ilman-autoa/#c1","Katso C1-junan asemat"],
      ["Päivä Cartagenassa","Helmikuussa roomalainen teatteri on yleensä maanantaisin kiinni. Jos haluat nähdä myös roomalaiset kylpylät, varaa retkelle kuusi tuntia.","/kohteet/cartagena/#cartagena-paivassa","Cartagenan nähtävyydet kävellen"],
      ["Ranta vai kaupungin puistot?","Valenciassa voit käyttää yhden päivän Turian puistoon ja toisen vanhaankaupunkiin. Jos käyt rannalla vain kerran, harkitse majoitusta El Carmenissa merenrannan sijaan.","/kohteet/valencia/#majoitusalueet","Tutustu Valencian alueisiin"],
    ],
    swim:"Helmikuussa meriveden keskiarvot jäävät vertailumme kaikissa kohteissa alle 16 asteen. Valenciassa luku on 13,7 °C ja Fuengirolassa 15,2 °C. Varaa rannalle aikaa kävelyyn, vaikka uinti jäisi väliin.",
    nextText:"Costa Blancalla merivesi lämpenee helmikuusta maaliskuuhun hitaasti. Jos kaipaat 20-asteista vettä, katso Alicanten lukuja kesäkuusta alkaen.", next:3,
  },
  {
    slug:"espanja-maaliskuussa", name:"Espanja maaliskuussa", title:"Espanja maaliskuussa – missä on jo 20 astetta?",
    teaser:"Missä 20 asteen raja ylittyy ja miten viileää merivesi vielä on?",
    summary:"Missä Espanjassa pääsee maaliskuussa 20 asteeseen? Katso kevätsää, meriveden lämpö ja vinkit Valenciaan, Málagaan ja kaakkoisrannikolle.",
    lead:"Maaliskuussa päivän ylin lämpötila on Murciassa ja Huelvassa keskimäärin yli 20 °C. Aurinkorannikolla on lähes yhtä lämmintä, mutta merivesi on Fuengirolan edustalla vasta noin 15-asteista.",
    month:3, ids:["murcia","huelva","malaga","valencia"],
    question:"Missä päivälämpö yltää maaliskuussa 20 asteeseen?",
    answer:"Murcian sääasemalla päivän ylimmän lämpötilan keskiarvo on 20,9 °C ja Huelvassa 20,7 °C. Asemat sijaitsevat kauempana uimarannoista. Jos haluat yöpyä meren äärellä, Málagan ja Almerían lentoasemilla vastaava luku on 19,6 °C.",
    plans:[
      ["Valencia juhlan aikaan","Maaliskuun Fallas tuo kaduille juhlaväkeä ja kovia ääniä. Jos haluat seurata tapahtumia läheltä, tutki ensin ohjelma ja valitse asunto sen mukaan. Rauhaa kaipaavan kannattaa kysyä lähikadun tapahtumista etukäteen.","https://blog.visitvalencia.com/en/ten-must-sees-during-the-fallas-de-valencia","Visit Valèncian opas Fallas-juhlaan"],
      ["Kävelypäivä Murciassa","Aloita katedraalilta ja jatka Seguran varteen. Jos lomasi toinen puolikas kuluu rannalla, vertaa yöpymistä Los Alcázaresissa ja Lo Pagánissa. Sisämaan lukema ei lupaa samaa lämpöä rannalle.","/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/","Valitse tukikohta Mar Menorilta","/kohteet/murcia/#murcia-paivassa","Murcia 3 tai 6 tunnissa"],
      ["Kevätilta Almeríassa","Almerían lentoasemalla yön alin on maaliskuussa keskimäärin 10,6 °C ja sadetta kertyy 16 mm. Tee pitkä kävely päivällä ja etsi illallispaikka läheltä asuntoa.","/artikkelit/roquetas-de-mar-vai-almerimar/","Vertaa kahta rantalomakohdetta"],
    ],
    swim:"Vertailun merivesi on maaliskuussa keskimäärin 14,1–15,6 °C. Jos viihdyt vedessä vasta 20 asteessa, valitse lämmitetty allas tai siirrä uintilomaa myöhemmäksi.",
    nextText:"Huhtikuussa Málagan seudulla päivän ylin nousee keskimäärin 21,4 asteeseen. Meri lämpenee maaliskuusta alle asteen.",next:4,
  },
  {
    slug:"espanja-huhtikuussa", name:"Espanja huhtikuussa", title:"Espanja huhtikuussa – sää, merivesi ja lämpimät kohteet",
    teaser:"Rannalle vai kaupunkiin? Katso myös, milloin meri lämpenee sinulle sopivaksi.",
    summary:"Missä Espanjassa on lämpimintä huhtikuussa? Vertaa neljän rannikkokohteen säätä ja katso, milloin merivesi lämpenee sinulle sopivaksi.",
    lead:"Huhtikuussa Málagan ja Alicanten seudulla päivän ylin lämpötila on keskimäärin 21 °C, mutta merivesi on vasta noin 16-asteista. Aurinkoisena päivänä rannalla voi jo viihtyä pitkään. Jos haluat uida joka päivä, valitse lämmitetty allas tai siirrä matkaa kesään.",
    month:4, ids:["malaga","alicante","torrevieja","almeria"],
    question:"Missä Manner-Espanjassa on lämpimintä huhtikuussa?",
    answer:"Oppaan kahdeksasta sääasemasta lämpimimmät päivät mitataan Murciassa, keskimäärin 23,3 °C. Asema on sisämaassa. Rannikolla Almería ja Málaga ovat päivisin yhtä lämpimiä, mutta Almerían lentoasemalla sataa kuukaudessa keskimäärin 17 mm ja Málagan lentoasemalla 44 mm.",
    plans:[
      ["Kaupunkiloma Murciassa","Huhtikuussa päivän ja yön lämpötilaero on Murciassa suuri. Yön alin on keskimäärin 9,7 °C. Kävele päivällä Segurajoen varrella ja ota iltaa varten takki mukaan.","/kohteet/murcia/#murcia-paivassa","Murcia kolmessa tai kuudessa tunnissa"],
      ["Rantapäivä Alicantessa","Postiguetin rannalta pääset kävellen vanhaankaupunkiin. Jos merituuli viilentää iltapäivää, vaihda rantapyyhe kävelykenkiin ja jatka Santa Bárbaran linnalle.","/kohteet/alicante/#santa-barbara","Näin pääset linnalle"],
      ["Junalla Aurinkorannikolla","Málagassa ja Fuengirolassa huhtikuun säälukemat perustuvat samaan lentoaseman sääasemaan. Valitse tukikohdaksi Málaga museoiden takia tai Fuengirola, jos haluat aloittaa aamun rantakävelyllä.","/artikkelit/aurinkorannikko-ilman-autoa/#c1","C1-junan asemat ja rantakohteet"],
    ],
    swim:"Huhtikuussa meriveden keskilämpötila on vertailun 24 kohteen edustalla 15,5–16,6 °C. Lämpimintä vesi on Cádizin edustalla. Matalan lahden tai yksittäisen uimarannan lämpötila voi poiketa merialueen keskiarvosta.",
    nextText:"Jos 18-asteinen vesi riittää, toukokuu voi jo sopia Alicantessa. Siellä meriveden keskiarvo on silloin 18,4 °C. Málagassa se jää 17,6 asteeseen.",next:5,
  },
];

export const guides = [...pairs,...months];
export const routeFor = guide => "/artikkelit/" + guide.slug + "/";
export const pairIds = pair => [...pair.sides.map(s=>s[0]), ...(pair.extra ?? [])];
export function relatedForPlace(id) {
  const relevant = pairs.filter(p=>pairIds(p).includes(id));
  return relevant.length ? `<p class="pair-paths">${relevant.map(g=>`<a href="${routeFor(g)}">${g.name}</a>`).join(" ")}</p>` : "";
}
