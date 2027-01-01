import { westViews } from "./costa-calida-map.mjs";

const aguilas = {
  title: "Águilas, Espanja – rannat kartalla ja San Juanin linna | Espanjaopas",
  description: "Mitä Águilasissa kannattaa nähdä? Suunnittele kävely San Juanin linnalle, vertaa La Coloniaa ja Las Deliciasia kartalla ja valitse majoitus läheltä rantaa.",
  introduction: "Águilas on kahden lahden rantakaupunki Espanjan kaakkoisrannikolla. Keskustan Plaza de Españalta on noin 400 metriä La Colonian rantakadulle. Jos tulet bussilla ja haluat heti uimaan, Las Delicias on lähempänä asemaa.",
  heading: "Águilasin rannat kartalla – La Colonia vai Las Delicias?",
  beaches: [
    ["poniente","Poniente","Pitkä rantakävely","Jatka La Coloniasta länteen Paseo de la Constituciónille. Takaisin keskusaukiolle on samaa reittiä noin 1,3 km."],
    ["la-colonia","La Colonia","Uimaan keskustasta","Valitse tämä ranta, jos haluat ehtiä uinnin jälkeen Plaza de Españalle lounaalle. Kaupunkikorttelit erottavat aukion rannasta."],
    ["las-delicias","Las Delicias","Rannalle bussimatkan jälkeen","Asemalta tullessa pysy Levanten puolella. Jos palaat illaksi keskustaan, seuraa rantakatua kohti satamaa."],
  ],
  start: "Plaza de España",
  walks: [
    ["La Colonian kautta Ponienteen", [418.5,866.2], ["37.404495,-1.582492","37.403353,-1.585122","37.400542,-1.593971"],
      "Lähde aukiolta kohti La Coloniaa. Ensimmäiset 400 metriä riittävät, jos haluat vain rannalle. Käänny rantakadulla oikealle ja jatka lahden kaarta pitkin Paseo de la Constituciónille."],
    ["Paseo de Parraa pitkin Las Deliciasiin", [563.5,967.9], ["37.404495,-1.582492","37.406412,-1.577547","37.40754,-1.567461"],
      "Suuntaa aukiolta itään Paseo de Parralle. Jatka venesataman ohi Las Deliciasin rantaan. Jos jatkat El Hornillon poukamaan, huomaa, että rantakatu katkeaa ennen seuraavaa rantaa."],
  ],
  trip: "Retki Calabardinaan ilman autoa",
  outing: `<p>Jos Las Delicias ja La Colonia ovat jo tuttuja, vaihda maisemaa Calabardinan kylään. Etsi Águilas Movilidadin linjan L aikataulusta ensin paluu Calabardinasta Águilasiin. Tarkista sitten lähtö <a href="#MAP-paseo-de-parra-pysakki">Paseo de Parran pysäkiltä</a> Calabardinan suuntaan.</p>
    <p>Jos paluuvuoro ei sovi, jää kaupunkiin ja tutustu <a href="#MAP-el-hornillo">El Hornillon poukamaan</a>. Katso ennen lähtöä <a href="#aguilas-paivassa">malmilaiturin vierailurajoitukset</a>.</p>`,
  sources: [["https://www.aguilasmovilidad.com/horarios-y-rutas/","Linjan L aikataulut"],["https://www.turismoregiondemurcia.es/es/playas/aguilas/","Águilasin rannat"],["https://www.turismoregiondemurcia.es/es/ruta_conocer_aguilas/","El Hornillon opastettu kierros"]],
};

