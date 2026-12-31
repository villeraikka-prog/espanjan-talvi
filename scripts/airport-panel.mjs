import {roundTrip} from "./airport-round.mjs";
import {returnPlan} from "./flight-margin.mjs";
import { routeBoard } from "./airport-board.mjs";
import { early, party } from "./ride-plan.mjs";
import { routes } from "../public/assets/airport-routes.mjs";

export const compareLink = id => `<a class="profile-link" href="/espanja-ilman-autoa/?reitti=${id}#kuljetusvertailu">Vertaa meno-paluun hintoja →</a>`;

const rides = {
  "fuengirola": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_door_fuengirola&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-fuengirola",
  "calp": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_door_calp&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-calp",
  "benidorm": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_door_benidorm&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-alicante-airport-to-benidorm",
  "marbella": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_door_marbella&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-marbella",
  "torrevieja": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_door_torrevieja&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-torrevieja"
};
const labels = {torrevieja:"Torreviejaan",fuengirola:"Fuengirolaan",calp:"Calpiin",marbella:"Marbellaan",benidorm:"Benidormiin"};
const stops = {
  alicante:["perilla","Katso C6:n lähtö lentoasemalta ja jätä aikaa siirtymiseen pysäkille. Jos jatkat ratikalla, tarkista myös viimeinen vuoro Lucerosilta.","/artikkelit/alicante-ilman-autoa/","Jatkoyhteydet Alicantessa"],
  malaga:["perilla","Valitse Renfen haussa Aeropuerto ja Málaga Centro Alameda. Jos viimeinen juna on jo lähtenyt, tarkista vielä Express-bussi.","https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html","Express-bussi lentoasemalta"],
  torrevieja:["bussilla","L40 vie Torreviejan linja-autoasemalle. Jos jatkat La Mataan, tarkista myös illan viimeinen paikallisbussi. Laske odotus mukaan matkaan asemalta.","/artikkelit/torrevieja-majoitusalueet/#asemalta","Bussiasemalta eri rannoille"],
  fuengirola:["liput","Los Bolichesiin mennessäsi katso saapumisaika Los Bolichesin asemalle. Jos jäät pois Torreblancassa, tarkista myös kävelyreitin korkeuserot.","/kohteet/fuengirola/#majoitusalueet","Asemat ja majoitusalueet"],
  benidorm:["perilla","Tarkista, päättyykö valitsemasi matka linja-autoasemalle vai Avenida de Europalle. Käytä laskussa juuri lipussa näkyvän pysäkin saapumisaikaa.","/kohteet/benidorm/#majoitusalueet","Levanten ja Ponienten majoitusalueet"],
  marbella:["perilla","Marbellan linja-autoasema ei ole rantakadulla. Jos hotelli on Puerto Banúsissa, selvitä jatkokyyti asemalta ennen kuin ostat viimeisen bussin lipun.","/artikkelit/aurinkorannikko-ilman-autoa/","Liikkuminen Aurinkorannikolla"],
  calp:["perilla","Jos reitti kulkee Benidormin kautta, laske mukaan myös vaihtoaika. Tarkista erikseen, miten pääset Calpen asemalta Arenal-Boliin tai La Fossaan.","/kohteet/calp/#majoitusalueet","Calpen rannat ja majoitusalueet"]
};
const doorRoutes = Object.keys(stops);
export const doorRoute = slug => doorRoutes.find(id=>routes[id][2]===slug);

