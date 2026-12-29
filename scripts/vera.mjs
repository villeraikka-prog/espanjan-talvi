import { hotelChoice } from "./expedia-links.mjs";
import { ride, stops } from "../public/assets/vera-line.mjs";

// The point in the IGN map is the area, not the exact position of a bus stop.
const areas = [
  ["Vera Pueblo",26,24,"Vanhakaupunki ja lauantaitori",
    "Plaza Mayorin ympärillä pääset kahville ja vanhankaupungin kujille suoraan ovelta. Lauantaiaamuna keskustan kadut täyttyvät torikojuista.",
    "Jos aiot uida joka päivä, laske mukaan kaksi bussimatkaa ja kävely rannalle. Hae keskustan vuoroja nimellä Vera.",
    "Plaza Mayor, Vera",0,3,"Keskustasta Puerto Reyhin"],
  ["El Playazo",75,56,"Pitkä hiekkaranta ja naturistialue",
    "Valitse majoitus sen mukaan, kummassa päässä yli kahden kilometrin pituista rantaa haluat uida. Naturistialue on pohjoisessa. Eteläpäästä pääset uimaan uimapuvussa.",
    "Etsi kartalta asunnon portti. Vertaa kävelymatkaa pysäkeille Rotonda Vera Natura ja Parque Acuático Vera. Jälkimmäisen nimi viittaa vesipuistoon.",
    "Playa El Playazo, Vera",1,0,"Vera Naturasta keskustaan"],
  ["Puerto Rey",71,70,"Rauhallinen rantapäivä",
    "Täällä voit viettää aamun uimalla ja jatkaa rantaa pitkin Antasjoen suulle. Laguunin reunalla voit pysähtyä katselemaan lintuja.",
    "Jos ilmoituksessa lukee Puerto Rey, tarkista vielä kävelyreitti rantaan. Samanniminen bussipysäkki auttaa paikantamaan jatkoyhteyden Garruchaan.",
    "Playa de Puerto Rey, Vera",3,5,"Puerto Reystä Garruchaan"],
  ["Las Marinas",68,85,"Rantakävelyt ja Garruchan satama",
    "Jos haluat lähteä illalla kävelylle, etsi asuntoa Las Marinas-Bolagan rantakadun läheltä. Etelässä ranta ulottuu Garruchan rajalle.",
    "Tarkista, pääsetkö kävellen Pueblo Lagunan pysäkille. Se on rannikolla, vaikka nimi muistuttaa Vera Puebloa.",
    "Playa de las Marinas-Bolaga, Vera",4,0,"Pueblo Lagunasta keskustaan"],
];
const brochures="https://www.guiaswelcome.com/descargas/GTVERA.pdf#page=13";
const beaches="https://www.vera.es/turismo/index.php?page=playas&amp;subpage=index";
const operator="https://autocaresbaraza.com/";
const schedule="https://autocaresbaraza.com/wp-content/uploads/2026/07/linea2.pdf";
const pin=(i,label)=>`<a href="#alue-${i+1}" data-area="alue-${i+1}"${label?"":` style="--x:${areas[i][1]}%;--y:${areas[i][2]}%"`}><b aria-hidden="true">${i+1}</b>${label?areas[i][0]:`<span>${areas[i][0]}</span>`}</a>`;
const options=n=>stops.map(([name],i)=>`<option value="${i}"${i===n?" selected":""}>${name}</option>`).join("");
const run=(a,b,label)=>`<a href="#rantabussi" data-ride="${a},${b}">${label} →</a>`;
const beach=(id,label)=>`<a href="https://www.vera.es/turismo/index.php?id=${id}&amp;page=playas&amp;subpage=plantilla_playa">${label}</a>`;

