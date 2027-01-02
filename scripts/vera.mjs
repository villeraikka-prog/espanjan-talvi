import { hotelSearch } from "../public/assets/hotel-search.mjs";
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
const operator="https://autocaresbaraza.com/horario-autobuses/";
const schedule="https://autocaresbaraza.com/wp-content/uploads/2026/07/linea2.pdf";
const pin=(i,label)=>`<a href="#alue-${i+1}" data-area="alue-${i+1}"${label?"":` style="--x:${areas[i][1]}%;--y:${areas[i][2]}%"`}><b aria-hidden="true">${i+1}</b>${label?areas[i][0]:`<span>${areas[i][0]}</span>`}</a>`;
const options=n=>stops.map(([name],i)=>`<option value="${i}"${i===n?" selected":""}>${name}</option>`).join("");
const run=(a,b,label)=>`<a href="#rantabussi" data-ride="${a},${b}">${label} →</a>`;
const beach=(id,label)=>`<a href="https://www.vera.es/turismo/index.php?id=${id}&amp;page=playas&amp;subpage=plantilla_playa">${label}</a>`;

export function veraGuide(walk) {
  return {
    title:"Vera Playa vai Vera Pueblo? Rannat ja majoitus kartalla | Espanjaopas",
    description:"Vera Pueblon nähtävyydet, lauantaimarkkinat ja reitti näköalapaikalle. Katso Vera Playan rannat kartalta ja vertaa bussimatkoja sekä majoitusta.",
    introduction:"Vera Pueblo on sisämaassa noin kahdeksan kilometrin päässä rannikolta. Yövy siellä, jos haluat aloittaa lauantaiaamun torilta. Jos uit joka päivä, etsi majoitusta Vera Playasta. Iltakävelylle Garruchan satamaan pääset helpoimmin Las Marinasista.",
    links:'<a class="profile-link" href="#majoitusalueet">Alueet kartalla</a><a href="#vera-playa">Rannat</a><a href="#vera-vertailu">Garrucha ja Mojácar</a><a href="#vera-talvi">Talven palvelut</a><a href="#rantabussi">Bussimatkat</a><a href="#vera-pueblo">Vanhakaupunki ja tori</a>',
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
          <div class="vera-key"><span>1 · Sisämaa</span><span>2–4 · Vera Playa</span></div>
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
    ${coastComparison()}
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
        <p class="vera-period">Matka-ajat ovat esimerkkejä aikataulusta, joka kattaa ajanjakson 14.9.–31.12.2026. Niistä ei voi päätellä oman matkapäivän lähtöaikoja. <a href="${operator}">Tarkista matkasi lähtöajat Barazalta</a>.</p>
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
      <h3>Cerro del Espíritu Santo – näköala rannikolle</h3>
      <p>Keskiajalla Vera sijaitsi kukkulalla nykyisen keskustan ulkopuolella. Matkalla ylös näet muurin jäänteitä, ja huipulta avautuu näkymä laakson yli Vera Playan suuntaan.</p>
      <p><a href="https://www.vera.es/turismo/index.php?page=rutas&amp;subpage=hispano-musulmana">Kaupungin reitti näköalapaikalle</a> alkaa N-340-tien puolelta. Matkalla on portaita. Jos liikut lastenrattaiden kanssa, keskustan aukiokierros on helpompi vaihtoehto.</p>
      <h3>Torilta rannalle vai rannalta torille?</h3>
      <p>Jos yövyt Las Marinasissa, etsi aikataulusta lähtöpysäkki <strong>Pueblo Laguna</strong> ja määränpää <strong>Vera</strong>. Tarkista myös lauantain paluuvuoro ennen torille lähtöä. Jos taas yövyt keskustassa ja käyt usein rannalla, vertaa koko viikon matka-aikoja.</p>
      <div class="vera-directions"><div>${run(4,0,"Pueblo Lagunasta keskustaan")}</div><div>${run(0,4,"Keskustasta Las Marinasiin")}</div></div>
      <h2 id="vera-retket">Garrucha vai Mojácar päiväretkelle?</h2>
      <div class="vera-trips">
        <article><h3>Garrucha</h3><p>Kävele Las Marinasista etelään tai nouse bussiin Pueblo Lagunassa. Jatka satamasta Las Escobetasille. Jos jäät illalliselle, tarkista paluubussi Veran suuntaan jo ennen kuin istut pöytään.</p>${run(4,5,"Pueblo Lagunasta Garruchaan")}</article>
        <article><h3>Mojácar</h3><p>Jää Barazan bussista Parque Comercialilla. Kukkulalle pääset <a href="https://www.mojacar.es/planifica/como-llegar/">Mojácarin paikallisbussilla</a>. Myös sen linjanumero on 2. Etsi paikallisaikataulusta P. Comercial ja suunta Mojácar Pueblo. Tarkista paluu erikseen.</p>${run(3,6,"Puerto Reystä Mojácarin Parque Comercialille")}</article>
      </div>
      <p class="small-note"><a href="https://www.mojacar.es/wp-content/uploads/2026/10/LINEA_2_invierno2026_2027_v1.pdf">Mojácarin paikallisbussin talviaikataulu 2026–2027 (PDF)</a>. Osa iltavuoroista kulkee vain perjantaisin ja lauantaisin.</p>
      <h2 id="saapuminen">Miltä lentokentältä Veraan kannattaa tulla?</h2>
      <p>Vertaa ensin paluupäivää. Ehditkö majoituksesta kentälle ennen lähtöselvitystä? Jos et, lisää lennon hintaan taksi tai yö lentokentän lähellä. Jos harkitset autoa, <a href="/artikkelit/autonvuokraus-espanjassa/#laskuri">laske vuokran lisäksi polttoaine ja pysäköinti</a>.</p>
      <h3>Almerían lentoasemalta Vera Playaan</h3>
      <p>Ota <a href="/artikkelit/costa-de-almeria-ilman-autoa/#lentokentalta">bussi 30 Almeríaan</a>. Jatka <a href="https://www.busbam.com/horarios/almeria-cartagena-alicante/">BAMin kaukobussilla Vera Puebloon</a> ja vaihda asemalla linjalle 2. Tarkista viimeinen yhteys rannikolle jo ennen lennon varaamista.</p>
      <p>Jos yövyt Vera Pueblossa, voit jäädä pois jo linja-autoasemalla. Rannikolle jatkavan kannattaa tarkistaa myös paluupäivän ensimmäinen bussi. Jos se ei ehdi lennolle, pyydä hinta ovelta kentälle.</p>
      <details class="vera-air"><summary>Murcian ja Alicanten kentiltä Cartagenan kautta</summary>
      <p><strong>Murcia (RMU).</strong> Tarkista ensin, kulkeeko <a href="https://www.aena.es/es/internacional-region-de-murcia/como-llegar/autobus.html">kenttäbussi Cartagenan linja-autoasemalle</a> lentopäivänäsi. Vertaa saapumisaikaa BAMin Cartagena–Almería-vuoroihin ja jää pois Verassa.</p>
      <p><strong>Alicante (ALC).</strong> Tarkista <a href="https://www.aena.es/es/alicante-elche-miguel-hernandez/como-llegar/autobus.html">kentän bussiyhteydet</a>. Jos lähdet Alicanten kaupungista, tarkista <a href="https://www.busbam.com/horarios/almeria-cartagena-alicante/">BAMin Alicante–Cartagena- ja Cartagena–Almería-taulukot</a> erikseen. Kaupungin lähtöaika ei ole kentän lähtöaika. Jätä vaihtovaraa myös Verassa, jos jatkat rannalle.</p>
      <p>Jos yhteys vaatii yöpymisen, katso <a href="/kohteet/cartagena/">mitä Cartagenassa ehtii tehdä päivässä</a> ja <a href="/budjetti/#tarjousvertailu">vertaa lentojen ja jatkomatkojen kokonaishintoja</a>.</p></details>
      <p class="small-note">Rantojen tiedot tarkistettu 27.12.2026. Reittivertailu päivitetty 30.12.2026. Katso myös <a href="/espanja-ilman-autoa/?kohde=vera#autottomuustesti">seitsemän päivän autottomuustesti</a>.</p>
    </section>`,
  };
}

function cityHotel(id){
  const hotel=hotelSearch(id,"eo-vera-"+id);
  return `<a class="vc-hotel" target="_blank" rel="sponsored noopener noreferrer" href="${hotel.href.replaceAll("&","&amp;")}"><span>Mainoslinkki · Expedia</span>${hotel.label} ↗</a>`;
}
function coastComparison(){
  return `<section class="destination-profile-section vc" id="vera-vertailu" aria-labelledby="vc-title">
    <h2 id="vc-title">Vera Playa, Garrucha vai Mojácar?</h2>
    <p>Jos haluat uida aamulla ja kävellä illalla satamaan, vertaa Veran Las Marinasia ja Garruchaa. Mojácarissa voit yöpyä joko rannalla tai kukkulan valkoisessa kylässä. Niiden välillä kulkee paikallisbussi.</p>
    <p><a href="#vera-kulut">Laske bussimatkojen kesto ja vertaa loman hintaa</a></p>
    <div class="vc-stays">
      <article><h3>Vera Playa</h3><strong>Rantapäivät omassa tahdissa</strong>
        <p>Puerto Rey sopii, jos haluat palata rannalta lounaalle omaan asuntoon. Las Marinasista pääset kävellen kohti Garruchaa. Jos haet naturistirantaa, suuntaa pohjoisemmaksi El Playazolle.</p>
        <a href="#vera-playa">Tarkista rantojen sijainti</a>
        <a class="vc-hotel" href="#vera-hotellit">Katso Veran hotellihaku ↑</a></article>
      <article><h3>Garrucha</h3><strong>Satama ja iltakävelyt</strong>
        <p>Jos haluat syödä sataman tuntumassa useana iltana, yövy kävelymatkan päässä. Silloin viimeinen bussi ei määrää illallisen loppua. Uimaan pääset kaupungin omalle Las Escobetasille.</p>
        <a href="https://www.puertosdeandalucia.es/la-agencia/documentacion/interes-turistico/item/1604-playa-de-garrucha-o-las-escobetas">Las Escobetas ja satama</a>
        ${cityHotel("garrucha")}</article>
      <article><h3>Mojácar</h3><strong>Rantahotelli vai kylä kukkulalla?</strong>
        <p>Valitse Mojácar Playa, jos käyt rannalla päivittäin. Jos haluat katsella iltavaloa Plaza Nuevan näköalapaikalta ja jäädä kylään syömään, etsi huone Mojácar Pueblosta. Tarkista nousu ovelle matkalaukkujen kanssa.</p>
        <a href="https://www.mojacar.es/lugares/mirador-de-la-plaza-nueva/">Plaza Nuevan näköalapaikka</a>
        ${cityHotel("mojacar")}</article>
    </div>
    <p class="small-note">Hotellihaut kattavat koko kunnan. Tarkista sijainti varauspalvelun kartalta. Voimme saada mainoslinkin kautta tehdystä varauksesta palkkion.</p>
    <div class="vc-plan" id="vera-kulut"><h3>Missä säästät aikaa tai rahaa?</h3>
      <p>Jos vietät kaksi päivää Puerto Reyssä, kaksi Garruchassa ja kaksi Mojácarin Parque Comercialin lähellä, Garruchassa yöpyen bussissa kuluisi yhteensä 1 h 30 min. Puerto Reystä vastaaviin matkoihin kuluisi 2 h 20 min ja Mojácarin Parque Comercialilta 2 h 10 min.</p>
      <div id="vc-tool" hidden>
      <fieldset><legend>Montako päivää vietät kussakin paikassa?</legend>
      ${["Puerto Rey","Garrucha","Parque Comercial"].map((name,i)=>`<label for="vc-${i}">${name}<select id="vc-${i}">${Array.from({length:8},(_,n)=>`<option value="${n}"${n===2?" selected":""}>${n} pv</option>`).join("")}</select></label>`).join("")}
      </fieldset>
      <div id="vc-answer" role="status" aria-atomic="true"></div>
      <details id="vc-prices"><summary>Vertaa myös majoituksen ja matkojen hintaa</summary>
      <p>Syötä koko seurueen majoitustarjoukset samoille öille. Lisää pakolliset lisämaksut ja kenttäkyydit kumpaankin suuntaan.</p>
      <fieldset><legend>Majoitus ja kenttäkyydit yhteensä (€)</legend>
      ${["Vera Playa","Garrucha","Mojácar Playa"].map((name,i)=>`<label for="vc-stay-${i}">${name}<input type="number" step=".01" min="0" max="999999" inputmode="decimal" id="vc-stay-${i}" required></label>`).join("")}
      </fieldset>
      <p>Arvioi yhden retkipäivän meno ja paluu koko seurueelle. Käytämme samaa arviota kaikilla väleillä. Omalla alueella liikut kävellen.</p>
      <label for="vc-trip">Edestakainen matka (€)<input type="number" id="vc-trip" min="0" max="9999" step=".01" inputmode="decimal" required></label>
      <div id="vc-cost" role="status" aria-atomic="true"></div>
      <button type="button" id="vc-clear">Tyhjennä hinnat</button>
      </details></div>
      <p class="small-note">Jokaisena retkipäivänä teet yhden edestakaisen matkan. Oletamme, että majoitut vertailussa mainitun pysäkin vieressä ja liikut sen ympäristössä kävellen. Mukana on vain aika Barazan bussissa syksyn 2026 esimerkkivuoroilla. Lisää kävely, odotus ja mahdollinen jatkokyyti Mojácar Puebloon.</p>
      <a href="#rantabussi">Tarkista bussit</a> · <a href="/artikkelit/costa-de-almeria-ilman-autoa/#kartta-vera">Almeríasta Veraan ilman autoa</a> · <a href="#vera-retket">Suunnittele päiväretki</a>
    </div></section>`;
}
