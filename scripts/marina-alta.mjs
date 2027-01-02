import {returnWalk} from "./return-walk.mjs";
import {shore,plans,airports} from "./javea.mjs";
const comparison = "javea-vai-denia";
const coast = "/artikkelit/costa-blanca/#kartta-";
const carrio = '<a href="https://www.autocarescarrio.es/horarios">Carrión linja 2 ja liikennöintikalenteri</a>';
const hike = "https://denia.net/ruta/final-de-les-rotes-puerto-de-xabia/";
const checked = 'Tarkistettu 15.12.2026. Matkat on pyöristetty <a href="https://routing.openstreetmap.de/">OSRM:n</a> kävelyreiteistä (<a href="https://www.openstreetmap.org/copyright">© OpenStreetMapin tekijät</a>). Ajat on arvioitu 4 km:n tuntivauhdilla ilman taukoja. Karttasovellus voi ehdottaa eri reittiä.';

// Footway access points nearest to the Costa Blanca guide markers, not points on the sand.
const points = {
  old:"38.789315,0.16343", port:"38.792233,0.181837", arenal:"38.774912,0.190828",
  market:"38.840707,0.107939", raset:"38.847598,0.10539", marineta:"38.833008,0.125645",
};
const beachKm = { javea:3.2, denia:1.2, marineta:2.1 };
const km = n => n.toLocaleString("fi-FI",{maximumFractionDigits:1})+" km";
function walk(from,to,label,length,mins) {
  return `<li${from==="market"?' id="ranta-'+to+'"':""}><a href="https://www.google.com/maps/dir/?api=1&amp;origin=${points[from]}&amp;destination=${points[to]}&amp;travelmode=walking">${label} <span aria-hidden="true">↗</span></a><strong>${km(length)} · ${mins} min</strong></li>`;
}

