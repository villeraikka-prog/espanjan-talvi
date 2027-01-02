import {airportPocket} from "./airport-pocket.mjs";
import { pricePlan } from "./ride-plan.mjs";
import { routes } from "../public/assets/airport-routes.mjs";
import { compareLink } from "./airport-panel.mjs";
import { airportRides } from "./airport-offers.mjs";

const alc = "https://www.aena.es/es/alicante-elche-miguel-hernandez/como-llegar/autobus.html";
const trains = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html";
const buses = "https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html";
const move = "https://alicanteplaza.es/alicanteplaza/alicante/el-aeropuerto-de-alicante-elche-traslada-las-paradas-de-los-autobuses-publicos-al-sotano-dos";
const c6 = routes.alicante[6];
const avanza = routes.marbella[6];
const alsa = routes.calp[6];
const alcStop = `Seuraa laukkujen noudon jälkeen bussiopasteita kerrokseen <strong>−2 (Sótano 2)</strong>. <a href="${move}">Reittibussien pysäkit siirrettiin</a> lähtökerroksesta alakertaan joulukuussa 2026. Katso laituri näytöltä.`;
const guide = (id,title,ending,description,lede,brief,sections) => {
  const [port,,slug] = routes[id];
  return { slug,title,pageTitle:title+" – "+ending,description,lede,
    topic:port==="ALC"?"Alicante–Elche (ALC)":"Málaga–Costa del Sol (AGP)",
    jumps:[["lahto","Lähtö ja liput"],["perilla","Pysäkin valinta"],["kyyti","Taksi ja ennakkokyyti"],["paluu","Paluu kentälle"]],
    quickGuide:{id:"reitti-lyhyesti",heading:brief[0],html:`<p>${brief[1]}</p>${airportPocket(id)}${compareLink(id)}`},
    sections:sections.map(([heading,html],index)=>({
      id:["lahto","perilla","kyyti","paluu"][index],heading,
      html:html+(index===2 ? pricePlan(id)+airportRides[id] : "")
    }))
  };
};

