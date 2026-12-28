import { trips } from "../public/assets/trip-data.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";
import { staySearch } from "../public/assets/stay-search.mjs";
import { routes } from "../public/assets/airport-routes.mjs";
import { examples } from "../public/assets/holiday.mjs";

const choices = {
  alicante: ["Alicante","alicante-harbor-v3",
    "Kaupungin ja rannan saa samaan päivään. Postiguet on vanhankaupungin vieressä. Jos haluat pitkän hiekkarannan, ota ratikka San Juaniin.",
    "C6 vie lentoasemalta Lucerosille. Keskustasta kävelet satamaan ja Postiguetille. San Juanin majoitusta varten tarkista vielä ratikkapysäkki.",
    "Syö vanhassakaupungissa ja jatka iltaa El Barriossa. Jos kaipaat yörauhaa, tarkista huoneen sijainti suhteessa baarikatuihin.",
    "Postiguetilta voi palata keskustan hotelliin päiväunille. Santa Bárbaran linnaan noustessa hissi säästää lasten jalkoja.",
    "Lucerosin läheltä pääset ratikalla retkille. Kävele asunnolta kauppahallille ja tarkista, kuinka paljon kadun äänet kuuluvat sisään."],
  torrevieja: ["Torrevieja","torrevieja-homes-v2",
    "Playa del Cura sopii lyhyeen uintitaukoon keskustassa. Jos haluat kävellä pitkään hiekalla, valitse La Mata.",
    "L40 vie lentoasemalta Torreviejan bussiasemalle. Jos yövyt La Matassa, selvitä vielä jatkoyhteys ennen iltalennon varaamista.",
    "Rantakadulla voit valita illallispaikan kävelyllä. La Matassa majoittuvan kannattaa tarkistaa paluubussi ennen keskustan iltaa.",
    "Playa del Curan lähellä saat yhdistettyä rannan, välipalan ja päiväunet lyhyillä kävelyillä. La Matassa rantapäivälle on enemmän tilaa.",
    "Jos kuljet jalan, aloita asunnon etsintä keskustasta. Vertaa kauppamatkaa ja iltabussien vuoroja La Matan vaihtoehtoihin."],
  benidorm: ["Benidorm","benidorm-street-v2",
    "Levante sopii vilkkaaseen rantapäivään. Ponienten pitkällä rantakadulla voi vaihtaa paikkaa kävellen ja palata samaa reittiä.",
    "Katso Alsan lentokenttäbussin pysäkki ennen varausta. Levanten ja Ponienten välillä matkaa voi kertyä paljonkin laukkujen kanssa.",
    "Valitse Levante, jos haluat baareja lähelle. Vanhassakaupungissa voit kiertää tapaspaikkoja ja kävellä sen jälkeen Ponienten suuntaan.",
    "Ponienten rantakatu sopii rattailla kulkemiseen. Tarkista myös hotellille johtavan kadun nousu, jos majoitus on kauempana rannasta.",
    "Rantakadun tasainen kävelyreitti on etu. Tarkista korkeassa talossa parvekkeen ilmansuunta ja se, varjostaako viereinen talo asuntoa."],
  "guardamar-del-segura": ["Guardamar","guardamar-dunes-v3",
    "Playa Centro sopii uintiin keskustan tuntumassa. Jos kaipaat luonnonrantaa, varaa aikaa kävelyyn dyynien vieritse.",
    "Tarkista Alicante–Guardamar-bussi ja yhteys lentoasemalta Alicanteen. Katso kartalta erikseen bussiaseman ja rannan etäisyys.",
    "Valitse keskusta, jos haluat kävellä illalliselle. Dyynien tuntumassa ilta kannattaa suunnitella rantakävelyn ympärille.",
    "Yhdistä Playa Centro ja Reina Sofían puisto. Pitkän luonnonrantaretken sijaan voit palata puistosta helposti keskustaan syömään.",
    "Keskustasta pääset sekä kaupoille että puistoon. Tarkista rantamajoituksen lähikaupan talviaukiolo ja kävelyreitti keskustaan."],
  calp: ["Calp","calp-penon-v3",
    "Arenal-Bol yhdistää hiekkarannan ja keskustan. La Fossalta näet Peñón de Ifachin läheltä, mutta vanhaankaupunkiin on pidempi matka.",
    "Hae Alsan vuoroa nimellä Calpe ja tarkista vaihdot. Bussiasema ja La Fossan ranta ovat eri puolilla kaupunkia.",
    "Jos haluat illalliselle vanhaankaupunkiin, majoitu Arenal-Bolin puolelle. Sataman kalaravintolat sopivat kävelyretken päätteeksi.",
    "Valitse yksi ranta tukikohdaksi. Arenal-Bolin lähellä keskustan kaupoille pääsee ilman päivittäistä siirtymistä niemekkeen toiselle puolelle.",
    "Kokeile reittiä rantakadulta vanhaankaupunkiin ennen pitkää varausta. Ylämäki voi ratkaista, missä teet ruokaostokset."],
  "javea-xabia": ["Jávea","javea-harbor-montgo-v3",
    "Valitse Arenal, jos haluat hiekkarannalle suoraan aamiaiselta. Sataman La Grava on kivikkoinen.",
    "Vertaa Alicanten ja Valencian lentoasemia. Laske mukaan jatkomatka Jávean bussiasemalta Arenalille tai satamaan myös paluuaamuna.",
    "Arenalin rantakadulla voi syödä ja jatkaa iltaa samassa korttelissa. Vanhaankaupunkiin lähtiessä sovi paluukyyti etukäteen.",
    "Arenalilla hiekkaranta ja ruokapaikat ovat vierekkäin. Jos valitset huvilan rinteeltä, tarkista, jaksatteko kävellä ylämäkeen rantatavaroiden kanssa.",
    "Satama, Arenal ja vanhakaupunki ovat erillisiä. Valitse se alue, jolla haluat hoitaa arkiostokset ja käydä kahvilla."],
  denia: ["Dénia","denia",
    "Les Marinesin hiekkarannat alkavat sataman pohjoispuolelta. Les Rotes sopii kivikkoisella rannalla viihtyvälle.",
    "Vertaa lentoasemalta lähteviä yhteyksiä sekä Alicanten että Valencian kautta. Tarkista Les Marinesin majoituksen etäisyys pysäkiltä.",
    "Carrer de Loreton ravintoloista voit jatkaa satamaan kävellen. Jos haluat palata jalan, suosi keskustaa pitkän rantatien sijaan.",
    "Valitse Les Marinesin keskustaa lähinnä oleva osa, jos haluat hiekkarannan lisäksi käydä satamassa lasten kanssa.",
    "Keskusta sopii torilla ja ravintoloissa käyvälle. Tarkista rantatien varrelta talven bussivuorot molempiin suuntiin."],
  "orihuela-costa": ["Orihuela Costa","orihuela-costa",
    "La Zenia ja Cabo Roig ovat eri poukamia. Valitse majoitus sen rannan vierestä, jolla haluat käydä useimpina päivinä.",
    "Vertaa suoraa kyytiä ja vaihtoa Torreviejassa. Käytä määränpäänä asunnon osoitetta, sillä Orihuela Costa kattaa monta asuinaluetta.",
    "Cabo Roig sopii ravintolailtaan. Tarkista kävelyreitti takaisin asunnolle, etenkin jos joudut ylittämään N-332-tien.",
    "La Zeniassa katso reitti ovelta hiekalle. Lähellä näkyvä ostoskeskus voi olla ison tien toisella puolella.",
    "Tarkista samalla kertaa kauppa, apteekki ja pysäkki. Lyhyt etäisyys kartalla voi tarkoittaa kiertoa alikulun kautta."]
};
const topics = ["Ranta ja uiminen","Lentokentältä ilman autoa","Ravintolat ja iltaelämä","Loma lasten kanssa","Talvi ja vuokrataso","Matkan kokonaishinta"];
const flight="https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_cb_hel_alc&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F";
const ad=(brand,href,label)=>`<a href="${href.replaceAll("&","&amp;")}" rel="sponsored"><small>Mainoslinkki · ${brand}</small>${label}</a>`;
const input=(key,label,value)=>`<label>${label} (€)<input data-cost="${key}" inputmode="decimal" maxlength="10" value="${value}" autocomplete="off"></label>`;
const number=n=>n.toFixed(1).replace(".",",");
const alt={
  alicante:"Alicanten satama Santa Bárbaran linnalta",
  torrevieja:"Uimareita ja aurinkovarjoja Torreviejan rannalla",
  benidorm:"Benidormin ranta ja Intempo-rakennus",
  "orihuela-costa":"Cabo Roigin kallioinen poukama Orihuela Costassa",
  "guardamar-del-segura":"Guardamar del Seguran dyynit ja mäntymetsä",
  denia:"Veneitä Dénian satamassa",
  "javea-xabia":"Jávean satama ja Montgó-vuori",
  calp:"Peñón de Ifach Calpin rannikolla"
};
function city(id,[name,photo,...tips]){
  const d=trips.find(t=>t.id===id);
  const hotel=hotelSearch(id,"eo-cb-h-"+id);
  const stay=staySearch(id,"eo-cb-s-"+id);
  const route=routes[id]?"/artikkelit/"+routes[id][2]+"/":"/kohteet/"+id+"/#"+(id==="javea-xabia"?"lentokentalta":"liikkuminen");
  return `<article data-cb="${id}">
    <img src="/assets/${photo}-700.webp" width="700" height="420" loading="lazy" alt="${alt[id]}">
    <h3>${name}</h3>
    ${tips.map((tip,i)=>`<div data-topic="${i}"><h4>${topics[i]}</h4><p>${tip}</p>
      ${i===0?`<strong data-water></strong>`:i===1?`<a href="${route}">Katso reitti ja yhteydet</a>`:i===4?`<strong>${number(d.rent)} €/m²/kk</strong><p>Tammikuussa päivän ylin keskimäärin ${number(d.year[0][0])} °C.</p>`:""}</div>`).join("")}
    <div data-topic="5" hidden>
      ${input("stay","Majoitus yhteensä",examples.pair.stay)}
      ${input("transfer","Kyydit molempiin suuntiin",examples.pair.transfer)}
      <output></output>
      <a href="/budjetti/?kohde=${id}#lomabudjetti">Tee tarkempi lomabudjetti</a>
    </div>
    <nav aria-label="${name}, lisätiedot"><a href="#kartta-${id}">Kartta</a><a href="/kohteet/${id}/#majoitusalueet">Majoitusalueet</a></nav>
    <details><summary>Hotellit ja loma-asunnot</summary>
      ${ad("Expedia",hotel.href,hotel.label)}${ad("Interhome",stay.href,stay.label)}
    </details>
  </article>`;
}
const opts=selected=>Object.entries(choices).map(([id,[name]])=>`<option value="${id}"${selected===id?" selected":""}>${name}</option>`).join("");
export function blanca(){
  return `<section id="kohdevertailu" aria-labelledby="cb-heading">
    <h2 id="cb-heading">Mikä Costa Blancan lomakohde sopii sinulle?</h2>
    <div class="cb-tools" hidden>
      <div class="cb-select">${["alicante","torrevieja",""].map((id,i)=>`<label>${["Ensimmäinen kohde","Toinen kohde","Kolmas kohde"][i]}<select data-place>${i===2?'<option value="">Ei kolmatta</option>':""}${opts(id)}</select></label>`).join("")}</div>
      <div class="cb-select"><label for="cb-topic">Vertaile<select id="cb-topic">${topics.map((t,i)=>`<option value="${i}">${t}</option>`).join("")}</select></label>
      <label id="cb-season" for="cb-month">Matkakuukausi<select id="cb-month">${"Tammi Helmi Maalis Huhti Touko Kesä Heinä Elo Syys Loka Marras Joulu".split(" ").map((m,i)=>`<option value="${i}"${i===4?" selected":""}>${m}kuu</option>`).join("")}</select></label></div>
      <div id="cb-money" hidden>
        <p>Esimerkki kahdelle, 7 päivää ja 6 yötä. Korvaa esimerkkisummat oman seurueesi hinnoilla. Syötä koko matkan kulut. Lennot, ruoka ja muut menot ovat samat kaikille kohteille.</p>
        <div class="cb-select">${input("flight","Menopaluulennot",examples.pair.flight)}${input("food","Ruoka",7*(examples.pair.shop+examples.pair.meal))}${input("other","Retket ja muut menot",examples.pair.visit)}</div>
        <button type="button">Palauta esimerkkihinnat</button>
      </div>
    </div>
    <div role="status"><p id="cb-note"></p><ul id="cb-summary" hidden></ul></div>
    <noscript>Kaikki kahdeksan kohdetta näkyvät alla. Vuokrataso perustuu Idealistan pitkäaikaisvuokrien pyyntihintoihin syyskuussa 2026.</noscript>
    <div class="cb-line">${Object.entries(choices).map(([id,data])=>city(id,data)).join("")}</div>
    <div class="cb-flight"><div><h3>Lennot ja kuljetukset Costa Blancalle</h3><p>Vertaa samoja matkapäiviä ja lisää hintaan matkatavarat sekä kyydit ovelle asti. <a href="#lentoasemalta">Katso kuljetukset Alicanten lentoasemalta</a>.</p></div>${ad("Kiwi.com",flight,"Lennot Helsingistä Alicanteen")}</div>
    <script type="module" src="/assets/blanca.mjs"></script>
  </section>`;
}
