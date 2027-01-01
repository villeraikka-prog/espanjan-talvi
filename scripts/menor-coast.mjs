// IGNBaseTodo, EPSG:4326. Map positions use the same landmarks as the Costa Cálida guide.
// OSRM foot routes checked 28 Dec 2026. Metres rounded to the nearest 10 for calculating walking time.
const los="/kohteet/los-alcazares/";
const pinatar="/kohteet/san-pedro-del-pinatar/";
export const shores=[
  {
    key:"bohemia", label:"La Manga", title:"Plaza Bohemia", side:"La Manga · kaksi rantaa",
    at:[-0.72478,37.66339], tag:[77,89],
    intro:"Aloita Galúan pitkältä Välimeren rannalta. Palaa aukion suuntaan ja jatka Monte Blancon ohi Cala del Pinon poukamaan. Sieltä näet auringon laskevan laguunin taakse.",
    walk:"Plaza Bohemia – Galúa – Cala del Pino – Plaza Bohemia", metres:3000, loop:true,
    points:["37.66339,-0.72478","37.66171,-0.72202","37.66687,-0.73262","37.66339,-0.72478"],
    water:"cala-del-pino",stay:"#lm-plaza-bohemia",action:"Majoitus aukion lähellä"
  },
  {
    key:"maestre", label:"Tomás Maestre", title:"Tomás Maestren satama", side:"La Manga · pohjoisosa",
    at:[-0.74221,37.74552],tag:[75,26],
    intro:"Satama ja Mistralin hiekkaranta ovat molemmat laguunin puolella. Satama-allas pidentää kävelyä. Jos käyt rannalla päivittäin, etsi majoitusta sataman eteläpuolelta.",
    walk:"Tomás Maestren satama – Playa Mistral", metres:1420,
    points:["37.74552,-0.74221","37.73653,-0.73924"],
    water:"mistral",stay:"#lm-puerto-tomas-maestre",action:"Majoitus sataman lähellä"
  },
  {
    key:"los-alcazares", label:"Los Alcázares", title:"Vanha keskusta", side:"Los Alcázares · rantakatu",
    at:[-0.84897,37.74159],tag:[24,62],
    intro:"Kävele Ayuntamiento-pysäkiltä Manzanaresin rantaan. Siitä voit jatkaa rantakatua pitkin kohti Las Palmerasia ja Los Narejosia. Bussille palatessa tarkista, kummalta puolelta katua vuorosi lähtee.",
    walk:"Ayuntamiento – Manzanaresin ranta", metres:490,
    points:["37.73927,-0.85229","37.74159,-0.84897"],
    water:"manzanares",stay:los+"#alue-1",action:"Los Alcázaresin keskusta"
  },
  {
    key:"narejos", label:"Los Narejos", title:"Río Nalón ja Los Narejos", side:"Los Alcázares · ravintolakorttelit",
    at:[-0.83484,37.75432],tag:[22,26],
    intro:"Río Nalónin varrella voit kävellä illalliselle suoraan majapaikan ovelta. Jos käyt päivän mittaan usein rannalta huoneessa, majoitu lähemmäs rantakatua.",
    walk:"Río Nalón – Los Narejosin ranta", metres:1030,
    points:["37.75451,-0.84434","37.75432,-0.83484"],
    water:"narejos",stay:los+"#alue-2",action:"Majoitus Los Narejosissa"
  },
  {
    key:"lo-pagan", label:"Lo Pagán", title:"Lo Pagánin satama", side:"San Pedro del Pinatar · myllyt",
    at:[-0.78547,37.81563],tag:[46,8.5],
    intro:"Feria-pysäkiltä pääset Villananitosin rannalle sataman pohjoispuolelle. Jos jatkat rantaa pitkin kohti Quintínin myllyä, löydät myös mutakylvyt. La Puntican ranta on sataman toisella puolella.",
    walk:"Feria-pysäkki – Villananitosin ranta", metres:390,
    points:["37.81710,-0.78597","37.81898,-0.78412"],
    water:"villananitos",stay:pinatar+"#nahtavyydet",action:"Lo Pagánin myllyt ja rannat"
  }
];
function marker({key,label,at:[lon,lat],tag:[left,top]}){
  const x=Math.round(1200*(lon+.942)/.333),y=Math.round(1200*(37.858-lat)/.264);
  return `<a href="#ranta-${key}" style="--x:${left}%;--y:${top}%"><span>${label}</span></a>
    <svg viewBox="0 0 1200 1200" aria-hidden="true"><path d="M${left*12} ${top*12}L${x} ${y}"/><circle cx="${x}" cy="${y}" r="16"/></svg>`;
}
function panel(p){
  const url="https://www.google.com/maps/dir/?api=1&amp;travelmode=walking&amp;origin="+p.points[0]+"&amp;destination="+p.points.at(-1)+
    (p.loop?"&amp;waypoints="+p.points.slice(1,-1).join("%7C"):"");
  const distance=p.metres<1000?p.metres+" m":(p.metres/1000).toLocaleString("fi-FI",{maximumFractionDigits:1})+" km";
  return `<article id="ranta-${p.key}" data-metres="${p.metres}" data-loop="${!!p.loop}">
    <p class="mm-side">${p.side}</p><h3>${p.title}</h3>
    <p>${p.intro}</p>
    <div class="mm-route"><a href="${url}">${p.walk} ↗</a>
      <strong>${p.loop?"Kierros":"Matka suuntaansa"} noin ${distance}</strong>
      <span data-mm-time hidden></span></div>
    <div class="mm-next"><a href="#vesi-${p.water}">Tarkista uimavesi</a><a href="${p.stay}">${p.action}</a></div>
  </article>`;
}
export const lagoonMap = `<section class="mm" id="mar-menor-kartta" aria-labelledby="mm-title">
  <h2 id="mm-title">Mar Menor kartalla</h2>
  <p>La Manga on laguunin itälaidalla, Los Alcázares lännessä ja Lo Pagán pohjoisessa. Jos tiedät hotellisi kilometrikohdan Gran Víalla, valitse alta lähin alue. Valitse kartalta paikannimi, niin näet kävelymatkan rannalle.</p>
  <nav class="calida-picks" aria-label="La Mangan kartta etelästä pohjoiseen">
    <a href="#lm-entremares"><span>Km 0–1 · Etelä</span>Entremares<small>Lähellä Cabo de Palosia</small></a>
    <a href="#lm-plaza-bohemia"><span>Km 2,5–4 · Kaksi rantaa</span>Plaza Bohemia<small>Galúa ja Cala del Pino</small></a>
    <a href="#lm-puerto-tomas-maestre"><span>Km 12,2–12,8 · Mistral</span>Tomás Maestre<small>Satama rannan pohjoispuolella</small></a>
  </nav>
  <div class="mm-grid">
    <figure>
      <nav class="mm-map" aria-label="Mar Menorin viisi lähtöpaikkaa">
        <img src="/assets/mar-menor-ign.jpg" alt="Mar Menorin länsirannalla on Los Alcázares ja pohjoisessa Lo Pagán. La Mangan kannas kulkee itärantaa pitkin." width="1200" height="1200" loading="lazy" decoding="async">
        <span>Mar Menor</span><span>Välimeri</span>
        ${shores.map(marker).join("")}
      </nav>
      <figcaption>Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja merkinnät Espanjaopas.</figcaption>
    </figure>
    <div class="mm-card">
      <div aria-live="polite">${shores.map(panel).join("")}</div>
      <label for="mm-pace" hidden>Kävelyvauhti<select id="mm-pace">
        <option value="3">Rauhallinen · 3 km/h</option><option value="4" selected>Tavallinen · 4 km/h</option><option value="5">Reipas · 5 km/h</option>
      </select></label>
      <a class="mm-return" href="#mar-menor-kartta">↑ Valitse toinen paikka kartalta</a>
    </div>
  </div>
  <p>Jos jatkat La Mangasta Cartagenaan, <a href="/artikkelit/costa-calida-ilman-autoa/#kartta-la-manga-del-mar-menor">etsi lähtöpysäkki La Mangan bussikartalta</a>. Tarkista paluuvuoro ennen kuin päätät, jäätkö kaupunkiin illalliselle.</p>
  <details><summary>Miten matkat ja ajat on arvioitu?</summary>
  <p>Reitit ulottuvat rannan tuntumaan. Kävelyaika ei sisällä taukoja eikä kävelyä rantahiekalla. Edestakainen matka kulkee samaa reittiä takaisin. La Mangan kierros päättyy lähtöpisteeseen.</p>
  <p>Matkat on laskettu 28.12.2026 <a href="https://routing.openstreetmap.de/">OSRM:n kävelyreiteistä</a> (© <a href="https://www.openstreetmap.org/copyright">OpenStreetMapin tekijät</a>). Google Maps voi ehdottaa eri reittiä. Tarkista kulku paikan päällä, etenkin jos tarvitset esteettömän reitin.</p></details>
</section>`;