export const marinaGuides = {
  "javea-xabia": {
    title:"Jávea (Xàbia), Espanja – rannat, nähtävyydet ja kartta",
    description:"Millainen lomakohde Jávea on? Vertaa Arenalin hiekkarantaa, satamaa ja vanhaakaupunkia. Katso kartalta kävelymatkat, uimapaikat ja kenttäkyydin pysäkit.",
    introduction:"Jávea eli Xàbia on rantakaupunki Espanjan Costa Blancalla, Dénian eteläpuolella. Sen vanhakaupunki on sisämaassa. Jos haluat aamulla suoraan hiekkarannalle, valitse Arenal. Satamassa ravintolat ja La Gravan kiviranta ovat vierekkäin.",
    links:'<a class="profile-link" href="#rannat">Vertaa rantoja</a><a href="#javea-kartta">Alueet kartalla</a><a href="#kavelymatkat">Kävelymatkat</a><a href="#nahtavyydet">Päivä Jáveassa</a><a href="#kolme-paivaa">3 päivää</a><a href="#viikko">Viikko Jáveassa</a><a href="#kyytivertailu">Laske kyydin hinta</a>',
    html:`<section class="mn-walk" id="kavelymatkat" aria-labelledby="xabia-title">
      <div><p class="eyebrow">Jávea ilman autoa</p><h2 id="xabia-title">Kauanko rannalle kävelee?</h2><p>Jos tarvitset Arenalille kyydin, <a href="#rantamatkat">laske, kannattaako yöpyä lähempänä rantaa</a>. <a href="/artikkelit/javea-vai-denia/#majoitushinta">Vertaa Jávean ja Dénian majoitus- ja matkakuluja</a>.</p>
      <p>Vanhakaupunki on noin 55 metriä La Gravan rantaa ylempänä. Helteellä aloittaisin kirkolta ja kävelisin alamäkeen satamaan. Jos haluat vain hiekkarannalle, suora reitti säästää noin vartin.</p>
      <a href="#javea-bussiasema">Katso kävelymatkat bussiasemalta →</a></div>
      <div><h3>Kävellen yhteen suuntaan</h3><ul>
      ${walk("old","port","Sant Bertomeu – La Grava",2,30)}
      ${walk("port","arenal","La Grava – Arenal",2.3,35)}
      ${walk("old","arenal","Sant Bertomeu – Arenal suoraan",beachKm.javea,50)}
      </ul><p class="small-note">Reitit avautuvat Google Mapsissa. Sataman kautta matkaa Arenalille tulee noin 4,3 km. Varaa kävelyyn noin 65 minuuttia ilman taukoja.</p></div>
    </section>
    ${shore}
    <section class="mn-day" id="nahtavyydet" aria-labelledby="xabia-day"><h2 id="xabia-day">Jávean nähtävyydet päivässä</h2>
      <div><article><h3>Aamu kauppahallilla</h3><p>Aloita Sant Bertomeun kirkolta ja poikkea viereiseen kauppahalliin sen aukioloaikana. Jos saavut <a href="#javea-bussiasema">Xàbian bussiasemalle</a>, kirkolle on noin puoli kilometriä ylämäkeen.</p></article>
      <article><h3>Lounas satamassa</h3><p>Suuntaa Duanes de la Marin kalastajakortteleihin ja kävele La Gravan rantaa pitkin. Jos jatkat Arenalille, matkalla on kivikkoinen Primer Muntanyar. Hiekkaranta alkaa vasta perillä.</p></article>
      <article><h3>Näköala majakan vierestä</h3><p>Varaa Cap de Sant Antonin näköalapaikalle oma retki. Majakka näkyy sataman yläpuolella, mutta rantakatu ei vie sinne. <a href="${hike}">Katso sataman ja majakan välinen polku</a> Dénian reittikuvauksesta, joka kulkee vastakkaiseen suuntaan.</p></article></div>

      <p><strong>Paluumatka Arenalilta.</strong> Tarkista <a href="https://www.denibus.es/lineas-regulares/">Jávean paikallisbussin aikataulu</a> ennen rannalle lähtöä. Jos jatkat Déniaan, tarkista erikseen ${carrio}.</p>
      <p class="small-note">${checked} Korkeusero on arvio <a href="https://open-meteo.com/en/docs/elevation-api">Open-Meteon maastomallista</a>. <a href="https://www.xabia.org/bd/archivos/archivo1270.pdf">Jávean rannat ja näköalapaikat (PDF)</a>.</p>
    </section>${plans}${airports}`,
  },
  denia: {
    title:"Dénia, Espanja – rannat, linna ja matka Alicantesta | Espanjaopas",
    description:"Alicanten keskustasta Déniaan bussilla vai junalla? Katso, miten pääset linnalle ilman portaita ja paljonko aikaa jää rannalle. Vertaa kahta kävelyreittiä.",
    introduction:"Dénia on satamakaupunki Espanjan Costa Blancalla Alicanten ja Valencian välissä. Jos haluat nähdä linnan ja käydä uimassa saman päivän aikana, valitse Punta del Rasetin hiekkaranta. Kauppahallilta kävelet sinne noin 20 minuutissa.",
    links:'<a class="profile-link" href="#rannat">Rannat ja bussit</a><a href="#linna">Päivä Déniassa</a><a href="#alicantesta">Alicantesta Déniaan</a><a href="#retkiaika">Kävelylaskuri</a>',
    html:`<section class="mn-walk" id="rannat" aria-labelledby="denia-title">
      <div><p class="eyebrow">Dénian rannat</p><h2 id="denia-title">Les Marines vai Les Rotes?</h2><p>Jos löydät edullisen asunnon kaukaa Les Marinesin varrelta, tarkista myös iltabussin aikataulu ennen varausta. <a href="/artikkelit/javea-vai-denia/#majoitushinta">Vertaa Jávean ja Dénian majoitus- ja matkakuluja</a>.</p>
      <p><strong>Hiekkaa ja lyhyt matka keskustaan.</strong> Aloita Punta del Rasetista. Les Marines eli Las Marinas jatkuu pitkälle pohjoiseen. Jos asunto on kauempana, tarkista linjan L3 lähin pysäkki.</p>
      <p><strong>Rantakävely ja kalliopoukamat.</strong> Lähde Marineta Cassianan hiekkarannalta ja jatka Les Rotesin suuntaan. Polulla vuorottelevat asfaltti ja hiekkapohja. Paluuseen sopii linja L4.</p></div>
      <div><h3>Kauppahallilta rantaan</h3><ul>
      ${walk("market","raset","Punta del Raset",beachKm.denia,20)}
      ${walk("market","marineta","Marineta Cassiana",beachKm.marineta,30)}
      </ul><p class="small-note">Matkat yhteen suuntaan. Reitit avautuvat Google Mapsissa.</p>
      <p><a href="https://www.busdenia.com/es/informacion-de-lineas/994">BusDénian linjat ja aikataulut</a> · <a href="https://denia.net/ruta/ruta-2-marineta-cassiana-paseo-de-les-rotes/">Les Rotesin rantareitti</a></p></div>
    </section>
    ${returnWalk("Paljonko aikaa jää rannalle?", "Laske aika kauppahallilta rannalle ja takaisin. Jos jatkat bussilla tai junalla, vähennä ensin aika, jonka tarvitset asemalle siirtymiseen.",[["Punta del Raset",beachKm.denia,"#ranta-raset"],["Marineta Cassiana",beachKm.marineta,"#ranta-marineta"]])}
    <section class="mn-day" id="linna" aria-labelledby="denia-day"><h2 id="denia-day">Päivä Déniassa linnalta merelle</h2>
      <div><article><h3>Aamulla linnaan</h3><p>Sisäänkäynti on Carrer de Sant Francescilla. Plaça de la Constitució ‑aukiolta pääset portille kaupungintalon viereisiä portaita. Jos haluat välttää portaat, kierrä Loreton ja Sant Narcísin kautta. Nousua on silti.</p></article>
      <article><h3>Lounaalle satamaan</h3><p>Varaa linnaan noin tunti. Laskeudu sitten kauppahallille ja seuraa Marqués de Campoa kohti merta. Käänny satamassa vasemmalle Baix la Marin vanhoihin kalastajakortteleihin.</p></article>
      <article><h3>Iltapäivällä rannalle</h3><p>Jatka Baix la Marista pohjoiseen Punta del Rasetille. Jos kävelisit mieluummin kalliorannalla, säästä askelia ja matkusta ensin L4-bussilla Les Rotesiin. Kävele takaisin kohti Marineta Cassianaa.</p></article></div>
      <p><strong>Linnan pääsylippu maksaa aikuiselta 3 € ja 8–16-vuotiaalta 1 €.</strong> Kahden aikuisen ja kahden 8–16-vuotiaan liput maksavat yhteensä 8 €. Viimeinen sisäänpääsy on puoli tuntia ennen sulkemista. <a href="https://denia.net/que-visitar/castillo-de-denia/">Tarkista linnan kausittaiset aukioloajat ja liput</a>.</p>
      <h2 id="alicantesta">Alicanten keskustasta Déniaan – bussi vai TRAM?</h2>
      <p><strong>Jos haluat välttää vaihdon,</strong> etsi <a href="https://www.alsa.es/es/ruta/alicante-denia">Alsan aikataulusta</a> suora vuoro Alicanten linja-autoasemalta. Vertaa myös saapumisaikoja, sillä osa busseista pysähtyy matkan varrella useammin. Katso <a href="${coast}denia-bussiasema">Dénian bussiasema kartalta</a>.</p>
      <p><strong>Jos valitset rannikkoa pitkin kulkevan junan,</strong> ota Alicantesta TRAMin linja 1 Benidormiin ja vaihda siellä linjalle 9. Tarkista <a href="https://www.tramalacant.es/ca/consulta-horaris-i-planificador/">koko matkan aikataulu</a> myös paluusuuntaan. <a href="${coast}denia-tram">Dénian TRAM-asema</a> on eri puolella keskustaa kuin linja-autoasema.</p>
      <p>Jos tulet suoraan lennolta, <a href="/artikkelit/javea-vai-denia/#kenttamatkat">vertaa Alicanten ja Valencian lentoasemakuljetuksia</a>. Jos jatkat Jáveaan, <a href="/kohteet/javea-xabia/#kavelymatkat">vertaa kävelymatkoja satamaan ja Arenalin rannalle</a> ja tarkista <a href="https://www.autocarescarrio.es/horarios">Carrión linjan 2 aikataulu</a>.</p>
      <p>Jos käyt myös Montgón ympäristössä tai syrjäisillä rannoilla, <a href="/artikkelit/autonvuokraus-espanjassa/#laskuri">laske auton hinta pelkille retkipäiville</a>. Lisää pysäköinti ja matka vuokraamolle.</p>
      <p class="small-note">${checked}</p>
    </section>`,
  },
};

