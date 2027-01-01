import {shores} from "./menor-coast.mjs";
import {hotelSearch} from "./expedia-links.mjs";

export const coastPair="los-alcazares-vai-san-pedro-del-pinatar";
const towns=["los-alcazares","san-pedro-del-pinatar","la-manga-del-mar-menor"];
const areas=[
  ["los-alcazares","Los Alcázaresin vanha keskusta","Playa de Manzanares","Kaupungintalon pysäkiltä on noin 490 metriä rannalle. La Encarnaciónin läheltä voit lähteä aamukävelylle rantakatua pitkin ja palata keskustaan lounaalle.","Jos haluat syödä joka ilta Río Nalónilla, yövy mieluummin Los Narejosissa.","alue-1"],
  ["narejos","Los Narejos","Avenida Río Nalón","Río Nalónin varrella pääset illalliselle kävellen. Lasten kanssa kannattaa etsiä asuntoa lähempää rantakatua, jotta huoneeseen on helppo palata kesken rantapäivän.","Ravintolakadulta on rannalle noin kilometri. Jos kuljet välin kahdesti edestakaisin, kävelyä kertyy jo neljä kilometriä.","alue-2"],
  ["lo-pagan","Lo Pagán","Puerto de Lo Pagán","Feria-pysäkiltä on noin 390 metriä Villananitosin rannalle. Rantatietä pitkin pääset Quintínin myllylle ja mutakylvyille.","Las Salinasin luontokeskus ei ole myllyjen välisen reitin varrella. Tarkista reitti erikseen, jos haluat käydä molemmissa.","alue-2"],
  ["pinatar","San Pedro del Pinatarin keskusta","Plaza de la Constitución","Etsi asuntoa aukion ja linja-autoaseman väliltä. Kaupat ja bussiretket on helppo sovittaa samaan päivään, vaikka et vuokraisi autoa.","Ranta ei ole keskustassa. Jos käyt uimassa päivittäin, vertaa matkaa Lo Pagánin rantakortteleihin.","alue-1"],
  ["bohemia","La Manga · Plaza Bohemia","Plaza Bohemia","Galúan ranta on Välimeren puolella ja Cala del Pinon poukama laguunin puolella. Aukiolta molempien kautta takaisin kertyy noin kolme kilometriä.","Tarkista, kummalle puolelle päätietä hotellin sisäänkäynti jää. Lyhyt matka rantaan kartalla voi vaatia kiertotien.","lm-plaza-bohemia"],
  ["maestre","La Manga · Tomás Maestren satama","Puerto Tomás Maestre","Jos haluat viettää aamun rannalla ja illan venesatamassa, etsi asuntoa sataman eteläpuolelta läheltä Mistralia.","Mistral on laguunin puolella, ja satama-allas pidentää kävelymatkaa. Satamasta Mistraliin on reittiä pitkin noin 1,4 kilometriä suuntaansa.","lm-puerto-tomas-maestre"]
];
const wishes=[
  ["Rauhallinen ranta-aamu",0,5],["Lasten kanssa rannalle",2,1],
  ["Talvi kauppojen lähellä",3,0],["Bussiretket ilman autoa",3,0],
  ["Illalliselle kävellen",1,5],["Välimeren ranta",4,5],
  ["Luonto ja kävelyretket",2,4],["Venesatama ja laguunin ranta",5,0],
  ["Kesä · rantakorttelit",1,2],["Talvi · keskustat",0,3]
];
const profiles=[
  ["Los Alcázares","Manzanaresin rannalta voit jatkaa samaa rantakatua pitkin kohti Los Narejosia. Reitin pituuden voi päättää vasta matkalla.","Río Nalónin ravintolakatu ei ole rannassa. Jos haluat sekä rannalle että illalliselle kävellen, tarkista matka asunnolta kumpaankin.","los-alcazares"],
  ["San Pedro del Pinatar","Lo Pagánissa voit yhdistää rantapäivään kävelyn myllyille. Keskustan linja-autoaseman läheltä taas on helppo lähteä päiväretkelle.","Pelkkä kunnan nimi hotellin osoitteessa ei kerro, pääsetkö rannalle jalan. Hae kartalta Villananitosin ranta ja katso reitti hotellin ovelta.","lo-pagan"],
  ["La Manga","Plaza Bohemian ympäristössä voit kävellä aamulla Välimeren rannalle ja palata illaksi laguunin puolelle katsomaan auringonlaskua.","Kannas on pitkä. Tomás Maestren sataman lähellä yöpyessäsi et ole Plaza Bohemian ravintoloiden naapurissa. Tarkista myös paluubussi ennen illallista.","bohemia"]
];
export function coastFit(id,links){
  const row=profiles[towns.indexOf(id)];
  if(!row)return "";
  const [name,plus,minus,wish]=row;
  return `<div class="section-heading"><h2 id="${id}-fit-title">${name} – hyvät ja huonot puolet</h2></div>
    <div class="destination-fit-grid"><article><h3>Mikä arjessa toimii?</h3><p>${plus}</p></article><article><h3>Missä voi tulla yllätys?</h3><p>${minus}</p>${links}</article></div>
    ${id===towns[2]?"":`<p><strong>Kesällä</strong> ${id===towns[0]?"valitse Los Narejosissa rannan puoli, jos käyt päivän aikana asunnolla. Río Nalónilta kertyy kahdesta edestakaisesta rantakävelystä noin 4 km.":"etsi majoitusta Lo Pagánista Villananitosin läheltä. Feria-pysäkiltä kävelet rannalle noin kuudessa minuutissa."} <a href="/artikkelit/${coastPair}/?kausi=kesa#aluevalitsin">Vertaa rantakortteleita</a>.</p>
    <p><strong>Talvella</strong> ${id===towns[0]?"vanhasta keskustasta pääset sekä rantakadulle että bussille. Ayuntamiento-pysäkiltä on noin seitsemän minuutin kävely Manzanaresin rantaan.":"keskustassa on helppo lähteä päiväretkelle. Plaza de la Constituciónilta kävelet bussiasemalle noin yhdeksässä minuutissa."} <a href="/artikkelit/${coastPair}/?kausi=talvi#aluevalitsin">Vertaa keskustojen majoitushintoja</a>.</p>
    `}<p><a class="choice-link" href="/artikkelit/${coastPair}/?toive=${wish}#aluevalitsin">Vertaa kuutta majoitusaluetta Mar Menorin kartalla →</a></p>`;
}
const lodging=[
  ["Pensión Balneario La Encarnación","pension/pension-balneario-la-encarnacion-2230"],
  ["Hotel Costa Narejos","hotel/hotel-costa-narejos-2170"],
  ["Hotel Alaska","hotel/hotel-alaska-2141"],
  null,
  ["Hotel Servigroup Galúa","hotel/hotel-servigroup-galua-2153"],
  ["Casa de Fabián","alojamiento_vacacional/casa-de-fabian-7834"]
];
function walk(key,i){
  const route=key==="pinatar"?{
    walk:"Plaza de la Constitución – linja-autoasema",metres:580,
    points:["37.83490,-0.79127","37.83718,-0.78733"]
  }:shores.find(s=>s.key===key);
  const {points,metres,loop}=route;
  const url="https://www.google.com/maps/dir/?api=1&amp;travelmode=walking&amp;origin="+points[0]+"&amp;destination="+points.at(-1)+
    (loop?"&amp;waypoints="+points.slice(1,-1).join("%7C"):"");
  const place=lodging[i];
  return `<div class="shore-walk"><strong>${metres.toLocaleString("fi-FI")} m · noin ${Math.round(metres*60/4000)} min ${loop?"koko kierros":"yhteen suuntaan"}</strong>
    <a href="${url}" target="_blank" rel="noopener noreferrer">${route.walk} ↗</a></div>
    ${place?`<p>Esimerkki alueen majoituksesta · <a href="https://www.turismoregiondemurcia.es/es/${place[1]}/" target="_blank" rel="noopener noreferrer">${place[0]} ↗</a></p>`:"<p>Jos lähdet aikaisin bussilla, tarkista kävelyreitti asunnolta asemalle ennen varausta.</p>"}`;
}
function area([key,name,search,plus,minus,anchor],i){
  const town=towns[Math.floor(i/2)];
  const [lon,lat]=key==="narejos"?[-0.84434,37.75451]:key==="pinatar"?[-0.79127,37.83490]:shores.find(s=>s.key===key).at;
  return `<article data-shore="${key}" style="--mx:${(100*(lon+.942)/.333).toFixed(2)}%;--my:${(100*(37.858-lat)/.264).toFixed(2)}%">
    <h3>${name}</h3><p>${plus}</p><p><strong>Hyvä tietää</strong> – ${minus}</p>
    <a href="/kohteet/${town}/#${anchor}">Katso alue ja kävelyreitit →</a>
    ${walk(key,i)}<p class="shore-key">Etsi kartalta <strong>${search}</strong></p></article>`;
}
function hotel(town){
  const ad=hotelSearch(town,"e-"+coastPair.slice(0,23)+"-"+town);
  return `<a target="_blank" rel="sponsored noopener noreferrer" href="${ad.href.replaceAll("&","&amp;")}"><small>Mainoslinkki · Expedia</small>${ad.label} ↗</a>`;
}
export const coastChooser=`<section class="shore" id="aluevalitsin" aria-labelledby="shore-title">
  <h2 id="shore-title">Missä Mar Menorilla kannattaa yöpyä?</h2>
  <p>Los Alcázares ja Lo Pagán ovat Mar Menorin rannalla. Laguuni on matala ja suojaisa. Jos kaipaat avomeren aaltoja, <a href="/artikkelit/torrevieja-vai-los-alcazares/#alueet">vertaa Torreviejan ja Los Alcázaresin rantoja</a>. La Mangassa voit kävellä laguunilta Välimerelle.</p>
  <div class="shore-season"><p><strong>Kesällä</strong> vertaa Los Narejosin ja Lo Pagánin rantakortteleita. Jos palaat päivällä huoneeseen, kävelet saman reitin neljästi päivässä.</p>
  <p><strong>Talvella</strong> valitse Los Alcázaresin vanha keskusta rantakävelyihin tai San Pedron keskusta bussiretkiin. Tarkista, mitkä ravintolat ovat auki lomaviikollasi.</p></div>
  <div class="shore-controls" hidden><label for="shore-wish">Mikä on lomalla tärkeintä?</label>
    <select id="shore-wish">${wishes.map(([label,a,b])=>`<option value="${areas[a][0]}-${a}-${b}" data-first="${a}" data-next="${b}">${label}</option>`).join("")}</select>
    <div role="group" aria-label="Vaihda vertailtavaa aluetta"><button type="button">Suositus</button><button type="button">Toinen vaihtoehto</button></div>
  </div>
  <div class="shore-grid"><figure class="is-large" hidden><div><img src="/assets/mar-menor-ign.jpg" loading="lazy" width="1200" height="1200" alt="Mar Menorin laguuni ja La Mangan kannas"><i class="shore-other" aria-hidden="true"></i><i aria-hidden="true"></i></div>
    <figcaption><strong></strong> · Oranssi on valittu alue, vihreä sen vaihtoehto.<br>© <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN</a> / Sistema Cartográfico Nacional · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja merkit Espanjaopas.</figcaption></figure>
    <div><div aria-live="polite" aria-atomic="true">${areas.map(area).join("")}</div>
    <div class="shore-hotels"><h3>Hae majoitusta kartalta</h3><p>Expedia avautuu uuteen välilehteen. Haku kattaa koko kohteen. Rajaa kartta yllä mainitun paikan ympärille. Esimerkkimajoitusta ei välttämättä ole saatavilla. Voimme saada varauksesta palkkion.</p>${towns.map(hotel).join("")}</div></div>
  </div>
<details id="mm-prices" hidden>
    <summary>Vertaa kahden alueen majoitushintoja</summary>
    <p>Syötä koko seurueen hinnat samalle ajalle. Laske majoitukseen myös siivous ja muut pakolliset maksut. Lisää kyyteihin kenttämatkat ja paikallismatkat molempiin suuntiin.</p>
    <div class="mm-bids">${areas.map(([key,name],i)=>`<div data-bid="${key}" hidden><strong>${name}</strong>
      <label for="mm-stay${i}">Majoitus (€)<input id="mm-stay${i}" inputmode="decimal" autocomplete="off"></label>
      <label for="mm-rides${i}">Kyydit (€)<input id="mm-rides${i}" inputmode="decimal" autocomplete="off" placeholder="0"></label>
      <span></span></div>`).join("")}</div>
    <p role="status" id="mm-gap"></p>
    <small>Tyhjä kyytihinta lasketaan nollaksi. Hinnat säilyvät alueittain, kun vaihdat valintaa tällä sivulla.</small>
    <button type="button" id="mm-clear">Tyhjennä kaikki hinnat</button>
  </details>
  <p class="shore-foot">Kävelyajat on laskettu 4 km/h vauhdilla reittien nimettyjen pisteiden välillä. Tarkista matka omalta oveltasi erikseen. Reitit © <a href="https://www.openstreetmap.org/copyright">OpenStreetMapin tekijät</a> · <a href="https://routing.openstreetmap.de/">OSRM</a>. <a href="/kohteet/la-manga-del-mar-menor/#uimavesi">Tarkista oman rantasi uimavesi</a> ennen matkaa.</p>
</section><script type="module" src="/assets/menor-stays.mjs"></script>`;