function timing(id) {
  const schedule = id ? routes[id][6].replaceAll("&","&amp;") : "";
  return `<div class="air-timing">
    <p>Katso lähtö oman matkapäiväsi aikataulusta. Käytä lentoaseman paikallista aikaa. Laskuri ei seuraa vuoroja eikä lentojen viiveitä.</p>
    <a id="air-schedule" ${schedule ? `href="${schedule}"` : ""} target="_blank" rel="noopener">Avaa liikennöitsijän aikataulu ↗</a>
    <div class="air-clock" hidden>
      <div class="air-row">
        <label for="air-time">Laskeutuminen<input type="time" id="air-time"></label>
        <label for="air-delay">Koneesta pysäkille<select id="air-delay">${[15,30,45,60,90,120].map(t=>`<option value="${t}"${t===45?" selected":""}>${t} min</option>`).join("")}</select></label>
        <label for="air-depart">Vuoron lähtö<input type="time" id="air-depart"></label>
      </div>
      <label for="air-next" class="air-check"><input type="checkbox" id="air-next"> Vuoro lähtee laskeutumista seuraavana päivänä</label>
      <p class="air-help">Varaa aikaa myös laukuille, lipun ostoon ja siirtymiseen oikealle laiturille. 45 minuuttia on muokattava esimerkki.</p>
      <details><summary>Milloin olen perillä?</summary>
        <div class="air-row">
          <label for="air-runtime">Matka vaihtoineen (min)<input id="air-runtime" inputmode="numeric" maxlength="3" placeholder="Aikataulusta"></label>
          <label for="air-walk">Pysäkiltä ovelle (min)<input id="air-walk" inputmode="numeric" maxlength="3" placeholder="Myös odotus"></label>
        </div>
      </details>
      <p role="status" aria-atomic="true" id="air-ready"></p>
      <details id="air-backup">
        <summary>Entä jos lento myöhästyy 30 tai 60 minuuttia?</summary>
        <p>Lisää seuraava lähtö samalta pysäkiltä tai asemalta. Jos se on vasta keskiyön jälkeen, valitse seuraava päivä.</p>
        <label for="air-later">Varavuoron lähtö<input type="time" id="air-later" aria-describedby="air-hint"></label>
        <label for="air-tomorrow" class="air-check"><input id="air-tomorrow" type="checkbox"> Varavuoro lähtee seuraavana päivänä (+1)</label>
        <table id="air-cases" hidden><caption>Aikaa jäljellä pysäkillä tai asemalla</caption>
        <thead><tr><th scope="col">Lento</th><th id="air-target" scope="col">Vuoro</th><th id="air-other" scope="col">Varavuoro</th></tr></thead>
        <tbody>${["Ajallaan","+30 min","+60 min"].map(t=>`<tr><th scope="row">${t}</th><td></td><td></td></tr>`).join("")}</tbody></table>
        <p id="air-hint" role="status"></p><p class="air-help">Alle 15 minuutin vaihto on tiukka. Merkintä +1 tarkoittaa seuraavaa päivää. Arvio olettaa, että matka koneesta pysäkille kestää kaikissa tilanteissa yhtä kauan.</p>
        <a href="${!id?"#air-quotes":id==="fuengirola"?"#suora-kyyti":id==="torrevieja"?"#area-rides":"#kyyti"}">${id?"Vertaa ennakkokyydin hintaa":"Lisää taksin tai kyydin hinta"}</a>
      </details>
    </div>
  </div>`;
}