const puerto = {
  title: "Puerto de Mazarrón – rannat, kartta ja Bolnuevo | Espanjaopas",
  description: "Valitse Puerto de Mazarrónin satama, El Rihuete tai Bahía. Katso kävelymatkat asemalta rannoille, majoitusalueet ja bussiretki Bolnuevoon.",
  introduction: "Puerto de Mazarrónissa voit kävellä satamasta kahdelle hiekkarannalle samaa rantakatua pitkin. Jos haluat majoittua meren äärelle, etsi kartalta Puerto de Mazarrón. Pelkkä Mazarrón voi viedä sisämaahan.",
  heading: "Sataman rantakatu vai Bahían poukama?",
  beaches: [
    ["playa-bahia","Bahía","Päivä lahden rannalla","Valitse Bahía, jos haluat viettää päivän länsipuolen rannoilla. Yhdistä kävelyyn La Isla, jonka edustalta on löydetty kaksi foinikialaista laivanhylkyä."],
    ["playa-del-puerto","Playa del Puerto","Lyhyt matka asemalta","Keskustan ranta alkaa sataman itäpuolelta. Täällä ehdit käydä sekä rannalla että satamassa, vaikka tulisit vain muutamaksi tunniksi."],
    ["el-rihuete","El Rihuete","Kävelylle rantakadun päähän","Kulje Playa del Puertolta itään. Jos jatkat bussilla, vertaa matkaa Los Colegiosin pysäkille ja paluuta keskustan asemalle."],
  ],
  start: "Puerto de Mazarrónin linja-autoasema",
  walks: [
    ["Asemalta Playa del Puerton kautta El Rihuetelle", [502.5,627.3], ["37.566768,-1.262534","37.566194,-1.258277","37.570408,-1.2541"],
      "Lähde Calle Sierra del Algarrobolta kohti satamaa. Noin puolen kilometrin jälkeen saavut Playa del Puerton tuntumaan. Käänny vasemmalle ja seuraa rantakatua El Rihuetelle. Samaa tietä edestakaisin matkaa kertyy noin 2,3 km."],
    ["Bahían suuntaan Avenida de Bolnuevoa pitkin", [1441.9,420.2], ["37.566768,-1.262534","37.559971,-1.270934","37.559198,-1.275103"],
      "Suuntaa asemalta lounaaseen kohti Avenida de Bolnuevoa. Kävelyreitti päättyy Calle Puerto Ricolle noin sata metriä ennen rantaa. Jos haluat tutustua myös La Islan laivalöytöihin, tarkista museon aukiolo ennen paluumatkaa."],
  ],
  trip: "Bussilla Bolnuevon kivimuodostelmille",
  outing: `<p>Valitse Interbusin MUR 026 -aikatauluista Murcia–Mazarrón–Bolnuevo. Tarkista, että vuoro pysähtyy Puerto de Mazarrónissa ja jatkaa Bolnuevoon asti. Katso myös paluu samalle päivälle. Pyhille voi olla oma aikataulu.</p>
    <p>Etsi kartalta <a href="https://www.google.com/maps/search/?api=1&amp;query=Erosiones+de+Bolnuevo+Murcia">Erosiones de Bolnuevo</a>. Yhdistä kivimuodostelmiin kävely Bolnuevon rantakadulla. Jos bussit eivät sovi, käy satamakaupungissa <a href="https://www.turismoregiondemurcia.es/es/centro_de_interpretacion/centro-de-interpretacion-del-barco-fenicio-399/">La Islan laivalöytöjä esittelevässä näyttelyssä</a>.</p>`,
  sources: [["https://www.interbusmurcia.es/mur-026-aguilas-lorca-mazarron-bolnuevo/","Interbusin aikataulut"],["https://visitamazarron.com/page/show/naturaleza-y-paisaje","Mazarrónin rannat ja Bolnuevo"],["https://visitamazarron.com/page/show/guias-y-horarios-descargas","Bussit ja museoiden aukioloajat"]],
};

function walk([name,legs,points,text]) {
  const metres = legs.reduce((sum,n)=>sum+n,0);
  const km = (metres / 1000).toFixed(1).replace(".",",");
  const query = new URLSearchParams({api:"1",origin:points[0],waypoints:points[1],destination:points[2],travelmode:"walking"});
  return `<article><p class="eyebrow">${km} km · noin ${Math.round(metres*60/4000)} min</p>
    <h3>${name}</h3><p>${text}</p>
    <a class="west-route" href="https://www.google.com/maps/dir/?${query.toString().replaceAll("&","&amp;")}" aria-label="${name} – avaa kävelyreitti Google Mapsissa">Avaa Google Mapsissa ↗</a></article>`;
}

