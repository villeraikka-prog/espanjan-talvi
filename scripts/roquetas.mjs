import { areaWalks, routeHelp } from "./area-walks.mjs";
import { hotelChoice } from "./expedia-links.mjs";
const coast = [
  ["aguadulce", "Aguadulce", "Venesatama", 74],
  ["santa-ana", "Roquetasin satama", "Linna ja majakka", 77],
  ["urba", "Urbanización", "Plaza de Colón", 68],
  ["playa-serena", "Playa Serena", "Pitkä ranta", 57],
  ["cerrillos", "Punta Entinas", "Luontopolku", 43],
];

const coastMap = `<nav class="roq-map" aria-label="Rannikon kohteet pohjoisesta etelään">
  <svg aria-hidden="true" viewBox="0 0 300 400" preserveAspectRatio="none">
    <rect width="300" height="400" fill="#b5dedc"/>
    <path d="M0 0H212 Q218 20 222 40 Q190 95 231 120 L240 124 237 130 226 127 Q207 160 204 200 Q204 232 171 280 T129 360 L94 400H0Z" fill="#f3e7cb" stroke="#fffaf0" stroke-width="5"/>
    <path d="M0 320L115 314 128 335 85 400H0Z" fill="#c6d9ba"/>
    <path d="M24 0L42 61 19 95 86 178 59 203 94 245 59 284 76 312 M0 180L146 55 M0 275L128 147" fill="none" stroke="#fff9ee" stroke-width="4"/>
    <path d="M254 52v-28l-5 10 5-4 5 4-5-10" fill="#144d51" stroke="#144d51"/>
    <path d="M248 205q6 5 12 0t12 0m-24 8q6 5 12 0t12 0M180 349q6 5 12 0t12 0m-24 8q6 5 12 0t12 0" fill="none" stroke="#639fa2" stroke-width="2"/>
  </svg>
  ${coast.map(([id,name,detail,x],i) => `<a href="#${id}" style="--pin:${x}%"><span>${name}<small>${detail}</small></span><b aria-hidden="true">${i+1}</b></a>`).join("")}
</nav>`;

