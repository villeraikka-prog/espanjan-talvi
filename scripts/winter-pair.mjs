import { towns, months, defaults, estimate, results } from "../public/assets/winter-pair.mjs";
import { DESTINATION_AIRPORTS } from "../public/assets/elinkustannukset.mjs";
import { normalizeRentalPlaceName } from "../public/assets/rental-index.mjs";

const airports = Object.fromEntries(towns.map(d=>[d.id,DESTINATION_AIRPORTS.get(normalizeRentalPlaceName(d.rentArea))]));
const pick = (id,label,options,selected) => `<label for="ws-${id}">${label}<select id="ws-${id}">${options.map(([value,name])=>`<option value="${value}"${value===selected?" selected":""}>${name}</option>`).join("")}</select></label>`;
const field = (id,title,placeholder) => `<label for="ws-${id}">${title}<input id="ws-${id}" type="text" inputmode="decimal" placeholder="${placeholder}"></label>`;

export function winterPair() {
  const pair=defaults.map(id=>estimate(towns.find(d=>d.id===id),1,3,50,[null,0,0]));
  return `<section class="ws" id="talvikohteet" aria-labelledby="ws-title" data-airports='${JSON.stringify(airports)}'>
    <p class="eyebrow">Talviasunto · 1–6 kuukautta</p>
    <h2 id="ws-title">Missä Espanjassa kannattaa talvehtia?</h2>
    <p>Halvempi vuokra ei aina tarkoita halvempaa talvea. Jos toinen asunto maksaa 80 € vähemmän kuussa, mutta sieltä tarvitset taksia 100 € edestä enemmän, kolmen kuukauden säästö kääntyy 60 € lisäkuluksi.</p>
    <form hidden id="ws-form">
      <div class="ws-picks">
        ${defaults.map((id,i)=>pick("town"+i,"Kohde "+(i+1),towns.map(d=>[d.id,d.name]),id)).join("")}
      </div>
      <div class="ws-period">
        ${pick("start","Alkaa",[10,11,12,1,2,3].map(n=>[n,months[n-1]]),1)}
        ${pick("count","Kesto",[1,2,3,4,5,6].map(n=>[n,n+" kk"]),3)}
        ${pick("size","Pinta-ala",[25,30,35,40,45,50,55,60,65,70,75,80,90,100].map(n=>[n,n+" m²"]),50)}
      </div>
      <details>
        <summary>Lisää vuokrat, paikallismatkat ja kenttäkyydit</summary>
        <p>Syötä koko seurueen kulut euroina. Laske kuukauden matkoihin esimerkiksi bussiliput tai auton vuokra, polttoaine ja pysäköinti. Lisää kenttäkyydit vain kerran.</p>
        <div class="ws-picks">${defaults.map((id,i)=>`<fieldset><legend>${pair[i].town.name}</legend>
        ${field("rent"+i,"Vuokra €/kk","Indeksi")}
        ${field("local"+i,"Liikkuminen €/kk","0")}
        ${field("transfer"+i,"Kenttäkyydit meno–paluu €","0")}</fieldset>`).join("")}</div>
        <p>Oma vuokra korvaa neliöhintaan perustuvan arvion. Kohteen vaihto tyhjentää sen omat hinnat.</p>
        <button type="reset">Palauta esimerkki</button>
      </details>
      <p role="alert" id="ws-error"></p>
    </form>
    <p class="ws-note">Vuokra-arvio perustuu Idealistan ilmoitusindeksiin 9/2026. Kalustettu asunto voi maksaa enemmän. Lisää liikkumiskulut itse. Taulukon yhteissummaan sisältyvät vain vuokra ja lisäämäsi matkat.</p>
    <div role="status" id="ws-status" class="ws-sr"></div><div id="ws-output">${results(pair,1,3,50,airports)}</div>
    <h3>Tarvitsetko talvella autoa?</h3>
    <p><strong>Ilman autoa</strong> kannattaa tarkistaa kauppamatka ovelta ovelle. <a href="/kohteet/almerimar/#satama-arki">Almerimarin satamassa</a> altaat voivat pidentää matkaa. <a href="/kohteet/los-alcazares/#rannat-kartalla">Los Alcázaresin kartalta</a> näet, miten rannalta pääsee kauppaan ja bussille. Varmista talven aukioloajat ja paluuvuorot.</p>
    <p><strong>Jos ajat autolla,</strong> pyydä asunnosta hinta pysäköintipaikan kanssa. Laske mukaan myös ne päivät, joina vuokra-auto seisoo. Jos tarvitset autoa vain retkillä, kokeile vertailussa muutaman vuokrapäivän hintaa koko kuukauden sijaan.</p>
    <nav aria-label="Talven kustannukset"><a href="/vuokraus/#vertailu">Vertaa vuokratarjouksia</a><a href="/artikkelit/autonvuokraus-espanjassa/">Laske auton hinta</a><a href="/budjetti/#talven-hinta">Laske koko talven budjetti</a></nav>
  </section>`;
}
