import {fares} from "../public/assets/trip-prices.mjs";
import { offer } from "./booking-choice.mjs";
const castle = "https://alcazabaygibralfaro.malaga.eu/es/visitas/horarios-y-tarifas/";
const ct = "https://puertodeculturas.cartagena.es/ficha_";
const info = {
  malaga:{
    title:"Mitä Málagan nähtävyydet maksavat?",
    note:"Kolmessa tunnissa ehdit hyvin Alcazabaan tai Picasso-museoon. Kahdelle aikuiselle Alcazaba maksaa 14 €. Kahden aikuisen yhteisliput molempiin linnoituksiin maksavat 20 €.",
    advance:"Jos haluat museoon tiettyyn aikaan, varaa Museo Picasso Málagan lippu etukäteen. Picasson syntymäkoti on eri osoitteessa. Sateella valitse museoreitti ja jätä linnan rinne väliin.",
    free:"Sunnuntaina Picasso-museoon pääsee maksutta kahden viimeisen aukiolotunnin aikana ja Pompidouhun klo 16 alkaen. Ajat voivat mennä päällekkäin. Valitse silloin yksi museo ja vaihda sen hinnaksi 0 €.",
    fees:[
      ["Picasso-museo",fares.malaga[1][1]/100,fares.malaga[1][4],"20 21"],
      ["Centre Pompidou · molemmat näyttelyt",9,"https://centrepompidou-malaga.eu/visita/","21"],
      ["Alcazaba",7,castle,"30 31"],
      ["Gibralfaro",7,castle,"31"]
    ],
    extra:offer("https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_malaga_alcazaba&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fmalaga-attractions-c32%2Ftickets-for-malaga-roman-theatre-alcazaba-guided-tour-p1003085%2F","Tiqets","Opastettu kierros teatterissa ja Alcazabassa","Jos haluat oppaan mukaan, tarkista kierroksen kieli ja lähtöaika. Korvaa Alcazaban hinta kierroksen hinnalla, jos pääsylippu sisältyy siihen.")
  },
  alicante:{
    title:"Paljonko linna ja museot maksavat Alicantessa?",
    note:"Santa Bárbaran linnaan pääsee maksutta. Jos nouset Postiguetin puolelta hissillä, kaksi normaalihintaista nousua maksaa yhteensä 5,40 €. Jalan säästät lipun hinnan, mutta nousu on jyrkkä.",
    advance:"Jos sinulla on vain aamupäivä aikaa, tarkista hissin vapaat ajat linnan sivulta ennen lähtöä. Tarkista myös, milloin viimeinen hissi laskeutuu. Maksullista opastusta et tarvitse omatoimiseen käyntiin.",
    free:'Sateella voit kiertää <a href="https://alicanteturismo.com/museos/museo-de-bellas-artes-alicante-mubag/">MUBAGin</a> ja <a href="https://alicanteturismo.com/museos/museo-de-arte-contemporaneo-de-alicante-maca/">MACAn</a> maksutta. MARQin tavallinen pääsylippu maksaa sunnuntaisin ja pyhäpäivinä 3 €. Muuta hinta, jos käyt silloin.',
    fees:[
      ["Santa Bárbaran hissi",2.7,"https://castillodesantabarbara.com/","20 21"],
      ["MARQ · arkeologinen museo",fares.alicante[2][1]/100,fares.alicante[2][4],"31"]
    ],
    extra:'<p><a href="/artikkelit/alicante-ilman-autoa/">Ratikalla rannalle ja bussilla keskustaan →</a></p>'
  },
  cartagena:{
    title:"Mitä päivä Cartagenassa maksaa?",
    note:"Yksi aikuinen maksaa teatterimuseosta ja Molineten foorumista erillislipuilla 14 €. Kahdelta hinta on 28 €. Jos laivasi lähtee iltapäivällä, käy ensin teatterissa ja päätä vasta sen jälkeen, ehditkö foorumille.",
    advance:"Tarkista laivaan paluun takaraja ennen lippujen ostamista. Varaa teatterimuseo ensin, jos käyt sunnuntaina. Se sulkeutuu tavallisesti jo klo 14.",
    free:"Tiistaisin teatterimuseoon pääsee yleensä maksutta kahden viimeisen aukiolotunnin aikana. Etu on voimassa vain paikan päällä, eikä se koske pääsiäistä edeltävää tiistaita. Jos hyödynnät vapaan pääsyn, muuta hinnaksi 0 €.",
    fees:[
      ["Roomalaisen teatterin museo",7,ct+"teatro_romano.asp","20 21"],
      ["Molineten foorumimuseo",7,ct+"barrio_foro.asp","21"],
      ["ARQUA · vedenalainen arkeologia",3,"https://www.cultura.gob.es/mnarqua/visita/tarifas.html","30 31"],
      ["Väestönsuojamuseo",4,ct+"refugios.asp","31"]
    ],
    extra:'<p>Jos käyt teatterissa, foorumilla ja väestönsuojamuseossa, <a href="https://puertodeculturas.cartagena.es/horarios_tarifas.asp">neljän museon yhteislippu</a> maksaa 16 € erillislippujen 18 € sijaan. Teatteri vie kaksi paikkaa. Pelkkiin roomalaiskohteisiin erillisliput tulevat halvemmiksi.</p><p><a href="#cartagena-3h">Katso teatterin lippu ja paluureitti satamaan ↓</a></p>'
  }
};

