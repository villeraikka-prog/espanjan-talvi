const urls = {
  "car_port": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_lei_car_port&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falmeria",
  "ride_city": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_lei_ride_city&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falmeria-airport",
  "fly_pair": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_lei_fly_pair&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falmeria-spain%2F",
  "fly_port": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_lei_fly_port&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falmeria-spain%2F",
  "car_pair": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_lei_car_pair&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falmeria",
  "fly_city": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_lei_fly_city&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falmeria-spain%2F"
};
const ad=(id,partner,label)=>`<a class="lei-ad" href="${urls[id].replaceAll("&","&amp;")}" target="_blank" rel="sponsored" referrerpolicy="no-referrer"><small>Mainoslinkki · ${partner}</small>${label} ↗</a>`;
const flight=id=>ad("fly_"+id,"Kiwi.com","Lennot Helsingistä Almeríaan");
const car=id=>ad("car_"+id,"EconomyBookings","Vuokra-autot Almeríassa");
const costLink='<a href="/artikkelit/almeria-vai-almerimar/#matkahinta">Vertaa majoituksen ja liikkumisen yhteishintaa</a>';
const maps="https://www.google.com/maps/dir/?api=1&amp;travelmode=walking&amp;";
export const leiStyle='<link rel="stylesheet" href="/assets/lei.css">';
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
<h3>Lentokentältä keskustaan</h3>
<p><a href="https://www.aena.es/es/almeria/como-llegar/autobus.html">Linja 30</a> kulkee Almerían lentoasemalta keskustaan. Katso majoitusta lähin pysäkki. Jos lento saapuu viimeisen vuoron jälkeen, vertaa etukäteen varattua kyytiä taksiin.</p>
<div class="lei-grid">${flight("city")}${ad("ride_city","Kiwitaxi","Kyydit Almerían lentoasemalta")}</div>
<small>Aukiolo ja bussiyhteydet tarkistettu 21.12.2026. Tarkista matkustuspäiväsi vuorot ennen lähtöä.</small></section>`,
almerimar:`<section class="lei" id="satama-arki">
<p class="eyebrow">Talviloma Almerimarissa</p>
<h2>Satama vai ranta talveksi?</h2>
<p>Jos tulet talveksi ilman autoa, aloita majoitushaku satamasta. Rantakatu sopii pitkistä aamukävelyistä pitävälle. Kokeile silti kartalla, kuinka pitkä matka kaupasta tulee kotiovelle, kun kierrät satama-altaat.</p>
<div class="lei-grid">
<article><h3>Satama ja arjen palvelut</h3><p>Kokeile kartalla kolmea osoitetta ennen varausta. Ruokakauppa <a href="https://tutienda.coviran.es/coviranalmerimar">Covirán</a> on osoitteessa Calle La Goleta 12, <a href="https://farmaciaalmerimar.es/contacto">apteekki</a> osoitteessa Calle Galera 30 ja bussipysäkki Calle del Farolla.</p>
<a href="${maps}origin=Calle+del+Faro+Almerimar&amp;waypoints=Calle+La+Goleta+12+Almerimar&amp;destination=Calle+Galera+30+Almerimar">Pysäkiltä kaupan kautta apteekkiin ↗</a></article>
<article><h3>Rantakatu kotiovella</h3><p>Ponientella etsi asuntoa matkailutoimiston puoleisesta päästä, jos käyt usein satamassa. Levantella voit lähteä suoraan pitkälle rantakävelylle. Talvella tarkista lähiravintolan aukiolo ja kysy, osuuko parvekkeelle iltapäiväaurinko.</p>
<a href="#satamakavely">Katso molemmat rantareitit</a></article></div>
<h3>Miten Almerimariin pääsee Suomesta?</h3>
<p>Hae lentoja Almerían kentälle (LEI) esimerkiksi Madridin tai Barcelonan kautta. Tarkista <a href="https://www.aena.es/es/almeria/aerolineas-y-destinos/destinos-del-aeropuerto-de-almeria.html">Almerían lentoyhteydet</a> ja katso, ovatko lennot samalla lipulla. Jätä erillisillä lipuilla aikaa myös laukkujen noutoon.</p>
<ol><li>Ota kentältä <a href="https://www.aena.es/es/almeria/como-llegar/autobus.html">bussi 30 Almeríaan</a>. Varaa aikaa siirtymiseen Estación Intermodalille.</li>
<li>Jatka bussilla El Ejidoon ja vaihda siellä <a href="https://www.culturaelejido.com/bus-urbano-linea-11/">linjalle 11</a>. Sataman pysäkki on Calle del Faro – Puerto de Almerimar.</li>
<li>Jos viimeinen jatkoyhteys ei sovi lennolle, katso <a href="#trip-extra-title">suora kenttäkyyti satamaan</a>. Viikon autovuokraa kannattaa verrata myös kahteen kenttäkyytiin ja yhden päivän autovuokraan.</li></ol>
<p><a href="/espanja-ilman-autoa/?kohde=almerimar#autottomuustesti">Vertaa viikon matkakuluja Almerimarissa</a>. Jos käyt <a href="/kohteet/almeria/#kaupunkipaiva">Almerían vanhassakaupungissa</a> vain kerran, et välttämättä tarvitse autoa koko lomaksi. ${costLink}.</p>
<div class="lei-grid">${flight("port")}${car("port")}</div>
<small>Palveluiden osoitteet ja liikenneyhteydet tarkistettu 21.12.2026. Tarkista vielä viikonlopun paluuvuorot.</small></section>`
};
const wishes=[
 ["Mistä haluat lähteä aamulla?", "Vanhan keskustan kujilta", "Suoraan rantakävelylle"],
 ["Miten vietät retkipäivät?", "Bussilla eri kohteisiin", "Lähirannoilla tai vuokra-autolla"],
 ["Mitä haluat illalta?", "Paljon ravintoloita kävelymatkan päässä", "Kierroksen venesatamassa"]
];
const inputs=[
 ["stay","Majoitus koko ajalta",560,455],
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
</section>
<section class="lei" id="matkahinta"><p class="eyebrow">Matkabudjetti · Koko seurue</p>
<h2>Paljonko auto muuttaa loman hintaa?</h2>
<p>Viikon esimerkissä Almerimarin majoitus on 105 € halvempi. Jos kyyteihin kuluu siellä 80 € enemmän, säästöä jää 25 € ennen auton vuokraamista.</p>
<p>Vaihda esimerkkihinnat omiin tarjouksiisi. Käytä molemmissa samaa matka-aikaa. Jos haet auton kentältä, poista sen korvaamat kyydit. Lisää päivävuokraan myös vakuutukset.</p>
<form hidden id="lei-form">
<label class="lei-shared">Samat kulut molemmissa, esim. lennot ja ruoka (€)<input type="number" min="0" max="999999" step=".01" required value="0" name="common"></label>
<div class="lei-grid">${["Almería","Almerimar"].map((name,i)=>`<fieldset><legend>${name}</legend>${inputs.map(([key,label,...vals])=>`<label>${label}${key==="days"?"":" (€)"}<input name="${key+i}" type="number" required min="0" max="${key==="days"?365:999999}" step="${key==="days"?1:".01"}" value="${vals[i]}"></label>`).join("")}</fieldset>`).join("")}</div>
<div class="lei-result" role="status"></div>
<button type="reset">Palauta viikon esimerkki</button>
</form>
<details><summary>Mitä laskuri laskee?</summary><p>Laskuri laskee kummallekin matkalle majoituksen, kyydit ja yhteiset kulut. Auton hinta saadaan kertomalla päivävuokra vuokrapäivien määrällä. Lisäksi maksat polttoaineesta ja pysäköinnistä. Jos et vuokraa autoa, merkitse päivien määräksi nolla. Silloin myös polttoaine ja pysäköinti jäävät pois.</p></details>
<p>Hae hinnat samoille päiville. Tarkista auton noutopaikka ja paluulennon vaatima palautusaika. <a href="#trip-extra-title">Vertaa myös kenttäkyytejä</a>.</p>
<div class="lei-grid">${flight("pair")}${car("pair")}</div></section>`;