const travelTip = {
  benidorm:'Jos valitset vielä lomakohdetta, <a href="/artikkelit/benidorm-vai-torrevieja/">vertaa Benidormin ja Torreviejan hintoja kenttämatkoineen</a>.',
  calp:'Jos vaihdat bussia, tarkista myös <a href="/artikkelit/alicanten-lentokentalta-benidormiin/#perilla">Benidormin pysäkit</a>. Varmista lipusta, lähteekö jatkovuoro samalta pysäkiltä.',
  alicante:'Jos vaihdat bussiin keskustassa, tarkista ensin, pääsetkö <a href="/artikkelit/costa-blanca/">Costa Blancan kohteeseesi</a> suoraan kentältä.',
  malaga:'Jos jatkat Fuengirolaan, <a href="/artikkelit/malagan-lentokentalta-fuengirolaan/#jaamispaikka">valitse asema läheltä majoitustasi</a>. Keskustan kautta ei tarvitse kiertää.',
  marbella:'Jos bussi on jo lähtenyt, vertaa suoraa kyytiä ja yöpymistä <a href="/artikkelit/malagan-lentokentalta-keskustaan/">Málagan keskustassa</a>.',
  fuengirola:'Jos otat kentältä taksin ja palaat junalla, laske <a href="#meno-paluu">meno- ja paluumatkan hinnat</a> erikseen.',
  torrevieja:'Jos tarvitset taksin myös bussiasemalta, <a href="/artikkelit/torrevieja-majoitusalueet/">vertaa majoitusalueiden sijainteja</a> ennen varausta.'
};
export function doorSection(id) {
  const [,tip,href,label]=stops[id];
  return {id:"ehdinko",heading:id==="malaga"?"Ehdinkö viimeiseen junaan keskustaan?":id==="alicante"?"Kuinka paljon aikaa jää C6-bussille?":id==="fuengirola"?"Ehdinkö viimeiseen C1-junaan?":"Ehdinkö viimeiseen bussiin "+labels[id]+"?",
    html:`<p>${tip} <a href="${href}">${label}</a>.</p>${timing(id)}${["torrevieja","fuengirola"].includes(id)?'<p class="flight-choice" hidden><a href="#kyytivalinta">Katso menomatkan hinta ja vaihtoaika</a> · <a href="#meno-paluu">Vertaa myös paluuta</a></p>':""}<p class="mile-alert" hidden id="connection-action"><span></span> <a href="${id==="fuengirola"?"#suora-kyyti":id==="torrevieja"?"#area-rides":"#kyyti"}">Tarkista suora kyyti</a></p>
    <p>Jos saavut viimeisen vuoron jälkeen, sovi avainten noudosta etukäteen. Kysy kuljettajalta, kuinka pitkään hän odottaa lennon viivästyessä ja mitä lisäaika maksaa.</p>
    <p>${travelTip[id]}</p>
    ${id==="torrevieja" ? '<a href="#kuljetuslaskuri">Laske hinta perille asti →</a>' : ["benidorm","fuengirola","calp"].includes(id) ? '<a href="#kyytihinta">Vertaa hintoja majoituksen ovelle asti →</a>' : '<a href="#kyyti">Vertaa taksia ja ennakkokyytiä →</a>'}`};
}
export function insertDoorSection(sections,id) {
  const index=sections.findIndex(s=>s.id===stops[id][0]);
  if(index<0) throw Error(id);
  if(id==="torrevieja"||id==="fuengirola"){
    const i=sections.findIndex(s=>s.id===(id==="torrevieja"?"paluumatka":"paluu"));
    sections[i]={...sections[i],html:sections[i].html+'<a class="profile-link" href="#meno-paluu">Vertaa meno- ja paluumatkan hintoja ↓</a>'};
    sections.splice(i+1,0,roundTrip(id));
  }
  const back=sections.findIndex(s=>s.id==="paluu");
  if(back>=0){
    const section=sections[back];
    const booking=section.returnOffer?`<div id="paluuhaku">${section.returnOffer}</div>`:"";
    sections[back]={...section,html:section.html+returnPlan(id)+early(id)+booking};
  }else if(id==="torrevieja"){
    const i=sections.findIndex(s=>s.id==="paluumatka");
    sections[i]={...sections[i],html:sections[i].html+returnPlan(id)};
  }
  sections.splice(index+1,0,doorSection(id));
}
const amount = (id,label,value="") => `<label for="air-${id}">${label}<input type="text" inputmode="decimal" id="air-${id}" value="${value}" placeholder="Anna hinta" maxlength="9"></label>`;
const offers = back => ["taxi","ride","car"].map((key,i)=>amount(back+key,["Taksi","Ennakkokyyti","Vuokra-auto"][i]+(back?" paluu":"")+" (€)")).join("");

