// The numbers identify landmarks, not a timetable, boarding side or stop order.
// WGS84 positions, IGN bounds and rounded walk distances are documented in SOURCES.md.
export const shuttleUrl="https://www.beniconnect.com/en/shuttle-airport-transfer/alicante-airport-alc/javea/costa-shuttle-connect/";
const areas=[
  ["alue-1","Vanhakaupunki","Sant Bertomeun kirkko",0.16343,38.789315,26,10,[0,20,32,5],0],
  ["alue-2","Satama","La Gravan ranta",0.181837,38.792233,73,18,[20,0,23,18],2],
  ["alue-3","Arenal","Arenalin ranta",0.190828,38.774912,78,59,[32,23,0,29],3],
  ["javea-bussiasema","Bussiasema","Xàbian bussiasema",0.16555,38.78702,26,40,[5,18,29,0],1]
];
const stops=[
  ["silvasol","Silvasol","Avinguda d’Ondara",0.15875,38.78633,11,38,[7,24,36,8]],
  ["euromarket","McDonalds – Euromarket","Euromarketin pysäköintialue",0.17267,38.78760,30,31,[11,13,25,8]],
  ["delfines","Rotonda de los Delfines","Avenida de Lepanto, sataman taksiaseman vieressä",0.1805,38.7931,55,10,[18,2,24,16]],
  ["buceo","Buceo Cabo La Nao","Sukelluskeskuksen edusta kanavan eteläpuolella",0.18848,38.77491,52,41,[31,22,3,28]],
  ["katmandoo","Katmandoo Playa del Arenal","Kathmandu-ravintola, Avinguda de la Llibertat",0.192,38.7705,76,53,[37,29,9,34]],
  ["repsol","Repsol / Quick Save","Quick Save -kaupan ympäristö Arenalissa",0.18626,38.77085,44,63,[31,28,8,28]],
  ["saladar","Saladar","Saladarin kauppa matkalla kohti Cala Blancaa",0.19907,38.76093,83,82,[51,43,23,48]],
  ["pinosol","Hotel Pinosol","Aparthotel Pinosol, Carrer de Paul Gauguin",0.18214,38.75594,41,91,[47,47,27,44]]
];
const stopId=stop=>"pysakki-"+stop[0];
const names=["Vanhakaupunki","Satama · La Grava","Arenal · hiekkaranta","Bussiasema"];
const coords=point=>point[4]+","+point[3];
function walks(point){
  const distances=point[7];
  return '<ul class="jm-walk">'+areas.map((end,i)=>[end,i,distances[i]]).filter(([,i,d])=>d>0)
    .sort((a,b)=>a[2]-b[2]).map(([end,i,d])=>{
      const distance=d<10?d*100+" m":(d/10).toLocaleString("fi-FI")+" km";
      const mins=5*Math.ceil(d*1.5/5);
      const url="https://www.google.com/maps/dir/?api=1&amp;origin="+coords(point)+"&amp;destination="+coords(end)+"&amp;travelmode=walking";
      return `<li><a href="${url}" aria-label="Kävelyreitti, ${point[2]} – ${end[2]}, noin ${distance}, ${mins} min, Google Maps"><span>${names[i]}</span><b>${distance}</b><span>${mins} min ↗</span></a></li>`;
    }).join("")+'</ul>';
}

function layer(mode,points){
  const bus=mode==="stops";
  const pins=points.map((point,i)=>{
    const [key,name,,lon,lat,x,y]=point;
    const px=((lon-.15)/.066*100).toFixed(3);
    const py=((38.801-lat)/.052*100).toFixed(3);
    const id=bus?stopId(point):key;
    return {
      line:`<g data-jm-line="${id}"><line x1="${px}" y1="${py}" x2="${x}" y2="${y}"/><circle cx="${px}" cy="${py}" r="1.25"/></g>`,
      button:`<a href="#${id}" data-jm-pin="${id}" style="left:${x}%;top:${y}%"${bus?` aria-label="${i+1}. ${name}"`:""}>${bus?i+1:name}</a>`
    };
  });
  return `<div class="jm-layer" data-jm-layer="${mode}"${bus?" hidden":""}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pins.map(p=>p.line).join("")}</svg>
    ${pins.map(p=>p.button).join("")}</div>`;
}

