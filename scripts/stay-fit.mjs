// The order follows each existing map. A 2 marks a strong fit, 1 a compromise.
// Keep the editorial assessment independent of bookable inventory.
const guides = {
  "javea-xabia": [
    "Missä päin Jáveaa kannattaa yöpyä? Arenalissa pääset heti hiekalle, satamassa iltakävelylle rantakadulle ja vanhassakaupungissa aamuostoksille kauppahalliin.",
    ["Vanhakaupunki","1002220","Kauppahalli ja bussiasema helpottavat arkea ilman autoa. Arenalille kävelee noin 50 minuuttia, ja paluumatkalla on ylämäkeä."],
    ["Satama ja La Grava","2101211","Rantakadulla pääset illalliselta suoraan meren äärelle. La Grava on kiviranta, joten hiekkaleikkeihin kannattaa lähteä Arenalille."],
    ["Arenal","2221000","Rantakadun läheltä on helppo palata hiekkarannalta lounaalle tai päiväunille. Tarkista kenttäkyydin pysäkki ennen varausta."]
  ],
  fuengirola: [
    "Yhdistä rantapäivät ja junaretket valitsemalla majoitus aseman ja meren välistä. Sisämaahan päin lyhytkin matka voi olla jyrkkä.",
    ["Keskusta","2112220","Pääteasemalta kävelet satamaan ja ravintoloihin. Jos haluat nukkua ikkunat auki, tarkista huoneen sijainti suhteessa iltaterasseihin."],
    ["Los Boliches","2221221","Asemalta on rannalle noin 400 metriä. Radan ja rannan välistä pääset sekä uimaan että junaan kävellen."],
    ["Torreblanca","1110212","Rantakatua pitkin voit kävellä Los Bolichesiin. Tarkista korkeusero ennen kuin valitset asunnon radan yläpuolelta."],
    ["Carvajal","1210202","Carvajal sopii rantapäiviin, jos et kaipaa joka ilta keskustaan. Tarkista, joudutko vetämään laukkuja ylämäkeen asemalta."]
  ],
  alicante: [
    "Postiguetilta ehdit uinnin jälkeen kävellen vanhaankaupunkiin. San Juanissa saat enemmän tilaa rantapäivälle, mutta keskustaan on pidempi matka.",
    ["Keskusta ja vanhakaupunki","2012220","Luceros sopii ratikkaretkille ja raatihuoneen ympäristö illallisille. Tarkista vanhankaupungin kujien portaat, jos liikut rattaiden kanssa."],
    ["Postiguet ja satama","2221210","Uinnin ja kaupunkikierroksen välissä voit käydä huoneessa. Katso kartalta, mistä pääset rantatien yli."],
    ["Playa de San Juan","1220102","Pitkällä hiekkarannalla voi viettää koko päivän. Tarkista lähin ratikkapysäkki, jos käyt usein keskustassa."]
  ],
  almeria: [
    "Katedraalin kulmilta pääset kävellen kauppahalliin, El Zapillosta suoraan rantakadulle. Aseman seutu sopii toistuville päiväretkille.",
    ["Keskusta","2002220","Katedraalilta on kauppahalliin noin kymmenen minuutin kävely. Rantapäivinä matkaa kertyy enemmän kuin El Zapillosta."],
    ["El Zapillo","1220111","Rantakatu sopii kävelyyn ja leikkitaukoihin. Jos käyt usein keskustassa, tarkista bussipysäkki asunnon läheltä."],
    ["Estación Intermodal","1111200","Valitse aseman ympäristö, jos lähdet usein aamubussilla retkelle. Esimerkkireitti ruokakauppaan on noin 1,2 kilometriä."]
  ],
  almerimar: [
    "Satamaan kannattaa majoittua, jos hoidat ostokset jalan. Rannan lähellä asuessa tarkista myös paluumatka ravintolasta iltaisin.",
    ["Puerto de Almerimar","2112220","Calle del Farolta kävelet kauppaan noin viidessä minuutissa. Tarkista terassien sijainti, jos kaipaat iltaisin hiljaisuutta."],
    ["Playa Poniente","1210102","Ponienten puolella ranta on lähellä. Calle Pleamarin suunnalta esimerkkimatka sataman ruokakauppaan on noin 1,2 kilometriä."],
    ["Playa Levante","1220002","Parque Brisamarin lähellä voit yhdistää rannan ja puistokävelyn. Sataman ravintoloihin kertyy kävellen yli kilometri suuntaansa."]
  ]
};

export function withStayFinder(id,html) {
  if(!Object.hasOwn(guides,id)) return html;
  const [intro,...areas]=guides[id];
  const prefix=["alicante","fuengirola"].includes(id)?"majoitus":"alue";
  const goals=["Ilman autoa","Ranta lähellä","Lasten kanssa","Ravintolat","Hyvät yhteydet","Pitkä oleskelu","Sivussa keskustasta"];
  const route={
    "javea-xabia":"#kyytivertailu",
    alicante:"/artikkelit/alicanten-lentokentalta-keskustaan/",
    fuengirola:"/artikkelit/malagan-lentokentalta-fuengirolaan/",
    almeria:"#lentokentat",almerimar:"#lentokentat"
  }[id];
  const offers=html.includes('class="trip-booking stay-pair"')?'class="trip-booking stay-pair"':'class="booking-choice"';
  const heading=/<h2 id="majoitusalueet">[^<]+<\/h2><\/div>/;
  const end=html.search(heading);
  if(end<0 || !html.slice(end).includes(offers)) throw Error(id);
  const component=`
    <div class="stay-fit" id="aluevertailu">
      <p>${intro}</p>
      <div hidden data-fit>
        <fieldset><legend>Mikä on sinulle tärkeää?</legend>
          <div class="fit-goals">${goals.map((goal,i)=>`<label><input type="checkbox" value="${i}">${goal}</label>`).join("")}</div>
        </fieldset>
        <div class="fit-results" hidden>
          <div class="fit-top"><strong role="status"></strong><button type="button">Tyhjennä</button></div>
          <div class="fit-cards">${areas.map(([name,score,tip],i)=>`<div data-fit-score="${score}"><strong>${name}</strong><p>${tip}</p><a href="#${prefix}-${i+1}" aria-label="Katso alueen tiedot · ${name}">Katso alueen tiedot →</a></div>`).join("")}</div>
          <div class="fit-next"><a href="#aluehaut">Tarkista majoitushinnat ↓</a><a href="${route}">${id==="fuengirola"?"C1-junalla Málagan kentältä →":"Katso matka kentältä →"}</a><a href="/budjetti/?kohde=${id}#lomabudjetti">Laske loman hinta →</a></div>
          <small>Haku kattaa koko kohteen. Tarkista osoite kartalta. Jos kaipaat rauhaa, kysy myös huoneen sijainnista.</small>
        </div>
      </div>
    </div>`;
  return html.replace('<h2 id="majoitusalueet">Missä kannattaa majoittua?', '<h2 id="majoitusalueet">Missä päin Fuengirolaa kannattaa majoittua?').replace("</head>",'  <link rel="stylesheet" href="/assets/stay-fit.css">\n    <script type="module" src="/assets/stay-fit.mjs"></script>\n  </head>')
    .replace(heading,match=>match+component)
    .replace(offers,offers+' id="aluehaut"');
}