export const airportPanel = `<section id="kuljetusvertailu" aria-labelledby="air-title">
  <p class="eyebrow">Alicante ja Málaga · 7 reittiä</p>
  <h2 id="air-title">Lentokentältä majoitukseen</h2>
  <p>Vertaa bussin tai junan hintaa suoraan kyytiin. Laske mukaan myös matka pysäkiltä ovelle. Kun vaihdat reittiä tai matkustajamäärää, syötä seurueen hinnat uudelleen.</p>
  <div id="air-form" hidden>
    ${party("air")}
    <div class="air-row air-picks">
      <label for="air-port">Lentoasema<select id="air-port"><option value="ALC">Alicante (ALC)</option><option value="AGP">Málaga (AGP)</option></select></label>
      <label for="air-place">Määränpää<select id="air-place"></select></label>
      <label for="air-people">Matkustajia<select id="air-people">${Array.from({length:12},(_,i)=>`<option${i===1?" selected":""}>${i+1}</option>`).join("")}</select></label>
    </div>
    <div class="air-grid">
      <div>
        <label for="air-mode" id="air-mode-label" hidden>Yhteys keskustaan<select id="air-mode"><option value="rail">C1-juna</option><option value="bus">Express-bussi</option></select></label>
        <p id="air-note"></p>
        <a id="air-guide"></a>
        <div class="air-row">${amount("ticket","Lippu / henkilö (€)")}${amount("last","Jatkokyyti yhteensä (€)","0")}</div>
        <p class="air-help" id="air-stop"></p>
        <label for="air-group" class="air-check"><input type="checkbox" id="air-group"> Syötän lippujen yhteishinnan koko seurueelle</label>
        <a class="air-skip" href="#air-summary">Katso hinnat ↓</a>
        <details id="air-quotes"><summary>Taksi, ennakkokyyti ja vuokra-auto</summary>
          <p>Syötä menomatkan hinta koko seurueelle lisämaksuineen. Jos tarvitset kaksi autoa, laske molemmat mukaan. Jaa auton vuokra, polttoaine ja pysäköinti matkojen kesken.</p>
          <div class="air-row">${offers("")}</div>
        </details>
        <details><summary>Laukut ja lasten turvaistuimet</summary>
          <label for="air-bags" class="air-check"><input id="air-bags" type="checkbox"> Mukana on isoja laukkuja tai rattaita</label>
          <label for="air-seat" class="air-check"><input id="air-seat" type="checkbox"> Tarvitsemme turvaistuimia</label>
          <p>Merkitse lasten alennetut liput käyttämällä lippujen yhteishintaa. Lisää mahdolliset lisämaksut suoraan tarjouksiin.</p>
        </details>
        <label for="air-trip">Meno vai meno-paluu?<select id="air-trip"><option value="one">Vain meno</option><option value="same">Meno ja paluu samalla hinnalla</option><option value="different">Paluulla eri hinnat</option></select></label>
        <div id="air-return" hidden>
          <h3>Takaisin lentoasemalle</h3>
          <p>Syötä vain paluumatkan hinnat. Jos kävelet pysäkille, merkitse 0 €. Yhteishintaa käytettäessä molemmat lipputiedot koskevat koko seuruetta.</p>
          <div class="air-row">${amount("back-ticket","Paluulippu / henkilö (€)")}${amount("back-last","Kyyti pysäkille (€)","0")}</div>
          <div class="air-row">${offers("back-")}</div>
        </div>
        <details><summary>Ehdinkö viimeiseen vuoroon?</summary>${timing()}</details>
      </div>
      <div>
        <div class="air-total" tabindex="-1" id="air-summary">
          <p class="eyebrow" id="air-direction"></p><h3 id="air-name">Kuljetusvertailu</h3>
          <div role="status" aria-atomic="true" id="air-results"></div>
          <div id="air-week"></div>
          <button type="button" id="air-reset">Palauta alkuarvot</button>
        </div>
        <div class="air-offers">${Object.keys(rides).map(id=>`<div data-ride="${id}" hidden><p>Anna määränpääksi majoituksesi osoite. Tarkista koko seurueen hinta ja syötä se kohtaan ”Taksi, ennakkokyyti ja vuokra-auto”.</p><a href="${rides[id].replaceAll("&","&amp;")}" target="_blank" referrerpolicy="no-referrer" rel="sponsored"><span>Mainoslinkki · Kiwitaxi</span>Katso kyydin hinta ${labels[id]} ↗</a></div>`).join("")}</div>
      </div>
    </div>
    <p class="small-note">Esitäytetyt hinnat ovat esimerkkejä. Tarkista oman vuorosi hinta reittioppaasta tai liikennöitsijältä.</p>
  </div>
  <h3>Reittioppaat ja lippujen hinnat</h3>
  <p>Seitsemän reitin hinnat voit laskea yllä. Jávean oppaasta löydät erillisen vertailun yhteiskuljetuksesta ja omasta kyydistä.</p>
  ${routeBoard()}
</section>
<script type="module" src="/assets/airport-compare.mjs"></script>`;