function beachWalks() {
  const legs = [["Jávea","Sant Bertomeu – Arenal",beachKm.javea,"javea-xabia/#kavelymatkat"],["Dénia","Kauppahalli – Punta del Raset",beachKm.denia,"denia/#rannat"]];
  return `<section class="mn-count" id="rantamatka" aria-labelledby="mn-title">
    <h2 id="mn-title">Paljonko kävelyä rantapäivistä kertyy?</h2>
    <p>Oletetaan, että asut vanhassakaupungissa ja kävelet hiekkarannalle ja takaisin kerran päivässä. Yhdestä rantapäivästä kertyy Jáveassa 6,4 km ja Déniassa 2,4 km.</p>
    <label hidden for="mn-days">Rantapäiviä <select id="mn-days">${Array.from({length:14},(_,i)=>`<option${i===2?" selected":""}>${i+1}</option>`).join("")}</select></label>
    <div aria-live="polite" aria-atomic="true">
      <h3>3 rantapäivää yhteensä</h3>
      ${legs.map(([place,label,length,url])=>`<div class="mn-line" data-roundtrip="${length*2}"><a href="/kohteet/${url}">${place} · ${label}</a><strong>${km(length*6)}</strong></div>`).join("")}
    </div>
    <p class="small-note">Laskelma käyttää pyöristettyjä kävelymatkoja. Kohteen nimestä pääset oppaan reittilinkkeihin. Jos asutkin Arenalilla, voit säästää pitkän kävelyn sille päivälle, jona käyt vanhassakaupungissa.</p>
    <script type="module" src="/assets/beach-walks.mjs"></script>
  </section>`;
}

