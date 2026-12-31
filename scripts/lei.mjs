import { amount } from "./lei-neighborhoods.mjs";

const urls = {
  "city_car_lei": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_winter_city_car_lei&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falmeria%2Flei",
  "city_car_agp": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_winter_city_car_agp&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Fmalaga%2Fagp",
  "city_fly_agp": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_winter_city_fly_agp&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "city_agp_city": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_winter_city_agp_city&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fmalaga-airport-almeria",
  "port_car_lei": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_winter_port_car_lei&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falmeria%2Flei",
  "port_car_agp": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_winter_port_car_agp&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Fmalaga%2Fagp",
  "port_fly_agp": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_winter_port_fly_agp&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "port_agp_port": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_winter_port_agp_port&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fes%2Fspain%2Fmalaga-airport-almerimar",
  "city_lei_city": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_winter_city_lei_city&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falmeria-airport-almeria",
  "fly_pair": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_lei_fly_pair&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falmeria-spain%2F",
  "fly_port": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_lei_fly_port&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falmeria-spain%2F",
  "car_pair": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_lei_car_pair&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falmeria",
  "fly_city": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_lei_fly_city&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falmeria-spain%2F"
};
const ad=(id,partner,label)=>`<a class="lei-ad" href="${urls[id].replaceAll("&","&amp;")}" target="_blank" rel="sponsored" referrerpolicy="no-referrer"><small>Mainoslinkki · ${partner}</small>${label} ↗</a>`;
const flight=id=>ad("fly_"+id,"Kiwi.com","Lennot Helsingistä Almeríaan");
const car=id=>ad("car_"+id,"EconomyBookings","Vuokra-autot Almeríassa");
const costLink='<a href="/artikkelit/almeria-vai-almerimar/#matkahinta">Laske, paljonko majoituksen jälkeen jää varaa autoon</a>';
const maps="https://www.google.com/maps/dir/?api=1&amp;travelmode=walking&amp;";
export const leiStyle='<link rel="stylesheet" href="/assets/lei.css">';
function arrival(key) {
  const port = key==="port";
  const destination = port ? "Almerimariin" : "Almeríaan";
  const connection = port ? `<p>El Ejidosta satamaan kulkee <a href="https://www.culturaelejido.com/bus-urbano-linea-11/">linja 11</a>. Etsi pysäkki Calle del Faro – Puerto de Almerimar. Tarkista viikonloppuna myös <a href="https://www.culturaelejido.com/bus-urbano-linea-21/">linja 21</a> ja <a href="/artikkelit/costa-de-almeria-ilman-autoa/#talviasunto-ilman-autoa">sunnuntain paluuyhteydet</a>.</p>` : "";
  return `<section class="lei lw-air" id="lentokentat">
    <p class="eyebrow">Lennot ja jatkoyhteydet</p>
    <h2>${port?"Miten Almerimariin pääsee Suomesta?":"Almerían vai Málagan lentokenttä?"}</h2>
    <p>${port?"Vertaa ensin, kummalta kentältä ehdit samana päivänä El Ejidoon ja sieltä vielä satamaan. Jos illan viimeinen bussi on jo mennyt, lisää matkan hintaan kyyti suoraan majapaikkaan.":"Almerían kentältä pääset kaupunkiin yhdellä bussilla. Jos löydät edullisen lennon Málagaan, tarkista ensin, ehditkö Almeríaan lähtevään bussiin ja miten pääset paluulennolle."}</p>
    <div class="lei-grid">
      <article><h3>Almerían kentältä (LEI)</h3>
        <p>Ota <a href="https://www.aena.es/es/almeria/como-llegar/autobus.html">bussi 30</a> kaupunkiin. ${port?'Tarkista <a href="https://www.surbusalmeria.es/tiempos-de-espera/linea/30">pysäkit</a> ja varaa aikaa vaihtoon. Jatka Almerían linja-autoasemalta <a href="https://siu.ctal.es/es/horarios_origen_destino.php?ida=10&amp;vuelta=26">seutubussilla El Ejidoon</a>.':'Katso <a href="https://www.surbusalmeria.es/tiempos-de-espera/linea/30">Surbusin pysäkkiluettelosta</a> lähin pysäkki sekä meno- että paluumatkalle. Tarkista <a href="https://www.surbusalmeria.es/linea/30">viimeinen vuoro</a> ennen lennon varaamista.'}</p>
        <p>Katso <a href="https://www.aena.es/es/almeria/aerolineas-y-destinos/destinos-del-aeropuerto-de-almeria.html">Almerían lentoyhteydet</a>. Jos lennät vaihdolla, tarkista, ovatko lennot samalla lipulla.</p>
      </article>
      <article><h3>Málagan kentältä (AGP)</h3>
        <p><a href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html">C1-juna</a> vie kentältä Málaga María Zambranon asemalle noin 8 minuutissa. Kävele viereiselle <a href="https://www.alsa.es/es/estaciones/estacion-malaga">linja-autoasemalle</a>.</p>
        <p>${port?'Etsi <a href="https://www.alsa.es/">Alsan sivuilta</a> vuoro Málagan linja-autoasemalta El Ejidoon. Tarkista, vaatiiko vuoro vaihtoa ja mistä paikallisbussi satamaan lähtee.':'Valitse <a href="https://www.alsa.es/es/ruta/malaga-almeria">Alsan Almerían-vuoroista</a> lähtö linja-autoasemalta. Laske junamatkan lisäksi aikaa laukkujen noutoon, junan odottamiseen ja vaihtoon.'}</p>
      </article>
    </div>
    ${connection}
    <form hidden data-calc="air" autocomplete="off">
      <h3>Kumpi reitti tulee halvemmaksi?</h3>
      <p>Laske mukaan matkatavarat. Merkitse jatkomatkoihin koko seurueen liput tai kyydit kentältä perille ja takaisin. Jos vuokraat auton, lisää myös polttoaine ja pysäköinti.</p>
      <label>Matkustajia<select name="people">${Array.from({length:10},(_,i)=>`<option${i===1?" selected":""}>${i+1}</option>`).join("")}</select></label>
      <div class="lw-head"><strong>Almería</strong><strong>Málaga</strong></div>
      ${["Meno-paluulento / henkilö","Jatkomatkat yhteensä"].map((name,j)=>`<fieldset><legend>${name} (€)</legend><div class="lw-line">${["Almería","Málaga"].map((area,i)=>amount(i,j,area,name)).join("")}</div></fieldset>`).join("")}
      <div class="lw-line">${["Almería","Málaga"].map(name=>`<div class="lw-total"><span>${name}</span> <strong>–</strong></div>`).join("")}</div>
      <p class="lei-result" role="status"></p><button type="reset">Tyhjennä</button>
    </form>
    <details class="lw-offers"><summary>Katso lentojen, kyytien ja autonvuokrauksen hinnat</summary>
      <p>Haut avautuvat kumppaneiden sivuilla. Tarkista päivät ja noutopaikka. Katso, onko kyydin hinta yhteen suuntaan vai molemmille matkoille.</p>
      <div class="lei-grid">${["lei","agp"].map((airport,i)=>`<div><h3>${i?"Málaga":"Almería"} · ${airport.toUpperCase()}</h3>
        ${i?ad(key+"_fly_agp","Kiwi.com","Lennot Helsingistä Málagaan"):flight(key)}
        ${!i && port ? '<a class="lw-direct" href="#trip-extra-title">Suora kyyti Almerían kentältä satamaan ↓</a>' : ad(i?key+"_agp_"+key:"city_lei_city","Kiwitaxi",`Kyyti ${i?"Málagan":"Almerían"} kentältä ${destination}`)}
        ${ad(key+"_car_"+airport,"EconomyBookings",`Vuokra-auto ${i?"Málagan":"Almerían"} kentältä`)}
      </div>`).join("")}</div>
    </details>
    <small>Yhteydet tarkistettu 27.12.2026. Varmista oman matkapäiväsi vuorot liikennöitsijältä.</small>
  </section>`;
}

