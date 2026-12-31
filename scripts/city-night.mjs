// The ticket calculator supplies the party size and admissions. All other
// amounts are the traveller's own quotes for the whole party.
const bus="https://www.interbusmurcia.es/mur-083-cartagena-murcia-la-manga-murcia/";
const rail="https://www.renfe.com/es/es/inspirate/rutas/sevilla-cadiz";
const choices={
  murcia:[
    ["Päiväretki rannikolta","Jos ehdit syödä Plaza de las Floresilla ja palata rauhassa bussille, yöksi ei tarvitse jäädä. Kolmessa tunnissa ehdit yhteen sisäkohteeseen, kuudessa myös jokivarteen.","rannikolta","Bussit ja kävely asemalta"],
    ["Yksi yö katedraalin lähellä","Jää yöksi, jos haluat syödä illallista vanhassakaupungissa viimeisen bussin lähdettyä. Calle Traperían eteläpäästä on lyhyt matka sekä Real Casinoon että katedraalille.","alue-1","Majoitus katedraalin lähellä"],
    ["Aamukävely Segurajoella","Jos haluat lähteä aamulla suoraan puistoon, etsi huone Puente Viejon läheltä joen pohjoispuolelta. Aamiaisen jälkeen ehdit vielä Malecónille ennen paluuta rannikolle.","alue-2","Segurajoen majoitusalue"]
  ],
  cadiz:[
    ["Päiväretki Sevillasta","Jos ehdit viimeistään aamupäivällä perille, yhdistä kauppahalli ja La Caleta. Varaa Torre Tavira etukäteen vain, jos ehdit sen jälkeen myös noutaa laukut ennen junaa.","sevillasta","Junamatka ja paluu asemalle"],
    ["Yksi yö La Viñassa","Katso auringonlasku La Caletassa ja jää La Viñaan illalliselle. Varaa Torre Tavira lähtöaamuksi ja sovi hotellin kanssa laukkujen noudosta ennen junaa.","alue-1","Vanhakaupunki ja La Caleta"],
    ["Kaksi yötä Victorian rannalla","Jos haluat uida heti aamusta, yövy Playa de la Victorian lähellä. Käy toisena päivänä keskustassa ja tarkista paluubussi ennen illallista. Asemalta La Caletaan kulkeva kävelyreitti ei jatku Victorialle.","alue-2","Hotellit pitkän rannan lähellä"]
  ]
};

function field(id,label){
  return `<label for="trip-${id}">${label}<input type="text" inputmode="decimal" maxlength="9" placeholder="€" autocomplete="off" id="trip-${id}"></label>`;
}
export function overnight(id){
  const m=id==="murcia";
  const places=m?["Cartagena","La Manga","Cabo de Palos"]:["Sevilla"];
  const nights=m?"1 yö":"2 yötä";
  return `<section class="night-plan" id="paivaretki-vai-yoksi" aria-labelledby="night-title">
    <h2 id="night-title">${m?"Kannattaako Murciaan jäädä yöksi?":"Cádiz päivässä vai yhdeksi tai kahdeksi yöksi?"}</h2>
    <div class="night-options">${choices[id].map(([title,copy,ref,link])=>`<article><h3>${title}</h3><p>${copy}</p><a href="#${ref}">${link} →</a></article>`).join("")}</div>
    ${m?`<details class="night-rain"><summary>Entä jos Murciassa sataa?</summary>
      <p>Aloita Real Casinon lasikaton alta ja jatka Calle Traperíaa katedraalin museoon. Jätä jokikävely väliin. Katedraalin ja museon yhteislippu sekä Real Casino maksavat normaalihinnoin yhteensä 14 € aikuiselta.</p>
      <p>Jos ehdit vain yhteen kohteeseen, valitse Real Casino sisäpihojen ja tanssisalin vuoksi tai museo kirkkotaiteen vuoksi. <a href="#vierailuajat">Tarkista aukioloajat</a> ennen lähtöä.</p></details>`:
    `<details class="night-rain"><summary>Miten yhdistän tornin ja rantapäivän?</summary>
      <p>Jos varaat Torre Taviran klo 12:ksi, ehdit aamulla kauppahalliin ja pääset tornista noin klo 12.45. Kävele La Viñaan lounaalle ja jatka La Caletaan. Sunnuntaina jätä halli väliin ja käy katedraalissa aikaisintaan klo 13.30.</p>
      <p>Jos paluujuna lähtee esimerkiksi klo 18 ja varaat kävelyyn, laukkujen noutoon ja junaan siirtymiseen 75 minuuttia, lähde La Caletasta klo 16.45. Tarkista kävelyaika oman säilytyspaikkasi mukaan.</p>
      <p><a href="#rannat">Vertaa rantoja</a> · <a href="#trip-extra-title">Laukkujen säilytys lähellä asemaa</a></p></details>`}
    <div class="night-cost" hidden>
      <div>
        <h3>Laske retken ja yöpymisen hinta</h3>
        <p>Syötä koko seurueen hinnat euroina. Merkitse 0, jos kulua ei ole.</p>
        ${m?`<label for="trip-origin">Lähtöpaikka<select id="trip-origin">${places.map(p=>`<option>${p}</option>`).join("")}</select></label>`:'<p>Lähtöpaikka <strong>Sevilla Santa Justa</strong></p>'}
        <p><a href="${m?bus:rail}">${m?"Tarkista Interbusin vuorot":"Tarkista Renfen junat"} ↗</a>${m?' · <a href="https://www.interbus.es/">Hae lipun hinta ↗</a>':""}</p>
        ${m?"":'<label for="night-length">Majoituksen kesto<select id="night-length"><option value="1">Yksi yö</option><option value="2" selected>Kaksi yötä</option></select></label>'}
        <div class="night-inputs">
          ${field("return","Meno ja paluu")}${field("food","Retkipäivän ateriat")}
          ${field("bags","Laukkusäilytys retkellä")}${field("room","Majoitus yhteensä · "+nights)}
          ${field("extra","Lisäpäivien muut kulut")}
        </div>
        <p class="night-note">Molemmissa vaihtoehdoissa matkaliput, retkipäivän ruoka ja pääsyliput maksavat saman verran. Laskuri olettaa, että majapaikka säilyttää laukut maksutta. Lisää mahdollinen säilytysmaksu, muut ateriat ja paikallismatkat lisäkuluihin.</p>
      </div>
      <div class="night-result">
        <p id="night-party"></p><a href="#paivan-liput">Muuta aikuisten määrää ja lippuja ↑</a>
        <div role="status" aria-atomic="true">
          <dl><div><dt>Päiväretki</dt><dd id="day-amount">–</dd></div><div><dt id="night-duration">${nights} perillä</dt><dd id="night-amount">–</dd></div></dl>
          <p id="night-diff"></p>
        </div>
        <a class="night-link" href="#majoitusalueet">Alueet ja hotellihinnat ↓</a>
        <a href="#trip-extra-title">Tarkista laukkusäilytys ↓</a>
      </div>
    </div>
  </section>`;
}
