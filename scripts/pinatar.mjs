const map = "/artikkelit/costa-calida-ilman-autoa/#kartta-san-pedro-del-pinatar";
const town = "https://www.sanpedrodelpinatar.es/concejalias/turismo";
const region = "https://www.turismoregiondemurcia.es/es/ruta";
const locate = name => "https://www.google.com/maps/search/?api=1&amp;query=" + encodeURIComponent(name + ", San Pedro del Pinatar, Murcia, España");
const points = [
  ["torreviejasta","Keskusta ja bussiasema",16,12,-.78733,37.83718],
  ["rantakavely","La Puntica",16,64,-.78671,37.81432],
  ["rantakavely","Villananitos",23,39,-.78412,37.81898],
  ["mutakylvyt","Quintín ja mutakylvyt",60,43,-.77600,37.82041],
  ["myllyt","La Calcetera",82,84,-.76107,37.79907],
  ["flamingot","Las Salinasin luontokeskus",56,17,-.77839,37.83462],
  ["valimeri","Torre Derribada",80,35,-.75875,37.82713],
];
const promenade = "346,758 351,757 356,757 381,750 380,746 378,713 378,712 378,704 375,703 374,702 373,690 374,681 377,673 377,672 378,670 376,667 377,663 395,646 431,635 463,633 479,633 508,630 526,622 541,624 544,622 545,621 545,621 547,622 548,622 597,706 598,707 672,841 715,918 803,1077 833,1133";
function pointer([,,left,top,lon,lat]){
  const x = Math.round((lon+.805)/.063*1200), y = Math.round((37.846-lat)/.056*1350);
  return `<path d="M${left*12} ${top*13.5}L${x} ${y}"/><circle cx="${x}" cy="${y}" r="13"/>`;
}

const plan = `<figure class="pinatar-plan">
  <div class="pinatar-map">
    <img src="/assets/lo-pagan-ign.jpg" alt="Lo Pagánin rantakatu kulkee La Punticasta sataman ohi Quintínin myllylle. Sieltä reitti jatkuu suola-altaiden reunaa kaakkoon." width="1200" height="1350" loading="lazy" decoding="async">
    <svg viewBox="0 0 1200 1350" aria-hidden="true">
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="${promenade}" stroke="#fffdf6" stroke-width="23"/>
        <polyline points="${promenade}" stroke="#ad3817" stroke-width="12"/>
      </g>
      ${points.map(pointer).join("")}
    </svg>
    ${points.map(([id,label,x,y],i)=>`<a href="#${id}" aria-label="${i+1}. ${label}" style="left:${x}%;top:${y}%">${i+1}</a>`).join("")}
  </div>
  <figcaption>Oranssi viiva näyttää kävelyreitin. Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja merkinnät Espanjaopas. Kävelyreitti © <a href="https://www.openstreetmap.org/copyright">OpenStreetMapin tekijät</a>, <a href="https://routing.openstreetmap.de/">OSRM</a> 28.12.2026.</figcaption>
</figure>`;