export const airportArticles = [
  guide("alicante","Alicanten lentokentältä keskustaan","C6-bussi ja hinta",
    "C6-bussilla Alicanten lentokentältä Lucerosille tai rautatieasemalle. Katso lipun hinta, vertaa taksia ja tarkista, ehditkö paluulennolle.",
    "C6-bussi vie Alicanten lentoasemalta keskustaan ilman vaihtoa. Kertalippu maksaa 4,70 €. Jos jatkat junalla, jää pois rautatieasemalla. Ratikkaan voit vaihtaa Lucerosilla.",
    ["C6, L40 vai Alsa?",`Valitse <strong>C6 · Alicante</strong>, kun matkasi päättyy kaupunkiin. Torreviejaan kulkee <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#matkaohje">suora L40-bussi</a>. Myös <a href="/artikkelit/alicanten-lentokentalta-benidormiin/">Benidormiin</a> pääset käymättä Alicanten keskustassa.`],
    [
      ["Mistä C6 lähtee ja mitä lippu maksaa?",`<p>${alcStop}</p><p><a href="https://alicante.vectalia.es/bonos-y-tarifas/">Vectalian hinnastossa</a> lentokenttälippu on kohdassa <em>Billete Alicante Aeropuerto</em>. Kaksi kertalippua maksaa 9,40 € ja neljä 18,80 €. Kaupungin tavallinen kertalippu on eri tuote.</p>`],
      ["Rautatieasema vai Luceros?",`<p><strong>Jatkat junalla.</strong> Etsi <a href="${c6}">C6:n pysäkkiluettelosta</a> rautatieasema (Estación de Tren). Varaa jatkoyhteyteen aikaa myös ruuhkaa ja oikean laiturin löytämistä varten.</p><p><strong>Jatkat Playa de San Juaniin.</strong> <a href="${alc}">Aenan mukaan</a> ratikkaan voi vaihtaa Plaza de los Lucerosilla tai Alfonso X El Sabiolla. Tarkista <a href="/artikkelit/alicante-ilman-autoa/#kenttakyyti">rannalle sopiva yhteys</a> majoituksen osoitteella.</p><p><strong>Yövyt vanhassakaupungissa.</strong> Vertaa lähimmän pysäkin kävelyreittiä majoituksen sisäänkäyntiin. Lyhytkin matka voi kulkea portaita pitkin.</p>`],
      ["Kannattaako ottaa taksi keskustaan?",`<p>Nelihenkisellä seurueella vertailukohta on 18,80 € sekä mahdolliset ratikkaliput. Jos majapaikka on kävelykadulla, kysy, mihin auto voi pysähtyä. Tarkista <a href="https://www.aena.es/es/map.html?ca=ALC">kentän kartasta</a> taksiasema.</p>`],
      ["C6 keskustasta lentokentälle",`<p>Valitse <a href="${c6}">Vectalian reittihausta</a> suunta Aeropuerto. Tarkista paluupysäkki kartalta. Keskustan yksisuuntaisilla kaduilla bussi voi lähteä lentoasemalle eri kadulta kuin mihin se saapui.</p><p>Jos luovutat huoneen aamulla ja lennät vasta illalla, katso <a href="/artikkelit/alicante-ilman-autoa/#kenttakyyti">laukkujen säilytys</a> ja <a href="/kohteet/alicante/#alicante-paivassa">kävelyreitit viimeiselle päivälle</a>.</p>`]
    ]),
  guide("malaga","Málagan lentokentältä keskustaan","C1-juna, bussi vai taksi?",
    "C1-junalla Málagan keskustaan noin 12 minuutissa. Vertaa Centro Alamedaa ja María Zambranoa, Express-bussin hintaa ja paluuta lentoasemalle.",
    "Ota lentoasemalta C1-juna suuntaan Málaga Centro Alameda. Junamatka keskustaan kestää noin 12 minuuttia. Jos jatkat kaukojunalla, jää pois jo María Zambranolla noin kahdeksan minuutin jälkeen.",
    ["Kumpaan suuntaan laiturilta?",`Tarkista junan määränpää. <strong>Centro Alameda</strong> vie keskustaan. Vastakkaiseen suuntaan kulkee <a href="/artikkelit/malagan-lentokentalta-fuengirolaan/#matkaohje">C1-juna Fuengirolaan</a>. Jos matkustat <a href="/artikkelit/malagan-lentokentalta-marbellaan/">Marbellaan</a>, katso ensin suora bussi.`],
    [
      ["Näin löydät junan ja ostat lipun",`<p>Seuraa <em>Tren / Cercanías</em> -opasteita Aeropuerto-asemalle. Hae <a href="${routes.malaga[6]}">Renfen aikatauluista</a> alue Málaga ja lähtöasema Aeropuerto. Valitse määränpää ennen lipun ostamista automaatista.</p><p><a href="https://www.renfe.com/es/en/cercanias/cercanias-malaga/tarifas/billetes">Renfen kertalippu</a> hinnoitellaan vyöhykkeittäin. Syötä vertailuun oman asemaparisi hinta. <a href="${trains}">Aenan matka-ajat</a> alkavat junan lähdöstä.</p>`],
      ["Centro Alameda, María Zambrano vai Express-bussi?",`<p><strong>Soho ja vanhakaupunki.</strong> Jatka pääteasemalle Centro Alamedaan. Katso kävelymatka hotellille ennen kuin päätät, tarvitsetko jatkokyytiä.</p><p><strong>Vaihto kaukojunaan tai kaukobussiin.</strong> Jää pois María Zambranolla. Jos sinulla on aikaa ennen lähtöä, katso <a href="/artikkelit/aurinkorannikko-ilman-autoa/#kartta-malaga-maria-zambrano">aseman ympäristö ja laukkujen säilytys</a>.</p><p><strong>Hotelli lähellä bussipysäkkiä.</strong> <a href="${buses}">Express-bussin</a> lippu maksaa 4 € hengeltä eli neljältä yhteensä 16 €. Matkatavaroista ei peritä lisämaksua. Katso kartalta, onko hotellille lyhyempi kävelymatka bussipysäkiltä vai juna-asemalta.</p>`],
      ["Jos lento saapuu myöhään",`<p>Tarkista junan ja bussin viimeiset lähdöt erikseen. Jos kumpikaan ei sovi, katso <a href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/taxi.html">Aenan taksiohjeet</a>. Varmista hotellilta, mihin taksi pääsee ajamaan vanhassakaupungissa.</p>`],
      ["Málagasta takaisin lentoasemalle",`<p>Valitse C1 kohti Fuengirolaa ja jää pois Aeropuertossa. Jos lähdet María Zambranosta, seuraa lähijunien Cercanías-opasteita. Tarkista juuri oman asemasi lähtöaika.</p><p><a href="/kohteet/malaga/">Suunnittele viimeinen päivä Málagassa</a>.</p>`]
    ]),
  guide("benidorm","Alicanten lentokentältä Benidormiin","bussi, pysäkit ja taksi",
    "Alicanten kentältä Benidormiin bussilla tai taksilla. Vertaa pysäkkejä, tarkista, ehditkö viimeiseen vuoroon ja laske matkan hinta hotellille asti.",
    "Alicanten lentoasemalta pääsee Benidormiin suoralla Alsa-bussilla. Matka kestää vuorosta ja pysäkistä riippuen noin 45–55 minuuttia. Hotellin sijainti ratkaisee, mikä pysäkki kannattaa valita.",
    ["Levante vai linja-autoasema?",`Jos yövyt Levanten puolella, etsi lippuhaussa myös <strong>Avenida de Europa</strong>. Kaikki vuorot eivät välttämättä palvele samaa pysäkkiä. Tarkista osoite ennen maksua.`],
    [
      ["Suora lentoasemabussi Benidormiin",`<p>${alcStop}</p><p>Valitse <a href="${alsa}">Alsan lippuhaussa</a> lähtöpaikaksi Alicante Aeropuerto ja määränpääksi Benidorm. Katso ennen ostoa, kauanko matka kestää, millä pysäkillä bussi pysähtyy ja paljonko lippu lopulta maksaa. <a href="${alc}">Aena</a> listaa suoran yhteyden. <a href="https://www.alsa.es/ruta/aeropuerto-alicante-elche-benidorm">Alsan matka-aika</a> on suuntaa antava.</p>`],
      ["Miten pääsen pysäkiltä hotellille?",`<p><strong>Levante.</strong> Kokeile karttahaussa lähtöosoitetta Avenida de Europa 8, jos se on merkitty lippuun. Tarkista hotellin sisäänkäynti etenkin, jos kortteli on suuri.</p><p><strong>Poniente ja vanhakaupunki.</strong> Vertaa kävelyn sijaan myös paikallisbussia tai taksia <a href="/artikkelit/costa-blanca/#kartta-benidorm-bussiasema">linja-autoasemalta</a>. Älä sekoita sitä Benidormin TRAM-asemaan.</p>`],
      ["Taksi Benidormiin vai neljä bussilippua?",`<p>Laske ensin neljän lipun hinta ja lisää taksi asemalta hotellille vain kerran. Jos paluulento on aikainen, voit ostaa menomatkalle bussiliput ja varata auton vain paluulle.</p>`],
      ["Benidormista Alicanten kentälle",`<p>Katso <a href="https://www.alsa.es/ruta/benidorm-aeropuerto-alicante-elche">Alsan paluuvuoron</a> lähtöpaikka lipusta. Jos vuoro lähtee linja-autoasemalta ja tulit hotellille Avenida de Europan kautta, varaa aamuksi aikaa siirtymiseen.</p><p><a href="/kohteet/benidorm/#majoitusalueet">Vertaa Levantea ja Ponientea</a> tai katso <a href="/artikkelit/alicanten-lentokentalta-calpiin/">jatkomatka Calpiin suoraan kentältä</a>.</p>`]
    ]),
  guide("marbella","Málagan lentokentältä Marbellaan","bussin hinta ja taksi",
    "Avanzan bussi Málagan kentältä Marbellaan lähtee terminaalista 3. Katso lipun hinta, laske vaihtoaika ja suunnittele jatkokyyti hotellille.",
    "Avanzan suora bussi lähtee Málagan lentoaseman terminaalin 3 tulotasolta. Matka Marbellan linja-autoasemalle kestää noin 45 minuuttia. Lippuja on tarjolla alkaen 6,48 €.",
    ["Marbella vai San Pedro?",`Tarkista hotellin osoite kartalta. Jos majoitus on San Pedro de Alcántarassa, hae myös suoraa vuoroa sinne. Se voi säästää vaihdon Marbellan bussiasemalla.`],
    [
      ["Mistä Avanzan bussi lähtee?",`<p>Seuraa terminaalissa 3 opasteita <strong>Llegadas</strong> ja etsi tulotasolta Avanzan pysäkki. Tarkista <a href="${avanza}">Avanzan lentoasemasivulta</a> oman matkapäiväsi lähtöaika ja hinta. Valitse lähtöpaikaksi Aeropuerto de Málaga. Samassa aikataulussa voi olla myös Málagan keskustasta lähteviä busseja.</p><p>Alimmalla ilmoitetulla hinnalla kaksi lippua maksaisi 12,96 €. Vuoron lopullinen hinta voi olla korkeampi. Joulun ja vuodenvaihteen matkoille tarkista myös poikkeusaikataulu.</p>`],
      ["Bussiasemalta rannalle tai Puerto Banúsiin",`<p><a href="${buses}">Aenan mukaan</a> lentoasemabussi vie Marbellan linja-autoasemalle. Rantahotellin ovelle on vielä matkaa. Hae kartasta <em>Estación de Autobuses de Marbella</em> ja vertaa kävelyreitin korkeuseroja sekä taksimatkaa.</p><p>Jos yövyt Puerto Banúsissa, vertaa jatkomatkaa sekä Marbellan että San Pedron pysäkiltä. Avanza ilmoittaa suoralle matkalle kentältä San Pedroon noin 55 minuuttia. Tarkista ensin, lähteekö sopivaa vuoroa.</p>`],
      ["Milloin ennakkokyyti kannattaa?",`<p>Jos joudut odottamaan seuraavaa bussia pitkään ja tarvitset lisäksi taksin asemalta, pyydä tarjous hotellin osoitteeseen. Tarkista, sisältyvätkö lastenistuimet ja myöhäisen lennon odotus hintaan.</p>`],
      ["Marbellasta Málagan lentoasemalle",`<p>Valitse paluulipun määränpääksi <strong>Aeropuerto de Málaga</strong>. Tarkista lähtöasema ja kulje sinne hyvissä ajoin. Jos sopivaa bussia ei ole, vertaa suoraa kyytiä vaihtoon <a href="/artikkelit/malagan-lentokentalta-fuengirolaan/#paluu">Fuengirolan C1-junaan</a>. Laske mukaan myös matka Fuengirolaan.</p><p><a href="/artikkelit/aurinkorannikko-ilman-autoa/">Katso Aurinkorannikon junareitti ja vaihtopaikat</a>.</p>`]
    ]),
  guide("calp","Alicanten lentokentältä Calpiin","bussi, vaihto ja taksi",
    "Hae bussilippu nimellä Calpe. Katso, vaihdatko Benidormissa, laske kyydin hinta La Fossaan tai Arenal-Boliin ja tarkista paluuyhteys Alicanten kentälle.",
    "Etsi Alicanten lentoasemalta lähtevää bussia nimellä Calpe. Calp ja Calpe tarkoittavat samaa kaupunkia. Tarkista yhteydestä erikseen välipysäkit ja se, pitääkö sinun vaihtaa bussia.",
    ["Näin tulkitset lippuhakua",`Valitse <strong>Alicante Aeropuerto → Calpe</strong>. Espanjan <em>paradas</em> kertoo pysähdyksistä, <em>transbordo</em> vaihdosta. Avaa vuoron tiedot ennen kuin ostat lipun.`],
    [
      ["Pääseekö Calpiin samalla bussilla?",`<p>${alcStop}</p><p><a href="${alc}">Aenan reittitiedoissa</a> Calpen linja kulkee muun muassa Altean kautta. Katso <a href="${alsa}">Alsan hausta</a>, löytyykö omalle lennolle yhteys ilman vaihtoa. Pelkkä pitkä pysäkkiluettelo ei edellytä bussin vaihtamista.</p><p>Jos haku ehdottaa vaihtoa <a href="/artikkelit/alicanten-lentokentalta-benidormiin/">Benidormissa</a>, vertaa ensimmäisen bussin saapumispaikkaa seuraavan lähtöpaikkaan. Jätä aikaa laukkujen noutoon ruumasta.</p>`],
      ["Calpen bussiasemalta Arenal-Boliin tai La Fossaan",`<p>Merkitse kartalle <a href="https://www.alsa.es/es/destino/calpe">Calpen linja-autoasema</a> ja majoituksen osoite. Arenal-Bol ja La Fossa ovat Peñón de Ifachin eri puolilla. Katso siis myös rannan nimi, kun suunnittelet jatkomatkaa asemalta.</p><p>Jos majoitus on La Fossalla ja saavut illalla, kysy majoittajalta lähin toimiva bussipysäkki tai taksin hinta. <a href="/kohteet/calp/#majoitusalueet">Vertaa Calpin majoitusalueita</a>.</p>`],
      ["Mitä suorasta kyydistä kannattaa maksaa?",`<p>Jos viimeinen vaihto Benidormissa jää väliin, paljonko taksi sieltä Calpiin maksaisi? Kokeile laskurissa bussilippua Benidormiin ja jatkokyytiä sieltä hotellille. Vertaa summaa suoraan kyytiin lentokentältä.</p>`],
      ["Paluumatka Calpista lentoasemalle",`<p>Hae paluu suunnassa Calpe → Alicante Aeropuerto. Tarkista, että määränpää on kenttä eikä Alicanten kaupungin linja-autoasema. Jos joudut kulkemaan kaupungin kautta, varaa aikaa vaihtoon ja katso <a href="/artikkelit/alicanten-lentokentalta-keskustaan/#paluu">C6-bussin paluupysäkki</a>.</p>`]
    ])
];
