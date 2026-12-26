import { trips } from "../public/assets/trip-data.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";

const places = new Map(trips.map(t=>[t.id,t]));
const themes = [
  ["ensimatka","Ensimmäinen matka",5,"Ensimmäinen Espanjan-matka","Valitse ensin, haluatko päästä lentokentältä suoraan rannalle vai jättää laukut hotellille ja lähteä vanhaankaupunkiin.",[
    ["malaga","Museot ja satama","Kenttäjuna tuo lähelle keskustaa. Voit kävellä vanhastakaupungista satamaan saman iltapäivän aikana.","Jos käyt joka päivä rannalla, vanhankaupungin hotelli voi olla turhan kaukana merestä."],
    ["alicante","Linna ja uimaranta","Postiguetin rannalta pääsee kävellen vanhaankaupunkiin. Lyhyelläkin matkalla ehdit molempiin.","Santa Bárbaran linnalle on jyrkkä nousu. Tarkista hissin aukiolo ennen lähtöä."],
    ["fuengirola","Helppo alku rantaviikolle","C1-junalla pääset Málagan kentältä Los Bolichesiin lähelle rantaa ja ruokakauppoja.","Jos haluat iltaisin Málagan keskustaan, tarkista paluujuna tai yövy kaupungissa."]
  ]],
  ["perhe","Lasten kanssa",5,"Espanjan lomakohteet lapsiperheille","Rantamatkaa tärkeämpi voi olla paluumatka. Pääsettekö lounaan jälkeen helposti päiväunille, ja mitä teette, jos merivesi tuntuu kylmältä?",[
    ["fuengirola","Ranta ja eläinpuisto","Los Bolichesin asemalta on noin 400 metriä rannalle. Bioparciin pääset keskustan pääteasemalta.","Carvajalin rannalta on nousua asemalle. Rattaiden kanssa Los Boliches on helpompi."],
    ["alicante","Hiekkaleikkejä keskellä kaupunkia","Valitse Postiguetin lähiympäristö, jos haluat yhdistää rantaleikit ja lyhyen kävelyn satamassa.","San Juanin leveämmälle rannalle kannattaa varata erikseen aikaa ratikkamatkaan."],
    ["valencia","Sadepäiväksi akvaarioon","Oceanogràfic antaa tekemistä silloinkin, kun uiminen ei houkuttele. Varaa sille oma päivä.","Vanhakaupunki, akvaario ja ranta ovat erillään. Kaikkia kolmea on hankala kiertää pienten lasten kanssa jalan."]
  ]],
  ["edullinen","Pieni budjetti",5,"Mistä etsiä edullista lomakohdetta?","Vertaa samoja päivämääriä ja laske mukaan matkat kentältä. Edullinen kuukausivuokra ei kerro, mitä viikon hotelliloma maksaa.",[
    ["almeria","Kaupunkipäiviä kävellen","Keskustasta pääset kävellen Alcazabaan ja katedraaliaukiolle. Cabo de Gatan kylään kulkee bussi.","Vaihdollinen lento voi syödä majoituksessa saadun säästön."],
    ["roquetas-de-mar","Pidempi oleskelu rannalla","Vertaa kuukausibudjetissa Roquetas de Maria ja Fuengirolaa. Pitkäaikaisten asuntojen vuokrapyynnöt ovat täällä alemmat.","Rantakorttelit jatkuvat pitkälle. Tarkista kaupan ja bussipysäkin sijainti ennen varausta."],
    ["aguilas","Pikkukaupunki ja kaksi rantaa","Keskustan tuntumassa voi viettää päiviä sataman ja kaupunkirantojen välillä ilman maksullista ohjelmaa.","Kaukainen lentoasema voi nostaa lyhyen loman hintaa. Pyydä kuljetustarjous molempiin suuntiin."]
  ]],
  ["autoton","Ilman autoa",5,"Lomalle Espanjaan ilman autoa","Valitse majoitus sen yhteyden varrelta, jota käytät eniten. Lähikaupan sijainti voi merkitä viikon aikana enemmän kuin suora kenttäjuna.",[
    ["fuengirola","Junalla lähelle rantaa","Valitse ensin C1-asema ja vasta sitten hotelli. Los Boliches sopii rannalle, pääteasema keskustaan.","Torreblancassa radan sisämaan puolella kotiin voi olla pitkä ylämäki."],
    ["malaga","Kävelyä ja junaretkiä","Keskustasta voit tehdä junaretken Fuengirolaan ja palata illaksi tapasbaareihin.","C1 ei vie kaikkiin rantakaupunginosiin. Tarkista erikseen bussit esimerkiksi El Paloon."],
    ["alicante","Ratikalla pohjoiseen","Keskustan ratikkapysäkin lähellä voit vaihdella kaupunki- ja rantapäiviä San Juanissa.","Ratikka ei vie etelään Torreviejaan. Sinne tarvitset erillisen bussiyhteyden."]
  ]],
  ["rauha","Rauhallinen ranta",6,"Rauhallinen rantaloma","Rauhaa etsivälle ratkaisee usein kortteli. Kysy, onko huone ravintolaterassin vai sisäpihan puolella.",[
    ["guardamar-del-segura","Mäntyjä ja dyynejä","Jos pidät pitkistä kävelyistä, valitse keskustan ja rannan väli. Silloin puistot ja palvelut ovat lähellä.","Rannan syrjäisemmistä päistä voi olla pitkä matka bussille."],
    ["almerimar","Aamukävely satamasta","Valitse Poniente, jos haluat jatkaa satamasta länteen kohti dyynejä.","Satama-altaita joutuu kiertämään. Retki Almeríaan vaatii bussinvaihdon El Ejidossa."],
    ["cadiz","Kävely Atlantin rannalla","Valitse La Victorian puolelta sivukatu, jos haluat pitkiä rantakävelyjä vanhankaupungin vilinän sijaan.","Atlantin tuuli voi yllättää, eikä rantakatu ole kesäiltaisin hiljainen."]
  ]],
  ["kaupunki","Kaupunkiloma",4,"Kaupunkiloma kahdessa tai kolmessa päivässä","Jos aikaa on vain viikonloppu, valitse yksi kaupunginosa tukikohdaksi ja jätä aikaa myös lounaalle.",[
    ["cartagena","Roomalainen teatteri ja satama","Teatteri ja satama sopivat samaan kävelyyn. Aikaa jää myös Calle Mayorin julkisivuille.","Keskustassa et pääse suoraan pitkälle hiekkarannalle."],
    ["murcia","Katedraali ja tapasaukiot","Valitse katedraalin lähikorttelit, jos haluat kävellä illalliselta takaisin hotellille.","Murcia on sisämaassa. Kuumalla säällä kävelyt kannattaa ajoittaa aamuun."],
    ["cadiz","Kauppahalli ja La Caleta","Vanhassakaupungissa voit yhdistää kauppahallin, kujat ja auringonlaskun rannalla.","Jos haluat pitkän yhtenäisen hiekkarannan, La Caleta voi tuntua pieneltä."]
  ]],
  ["talvi","Talvehtiminen",1,"Talvehtiminen Espanjassa","Katso vuokran lisäksi asunnon lämmitys, sähkölasku ja talven bussivuorot. Kokeile kävelyreittiä kaupasta kotiin ennen pitkää sopimusta.",[
    ["torrevieja","Arki keskustassa","Keskustassa ja Playa del Curan tuntumassa kaupat ja rantakävely onnistuvat samalla reissulla.","La Matan asunto voi näyttää lähellä olevalta, mutta keskustaan kuljet todennäköisesti bussilla."],
    ["fuengirola","Palvelut suomeksi","Los Bolichesissa seurakuntakodin kirjasto ja kahvila ovat lähellä asemaa. Málagaankin pääset junalla.","Pitkäaikaisen vuokrauksen hintataso on vertailun korkeimpia."],
    ["almerimar","Talvi venesatamassa","Sataman ympärillä on ruokakauppa ja apteekki. Asuntoa etsivän kannattaa kysyä parvekkeen iltapäiväauringosta.","Ilman autoa retkipäivät vaativat suunnittelua, ja osa rantapalveluista toimii vain kesällä."]
  ]],
  ["kevat","Lämmin kevätloma",5,"Minne Espanjaan keväällä lämpimään?","Vertaa huhti- ja toukokuuta erikseen. Lämmin iltapäivä ei vielä takaa lämmintä uimavettä.",[
    ["malaga","Kevätpäivä satamassa","Aamun voi viettää museossa ja iltapäivän Malaguetan rannalla. Sää ei ratkaise koko päivän ohjelmaa.","Lentoasemalla mitattu lämpötila voi poiketa tuulisen rantakadun säästä."],
    ["almeria","Rantakävely ja vanhakaupunki","Valitse El Zapillo aamukävelyihin tai keskusta linnoitusta ja ravintoloita varten.","Jos haluat uida joka päivä, tarkista myös lämmitetyn altaan aukiolo."],
    ["murcia","Lämpöä kaupunkilomalle","Sisämaan iltapäivät sopivat lämpöä hakevalle. Katedraaliaukion lähistöllä on helppo pitää taukoja.","Merelle on erillinen matka. Murcian lämpötilaa ei kannata käyttää ennusteena rannikolle."]
  ]]
];

