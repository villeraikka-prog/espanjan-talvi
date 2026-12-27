import { walks } from "./lei-routes.mjs";

const settings = {
  almeria: {
    city: "Almeríassa", bounds: [-2.478,36.820,-2.433,36.847], height: 1110,
    intro: "Katedraalilta kävelet tapasbaareihin noin viidessä minuutissa, mutta El Zapillon rantaan kuluu yli puoli tuntia. Jos aamu-uinti kuuluu lomaasi, aloita El Zapillosta.",
    labels: ["Keskusta","El Zapillo","Asema"],
    origins: ["Plaza de la Catedral","Av. Cabo de Gata 154","Estación Intermodalin ympäristö"],
    stops: i => [i === 0 ? "Kauppahalli · Mercado Central" : "Carrefour Express · Av. Cabo de Gata 86","Tapasbaarit · Calle Jovellanos","Ranta · El Zapillo"],
    sources: '<a href="https://www.turismodealmeria.org/lugar/mercado-central/">Kauppahalli</a> · <a href="https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-express/avda-cabo-gata-almeria-s.aspx">Carrefour Express</a> · <a href="https://www.turismodealmeria.org/wp-content/uploads/2025/02/Ruta-Gastro-Tour.pdf">Tapaskadut (PDF)</a>',
    question: "Paljonko enemmän voisit maksaa keskustan asunnosta, jos illalliselta pääsisi kotiin kävellen?",
  },
  almerimar: {
    city: "Almerimarissa", bounds: [-2.812,36.686,-2.771,36.709], height: 1036,
    intro: "Satamasta pääset kauppaan ja illalliselle noin viidessä minuutissa. Levanten esimerkkikorttelista matkaa samoihin ravintoloihin kertyy yli kilometri suuntaansa.",
    labels: ["Satama","Poniente","Levante"],
    origins: ["Calle del Faro 12","Ponienten asuinkorttelit Calle Pleamarin lähellä","Avenida de Almerimar, Parque Brisamarin kohdalla"],
    stops: i => ["Covirán · Calle La Goleta 12","Ravintolat · Calle del Faro",i === 2 ? "Ranta · Levante" : "Rantakatu · Paseo de Poniente"],
    sources: '<a href="https://www.alimarket.es/alimentacion/establecimiento/1052080-2026-2573330/coviran-origen-almerimar">Coviránin osoite</a> · <a href="https://turismo.elejido.es/index.php/gastronomia/restaurantes/">Ravintolat</a> · <a href="https://turismo.elejido.es/index.php/puerto-deportivo/">Venesatama</a>',
    question: "Montako taksimatkaa ranta-asunnon ja sataman välille mahtuu vuokrien hintaeroon?",
  }
};

function project([lon,lat],[west,south,east,north]) {
  const x = (lon-west)/(east-west), y = (north-lat)/(north-south);
  if (!(x>=0 && x<=1 && y>=0 && y<=1)) throw Error("Walk outside IGN extent");
  return [Math.round(x*1000),Math.round(y*1000)];
}

function mapPanel(id,config) {
  const { bounds, height, labels } = config;
  const pins = walks[id].map(([{path}],i)=>{
    const [x,y] = project(path[0],bounds);
    return `<a href="#alue-${i+1}" class="lw-pin" aria-label="Valitse ${labels[i]}" style="left:${x/10}%;top:${y/10}%">${i+1}</a>`;
  }).join("");
  return `<div class="lw-figure">
    <div class="lw-map" style="aspect-ratio:1480/${height}"><div class="lw-frame">
      <img src="/assets/${id}-ign.jpg" width="1480" height="${height}" loading="lazy" alt="Majoitusalueet ${config.city} lännestä itään. ${labels.map((n,i)=>[i+1,n,walks[id][i][0].path[0][0]]).sort((a,b)=>a[2]-b[2]).map(([i,n])=>i+' '+n).join(', ')}.">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polyline/><polyline/><circle r="13"/></svg>
      ${pins}</div>
    </div>
    <div class="lw-tools">
    <p class="lw-caption" aria-live="polite">${labels.map((name,i)=>`${i+1} ${name}`).join(" · ")}</p>
      <button type="button" class="lw-zoom" hidden>Tarkenna</button>
    </div>
    <small>Karttapohja © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Merkinnät lisäsi Espanjaopas. Reitit © <a href="https://www.openstreetmap.org/copyright">OpenStreetMapin tekijät</a> · <a href="https://routing.openstreetmap.de/">OSRM</a>.</small>
  </div>`;
}

