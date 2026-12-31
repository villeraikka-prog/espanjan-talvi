import { routes as walks } from "./fuengirola-routes.mjs";
const attribution='<a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>';
const fareMap="https://www.renfe.com/content/dam/renfe-viajeros/cercanias/mapas/pdf/mapa_malaga_abril_2025.pdf";
const pins = [
  ["keskusta","Keskusta",-.68272,37.97749,24,49],
  ["playa-del-cura","Playa del Cura",-.6683,37.9772,72,53],
  ["la-mata","La Mata",-.6527,38.0167,31,11],
  ["los-locos","Los Locos",-.6604,37.9846,77,29],
  ["punta-prima","Punta Prima",-.704535,37.94844,71,72],
  ["orihuela-costa","La Zenia",-.72127,37.92192,57,91]
];
function pin(hash,name,x,y,left,top) {
  return `<a href="#${hash}" style="--x:${left}%;--y:${top}%"><span>${name}</span></a>
    <svg viewBox="0 0 1000 1000" aria-hidden="true" preserveAspectRatio="none">
      <path d="M${left*10},${top*10} L${x},${y}"/><circle cx="${x}" cy="${y}" r="16"/>
    </svg>`;
}
export const torMap=`<figure class="mile-figure">
  <nav class="mile-map" aria-label="Majoituksen sijainti Torreviejan seudulla">
    <img src="/assets/torrevieja-rannikko.jpg" width="1080" height="1080" alt="La Mata on Torreviejan keskustasta pohjoiseen, Punta Prima ja La Zenia etelään." loading="lazy">
    ${pins.map(([id,name,lon,lat,l,t])=>pin("kyyti-"+id,name,Math.round((lon+.771)/.175*1000),Math.round((38.038-lat)/.138*1000),l,t)).join("")}
    <svg class="mile-terminal" viewBox="0 0 1000 1000" aria-hidden="true"><path d="M300 310 L570 425"/><circle cx="570" cy="425" r="13"/></svg>
    <span class="mile-station">Bussiasema</span>
  </nav>
  <figcaption>Paikat ovat suuntaa antavia. La Zenia on osa Orihuela Costaa. © ${attribution}</figcaption>
</figure>`;

// Stations in order from the airport. Distances use the same OSRM paths as the city guide.
const stops=[
  ["carvajal","Carvajal",3,3,44,12,"Carvajalin rantaan","Kävelytie kiertää. Paluumatkalla asemalle on nousua, joten jätä aikaa etenkin isojen laukkujen kanssa."],
  ["torreblanca","Torreblanca",2,3,28,32,"Torreblancan rantaan","Rannan ja rinteen majoitukset ovat eri puolilla rataa. Tarkista hotellin sisäänkäynti ennen kuin lähdet alamäkeen."],
  ["boliches","Los Boliches",1,4,26,52,"Los Bolichesin rantaan","Jos yövyt Los Bolichesissa, pääteaseman kautta kiertäminen pidentää usein kävelyä."],
  ["centro","Fuengirola",0,4,71,69,"kirkkoaukiolle","Pääteasemalta on Bioparciin noin 900 m ja Sohailin linnalle noin 2,6 km. Vertaa jatkokyytiä, jos majoitut linnan lähellä."]
];
const price=zone=>zone===3?"2,05":"2,70";
export const railMap=`<div class="mile-layout" id="c1-asemat">
  <figure class="mile-figure">
    <nav class="mile-map" aria-label="Valitse C1-junan asema">
      <img src="/assets/fuengirola-ign.webp" width="1400" height="1500" alt="Asemat koillisesta lounaaseen ovat Carvajal, Torreblanca, Los Boliches ja Fuengirola." loading="lazy">
      ${stops.map(([id,name,i,zone,l,t])=>{
        const [x,y]=walks[i][0].points.split(" ")[0].split(",").map(Number);
        return pin("juna-"+id,name,Math.round(x/1.4),Math.round(y/1.5),l,t);
      }).join("")}
    </nav>
    <figcaption>© ${attribution}. Kävelymatkat © <a href="https://www.openstreetmap.org/copyright">OpenStreetMapin tekijät</a>, OSRM.</figcaption>
  </figure>
  <div aria-live="polite">${stops.map(([id,name,i,zone,,,goal,tip])=>{
    const route=walks[i][0];
    const walk="https://www.google.com/maps/dir/?api=1&amp;travelmode=walking&amp;origin="+route.origin.join(",")+"&amp;destination="+route.end.join(",");
    return `<article id="juna-${id}" data-station="${name}" data-price="${price(zone)}">
      <h3>${name}</h3>
      <p><strong>${price(zone)} € / henkilö</strong> · Lentoasemalta vyöhykkeelle ${zone}.</p>
      <p><a href="${walk}">Asemalta ${goal} noin ${route.m} m ↗</a>. ${tip}</p>
      <a href="/kohteet/fuengirola/#fue-${id}">Katso alueen kävelyreitit</a>
    </article>`;
  }).join("")}</div></div>
  <p class="small-note">Kertalippujen arviot perustuvat <a href="${fareMap}">Renfen vyöhykekarttaan (PDF)</a> ja <a href="https://www.renfe.com/es/en/cercanias/cercanias-malaga/tarifas/billetes">hinnastoon</a>. Aeropuerto on vyöhykkeellä 1. Tarkistettu 30.12.2026. Varmista hinta matkustuspäivänä. Kävelymatkat ovat arvioita, eivät esteettömyystietoja.</p>`;

export function bagRequest(city) {
  const count=(label,key,max)=>`<label>${label}<select ${key}>${Array.from({length:max+1},(_,i)=>`<option>${i}</option>`).join("")}</select></label>`;
  return `<div class="mile-request" data-airport="${city}" hidden>
    <h4>Pyydä kokonaishinta espanjaksi</h4>
    <p>Matkustajamäärä tulee laskurista. Laske myös lapset mukaan. Täydennä kopioituun viestiin osoite, päivä, aika ja tarvittaessa lasten pituudet ja painot.</p>
    <div class="ride-grid">${count("Isoja laukkuja","data-bags",12)}${count("Lastenistuimia","data-seats",city==="Alicante"?6:12)}</div>
    <label class="ride-check"><input type="checkbox" data-pram> Rattaat mukana</label>
    <p lang="es" data-request></p><button type="button" hidden>Kopioi hintapyyntö</button> <span role="status" data-copied></span>
  </div>`;
}
export const choicePanel=rail=>`<section class="mile-choice" id="kyytivalinta" hidden aria-labelledby="choice-title">
  <div role="status" aria-atomic="true">
    <span id="choice-area"></span>
    <h3 id="choice-title">Kyyti lentokentältä majoitukseen</h3>
    <div id="choice-text"></div>
  </div>
  <div class="choice-actions">
    <a href="#ehdinko">Tarkista vaihtoaika</a>
    <a href="#${rail?"suora-kyyti":"area-rides"}">Vertaa suoraa kyytiä</a>
    <a href="#meno-paluu">Laske meno ja paluu</a>
  </div>
  <small>Arvio perustuu valintoihisi. Alle 15 minuutin vaihtovara on tässä vertailussa tiukka. Tarkista vuoro ja hinta matkapäivälle.</small>
</section>`;
