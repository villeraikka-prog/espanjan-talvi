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
  ["Luonto ja kävelyretket",2,4],["Venesatama ja laguunin ranta",5,0]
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
    <p><a class="choice-link" href="/artikkelit/${coastPair}/?toive=${wish}#aluevalitsin">Vertaa kuutta majoitusaluetta Mar Menorin kartalla →</a></p>`;
}
function area([key,name,search,plus,minus,anchor],i){
  const town=towns[Math.floor(i/2)];
  const [lon,lat]=key==="narejos"?[-0.84434,37.75451]:key==="pinatar"?[-0.79127,37.83490]:shores.find(s=>s.key===key).at;
  return `<article data-shore="${key}" style="--mx:${(100*(lon+.942)/.333).toFixed(2)}%;--my:${(100*(37.858-lat)/.264).toFixed(2)}%">
    <h3>${name}</h3><p>${plus}</p><p><strong>Hyvä tietää</strong> – ${minus}</p>
    <a href="/kohteet/${town}/#${anchor}">Katso alue ja kävelyreitit →</a>
    <p class="shore-key">Hae kartalta nimellä <strong>${search}</strong></p></article>`;
}
function hotel(town){
  const ad=hotelSearch(town,"e-"+coastPair.slice(0,23)+"-"+town);
  return `<a rel="sponsored" href="${ad.href.replaceAll("&","&amp;")}"><small>Mainoslinkki · Expedia</small>${ad.label} ↗</a>`;
}
export const coastChooser=`<section class="shore" id="aluevalitsin" aria-labelledby="shore-title">
  <h2 id="shore-title">Missä Mar Menorilla kannattaa yöpyä?</h2>
  <p>Los Alcázares ja Lo Pagán ovat laguunin rannalla. Jos haluat uida myös Välimeressä, vertaa niitä La Mangaan.</p>
  <div class="shore-controls" hidden><label for="shore-wish">Mikä on lomalla tärkeintä?</label>
    <select id="shore-wish">${wishes.map(([label,a,b])=>`<option value="${areas[a][0]}-${a}-${b}" data-first="${a}" data-next="${b}">${label}</option>`).join("")}</select>
    <div role="group" aria-label="Vaihda vertailtavaa aluetta"><button type="button">Suositus</button><button type="button">Toinen vaihtoehto</button></div>
  </div>
  <div class="shore-grid"><figure hidden><div><img src="/assets/mar-menor-ign.jpg" loading="lazy" width="1200" height="1200" alt="Mar Menorin laguuni ja La Mangan kannas"><i aria-hidden="true"></i></div>
    <figcaption><strong></strong> · Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN</a> / Sistema Cartográfico Nacional · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja merkki Espanjaopas.</figcaption></figure>
    <div><div aria-live="polite" aria-atomic="true">${areas.map(area).join("")}</div>
    <div class="shore-hotels"><h3>Hotellit kartalla</h3><p>Haku kattaa koko kohteen. Valitse päivät ja rajaa alue kartalla. Voimme saada varauksesta palkkion.</p>${towns.map(hotel).join("")}</div></div>
  </div>
  <p class="shore-foot">Alueet on valittu kävelyreittien ja palveluiden sijainnin perusteella. <a href="/kohteet/la-manga-del-mar-menor/#uimavesi">Tarkista oman rantasi uimavesi</a> ennen matkaa.</p>
</section><script type="module" src="/assets/menor-stays.mjs"></script>`;