function guide(id,data) {
  const view = westViews.find(v=>v.id===id);
  const map = "/artikkelit/costa-calida-ilman-autoa/#kartta-"+id;
  const [w,s,e,n] = view.bounds;
  const pins = data.beaches.map(([key,label],i)=>{
    const [lon,lat] = view.places.find(p=>p.id===key).coordinates;
    const left = (100*(lon-w)/(e-w)).toFixed(2);
    const top = (100*(n-lat)/(n-s)).toFixed(2);
    return `<a href="#ranta-${key}" aria-label="${i+1}. ${label}" style="left:${left}%;top:${top}%">${i+1}</a>`;
  }).join("");
  return {
    ...data,
    links:'<a class="profile-link" href="#rannat">Rannat ja kartta</a><a href="#kavelyt">Kävelyreitit</a><a href="#bussiretki">Bussiretki</a>',
    html:`<section class="destination-profile-section west" id="rannat" aria-labelledby="west-heading">
      <p class="eyebrow">${view.label} · Kolme rantaa</p>
      <h2 id="west-heading">${data.heading}</h2>
      <div class="west-grid">
        <figure><div class="west-frame"><div class="west-map west-map-${id}">
          <img src="/assets/costa-calida-map-${view.image}.webp" width="${view.dimensions[0]}" height="${view.dimensions[1]}" alt="${view.alt}" loading="lazy" decoding="async">
          ${pins}
        </div></div>
        <figcaption>Valitse ranta numerosta. Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja merkinnät Espanjaopas.</figcaption></figure>
        <div>${data.beaches.map(([key,name,tip,text],i)=>`<article id="ranta-${key}" tabindex="-1">
          <h3><span>${i+1}</span>${name}</h3><strong>${tip}</strong><p>${text}</p>
          <a href="${map}-${key}">${name} ja pysäkit kartalla →</a>
        </article>`).join("")}</div>
      </div>
      ${id==="aguilas"?`<h2 id="aguilas-paivassa">Águilas päivässä – linnalta rannalle</h2>
      <div class="calida-picks">
        <article><span>Aamulla · San Juanin linna</span><h3>Nouse kahden lahden ylle</h3>
        <p>Lähde Plaza Robles Vivesin laidalta Calle Murilloa ylämäkeen. Portaita ja luiskia pitkin nousuun kuluu noin 20 minuuttia. Viimeiset kävijät pääsevät sisään puoli tuntia ennen sulkemista.</p>
        <p>Linna on yleensä maanantaisin kiinni. Jos haluat välttää portaat, aloita suoraan <a href="#ranta-la-colonia">La Coloniasta</a>.</p>
        <a href="https://www.turismoregiondemurcia.es/es/monumento/castillo-de-san-juan-de-las-aguilas-165/">Tarkista linnan aukioloajat ↗</a></article>
        <article><span>Iltapäivällä · Valitse ranta</span><h3>La Colonia vai Las Delicias?</h3>
        <p>Jos syöt lounasta Plaza de Españalla, kävele aukiolta La Coloniaan ja jatka rantakatua Ponienteen. Jos palaat bussilla, suuntaa sen sijaan sataman ohi <a href="#ranta-las-delicias">Las Deliciasiin</a>.</p>
        <p>El Hornillon vanha malmilaituri on matkailutoimiston mukaan suljettu kunnostustöiden ajaksi. Tarkistettu 2.1.2027.</p>
        <a href="https://www.turismoregiondemurcia.es/es/monumento/embarcadero-del-hornillo-y-su-entorno-164/">Tarkista malmilaiturin tilanne ↗</a></article>
      </div>
      `:""}<h2 id="kavelyt">Kaksi kävelyreittiä rannalle</h2>
      <p><strong>Lähtöpaikka</strong> · <a href="${map}-${id==="aguilas"?"plaza-de-espana":"linja-autoasema"}">${data.start}</a>. Matkat ovat yhteen suuntaan ilman taukoja.</p>
      <div class="west-walks">${data.walks.map(walk).join("")}</div>
      <p class="small-note">Matkat on laskettu <a href="https://routing.openstreetmap.de/">OSRM:n kävelyreiteistä</a> (<a href="https://www.openstreetmap.org/copyright">© OpenStreetMapin tekijät</a>) ja ajat 4 km/h kävelyvauhdilla. Google Maps voi ehdottaa eri reittiä.</p>
      <h2 id="bussiretki">${data.trip}</h2>
      ${data.outing.replaceAll("#MAP",map)}
      <p class="small-note">Tarkistettu 16.12.2026 · ${data.sources.map(([url,label])=>`<a href="${url}">${label}</a>`).join(" · ")}</p>
    </section>`,
  };
}

export const westernCalida = {
  aguilas: guide("aguilas",aguilas),
  "puerto-de-mazarron": guide("puerto-de-mazarron",puerto),
};