export function veraGuide(walk) {
  return {
    title:"Vera Playa vai Vera Pueblo? Rannat ja majoitus kartalla | Espanjaopas",
    description:"Vera Pueblo vai Vera Playa ilman autoa? Vertaa keskustaa ja kolmea ranta-aluetta kartalla. Katso naturistiranta, talven palvelut ja bussimatkoihin kuluva aika.",
    introduction:"Valitse Vera Pueblo, jos haluat kävellä torille ja syödä illalla vanhassakaupungissa. Jos käyt rannalla päivittäin, valitse Vera Playa. Veran keskustasta on rannikolle noin 8 km.",
    links:'<a class="profile-link" href="#majoitusalueet">Alueet kartalla</a><a href="#vera-playa">Rannat</a><a href="#vera-talvi">Talven palvelut</a><a href="#rantabussi">Bussimatkat</a><a href="#vera-pueblo">Vanhakaupunki ja tori</a>',
    includesLodging:true,
    html:`<section class="destination-profile-section vera-guide" aria-labelledby="majoitusalueet">
      <div class="section-heading"><p class="eyebrow">Majoitus Verassa</p>
        <h2 id="majoitusalueet">Missä päin Veraa kannattaa yöpyä?</h2>
        <p>Pelkkä Vera hotellin osoitteessa ei kerro, ollaanko rannalla vai sisämaassa. Katso kartalta, mikä alue sopii matkaasi.</p>
      </div>
      <div class="vera-pick">
        <h3>Missä Verassa pärjää ilman autoa?</h3>
        <dl>
          <div><dt>Talveksi keskustaan</dt><dd><a href="#alue-1">Vera Pueblo</a> sopii, jos käyt rannalla vain silloin tällöin. <a href="#vera-talvi">Tarkista talven palvelut</a>.</dd></div>
          <div><dt>Rannalle ja ruokakauppaan</dt><dd><a href="#alue-2">El Playazo</a> sopii omatoimilomalle. Tarkista kävelymatka Consumille ja se, kummassa päässä rantaa asunto on.</dd></div>
          <div><dt>Lasten kanssa</dt><dd>Valitse <a href="#alue-3">Puerto Rey</a> rauhalliseen rantapäivään tai <a href="#alue-4">Las Marinas</a>, jos haluat kulkea rattailla rantakatua pitkin.</dd></div>
        </dl>
      </div>
      <div id="vera-map">
        <figure>
          <div class="vera-pins"><div class="vera-sheet"><img src="/assets/vera-ign.jpg" width="1240" height="1074" loading="lazy" decoding="async" alt="Vera Pueblo on sisämaassa. Rannikolla ovat pohjoisesta etelään El Playazo, Puerto Rey ja Las Marinas.">
            ${areas.map((_,i)=>pin(i,false)).join("")}
          </div>
          </div>
          <figcaption>Merkit näyttävät alueet likimääräisesti. Keskustasta rannoille on noin 8 km (<a href="${brochures}">Veran matkaopas, s. 13, PDF</a>). Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption>
        </figure>
        <div>
          <nav class="vera-tabs" aria-label="Valitse majoitusalue">${areas.map((_,i)=>pin(i,true)).join("")}</nav>
          <div class="vera-panels" aria-live="polite">${areas.map(([name,,,theme,copy,tip,point,a,b,label],i)=>`
            <article id="alue-${i+1}" class="vera-area">
              <h3>${name}</h3><strong>${theme}</strong>
              <p>${copy}</p><p>${tip}</p>
              <div><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(point+", Almería, España")}">Avaa Google Mapsissa ↗</a>
                ${run(a,b,label)}</div>
            </article>`).join("")}</div>
          <h3 class="vera-hotel" id="vera-hotellit">Hotellit Verassa</h3>
          <p id="vera-locate" hidden></p>
          ${hotelChoice("vera")}
        </div>
      </div>
    </section>
    <section class="destination-profile-section city-days" id="vera-playa">
      <p class="eyebrow">Vera Playa pohjoisesta etelään</p>
      <h2>Missä on naturistiranta ja minne pääsee rantakadulle?</h2>
      <p>Veran viiden kilometrin rannikolla on neljä rantaa. <strong>Naturistiranta on El Playazon pohjoisosassa.</strong> Jos varaat sieltä asunnon, tarkista myös oman taloyhtiön allasalueen säännöt.</p>
      <ol class="vera-beaches">
        <li>${beach(4,"Cala Marqués")}<p>Pieni poukama kunnan pohjoisrajalla. Rannan takana kasvaa mäntyjä.</p></li>
        <li>${beach(2,"El Playazo")}<p>Pitkälle rantakävelylle. Katso <a href="https://www.vera.es/turismo/index.php?page=vivelo&amp;subpage=naturismo">kunnan kuvaus naturistialueesta</a> ennen kuin valitset asunnon.</p></li>
        <li>${beach(3,"Puerto Rey")}<p>Tänne kannattaa tulla, jos kaipaat rauhallista uintipaikkaa. Antasjoen suulla rantaa reunustaa ruovikko.</p></li>
        <li>${beach(1,"Las Marinas-Bolaga")}<p>Rantakadulle ja iltakävelylle. Lähde Antasjoen suun eteläpuolelta kohti Garruchaa.</p></li>
      </ol>
      <p class="small-note">Rantojen nimet vievät Veran kunnan rantakohtaisiin oppaisiin. <a href="${beaches}">Kaikki rannat ja rantakamerat</a> · <a href="#vera-context-title">Meriveden lämpötila kuukausittain</a></p>

      <div class="vera-box">
        <p class="eyebrow">Ilman autoa · Barazan linja 2</p>
        <h2 id="rantabussi">Kauanko bussimatka Vera Pueblosta rannalle kestää?</h2>
        <p>Vera Pueblon linja-autoasemalta on rannikon pysäkeille noin 16–25 minuuttia. Pysäkiltä on vielä kävelymatka rantaan. <strong>Vera</strong> tarkoittaa aikataulussa keskustaa, <strong>Pueblo Laguna</strong> rannikkoa.</p>
        <p class="vera-period">Esimerkkien pohjana on aikataulu ajalta 14.9.–31.12.2026. <a href="${operator}">Tarkista matkasi lähtöajat Barazalta</a>.</p>
        <div id="vera-tool" hidden>
          <div class="vera-select">
            <label for="vera-from">Lähtöpysäkki<select id="vera-from">${options(0)}</select></label>
            <button type="button" id="vera-swap" aria-label="Vaihda lähtö- ja määräpysäkit keskenään">⇄</button>
            <label for="vera-to">Määräpysäkki<select id="vera-to">${options(3)}</select></label>
          </div>
          <div class="vera-week">
            <label for="vera-count">Edestakaisia matkoja viikossa<select id="vera-count">${[1,2,3,4,5,6,7].map(n=>`<option${n===3?" selected":""}>${n}</option>`).join("")}</select></label>
            <div><output for="vera-from vera-to vera-count" id="vera-hours"></output><small>Vain aika bussissa. Lisää kävely ja odotus kumpaankin suuntaan.</small></div>
          </div>
          <div aria-live="polite" aria-atomic="true"><div id="vera-result"></div><p id="vera-direction"></p></div>
        </div>
        <details id="vera-reference" open><summary>Matka-ajat Veran keskustasta ja takaisin</summary>
          <table><caption>Linja 2 · esimerkkimatkat ilman odotusta</caption>
          <thead><tr><th scope="col">Pysäkki</th><th scope="col">Meno</th><th scope="col">Paluu</th></tr></thead>
          <tbody>${stops.slice(1).map(([name],i)=>`<tr><th scope="row">${name}</th>${ride(0,i+1).map(m=>`<td>${m} min</td>`).join("")}</tr>`).join("")}</tbody></table>
          <p>Ajat ovat pysäkkien välisiä eroja <a href="${schedule}">Barazan linjan 2 aikataulussa (PDF)</a>. Vertailussa ovat Veran klo 9.55 vuoro ja Hotel Mojácar Playan klo 11.00 paluuvuoro. Kaikki vuorot eivät kulje koko reittiä.</p>
        </details>
        <p><a href="/artikkelit/costa-de-almeria-ilman-autoa/#kartta-vera-pueblo">Veran linja-autoasema kartalla</a> · <a href="https://autocaresbaraza.com/localiza-tu-bus/">Seuraa linjan 2 bussia</a></p>
      </div>
      <h2 id="vera-talvi">Vera talvella – missä kauppa ja ravintolat ovat lähellä?</h2>
      <p><strong>Vera Pueblo.</strong> Jos käyt usein ulkona syömässä, etsi asuntoa Plaza Mayorin ympäriltä. Tarkista <a href="https://www.vera.es/turismo/index.php?page=donde_comer">Veran ravintolahakemistosta</a> pari kävelymatkan päässä olevaa paikkaa ja varmista suoraan ravintolasta, minä iltoina keittiö on auki talvella.</p>
      <p><strong>Vera Playa.</strong> El Playazon <a href="https://www.consum.es/supermercados/vera/">Consum sijaitsee Garrucha–Villaricos-tien varrella</a>. Katso myymälän sivulta myös pyhäpäivien aukioloajat. Kokeile kartalla reittiä asunnon portilta kaupalle. Lyhyt matka rantaan voi tarkoittaa pitkää kävelyä kauppakassien kanssa.</p>
      <p>Jos aiot asua Verassa useita kuukausia, kysy vuokranantajalta lämmityksestä ja sähkön laskutuksesta. <a href="/budjetti/#talven-hinta">Laske talven kokonaiskulut</a> tai <a href="#vera-hotellit">vertaa majoitusta lyhyelle tutustumismatkalle</a>.</p>
      <h2 id="vera-pueblo">Mitä Vera Pueblossa kannattaa nähdä?</h2>
      <p><strong>Lauantaiaamuna</strong> vanhankaupungin kaduilla on <a href="https://www.vera.es/index.php?page=preguntas_frecuentes">viikkomarkkinat</a>. Aloita Plaza Mayorilta, jonka laidalla ovat kaupungintalo ja Encarnaciónin linnoituskirkko. Jatka Plaza de la Verjalle ja päätä kierros Plaza del Mercadon suihkulähteelle. Sen päällä seisoo kaupan jumala Merkurius.</p>
      <p><a href="${walk("Vera, Almería", ["Plaza Mayor", "Plaza de la Verja", "Plaza del Mercado"])}">Avaa kävelyreitti Google Mapsissa ↗</a> · <a href="https://www.vera.es/turismo/index.php?page=rutas&amp;subpage=plazas">Kaupungin koko aukiokierros</a></p>
      <h2>Garrucha vai Mojácar päiväretkelle?</h2>
      <div class="vera-trips">
        <article><h3>Garrucha</h3><p>Lyhyeen satamaretkeen riittää iltapäivä. Kävele Las Marinasista etelään tai nouse bussiin Pueblo Lagunassa. Paluumatkalla etsi Veran suuntaan kulkeva vuoro.</p>${run(4,5,"Pueblo Lagunasta Garruchaan")}</article>
        <article><h3>Mojácar</h3><p>Rantapäiväksi voit jäädä linjan 2 kyydistä Mojácar Playalla. Jos tähtäät kukkulalla olevaan vanhaankaupunkiin, tarkista vielä <a href="https://www.mojacar.es/planifica/como-llegar/">paikallisbussi Mojácar Puebloon</a>.</p>${run(3,6,"Puerto Reystä Mojácarin Parque Comercialille")}</article>
      </div>
      <h2 id="saapuminen">Almerían lentoasemalta Vera Playaan</h2>
      <p>Ota <a href="/artikkelit/costa-de-almeria-ilman-autoa/#lentokentalta">bussi 30 Almeríaan</a>. Jatka <a href="https://www.busbam.com/horarios/almeria-cartagena-alicante/">BAMin kaukobussilla Vera Puebloon</a> ja vaihda asemalla linjalle 2. Tarkista viimeinen yhteys rannikolle jo ennen lennon varaamista.</p>
      <p>Jos yövyt Vera Pueblossa, voit jäädä pois jo linja-autoasemalla. Rannikolle jatkavan kannattaa tarkistaa myös paluupäivän ensimmäinen bussi. Jos se ei ehdi lennolle, pyydä hinta ovelta kentälle.</p>
      <p class="small-note">Rannat, reitit ja matka-ajat tarkistettu 27.12.2026. Katso myös <a href="/espanja-ilman-autoa/?kohde=vera#autottomuustesti">seitsemän päivän autottomuustesti</a>.</p>
    </section>`,
  };
}
