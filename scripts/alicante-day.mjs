// The directions end at street level. A walking router may otherwise send
// visitors up the hill instead of to the lift entrance.
const stops = [
  ["Explanada", "Explanada de España"],
  ["Raatihuone", "Plaza del Ayuntamiento"],
  ["Santa María", "Plaza de Santa María"],
  ["Postiguet", "Playa del Postiguet"],
];
function directions(indices) {
  const places = indices.map(i => stops[i][1] + ", Alicante, España");
  const params = new URLSearchParams({
    api: "1", origin: places[0], destination: places.at(-1),
    waypoints: places.slice(1,-1).join("|"), travelmode: "walking",
  });
  return "https://www.google.com/maps/dir/?" + params.toString().replaceAll("&","&amp;");
}

const routes = [
  {
    hours: 2, heading: "Rantakatu ja vanhakaupunki", stops: [0,1,3],
    text: "Kulje Explanadan palmujen alla kohti Casa Carbonellia. Käänny sisämaahan raatihuoneen aukiolle ja palaa Puerta del Marin kautta Postiguetin rannalle. Jos aikaa jää, pysähdy kahville. Jätä linna seuraavaan kertaan.",
  },
  {
    hours: 4, heading: "Vanhakaupunki ja linna", stops: [0,1,2,3],
    text: "Aloita Explanadalta ja kävele raatihuoneen kautta Santa Marían kirkon aukiolle. Laskeudu sitten Postiguetille ja etsi linnan hissi rantaa vastapäätä. Varaa noin puolet ajasta nousuun, näköalapaikoille ja paluuseen. Jos hissille on pitkä jono, tarkista, onko Santa Marían aukion <a href='https://www.maca-alicante.es/'>MACA-taidemuseo</a> auki.",
  },
  {
    hours: 7, heading: "Linna aamulla, kaupunki ja ranta iltapäivällä", stops: [3,2,1,0],
    text: "Aloita Postiguetin puolelta ja käy ensin linnassa. Palaa alas hissillä ja kulje Santa Marían aukion kautta lounaalle vanhaankaupunkiin. Jatka raatihuoneelta Explanadalle. Jätä viimeiset pari tuntia satamalle tai palaa rantaa pitkin uimaan Postiguetille.",
  },
];

export const alicanteDay = {
  links: '<a class="profile-link" href="#alicante-paivassa">Päiväreitit ja kartat</a><a href="#saapuminen">Lentokentältä</a>',
  html: `<section class="destination-profile-section alc-day" id="alicante-paivassa" aria-labelledby="alc-title">
    <p class="eyebrow">Alicante päivässä</p>
    <h2 id="alc-title">Mitä ehdit nähdä 2, 4 tai 7 tunnissa?</h2>
    <p>Valitse aika, jonka voit viettää keskustassa. Arviot sisältävät taukoja. Lisää siirtymät lentokentälle tai asemalle omaan aikatauluusi.</p>
    ${routes.map(({hours,heading,stops:ids,text},index)=>`<details name="alc-time"${index===0?" open":""}>
      <summary><span>${hours} h</span>${heading}</summary>
      <div class="alc-body">
        <ol aria-label="Kävelyreitin pysähdykset">${ids.map(i=>`<li>${stops[i][0]}</li>`).join("")}</ol>
        <p>${text}</p>
        <a class="alc-map" href="${directions(ids)}" aria-label="Avaa kävelyosuus Google Mapsissa, ${hours} tunnin ohjelma">Avaa kävelyosuus Google Mapsissa ↗</a>
        ${index ? '<p class="small-note">Kartta näyttää keskustan kävelyosuuden. <a href="#santa-barbara">Katso erikseen kulku linnaan</a>.</p>':""}
      </div>
    </details>`).join("")}
    <h3 id="santa-barbara">Santa Bárbaran linna – hissillä, jalan vai pikkubussilla?</h3>
    <p>Linnaan on vapaa pääsy. Tarkista myös viimeinen hissivuoro alas. Jos et halua palata jalan, varaa aikaa jonottamiseen.</p>
    <dl>
      <div><dt>Hissillä rannalta</dt><dd>Sisäänkäynti on Postiguetin rantaa vastapäätä Avenida Juan Bautista Laforalla. Hissi on maksullinen. Tarkista liput ja paluuaika ennen nousua.</dd></div>
      <div><dt>Jalan puiston kautta</dt><dd>Jos haluat katsella kaupunkia jo matkalla ylös, nouse vanhastakaupungista La Eretan puiston kautta. Reitillä on jyrkkiä kohtia. Varaa nousuun lisäaikaa.</dd></div>
      <div><dt>Pikkubussilla</dt><dd>Puerta del Marin pysäkki sopii satamasta tulevalle. Jos kuljet pyörätuolilla tai lastenrattaiden kanssa, varmista kyytiin pääsy ja linnan sisäiset reitit etukäteen.</dd></div>
    </dl>
    <p class="small-note">Tarkistettu 16.12.2026 · <a href="https://alicanteturismo.com/wp-content/uploads/2025/04/Rutas-a-pie-por-Alicante-2025.pdf">Kaupungin kävelykartta (PDF)</a> · <a href="https://alicanteturismo.com/castillo-de-santa-barbara/">Hissin liput ja pikkubussin pysäkit</a> · <a href="https://castillodesantabarbara.com/preguntas-frecuentes/">Linnan vierailuohjeet</a></p>
  </section>`,
};