export const pinatar = {
  links: '<a class="profile-link" href="#nahtavyydet">Nähtävyydet kartalla</a><a href="#mutakylvyt">Mutakylvyt</a><a href="#torreviejasta">Bussilla Torreviejasta</a>',
  html: `<section class="destination-profile-section pinatar" aria-labelledby="nahtavyydet">
    <div class="section-heading"><p class="eyebrow">Lo Pagán ja Las Salinas</p>
      <h2 id="nahtavyydet">San Pedro del Pinatarin nähtävyydet kartalla</h2>
      <p>Parissa tunnissa ehdit kävellä Lo Pagánin satamasta mutakylvyille ja takaisin. Jos lähdet katsomaan flamingoja, aloita retki suola-altaiden pohjoispuolelta.</p>
    </div>
    <div class="pinatar-layout">${plan}
      <nav aria-label="San Pedro del Pinatarin karttakohteet">${points.map(([id,label],i)=>`<a href="#${id}"><b>${i+1}</b>${label}</a>`).join("")}
        <a href="${map}">Pysäkit ja rannat kartalla →</a>
      </nav>
    </div>
    <h3 id="rantakavely">La Punticasta Villananitosin rantaa pitkin myllylle</h3>
    <p>Aloita <a href="${map}-playa-la-puntica">La Puntican rannalta</a> ja kävele kohti Lo Pagánin venesatamaa. Sataman jälkeen alkaa Villananitosin hiekkaranta. Seuraa rantaa, kunnes näet valkoisen Quintínin myllyn. Jos tulet bussilla Feria-pysäkille, voit liittyä reitille suoraan satamasta.</p>
    <p>La Punticasta Quintínin myllylle ja takaisin on noin 3 km. Jos jatkat toiselle myllylle, La Calceteralle, koko edestakainen kävely on noin 8,5 km. Jos aiot uida matkalla, <a href="#vesi-villananitos">katso Villananitosin viimeisin vesinäyte</a>.</p>
    <div class="coast-pair">
      <article id="mutakylvyt"><h3>Missä Lo Pagánin mutakylvyt ovat?</h3>
        <p><a href="${locate("Molino de Quintín")}">Quintínin myllyltä</a> alkaa Paseo de la Mota. Heti reitin alussa vasemmalla näkyvät puiset kulkusillat, joilta pääsee mutakylpyyn. Oikealla on Mar Menor.</p>
        <p>Ota mukaan vanha uima-asu, pyyhe, vettä ja pussi märille vaatteille. Käytä vain merkittyjä kulkupaikkoja ja huuhtele muta pois samassa altaassa. Jätä Mar Menorin puoli puhtaaksi.</p>
        <p>WC:n ja rantavalvonnan saatavuus vaihtelee kauden mukaan. Tarkista rannalla myös päivän käyttöohjeet ja mahdolliset sulut.</p>
        <a href="${town}/lugares-de-interes/banos-de-lodo/">Kunnan ohjeet mutakylpyihin</a></article>
      <article id="myllyt"><h3>Quintínistä La Calceteralle</h3>
        <p class="pinatar-distance">2,7 km suuntaansa · 5,4 km edestakaisin</p>
        <p>Jatka mutakylpyjen ohi kapealle kannakselle. Suola-altaat jäävät toiselle ja laguuni toiselle puolelle. Myllyillä pumpattiin aikoinaan vettä laguunista altaisiin.</p>
        <p>Noin puolivälissä kivetys vaihtuu hiekkatieksi. Tässä on hyvä kääntyä takaisin, jos olet liikkeellä rattaiden kanssa. Koko reitin pituus lasketaan ensimmäiseltä myllyltä, joten lisää siihen matka satamasta tai hotellilta.</p>
        <a href="${region}/ruta-entre-molinos-salineros-1561/">Myllyreitin kuvaus</a> · <a href="${locate("Molino de la Calcetera")}">Toinen mylly kartalla</a></article>
    </div>
    <h3 id="flamingot">Missä voi nähdä flamingoja?</h3>
    <p>Jos haluat lyhyen linturetken, suuntaa <a href="${locate("Aparcamiento del Coterillo")}">Coterillon pysäköintialueelle</a>. Seuraa valkovihreitä SL-MU 9 -merkkejä lintujen tarkkailupaikoille. Voit kääntyä takaisin jo ensimmäiseltä paikalta. Koko <a href="${region}/-sl-mu-9-sendero-de-coterillo-2561/">Coterillon reitti</a> on 3,8 km paluumatkoineen.</p>
    <p>Flamingoja voi nähdä ympäri vuoden, mutta parvet vaihtavat paikkaa. Kysy <a href="${map}-las-salinas">Las Salinasin luontokeskuksesta</a> tuoreimmat havainnot. Ota kiikarit ja pysy merkityillä poluilla etenkin pesimäaikaan. Kesällä lähtisin aamulla ennen kuuminta aikaa, talvella ottaisin mukaan tuulta pitävän takin.</p>
    <p class="small-note"><a href="${town}/lugares-de-interes/parque-regional-salinas-de-san-pedro/">Luonnonpuiston lintujen tarkkailupaikat</a></p>
    <h3 id="valimeri">Villananitos vai Torre Derribada?</h3>
    <p>Valitse Villananitos, jos haluat yhdistää uimisen ja lounaan Lo Pagánin satamassa. <a href="${map}-torre-derribada">Torre Derribadan ranta</a> on suola-altaiden toisella puolella Välimeren rannalla. Sinne kannattaa suunnata linturetken yhteydessä. <a href="/kohteet/la-manga-del-mar-menor/">Vertaa laguunia ja Välimerta myös La Mangassa</a>.</p>
  </section>
  <section class="destination-profile-section pinatar" aria-labelledby="torreviejasta">
    <div class="section-heading"><p class="eyebrow">Päiväretki ilman autoa</p>
      <h2 id="torreviejasta">Torreviejasta San Pedro del Pinatariin bussilla</h2>
      <p>Bus BAMin suoralla vuorolla matka kestää aikataulun mukaan 50 minuuttia. Katso ensin paluubussi. Sunnuntain iltapäivävuoro pysähtyy San Pedrossa, mutta maanantaista lauantaihin vastaava vuoro ajaa toista reittiä.</p>
    </div>
    <div class="coast-pair">
      <article><h3>Lyhyt retki sunnuntaina tai pyhäpäivänä</h3>
        <p class="pinatar-distance">Meno 10.05–10.55 · Paluu 14.40–15.30</p>
        <p>Perillä on 3 tuntia 45 minuuttia, siirtymät mukaan lukien. Valitse Lo Pagánin satama, Villananitos ja ensimmäinen mylly. Jätä toinen mylly pidemmälle retkelle. Varaa rahaa taksiin asemalta rantaan ja takaisin. Linjojen 46 ja 47 aikatauluissa ei ole tähän retkeen sopivaa sunnuntailähtöä asemalta.</p></article>
      <article><h3>Koko päivä ma–la, paitsi pyhinä</h3>
        <p class="pinatar-distance">Meno 8.05–8.55 · Paluu 21.55–22.45</p>
        <p>Varaa aamuksi kyyti asemalta Coterillon pysäköintialueelle. Sovi myös nouto linturetken jälkeen Lo Pagánin satamaan, jossa voit syödä lounaan. Kävele iltapäivällä myllyille ja palaa illalliselle keskustaan. Jos myöhäinen paluu ei sovi, sovi muu paluukyyti etukäteen tai valitse sunnuntai.</p></article>
    </div>
    <p><strong>Asemalta rantaan.</strong> Jos aikataulu sopii, ota <a href="${map}-linja-autoasema">San Pedron linja-autoasemalta</a> linja 47 kohti Cartagenaa tai linja 46 kohti Cabo de Palosia. Jää pois <a href="${map}-lo-pagan-feria">Lo Pagán – Feria -pysäkillä</a>. Palatessa tarvitset San Pedron keskustaan menevän vuoron. Varaa vaihtoon aikaa.</p>
    <p class="small-note">Aikatauluesimerkit tarkistettu 16.12.2026. Varmista matkapäivän molemmat suunnat ja pysäkit ennen lähtöä. <a href="https://www.busbam.com/horarios/almeria-cartagena-alicante/">Bus BAMin aikataulut</a> · <a href="https://www.alsa.es/documents/21643679/36127710/linea-46-san-pedro-cabo-de-palos.pdf">Linja 46 (PDF)</a> · <a href="https://www.alsa.es/documents/21643679/36127710/linea-47-san-pedro-cartagena-por-los-alcazares.pdf">Linja 47 (PDF)</a> · <a href="/kohteet/torrevieja/">Torreviejan opas</a></p>
  </section>`
};