export const roquetas = {
  title: "Roquetas de Mar – rannat, nähtävyydet ja majoitus | Espanjaopas",
  description: "Playa Serena, Urbanización vai Aguadulce? Vertaa Roquetas de Marin rantoja kartalla, löydä Santa Anan linna ja luontopolku sekä katso bussit Almeríaan.",
  includesLodging: true,
  links: '<a class="profile-link" href="#nahtavyydet">Kaksi päiväretkeä</a><a href="#m330">Bussi Almeríaan</a>',
  html: `<section class="destination-profile-section roq" aria-labelledby="majoitusalueet">
    <div class="section-heading"><p class="eyebrow">Roquetas de Marin rannat ja majoitus</p>
      <h2 id="majoitusalueet">Playa Serena, Urbanización vai Aguadulce?</h2>
      <p>Rantalomalla pärjäät hyvin ilman autoa, jos valitset majapaikan oman suosikkirantasi läheltä. Jos taas haluat kävellä illalla vanhankaupungin kujilla ja käydä päivittäin museoissa, harkitse <a href="/kohteet/almeria/">Almerían keskustaa</a>.</p>
    </div>
    <div class="roq-grid">
      <figure>${coastMap}<figcaption>Rannikko pohjoisesta etelään. Valitse kohde kartalta. Kartta ei ole mittakaavassa.</figcaption></figure>
      <div>${routeHelp}<div class="roq-areas" data-places="roquetas">
        <article id="aguadulce"><h3><b>1</b>Aguadulce</h3>
          <p>Valitse Aguadulce, jos haluat yhdistää päivän rannalla ja illallisen venesatamassa. Tarkista hotellin sijainti suhteessa <a href="https://www.google.com/maps/search/?api=1&amp;query=Puerto+Deportivo+de+Aguadulce+Almeria">Aguadulcen satamaan</a>. Santa Anan linna on etelämpänä, toisen sataman vieressä.</p>${areaWalks("roquetas",0)}</article>
        <article id="urba"><h3><b>3</b>Urbanización eli Urba</h3>
          <p>Hyvä tukikohta ensimmäiselle lomalle, jos haluat sekä rannalle että bussilla Almeríaan. Etsi asuntoa <a href="/artikkelit/costa-de-almeria-ilman-autoa/#kartta-roquetas-de-mar-colon">Plaza de Colónin ympäriltä</a>. Mittaa matka pysäkille hotellin pääovelta, sillä rantakadun puolella ei aina ole sisäänkäyntiä.</p>${areaWalks("roquetas",1)}</article>
        <article id="playa-serena"><h3><b>4</b>Playa Serena</h3>
          <p>Jos lähdet aamulla pitkälle rantakävelylle, valitse <a href="/artikkelit/costa-de-almeria-ilman-autoa/#kartta-roquetas-de-mar-serena">Playa Serena</a>. Ranta jatkuu Urbasta lounaaseen kohti luonnonsuojelualuetta. Talveksi kannattaa selvittää, mikä lähikauppa on auki myös lomakauden ulkopuolella.</p>${areaWalks("roquetas",2)}</article>
      </div>
    </div>
    </div>
    ${hotelChoice("roquetas-de-mar")}
    <h2 id="nahtavyydet">Mitä tehdä Roquetas de Marissa?</h2>
    <div class="city-pair">
      <article id="santa-ana"><span>2 · Satama ja ranta</span><h3>Santa Anan linna ja majakka</h3>
        <p>Jää pois bussista sataman pysäkillä (Roquetas – Puerto). Kävele sataman kautta Santa Anan linnalle. Jos linna on auki, käy näyttelyssä ja katsele satamaa ylhäältä.</p>
        <p>Jatka majakalta rantaa etelään Playa de la Bajadillalle. Jos majoitut Urbassa, voit uimatauon jälkeen kävellä rantaa pitkin takaisin hotellille.</p>
        <a href="https://www.google.com/maps/dir/?api=1&amp;origin=Puerto+de+Roquetas+de+Mar&amp;waypoints=Castillo+de+Santa+Ana+Roquetas+de+Mar%7CFaro+de+Roquetas+de+Mar&amp;destination=Playa+de+la+Bajadilla+Roquetas+de+Mar&amp;travelmode=walking">Avaa rantakävely Google Mapsissa ↗</a>
      </article>
      <article id="cerrillos"><span>5 · Punta Entinas-Sabinar</span><h3>Salinas de Cerrillosin luontopolku</h3>
        <p>Aloita aamulla Puerta de Roquetas -portilta. Polku kulkee vanhojen suola-altaiden ohi. Ota kiikarit lintujen tarkkailuun sekä vettä ja aurinkohattu, sillä reitillä ei ole varjoa.</p>
        <p><strong>Matkaa on 4,6 km yhteen suuntaan.</strong> Varaa siihen reittioppaan mukaan noin 1 h 45 min. Edestakaisin matkaa tulee 9,2 km. Jos aikaa on tunti, käänny takaisin puolen tunnin kohdalla.</p>
        <a href="https://www.google.com/maps/search/?api=1&amp;query=36.719931%2C-2.643119">Näytä polun lähtöportti kartalla ↗</a>
      </article>
    </div>
    <p class="small-note">Reittioppaat · <a href="https://turismoroquetasdemar.es/rutas/paseos-junto-al-mar/">Kaupungin rantareitti</a> · <a href="https://www.juntadeandalucia.es/medioambiente/portal/documents/20151/64d28c45-fecd-950f-217b-32a8498079dc">Luontopolun kartta (PDF)</a></p>
    <div class="roq-bus" id="m330"><h3>M-330-bussilla Almeríaan ja takaisin</h3>
      <p><strong>Almeríaan päin (Vuelta).</strong> Etsi aikataulusta Playa Serena – Paseo Golf, Urba – Hotel Sabinal tai Roquetas – Puerto. Almerían päätepysäkki on Estación Intermodal. Jos haluat jäädä matkan varrella Aguadulcen satamaan, valitse vuoro, jonka kohdalla on kellonaika sarakkeessa Puerto de Aguadulce.</p>
      <p><strong>Takaisin rannalle (Ida).</strong> Urbassa pysäkit ovat eri nimillä kuin menomatkalla. Tarkista Urba – Plaza Colón ja Urba – Mercadona. Playa Serena – Paseo Golf näkyy vain Almeríaan päin kulkevien vuorojen taulukossa.</p>
      <a href="https://siu.ctal.es/es/horarios_lineas_tabla.php?linea=19">M-330:n aikataulu molempiin suuntiin ↗</a> · <a href="/artikkelit/costa-de-almeria-ilman-autoa/#kartta-roquetas-de-mar">Urba ja Playa Serena kartalla</a>
      <p class="small-note">Pysäkit ja reittitiedot tarkistettu 16.12.2026. Valitse aikataulusta oma matkapäiväsi.</p>
    </div>
    <p>Vertaa <a href="/artikkelit/espanja-toukokuussa/#ranta-ja-merivesi">toukokuun uintikelejä</a> tai katso, miten <a href="/kohteet/vera/#majoitusalueet">Veran ranta ja keskusta</a> eroavat toisistaan. Jos haluat tutustua myös itärannikkoon, <a href="/kohteet/vera/#vera-vertailu">vertaa Vera Playaa, Garruchaa ja Mojácarin rantaa</a>. Pidempää lomaa varten voit <a href="/budjetti/?kohde=roquetas-de-mar#budget-form">laskea kuukausibudjetin Roquetas de Marissa</a>.</p>
  </section>`,
};