export const marinaPair = {
  slug:comparison, name:"Jávea vai Dénia?", title:"Jávea vai Dénia? Majoitus, rannat ja loman hinta",
  teaser:"Valitse majoitusalue, vertaa loman hintaa ja laske kävelymatka rannalle.",
  summary:"Jávea vai Dénia ilman autoa? Vertaa rantoja ja kuutta majoitusaluetta. Laske lentojen ja kyytien hinta Alicanten tai Valencian lentoasemalta ja takaisin.",
  topic:"Costa Blanca", month:5,
  lead:"Valitse Dénia, jos haluat asua vanhankaupungin lähellä ja kävellä päivittäin hiekkarannalle. Jávean Arenal sopii paremmin, jos vietät illatkin mieluiten rannan äärellä ja käyt keskustassa vain kerran tai pari.",
  sides:[
    ["javea-xabia","Kun ranta on loman keskipiste","Etsi asunto Arenalin rantakadun läheltä. Jos ilmoituksessa lukee Duanes de la Mar, olet satamassa. Siellä lähin ranta on kivikkoinen La Grava, ja Arenalille kertyy yli kaksi kilometriä kävelyä.","arenal","Arenalin hiekkaranta"],
    ["denia","Kun haluat myös kaupungille","Katso ensin Baix la Marin ja Punta del Rasetin välistä aluetta. Sieltä voit kävellä illalliselle satamaan. Pelkkä maininta Les Marinesista voi tarkoittaa myös majoitusta usean bussipysäkin päässä.","punta-raset","Punta del Raset"],
  ],
  walkPlanner:beachWalks(),
  question:"Voiko toisessa kaupungissa käydä päiväseltään?",
  story:`Kyllä. Jos lähdet Jávean Arenalilta, varaa ensin aikaa matkaan <a href="/kohteet/javea-xabia/#javea-bussiasema">Xàbian bussiasemalle</a>. Tarkista ${carrio} molempiin suuntiin. Jos jäät Jáveaan pidemmäksi aikaa, katso <a href="/kohteet/javea-xabia/#viikko">ehdotus viikon ohjelmaksi</a>. Katso myös <a href="${coast}denia-bussiasema">Dénian bussiaseman sijainti</a> ennen paluuta.`,
  tip:`<a href="/kohteet/denia/#alicantesta">Alicantesta Déniaan bussilla tai junalla</a> · <a href="/kohteet/javea-xabia/#javea-kartta">Etsi majoitusalue Jávean kartalta</a> tai <a href="/kohteet/javea-xabia/#rannat">vertaa viittä rantaa</a>. Jos haluat patikoida, <a href="${hike}">Les Rotesin päästä Jávean satamaan</a> on 8,8 km yhteen suuntaan. Kaupungin arvion mukaan kävelyyn menee vajaat kolme tuntia. Pääset lähtöpaikalle Déniasta L4-bussilla. Varaa aikaa myös taukoihin ja kävelyyn satamasta paluubussille.`,
  note:"Dénian ilman lämpötilat ja sateet perustuvat Valencian, Jávean Alicanten sääasemaan. Pieniä eroja ei kannata käyttää kohdevalinnan perusteena. Merilämpötilat perustuvat samaan merialueen havaintoruutuun. Lukema ei kerro yksittäisen poukaman veden lämpötilaa.",
  route:["costa-blanca/#kartta-javea-xabia-bussiasema","Xàbian bussiasema kartalla"],related:"costa-blanca-vai-costa-calida",
};
