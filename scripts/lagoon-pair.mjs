import {hotelSearch} from "../public/assets/hotel-search.mjs";
import {staySearch} from "../public/assets/stay-search.mjs";

export const lagoon={
  slug:"torrevieja-vai-los-alcazares",name:"Torrevieja vai Los Alcázares?",
  region:"Costa Blanca ja Costa Cálida",sides:[["torrevieja"],["los-alcazares"]],
  title:"Torrevieja vai Los Alcázares? Rannat, majoitus ja hinta",
  description:"Vertaa Torreviejan Välimeren rantoja ja Los Alcázaresin matalaa Mar Menoria. Laske, paljonko lyhyempi kävelymatka rannalle säästää aikaa ja mitä se maksaa.",
  lead:"Valitse Torrevieja, jos haluat yhdistää uimisen iltakävelyyn satamassa tai viettää päivän La Matan pitkällä hiekkarannalla. Los Alcázares sopii paremmin, jos etsit matalaa rantaa ja haluat kulkea rantakatua pitkin paikasta toiseen."
};
const rides=["https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_lag_torre&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-torrevieja", "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_lag_los&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-los-alcazares"];
const ad=(brand,{href,label})=>`<a href="${href.replaceAll("&","&amp;")}" target="_blank" rel="sponsored noopener noreferrer" referrerpolicy="no-referrer"><small>Mainoslinkki · ${brand}</small>${label} ↗</a>`;
function search(i){
  const id=lagoon.sides[i][0];
  return `<div class="pair-ads">${ad("Expedia",hotelSearch(id,"eo-shore-"+id))}${i?"":ad("Interhome",staySearch(id,"shore-torre"))}
    ${ad("Kiwitaxi",{href:rides[i],label:"Alicanten kentältä "+(i?"Los Alcázaresiin":"Torreviejaan")})}</div>`;
}
const fields=[["Majoitus koko ajalta, €",630,700],["Kenttäkyydit yhteensä, €",80,100],["Kävely rannalle, min",15,5]];
const row=([label,a,b],i)=>`<div class="shore-row"><span>${label}</span>${[a,b].map((v,j)=>`<label for="shore-${i}-${j}">${j?"Los Alcázares":"Torrevieja"}<input aria-label="${j?"Los Alcázares":"Torrevieja"} · ${label}" id="shore-${i}-${j}" inputmode="${i===2?"numeric":"decimal"}" value="${v}" required></label>`).join("")}</div>`;
export function lagoonContent(image){
  return `<section class="guide-block" id="alueet"><h2>Välimeri vai Mar Menor?</h2>
  <div class="pair-cols">
  <section><p class="eyebrow">Torrevieja · Välimeri</p><h3>Playa del Cura vai La Mata?</h3>
  <p>Playa del Curalla aamu voi alkaa uinnilla ja jatkua kahvilla rantakadulla. Jos haluat palata illalliselta kävellen, etsi asuntoa rannan ja sataman väliltä.</p>
  <p>La Matassa hiekkarantaa riittää yli kaksi kilometriä. Valitsisin sen pitkille rantakävelyille. Jos ravintolasi ja retkiesi lähtöpaikat ovat keskustassa, tarkista myös iltabussin paluuvuoro.</p>
  <a href="/kohteet/torrevieja/#majoitusalueet">Torreviejan majoitusalueet kartalla →</a></section>
  <section><p class="eyebrow">Los Alcázares · Mar Menor</p><h3>El Espejo vai Los Narejos?</h3>
  <p>El Espejon rannalta pääset suoraan samannimiselle aukiolle. Aukiolla on helppo tavata lounaalla, vaikka osa seurueesta jäisi aamuksi rannalle ja osa lähtisi kävelylle.</p>
  <p>Los Narejosin matala ranta sopii kahlaamiseen. Jos palaat kesken päivän asunnolle, avaa kartta ja etsi lähin kulkuväylä rantaan. Merinäköala ei kerro, millä puolella korttelia ulko-ovi on.</p>
  <a href="/kohteet/los-alcazares/#rannat-kartalla">Los Alcázaresin rannat ja palvelut kartalla →</a><p>Jos etsit asuntoa läheltä laguunia, <a href="/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/?kausi=kesa#aluevalitsin">vertaa Los Narejosin ja Lo Pagánin kävelymatkoja ja majoitushintoja</a>.</p></section>
  </div>
  <div class="shore-photo">${image}<div><h3>Kun lomalla tärkeintä on uiminen</h3>
  <p>Los Alcázaresin rannat ovat Mar Menorin laguunin puolella. Avomeren kuukausikeskiarvo ei kerro, miltä vesi tuntuu kahluusyvyydessä. Tarkista <a href="/kohteet/los-alcazares/#uimavesi">oman rantasi viimeisin uimavesinäyte</a> ja seuraa rannalla annettuja ohjeita.</p>
  <p>Jos haluat vaihtaa laguunista Välimerelle saman päivän aikana, katso myös <a href="/kohteet/la-manga-del-mar-menor/">La Mangan kahden meren rannat</a>.</p></div></div></section>
  <section class="guide-block" id="laskuri"><div class="shore-help"><h2>Kannattaako lyhyemmästä rantamatkasta maksaa?</h2>
  <p>Vartti rannalle kuulostaa lyhyeltä. Jos palaat lounaalle ja lähdet iltapäivällä uudelleen uimaan, kävelyyn kuluu jo tunti päivässä.</p><p>Viiden minuutin päässä rannasta säästät kuutena rantapäivänä neljä tuntia. Jos lähempi asunto kyyteineen maksaa 90 euroa enemmän, säästyneen tunnin hinnaksi tulee 22,50 euroa.</p>
  <p>Vaihda esimerkkihinnat omiin tarjouksiisi. Käytä samoja päivämääriä ja koko seurueen hintoja. Laske mukaan siivous ja molemmat kenttämatkat. Merkitse kävelyaika yhteen suuntaan.</p><p><a href="#haut">Hae majoituksen ja kyytien hinnat ↓</a></p></div>
  <form hidden id="pair-tool" class="shore-tool" autocomplete="off">
  <div class="shore-settings">${[["Öitä",7,89],["Rantapäiviä",6,90],["Rantakäyntejä päivässä",2,6],["Aikuisia",2,12],["Lapsia",0,12]].map(([label,v,max],i)=>`<label for="shore-n${i}">${label}<input required type="number" id="shore-n${i}" min="${i===4?0:1}" max="${max}" value="${v}"></label>`).join("")}</div>
  ${fields.map(row).join("")}
  <output id="shore-result" aria-live="polite"></output>
  <div class="pair-control"><button type="button" id="pair-transfer">Jatka budjettivertailuun →</button><button type="reset">Palauta esimerkki</button></div>
  <p id="shore-note">Budjettiin siirtyvät majoitus, kyydit, yöt ja matkustajat. Lisää siellä lennot, ruoka ja retket.</p></form>
  </section>
  <section class="guide-block" id="matkat"><h2>Viikko ilman autoa</h2>
  <div class="pair-cols"><section><h3>Torrevieja · tukikohta keskustassa</h3>
  <p><b>Päivät 1–2</b> Kävele satamasta Playa del Curalle. Jatka seuraavana aamuna Punta Margallan ohi kohti Los Locosin rantaa.</p>
  <p><b>Päivät 3–5</b> Varaa La Matalle kokonainen rantapäivä. Jos haluat nähdä myös laguunin, suunnittele kävelyretki toiselle aamulle. <a href="/kohteet/torrevieja/">Katso Torreviejan luontokohteet</a>.</p>
  <p><b>Päivät 6–7</b> Ajoita viimeinen uinti niin, että ehdit hakea laukut ennen bussin lähtöä. Selvitä jo edellisenä iltana, ehditkö <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/">kenttäbussilla paluulennolle</a>. Laske mukaan matka asunnolta linja-autoasemalle.</p>
  </section><section><h3>Los Alcázares · tukikohta rantakadulla</h3>
  <p><b>Päivät 1–2</b> Aloita Manzanaresin rannalta. Kävele El Espejon kautta kohti Las Palmerasia ja valitse seuraavalle päivälle mieluisin uimapaikka.</p>
  <p><b>Päivät 3–5</b> Vietä yksi aamu Los Narejosissa. Jos kaipaat vaihtelua, tarkista <a href="/artikkelit/costa-calida-ilman-autoa/">bussiyhteydet</a> ja varaa päivä <a href="/kohteet/cartagena/">Cartagenan vanhaankaupunkiin</a>.</p>
  <p><b>Päivät 6–7</b> Jätä viimeinen ilta rantakadulle. Tarkista paluukyyti majoitusosoitteesta Alicanten kentälle erikseen. Torreviejan kenttäbussin lipulla et pääse Los Alcázaresiin asti.</p></section></div></section>
  <section class="guide-block" id="haut"><h2>Tarkista tarjousten loppusummat</h2>
  <p>Haut avautuvat uuteen välilehteen. Valitse matkapäivät ja matkustajat palvelussa. Tarkista kyydin suunta ja paluumatkan hinta erikseen. Voimme saada varauksesta palkkion.</p>
  <div class="pair-cols"><section><h3>Torrevieja</h3>${search(0)}</section><section><h3>Los Alcázares</h3>${search(1)}</section></div>
  <p><a href="#laskuri">Palaa vertaamaan hintoja ja kävelyaikoja ↑</a></p>
  <details><summary>Rantojen lähteet · tarkistettu 31.12.2026</summary>
  <p>Comunitat Valenciana · <a href="https://www.comunitatvalenciana.com/es/alacant-alicante/torrevieja/playas/playa-del-cura">Playa del Cura</a> ja <a href="https://www.comunitatvalenciana.com/es/alacant-alicante/torrevieja/playas/playa-de-la-mata">La Mata</a>.</p>
  <p>Región de Murcia · <a href="https://www.turismoregiondemurcia.es/es/playa/playa-del-espejo-690/">El Espejo</a> ja <a href="https://www.turismoregiondemurcia.es/es/playa/playa-de-los-narejos-661/">Los Narejos</a>.</p></details></section>`;
}
