import {trips} from "../public/assets/trip-data.mjs";
import {hotelSearch} from "../public/assets/hotel-search.mjs";
import {staySearch} from "../public/assets/stay-search.mjs";

const urls={
  "agp": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_fb_agp&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "ben": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_fb_ben&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-alicante-airport-to-benidorm",
  "fue": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_fb_fue&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-fuengirola",
  "alc": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_fb_alc&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F"
};
export const beachWeek={
  slug:"fuengirola-vai-benidorm",name:"Fuengirola vai Benidorm?",region:"Costa del Sol ja Costa Blanca",
  title:"Fuengirola vai Benidorm? Rannat, talvisää ja viikon hinta",
  description:"Vertaa Los Bolichesia, Levantea ja Ponientea. Katso helmikuun lämpötilat ja laske, kumpi loma tulee halvemmaksi lentoineen, aterioineen ja kenttäkyyteineen.",
  lead:"Valitse Fuengirola, jos haluat junalla kentältä lähelle rantaa ja retkille Málagaan. Benidormissa voit vaihtaa hiekkarantaa päivän mittaan, kun asut vanhankaupungin laidalla Levanten ja Ponienten välissä.",
  sides:[["fuengirola"],["benidorm"]]
};
const cities=beachWeek.sides.map(([id])=>trips.find(t=>t.id===id));
function ad(brand,{href,label}){
  return `<a href="${href.replaceAll("&","&amp;")}" target="_blank" rel="sponsored noopener noreferrer"><small>Mainoslinkki · ${brand}</small>${label} ↗</a>`;
}
function stays({id}){
  return `<div class="pair-ads">${ad("Expedia",hotelSearch(id,"eo-fb-h-"+id))}${ad("Interhome",staySearch(id,"eo-fb-e-"+id))}</div>`;
}
function route(flight,airport,ride,destination){
  return `<div class="pair-ads">${ad("Kiwi.com",{href:urls[flight],label:"Helsinki–"+airport})}${ad("Kiwitaxi",{href:urls[ride],label:"Kenttäkyyti "+destination})}</div>`;
}
const entries=[
  ["flight","Meno-paluulennot laukkuineen",450,400],
  ["stay","Majoitus, 6 yötä lisämaksuineen",630,780],
  ["transfer","Kenttäkyydit ja paikallismatkat",60,100],
  ["meal","Itse maksettavat ateriat päivässä",45,20],
  ["other","Retket ja muut menot koko viikolta",45,45]
];
export function beachContent(photo){
  return `<section class="guide-block" id="alueet"><p class="eyebrow">Hotellin sijainti</p><h2>Missä pääsette rannalle helpoimmin?</h2>
  <p>Jos käytte huoneessa päiväunilla, kuljette rantareitin neljästi päivässä. Kymmenen minuutin ero yhteen suuntaan tekee kuutena rantapäivänä neljä tuntia. Mittaa matka hotellin ovelta rantaan asti.</p>
  <p class="fb-note">Mainoslinkit avautuvat uuteen välilehteen. Voimme saada varauksesta palkkion. Haut kattavat koko kaupungin. Tarkista hotellin sijainti kartalta.</p>
  <div class="pair-cols">
  <section><p class="eyebrow">Fuengirola · Aurinkorannikko</p><h3>Los Boliches vai keskusta?</h3>
  <p>Jos toinen haluaa jäädä rannalle ja toinen lähteä Málagaan, etsikää asuntoa Los Bolichesin aseman ja meren välistä. Kumpikin voi lähteä silloin kun haluaa.</p>
  <p>Sataman ravintoloihin ja keskustan ostoksille on kätevämpi lähteä pääteaseman luota. Torreblancassa tarkista erityisesti nousu rannalta takaisin asunnolle.</p>
  <p><a href="/kohteet/fuengirola/#aluevalitsin">Valitse alue Fuengirolan kartalta</a></p>${stays(cities[0])}</section>
  <section><p class="eyebrow">Benidorm · Costa Blanca</p><h3>Levante vai Poniente?</h3>
  <p>Jos iltaravintolat ratkaisevat, aloita Levanten vanhankaupungin puoleisesta päästä. Kysy, mihin suuntaan huoneen parveke avautuu, jos kadun äänet häiritsevät unta.</p>
  <p>Poniente sopii pitkään rantakävelyyn. Lasten kanssa kannattaa katsoa kartalta myös lähin kulkuväylä hiekalle. Rantakadulle näkyvä hotelli voi vaatia kiertotien.</p>
  <p><a href="/kohteet/benidorm/#majoitusalueet">Vertaa Benidormin rantoja kartalla</a></p>${stays(cities[1])}</section></div>
  <details><summary>Kun mukana on rattaat, rollaattori tai pyörätuoli</summary>
  <p>Pyydä hotellilta kuva sisäänkäynnistä ja varmista, että huoneesta pääsee hissillä katutasoon. Tarkista erikseen reitti pysäkiltä ovelle sekä rantakadulta veden ääreen. Uima-avustusta voi olla tarjolla vain määrättyinä aikoina.</p>
  <p><a href="https://turismo.fuengirola.es/wp-content/uploads/2024/05/240503-PDF-Fuengirola-accesible-en-frances.pdf">Fuengirolan esteettömyysopas (PDF, ranskaksi)</a> · <a href="https://www.benidorm.org/es/ayuntamiento/concejalias/playas/manual-de-los-puntos-accesibles">Benidormin rantojen avustuspisteet ja aukioloajat</a></p></details></section>
  <section class="guide-block" id="laskuri"><p class="eyebrow">Seitsemän päivää · kuusi yötä</p><h2>Kannattaako puolihoidosta maksaa enemmän?</h2>
  <p>Kahden hengen esimerkissä Benidormin hotelli puolihoidolla maksaa 150 € enemmän kuin pelkkä huone Fuengirolassa. Jos muuhun ruokaan kuluu 25 € vähemmän päivässä, viikossa säästyy 175 €. Lentojen ja kyytien jälkeen Benidorm jää 35 € edullisemmaksi.</p>
  <p>Laske mukaan myös tulo- ja lähtöpäivän ateriat. Jos puolihoitoon kuuluu kuusi illallista, arvioi viikon loput ruokaostokset ja ravintolakulut ja jaa summa seitsemällä.</p>
  <div id="pair-tool" class="fb-tool" hidden>
    <p>Syötä koko seurueen hinnat euroina. Vaihda esimerkkihinnat omiin tarjouksiisi. Matkustajien määrä vaikuttaa vain henkilökohtaiseen hintaan.</p>
    <div class="fb-row">${["Aikuisia","Lapsia"].map((t,i)=>`<label for="fb-p${i}">${t}<input id="fb-p${i}" type="number" min="${i?0:1}" max="12" value="${i?0:2}"></label>`).join("")}</div>
    ${entries.map(([key,label,...vals])=>`<fieldset><legend>${label} (€)</legend><div class="fb-row">${cities.map(({name},i)=>`<label for="fb-${key}${i}">${name}<input id="fb-${key}${i}" inputmode="decimal" autocomplete="off" value="${vals[i]}"></label>`).join("")}</div></fieldset>`).join("")}
    <div class="fb-sum" aria-live="polite" aria-atomic="true"><div class="fb-row" id="fb-totals"></div><p id="fb-note"></p></div>
    <div class="fb-actions"><button type="button" id="pair-transfer">Jatka budjettilaskuriin</button><button type="button" id="fb-reset">Palauta esimerkki</button></div>
    <p id="fb-help">Molemmat laskelmat avautuvat budjettilaskurissa. Voit tarkentaa kuluja ja verrata päiväbudjetteja.</p>
  </div></section>
  <section class="guide-block" id="talvi"><div class="pair-cols"><div><p class="eyebrow">Talviloma</p><h2>Onko helmikuussa lämpimämpää Fuengirolassa vai Benidormissa?</h2>
  <p>Päivälämpötilassa on vain kymmenyksen ero. Kummassakin merivesi jää keskimäärin alle 16 asteen. Jos lapset haluavat uida joka päivä, varmista altaan lämmitys ja lasten uintivuorot ennen varausta.</p>
  <div class="fb-weather">${cities.map(t=>`<div><strong>${t.name}</strong>${["Päivä","Yö","Meri"].map((s,i)=>`<span>${s} ${t.year[1][i].toLocaleString("fi-FI")} °C</span>`).join("")}</div>`).join("")}</div>
  <p class="fb-note">Ilman lämpötilat ovat Málagan lentoaseman ja Alicanten sääasemien keskiarvoja vuosilta 1981–2010. Meriluvut kuvaavat rannikon edustaa. <a href="/?kuukausi=2&amp;kohteet=fuengirola,benidorm#comparison-results">Vaihda kuukautta säävertailussa</a>.</p></div>${photo}</div>
  <h3>Jos jäät koko talveksi</h3><p>Jos käyt joka viikko Málagassa, Fuengirolassa kannattaa asua lähellä juna-asemaa. Benidormissa kokeile ensin kävelyreittiä kauppaan ja takaisin, etenkin jos asunto on ylempänä rinteessä. Pyydä kummassakin kirjallinen arvio lämmitys- ja sähkökuluista. <a href="/budjetti/#talven-hinta">Laske koko talven hinta</a>.</p></section>
  <section class="guide-block" id="matkat"><h2>Junalla vai bussilla lentokentältä?</h2>
  <p>Vertaa ensin julkisen liikenteen meno-paluuhintaa koko seurueelle. Jos paluulento lähtee varhain, lisää tarvittaessa erillinen kyyti vain paluumatkalle. Alla olevat lento- ja kyytihaut ovat mainoslinkkejä.</p>
  <div class="pair-cols"><section><h3>Málagasta Fuengirolaan</h3><p><a href="https://www.renfe.com/content/dam/renfe-viajeros/cercanias/mapas/pdf/mapa_malaga_abril_2025.pdf">C1-juna (linjakartta)</a> pysähtyy sekä Los Bolichesissa että Fuengirolan keskustassa. Katso lähin asema hotellin osoitteella ennen lipun ostoa.</p><p><a href="/artikkelit/malagan-lentokentalta-fuengirolaan/">Junamatkan hinta ja pysäkit</a></p>${route("agp","Málaga","fue","Fuengirolaan")}</section>
  <section><h3>Alicantesta Benidormiin</h3><p>Vertaa hotellin sijaintia linja-autoasemaan ja Avenida de Europan pysäkkiin. Tarkista <a href="https://www.alsa.com/en/coach/benidorm-alicante-elche-airport">Alsan paluuvuorosta</a>, kummalta pysäkiltä bussi lähtee.</p><p><a href="/artikkelit/alicanten-lentokentalta-benidormiin/">Bussimatkan hinta ja jatkoyhteydet</a></p>${route("alc","Alicante","ben","Benidormiin")}</section></div></section>`;
}