export function javeaMap(copy,booking){
  const stories=areas.map(([id,,,,,,,,n],i)=>{
    const stop=stops[n];
    const note=i===3?'Jos saavut Valenciasta tai Déniasta bussilla, tarkista pysäkki lipusta. Alicanten lentoasemalta tulevalla yhteiskuljetuksella on omat pysäkkinsä.':copy[i][1];
    return `<article id="${id}" data-jm-panel="areas" data-pair="${stopId(stop)}">
      <h3>${i===3?"Xàbian bussiasema":copy[i][0]}</h3><p>${note}</p>
      <h4>Kävelymatkat ${["kirkolta","La Gravalta","Arenalin rannalta","bussiasemalta"][i]}</h4>${walks(areas[i])}
      <a class="jm-link" href="#${stopId(stop)}">Kenttäpysäkki · ${stop[1]} →</a>
      <a class="jm-link" href="#stay-pair-title">Majoitushaut ↓</a>
      </article>`;
  }).join("");
  const transfers=stops.map((stop,i)=>`<article id="${stopId(stop)}" data-jm-panel="stops">
    <h3>${i+1}. ${stop[1]}</h3><p>${stop[2]}</p>
    <h4>Kävelymatkat maamerkin luota</h4>${walks(stop)}
    <a class="jm-link" href="#kyytivertailu">Laske kyydin hinta →</a>
    <a class="jm-link" href="#lentokentalta">Suora kyyti ovelle →</a>
    </article>`).join("");
  return `<section class="destination-profile-section jm-section" aria-labelledby="majoitusalueet">
    <div class="section-heading"><h2 id="majoitusalueet">Jávean majoitusalueet kartalla</h2></div>
    <p class="jm-intro">Vanhastakaupungista kävelet hiekkarannalle noin 50 minuutissa. Valitse alue kartalta tai etsi Alicanten kenttäkyydin pysäkki.</p>
    <div class="jm" id="javea-kartta">
      <div class="jm-modes" role="group" aria-label="Kartalla näkyvät paikat" hidden>
        <button type="button" data-jm-mode="areas">Alueet ja rannat</button>
        <button type="button" data-jm-mode="stops">Kenttäpysäkit (8)</button>
      </div>
      <div class="jm-chart">
        <img src="/assets/javea-ign.jpg" alt="Jávean vanhakaupunki ja bussiasema ovat sisämaassa. Satama on pohjoisessa ja Arenalin ranta etelämpänä." width="1280" height="1292" loading="lazy" decoding="async">
        ${layer("areas",areas)}${layer("stops",stops)}
        <span class="jm-scale" aria-hidden="true">500 m</span>
      </div>
      <div class="jm-info">
        <div class="jm-places">${stories}</div>
        <div class="jm-stops" id="kenttapysakit">
          <label for="jm-stop" hidden>Beniconnectin pysäkki<select id="jm-stop">${stops.map((s,i)=>`<option value="${stopId(s)}">${i+1}. ${s[1]}</option>`).join("")}</select></label>
          <p class="jm-hint">Numerot osoittavat pysäkkien lähellä olevat maamerkit. Tarkista noutopaikka ja tien puoli <a href="${shuttleUrl}">Beniconnectin kartasta</a> ja varausvahvistuksesta.</p>
          ${transfers}
        </div>
        <p class="jm-foot">Kävelyajat ovat arvioita yhteen suuntaan. Reitit avautuvat Google Mapsissa.</p>
      </div>
    </div>
    <details class="jm-source"><summary>Miten kävelymatkat on laskettu?</summary>
      <p>Matkat on pyöristetty sadan metrin tarkkuuteen. Kävelyvauhti on 4 km/h ja ajat on pyöristetty ylöspäin viiteen minuuttiin. Varaa ylämäkeen ja laukkujen kanssa lisäaikaa. Arenalin vertailupiste on rantakadun pohjoispäässä, sataman La Gravalla ja vanhankaupungin Sant Bertomeun kirkolla.</p>
      <p>Kenttäkyytien kävelymatkat on laskettu pysäkkien lähellä olevista maamerkeistä. Numerot eivät kerro ajojärjestystä. <a href="${shuttleUrl}">Beniconnectin pysäkit</a> ja <a href="https://routing.openstreetmap.de/">OSRM-kävelyreitit</a> on tarkistettu 27.12.2026.</p>
      <p>Jatkatko Déniaan tai Calpiin? Katso myös <a href="/artikkelit/costa-blanca/#kartta-javea-xabia">Costa Blancan aluekartta</a>.</p>
      <p>Karttapohja © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Karttamerkit on lisännyt Espanjaopas. Reittitiedot ja osa maamerkeistä © <a href="https://www.openstreetmap.org/copyright">OpenStreetMapin tekijät</a>.</p>
    </details>
    ${booking.replace('</h3>','</h3><p hidden id="jx-advice"></p>').replace('Vertaa Jávean hotelleja','Vertaa majoituksia Jáveassa')}
    <section class="jx-cost" id="rantamatkat" aria-labelledby="jx-cost-title">
      <h3 id="jx-cost-title">Kannattaako yöpyä Arenalin rannalla?</h3>
      <p>Esimerkki neljälle rantapäivälle. Jos majoitus rannalla maksaa 80 € enemmän, kauempana säästät, kun edestakainen kyyti maksaa alle 20 € päivässä.</p>
      <form hidden autocomplete="off">
        <p>Syötä molempien majoitusten hinnat koko seurueelle samalta ajalta. Laske mukaan pakolliset lisämaksut.</p>
        <div class="jx-inputs">
          <label>Rannan vieressä (€)<input name="near" inputmode="decimal" placeholder="Koko loma"></label>
          <label>Kauempana (€)<input name="far" inputmode="decimal" placeholder="Koko loma"></label>
          <label>Rantapäiviä<input name="days" inputmode="numeric" placeholder="Päivien määrä"></label>
          <label>Kyydit päivässä (€)<input name="rides" inputmode="decimal" placeholder="Meno ja paluu"></label>
        </div>
        <small>Laske mukaan koko seurueen meno- ja paluukyyti. Jos kävelette, merkitse 0.</small>
        <output aria-live="polite"></output>
        <button type="reset">Tyhjennä hinnat ja päivät</button>
      </form>
      <p><a href="#aluehaut">Katso majoitushinnat</a> · <a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/">Vertaa hotellin ja loma-asunnon lisäkuluja</a></p>
    </section>
    </section><script type="module" src="/assets/javea-map.mjs"></script>`;
}