export const leiPages={
almeria:`<section class="lei" id="kaupunkipaiva">
<p class="eyebrow">Almería kävellen</p>
<h2>Almerían nähtävyydet päivässä tai viikonlopussa</h2>
<p>Jos sinulla on vain yksi päivä, aloita Alcazabasta ja laskeudu sieltä vanhaankaupunkiin. Jätä auto pois keskustapäivästä. Viikonloppuna voit käyttää toisen päivän rantakävelyyn tai retkeen Cabo de Gataan.</p>
<div class="lei-grid">
<article><p class="eyebrow">Aamu · Alcazaba</p><h3>Ensin ylös linnoitukseen</h3>
<p>Suunnista Calle Almanzorille. Nouse linnoitukselle ennen lounasta, sillä sunnuntaisin se sulkeutuu jo iltapäivällä. Maanantaisin Alcazaba on yleensä kiinni. Jos olet kaupungissa sunnuntain ja maanantain, käy siellä sunnuntaina.</p>
<a href="https://www.juntadeandalucia.es/organismos/culturapatrimoniohistoricoydeporte/areas/cultura/museos-arte/directorio-museos/detalle/2597.html">Tarkista Alcazaban aukiolo ja poikkeuspäivät</a></article>
<article><p class="eyebrow">Iltapäivä · Vanha keskusta</p><h3>Katedraalilta merelle</h3>
<p>Kävele Plaza de la Constituciónin kautta katedraaliaukiolle. Pidä lounastauko kujilla ja jatka Parque Nicolás Salmeróniin. Jos nousu linnoitukselle tuntuu raskaalta, aloita päivä suoraan aukiolta.</p>
<a href="${maps}origin=Alcazaba+de+Almeria&amp;waypoints=Plaza+de+la+Constitucion+Almeria%7CCatedral+de+Almeria&amp;destination=Parque+Nicolas+Salmeron+Almeria">Avaa kävelyreitti Google Mapsissa ↗</a></article>
</div>
<h3>Toinen päivä rannalla vai Cabo de Gatassa?</h3>
<p><strong>Lyhyt päivä.</strong> Kävele El Zapillon rantakatua itään kohti Auditorio Maestro Padillaa. Jos haluat jatkaa, <a href="https://www.turismodealmeria.org/en/playas/new-almeria/">Nueva Almerían ranta</a> alkaa auditorion jälkeen. Jos tuuli käy lännestä, säästä voimia paluumatkalle.</p>
<p><strong>Päiväretki bussilla.</strong> M-202 lähtee Estación Intermodalilta. Jää pois pysäkillä Cabo de Gata – Pueblo, jos haluat kävellä kylän rannalla ja jäädä lounaalle. Matkaan kuluu aikataulun mukaan noin 50 minuuttia suuntaansa. Majakka on eri paikassa. Jos haluat kiertää useita poukamia, tarkista <a href="#trip-extra-title">retken lähtöpaikka ja kuljetus</a>.</p>
<p><a href="https://siu.ctal.es/es/horarios_origen_destino.php?ida=10&amp;vuelta=17">M-202 kylään</a> · <a href="https://siu.ctal.es/es/horarios_origen_destino.php?ida=17&amp;vuelta=10">Paluubussi Almeríaan</a></p>
<h3>Missä asua talvella ilman autoa?</h3>
<p>Jos iltasi kuluvat tapasbaareissa, valitse vanha keskusta. Jos aloitat joka aamun kävelyllä meren äärellä, katso El Zapilloa. Useita bussiretkiä varten etsi asuntoa aseman ja keskustan välistä. <a href="#majoitusalueet">Vertaa kolmen alueen kävelyreittejä</a>.</p>
<p>Kuukauden vuokrausta varten pyydä kuva olohuoneesta talvisena iltapäivänä. Kysy, missä huoneissa on lämmitys ja sisältyykö sähkö vuokraan. Harkitsetko myös <a href="/kohteet/almerimar/#satama-arki">Almerimarin satamaa</a>? ${costLink}.</p>
<small>Nähtävyyksien aukiolo ja retkibussi tarkistettu 21.12.2026.</small></section>${arrival("city")}`,
almerimar:`<section class="lei" id="satama-arki">
<p class="eyebrow">Talviloma Almerimarissa</p>
<h2>Satama vai ranta talveksi?</h2>
<p>Ilman autoa satama on kätevä valinta, jos käyt usein ulkona syömässä. Jos taas kävelet joka aamu meren äärellä, katso ensin <a href="#aluekartta">rannoilta johtavat reitit kauppaan</a>.</p>
<div class="lei-grid">
<article><h3>Satama ja arjen palvelut</h3><p>Tarkista nämä kolme paikkaa ennen varausta. Ruokakauppa <a href="#alue-1">Covirán</a> on osoitteessa Calle La Goleta 12, <a href="https://farmaciaalmerimar.es/contacto">apteekki</a> osoitteessa Calle Galera 30 ja bussipysäkki Calle del Farolla.</p>
<a href="${maps}origin=Calle+del+Faro+Almerimar&amp;waypoints=Calle+La+Goleta+12+Almerimar&amp;destination=Calle+Galera+30+Almerimar">Pysäkiltä kaupan kautta apteekkiin ↗</a></article>
<article><h3>Rantakatu kotiovella</h3><p>Ponientella etsi asuntoa matkailutoimiston puoleisesta päästä, jos käyt usein satamassa. Levantella voit lähteä suoraan pitkälle rantakävelylle. Talvella tarkista lähiravintolan aukiolo ja kysy, osuuko parvekkeelle iltapäiväaurinko.</p>
<a href="#satamakavely">Katso molemmat rantareitit</a></article></div>
<p><a href="/espanja-ilman-autoa/?kohde=almerimar#autottomuustesti">Vertaa viikon matkakuluja Almerimarissa</a>. Jos käyt <a href="/kohteet/almeria/#kaupunkipaiva">Almerían vanhassakaupungissa</a> vain kerran, et välttämättä tarvitse autoa koko lomaksi. ${costLink}.</p>
<small>Palveluiden osoitteet tarkistettu 21.12.2026.</small></section>${arrival("port")}`
};
const wishes=[
 ["Mistä haluat lähteä aamulla?", "Vanhan keskustan kujilta", "Suoraan rantakävelylle"],
 ["Miten vietät retkipäivät?", "Bussilla eri kohteisiin", "Lähirannoilla tai vuokra-autolla"],
 ["Mitä haluat illalta?", "Paljon ravintoloita kävelymatkan päässä", "Kierroksen venesatamassa"]
];
const inputs=[
 ["stay","Majoitus lisämaksuineen",560,455],
 ["ride","Kenttäkyydit ja muut matkat",40,120],
 ["days","Vuokrapäivät",0,3],
 ["rate","Autovuokra päivässä",35,35],
 ["extra","Polttoaine ja pysäköinti yhteensä",0,30]
];
export const leiCompare=`<section class="lei" id="lomavalinta">
<p class="eyebrow">Kaupunki vai venesatama?</p>
<h2>Kumpi sopii sinun lomaasi?</h2>
<p>Almeríassa bussiretket on helppo aloittaa keskusasemalta. Almerimarissa voit viettää viikon sataman ja kahden rannan tuntumassa. Jos molemmat houkuttelevat, vertaa myös kuluja.</p>
<div id="lei-pick" hidden>${wishes.map(([q,...opts],i)=>`<fieldset><legend>${q}</legend><div class="lei-grid">${opts.map((t,v)=>`<label><input type="radio" name="lei${i}" value="${v}">${t}</label>`).join("")}</div></fieldset>`).join("")}
<p class="lei-result" role="status">Valitse kustakin parista itsellesi sopivampi vaihtoehto.</p></div>
<p><a href="/kohteet/almeria/#kaupunkipaiva">Päivä Almeríassa</a> · <a href="/kohteet/almerimar/#satama-arki">Talvi Almerimarissa</a></p>
<p>Katso matkat ruokakauppaan, ravintoloihin ja rannalle <a href="/kohteet/almeria/#aluekartta">Almerían kartalta</a> ja <a href="/kohteet/almerimar/#aluekartta">Almerimarin kartalta</a>.</p>
</section>
<section class="lei" id="matkahinta"><p class="eyebrow">Matkabudjetti · Koko seurue</p>
<h2>Paljonko auto muuttaa loman hintaa?</h2>
<p>Viikon esimerkissä Almerimarin majoitus on 105 € halvempi. Jos kyyteihin kuluu siellä 80 € enemmän, säästöä jää 25 € ennen auton vuokraamista.</p>
<p>Oletko lähdössä koko talveksi? Vertaa ensin asumiskuluja <a href="/kohteet/almeria/#talvikulut">Almerían kolmella alueella</a> tai <a href="/kohteet/almerimar/#talvikulut">satamassa ja rannoilla</a>. Laske myös <a href="/kohteet/almerimar/#lentokentat">Málagan ja Almerían lentojen hinta jatkomatkoineen Almerimariin</a>.</p>
<h3 id="auton-tarve">Milloin vuokra-auto kannattaa?</h3>
<p>Jos vietät viikon sataman rannoilla, tarkista ensin meno- ja paluukyyti. Jos taas palaat retkiltä vasta viimeisen bussin jälkeen, vertaa taksikuluja auton vuokraan pelkiksi retkipäiviksi. <a href="/artikkelit/costa-de-almeria-ilman-autoa/#paluu">Tarkista myös sunnuntain paluuyhteys</a>.</p>
<p>Lisää majoitukseen loppusiivous, liinavaatteet ja erikseen laskutettava sähkö. Jätä palautettava vakuus pois. Vaihda esimerkkihinnat omiin tarjouksiisi. Käytä molemmissa samaa matka-aikaa. Jos haet auton kentältä, poista sen korvaamat kyydit. Lisää päivävuokraan myös vakuutukset.</p>
<form hidden id="lei-form">
<div class="lei-party">
<label for="lei-nights">Öitä<input id="lei-nights" type="number" min="1" max="365" required value="7"></label>
${["Aikuisia","Lapsia"].map((label,i)=>`<label for="lei-party-${i}">${label}<select id="lei-party-${i}">${Array.from({length:13},(_,n)=>n).filter(n=>n||i).map(n=>`<option${n===(i?0:2)?" selected":""}>${n}</option>`).join("")}</select></label>`).join("")}
</div><p>Anna hinnat koko seurueelle ja koko ajalta. Öiden ja matkustajien määrä ei muuta tarjousten hintoja.</p>
<label class="lei-shared">Samat kulut molemmissa, esim. lennot ja ruoka (€)<input type="number" min="0" max="999999" step=".01" required value="0" name="common"></label>
<div class="lei-grid">${["Almería","Almerimar"].map((name,i)=>`<fieldset><legend>${name}</legend>${inputs.map(([key,label,...vals])=>`<label>${label}${key==="days"?"":" (€)"}<input name="${key+i}" type="number" required min="0" max="${key==="days"?365:999999}" step="${key==="days"?1:".01"}" value="${vals[i]}"></label>`).join("")}</fieldset>`).join("")}</div>
<div class="lei-result" role="status"></div>
<button type="reset">Palauta viikon esimerkki</button>
</form>
<details><summary>Mitä laskuri laskee?</summary><p>Laskuri laskee kummallekin matkalle majoituksen, kyydit ja yhteiset kulut. Auton hinta saadaan kertomalla päivävuokra vuokrapäivien määrällä. Lisäksi maksat polttoaineesta ja pysäköinnistä. Jos et vuokraa autoa, merkitse päivien määräksi nolla. Silloin myös polttoaine ja pysäköinti jäävät pois.</p></details>
<p>Harkitsetko myös itärannikkoa? <a href="/kohteet/vera/#vera-kulut">Vertaa Veran, Garruchan ja Mojácarin majoituksia ja bussimatkoja</a>.</p>
<p>Hae hinnat samoille päiville. Tarkista auton noutopaikka ja paluulennon vaatima palautusaika. <a href="#trip-extra-title">Vertaa myös kenttäkyytejä</a>.</p>
<div class="lei-grid">${flight("pair")}${car("pair")}</div></section>`;
