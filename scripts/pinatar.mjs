const map = "/artikkelit/costa-calida-ilman-autoa/#kartta-san-pedro-del-pinatar";
const town = "https://www.sanpedrodelpinatar.es/concejalias/turismo";
const region = "https://www.turismoregiondemurcia.es/es/ruta";
const locate = name => "https://www.google.com/maps/search/?api=1&amp;query=" + encodeURIComponent(name + ", San Pedro del Pinatar, Murcia, España");
const points = [
  ["torreviejasta","Keskusta ja bussiasema",26,14],
  ["rantakavely","La Puntica",17,71],
  ["rantakavely","Villananitos",32,54],
  ["mutakylvyt","Quintín ja mutakylvyt",52,50],
  ["myllyt","La Calcetera",72,90],
  ["flamingot","Las Salinasin luontokeskus",53,19],
  ["valimeri","Torre Derribada",83,36],
];

const plan = `<figure class="pinatar-plan">
  <div class="pinatar-map">
    <svg viewBox="0 0 320 340" preserveAspectRatio="none" aria-hidden="true">
      <rect width="320" height="340" fill="#aedbdc"/>
      <path d="M0 0H212L274 141 294 152 283 165 273 161 250 290 237 340H218L222 285 206 233 165 176 105 190 96 217 79 207 38 257 31 340H0Z" fill="#f3e5c7" stroke="#fff9ef" stroke-width="5"/>
      <path d="M0 98L81 48 93 192M28 0L82 48 174 65 270 146M0 171L82 48 124 0M0 225L80 195 31 142" stroke="#fffdf5" stroke-width="6" fill="none"/>
      <g stroke="#f8f2d9" stroke-width="3">
        <path d="M180 63L216 33 268 141 235 146Z" fill="#b5d4ac"/>
        <path d="M116 174L149 80 192 99 170 166Z M174 166L195 100 258 156 216 199Z" fill="#e1ae99"/>
        <path d="M181 176L216 203 247 186 230 281 211 229Z" fill="#86bfbe"/>
      </g>
      <path d="M54 241Q66 213 98 184L166 170Q213 225 230 306" fill="none" stroke="#914228" stroke-width="4" stroke-dasharray="6 4"/>
    </svg>
    <span class="pinatar-lagoon">Mar Menor</span><span class="pinatar-sea">Välimeri</span>
    ${points.map(([id,label,x,y],i)=>`<a href="#${id}" aria-label="${i+1}. ${label}" style="left:${x}%;top:${y}%">${i+1}</a>`).join("")}
  </div>
  <figcaption>Lo Pagánin rantakävely näkyy katkoviivalla. Kaaviokartta ei ole mittakaavassa.</figcaption>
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
        <a href="${map}">Avaa tarkempi pysäkki- ja rantakartta →</a>
      </nav>
    </div>
    <h3 id="rantakavely">La Punticasta Villananitosin rantaa pitkin myllylle</h3>
    <p>Aloita <a href="${map}-playa-la-puntica">La Puntican rannalta</a> ja kävele kohti Lo Pagánin venesatamaa. Sataman jälkeen alkaa Villananitosin hiekkaranta. Seuraa rantaa, kunnes näet valkoisen Quintínin myllyn. Jos tulet bussilla Feria-pysäkille, voit liittyä reitille suoraan satamasta.</p>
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