export function dayCosts(id) {
  const d=info[id];
  if (!d) return "";
  return `<section class="day-cost" id="paivan-hinta" data-city="${id}" aria-labelledby="day-heading">
    <div><p class="eyebrow">Päivän budjetti</p><h2 id="day-heading">${d.title}</h2><p>${d.note}</p>
      <h3>Mitä kannattaa varata etukäteen?</h3><p>${d.advance}</p>
      <h3>Milloin pääsee maksutta?</h3><p>${d.free}</p>${d.extra}
    </div>
    <div class="day-bill" id="reittilaskuri">
      <h3>Laske päivän hinta</h3>
      <div hidden data-live>
        <p id="day-route"></p>
        <label for="day-count">Normaalihinnan maksavia kävijöitä</label>
        <select id="day-count">${Array.from({length:13},(_,i)=>`<option${i===1?" selected":""}>${i}</option>`).join("")}</select>
        <p>Valitse käyntikohteet. Voit muuttaa yhden lipun hintaa. Kun vaihdat reittiä, kohdevalinnat vaihtuvat ja muokkaamasi hinnat säilyvät.</p>
      </div>
      ${d.fees.map(([name,price,url,plans],i)=>`<div class="day-item" data-plans="${plans}">
        <div><label for="day-check-${i}"><input hidden type="checkbox" id="day-check-${i}">${name}</label>
        <a href="${url}" target="_blank" rel="noopener">Hinnat ja aukiolo ↗</a></div>
        <label for="day-unit-${i}"><span class="day-sr">${name}, hinta euroina</span><input hidden id="day-unit-${i}" inputmode="decimal" value="${price.toFixed(2).replace(".",",")}"><noscript>${String(price).replace(".",",")}</noscript> €</label>
      </div>`).join("")}
      <p class="small-note">Normaalihinnat tarkistettu 21.12.2026. Tarkista alennukset ja maksuttomat ajat kohteen omalta sivulta.</p>
      <div hidden data-live>
        <label for="day-discount">Lasten ja muiden alennusliput yhteensä (€)</label>
        <input id="day-discount" inputmode="decimal" placeholder="0,00">
        <label for="day-other">Koko seurueen ruoka ja matkat (€)</label>
        <input id="day-other" inputmode="decimal" placeholder="0,00">
        <div id="day-sum" role="status" aria-atomic="true"></div>
        <button type="button" id="day-reset">Palauta hinnat ja tyhjennä lisäkulut</button>
      </div>
      <a href="/budjetti/?kohde=${id}#lomabudjetti">Laske koko loman hinta →</a>
    </div>
  </section>`;
}
export const extraRoutes = {
  malaga:["Linnoitukset","Alcazaban pihoilta kaupungin ylle","Yksi lippu tai yhteislippu",
    ["Roomalainen teatteri","Teatro Romano de Málaga","Aloita Calle Alcazabillalta. Katso teatteria kadulta ja siirry sen vieressä olevalle Alcazaban sisäänkäynnille."],
    ["Alcazaba","Alcazaba de Málaga","Varaa sisäpihoille ja näköalapaikoille puolitoista tuntia. Kolmen tunnin retkellä ehdit vielä syödä vanhassakaupungissa."],
    ["Gibralfaro","Castillo de Gibralfaro","Palaa ensin ulos Alcazabasta. Jatka lounaan jälkeen Paseo de Don Juan Tembouryn kautta ylös linnalle. Varaa voimia myös jyrkkään paluuseen."],
    "Linnoitusten välillä ei pääse suoraan muurien sisällä. Tarkista viimeinen sisäänpääsy ennen nousua."],
  alicante:["Sateella","Taidetta Santa Marían aukion tuntumassa","Kaksi maksutonta museota",
    ["MUBAG","Museo de Bellas Artes Gravina","Aloita Gravinan palatsin taidemuseosta. Valitse yksi sali ja etsi maalauksista, miltä rannikko ennen näytti."],
    ["MACA","Museo de Arte Contemporáneo de Alicante","Jatka Santa Marían aukiolle nykytaiteen museoon. Lasten kanssa voitte etsiä töistä samoja värejä ja muotoja kuin Explanadan katukiveyksestä."],
    ["MARQ","Museo Arqueológico de Alicante","Syö ensin lounas. Jos sade jatkuu, ota taksi arkeologiseen museoon. Kävelykartta näyttää pidemmän ulko-osuuden, jonka voit näin jättää pois."],
    "Tarkista museoiden aukiolo etenkin maanantaina. Jos aikaa on vähän, valitse vain toinen aukion lähellä olevista museoista."],
  cartagena:["Sateella","Vedenalaisia löytöjä satamassa","Museoliput erikseen",
    ["Satama","Monumento a los Héroes de Cavite","Aloita rantapromenadin muistomerkiltä. Kulje laituria pitkin kohti ARQUAn sisäänkäyntiä."],
    ["ARQUA","Museo Nacional de Arqueología Subacuática","Tutki laivanhylyistä löytyneitä esineitä. Lasten kanssa voitte arvailla, mitä astiassa kuljetettiin. Lyhyellä retkellä palaa tästä suoraan satamaan."],
    ["Väestönsuojamuseo","Museo Refugio de la Guerra Civil","Jatka lounaan jälkeen Calle Gisbertille. Espanjan sisällissodan aikaisiin suojiin rakennettu näyttely kertoo kaupunkilaisten arjesta pommitusten aikana."],
    "Siirtymät ovat ulkona. Pienten lasten kanssa voit jättää sotahistoriaa käsittelevän näyttelyn väliin ja viipyä pidempään ARQUAssa."]
};