function stops(id,i,config) {
  return walks[id][i].map(({meters,path},j)=>{
    const title = config.stops(i)[j];
    const distance = meters < 1000 ? Math.round(meters/50)*50+" m" : (meters/1000).toFixed(1).replace(".",",")+" km";
    const time = Math.ceil(meters*60/4000/5)*5;
    const points = path.map(p=>project(p,config.bounds).join(",")).join(" ");
    const latlon = ([lon,lat]) => lat+","+lon;
    const href = `https://www.google.com/maps/dir/?api=1&amp;origin=${latlon(path[0])}&amp;destination=${latlon(path.at(-1))}&amp;travelmode=walking`;
    return `<li data-route="${points}">
      <button type="button" hidden><span>${title}</span> <b>${distance} · ${time} min</b></button>
      <a href="${href}" target="_blank" rel="noopener noreferrer"><span>${title} · ${distance} · ${time} min · </span>Avaa reitti Google Mapsissa ↗</a>
    </li>`;
  }).join("");
}

function costs(id,{labels,city,question}) {
  const fields = ["Majoitus ja loppusiivous","Sähkö ja lämmitys","Paikalliset matkat ja pysäköinti"];
  return `<section class="lei lw-cost" id="talvikulut">
    <p class="eyebrow">Talviasunto · Koko seurue</p>
    <h2>Mitä talviasuminen maksaa ${city}?</h2>
    <p>${question}</p>
    <p>Jos vuokra on neljältä viikolta 80 € edullisempi, säästö hupenee, kun kyyteihin kuluu 20 € enemmän viikossa. Vertaa myös sitä, sisältyykö lämmitys vuokraan.</p>
    <form hidden data-calc="stay" autocomplete="off">
      <p>Kirjoita vähintään kahden alueen kulut euroina samalta ajalta. Merkitse nolla, jos kulua ei ole tai se sisältyy vuokraan.</p>
      <div class="lw-head">${labels.map(name=>`<strong>${name}</strong>`).join("")}</div>
      ${fields.map((name,j)=>`<fieldset><legend>${name} (€)</legend><div class="lw-line">${labels.map((area,i)=>amount(i,j,area,name)).join("")}</div></fieldset>`).join("")}
      <div class="lw-line">${labels.map(name=>`<div class="lw-total"><span>${name}</span> <strong>–</strong></div>`).join("")}</div>
      <p class="lei-result" role="status"></p>
      <div class="lw-actions"><button type="button" data-example>Kokeile 4 viikon esimerkkiä</button><button type="reset">Tyhjennä</button></div>
    </form>
    <p><a href="/kohteet/${id==="almeria"?"almerimar":"almeria"}/#talvikulut">Vertaa alueita myös ${id==="almeria"?"Almerimarissa":"Almeríassa"}</a> · <a href="#lentokentat">Laske lennot ja kenttämatkat</a> · <a href="/budjetti/?kohde=${id}#lomabudjetti">Laske koko lomabudjetti</a></p>
  </section>`;
}

export function amount(i,j,area,name) {
  return `<input type="text" inputmode="decimal" maxlength="10" aria-label="${area}, ${name} euroina" data-amount="${i}-${j}" placeholder="–">`;
}

export function winterLodging(id,areas,booking,localMap) {
  const config = settings[id];
  return `<section class="destination-profile-section lw" aria-labelledby="majoitusalueet">
    <div class="section-heading"><h2 id="majoitusalueet">Missä majoittua ${config.city} talvella?</h2></div>
    <p>${config.intro} <a href="#talvikulut">Vertaa asumiskuluja</a>.</p>
    <div id="aluekartta" data-lei-areas="${id}">
      <div class="lw-switch" hidden role="group" aria-label="Valitse majoitusalue">${config.labels.map((label,i)=>`<button type="button" aria-controls="alue-${i+1}"><b>${i+1}</b> ${label}</button>`).join("")}</div>
      <div class="lw-layout">
        ${mapPanel(id,config)}
        <div>${areas.map(([name,advice,ref],i)=>`<article id="alue-${i+1}">
          <h3>${name}</h3>
          <p>Lähtöpaikka · ${config.origins[i]}</p>
          <ul class="mar-menor-walks" aria-label="Kävelyreitit">${stops(id,i,config)}</ul>
          <p>${advice} <a href="${ref.startsWith("https:")?ref:localMap(id,ref)}">${ref.startsWith("https:")?"Rannan tiedot":"Alue seutukartalla"}</a>.</p>
        </article>`).join("")}</div>
      </div>
    </div>
    <details><summary>Mistä kävelymatkat on mitattu?</summary><p>Valitsimme jokaiselta alueelta yhden lähtöpisteen. Matka päättyy kohteen lähelle kävelytielle. Esimerkit eivät aina ole lähimpiä palveluita. Aika on laskettu 4 km/h vauhdilla ja pyöristetty ylöspäin viiden minuutin tarkkuuteen. Kartan viiva näyttää reitin pääpiirteet. Vaihda Google Mapsissa lähtöpaikaksi oman majoituksesi osoite.</p><p>Reitit laskettu 27.12.2026. ${config.sources}</p></details>
    ${booking}
  </section>${costs(id,config)}`;
}