const months="Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const profile=id=>"/kohteet/"+id+"/";
const hotelIds=[...new Set(themes.flatMap(t=>t[5].map(row=>row[0])))];
function hotel(id){
  const search=hotelSearch(id,"eo-dir-"+id);
  return `<a href="${search.href.replaceAll("&","&amp;")}" data-stay-city="${id}" rel="sponsored" target="_blank" referrerpolicy="no-referrer"><small>Mainoslinkki · Expedia</small>${places.get(id).name} · Hotellit ↗</a>`;
}
export function holidayGuide(){
  return `<section class="picks" id="lomatoiveet" aria-labelledby="pick-title">
  <p class="eyebrow">Kahdeksan tapaa lomailla</p>
  <h2 id="pick-title">Espanjan parhaat lomakohteet eri matkailijoille</h2>
  <p>Millaisen päivän haluaisit viettää Espanjassa? Valitse matkan pääasia ja vertaa kolmea siihen sopivaa kohdetta.</p>
  <nav aria-label="Loman pääasia">${themes.map(([id,title])=>`<a href="#loma-${id}">${title}</a>`).join("")}</nav>
  <div class="pick-settings" hidden>
    <label for="pick-month">Matkakuukausi<select id="pick-month">${months.map((m,i)=>`<option value="${i+1}">${m}</option>`).join("")}</select></label>
    <label for="pick-air">Päivän ylin keskimäärin<select id="pick-air"><option value="0">Ei lämpörajaa</option>${[18,20,22,24,26,28].map(n=>`<option value="${n}">Vähintään ${n} °C</option>`).join("")}</select></label>
    <label for="pick-walk"><input type="checkbox" id="pick-walk">Ilman vuokra-autoa</label>
    <button type="button" id="pick-clear">Poista rajaukset</button>
  </div>
  <p role="status" id="pick-status"></p>
  ${themes.map(([id,,month,heading,tip,rows])=>`<section class="pick-topic" id="loma-${id}" data-month="${month}">
  <h3>${heading}</h3><p>${tip}</p>
  <div class="pick-grid">${rows.map(([key,label,why,but])=>`<article data-pick="${key}">
    <h4><a href="${profile(key)}">${places.get(key).name} →</a></h4>
    <strong>${label}</strong><p>${why}</p><p class="pick-but"><b>Huomioi</b> · ${but}</p>
    <div class="pick-weather" hidden></div>
    <div class="pick-links"><a href="#kartta" hidden>Kartta</a><a href="/budjetti/?kohde=${key}${id==="perhe"?"&amp;esimerkki=perhe":""}#${id==="talvi"?"budget-form":"lomabudjetti"}">Laske budjetti</a></div>
  </article>`).join("")}</div></section>`).join("")}
  <div class="pick-actions" hidden><a id="pick-compare" href="/#comparison-results">Vertaa säätä ja vuokria</a><a id="pick-more" href="/minne-espanjaan/">Hae kaikista 24 kohteesta</a></div>
  <details id="pick-stays" hidden><summary>Vertaa majoitusta</summary>
    <h3>Hotellit valituissa kohteissa</h3><p>Haut avautuvat uusiin välilehtiin. Anna samat päivät ja matkustajien iät joka haussa. Vertaa koko jakson hintaa ja peruutusehtoja. Pitkälle talvilomalle kannattaa pyytää erillinen kuukausitarjous.</p>
    <div class="pick-grid">${hotelIds.map(hotel).join("")}</div>
  </details>
  <details><summary>Mihin suositukset ja lämpötilat perustuvat?</summary>
  <p>Valitsimme jokaiseen ryhmään kolme kohdetta Manner-Espanjasta. Autottomalle matkalle suosittelemme paikkoja, joissa sekä kävely että joukkoliikenne saavat vähintään kolme tähteä viidestä. Tarkista vielä, miten pääset perille majapaikkaasi.</p>
  <p>Luvut ovat pitkän ajan kuukausikeskiarvoja. Päivän ylin lämpötila tulee sääasemalta ja meriveden lämpötila rannikon mittausruudusta. Asema voi olla toisessa kaupungissa. Kohdeoppaista löydät lähteet ja mittausjaksot.</p>
  <a href="/toimitusperiaatteet/">Näin arvioimme kohteita</a></details>
  <p class="pick-next"><a href="/minne-espanjaan/">Kohdevalitsin</a> · <a href="/espanja-ilman-autoa/#autottomuustesti">Viikon autottomuustesti</a> · <a href="/artikkelit/hiihtoloma-espanjassa/">Hiihtoloma lasten kanssa</a> · <a href="/artikkelit/almeria-vai-almerimar/#matkahinta">Auton vaikutus loman hintaan</a> · <a href="/alicante-vai-torrevieja/">Alicante vai Torrevieja?</a></p>
  </section>`;
}
