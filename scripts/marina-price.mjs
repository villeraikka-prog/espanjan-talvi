import {partnerLink} from "./guide-bookings.mjs";
const urls={
  "dv":"https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_jd_dv&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fvalencia-airport-denia",
  "jv": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_jd_jv&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fvalencia-airport-javea",
  "ja": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_jd_ja&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-javea",
  "da": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_jd_da&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-denia",
  "car": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_jd_car&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Fvalencia%2Fvlc",
  "alc": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_jd_alc&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F",
  "vlc": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_jd_vlc&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fvalencia-spain%2F"
};
const slug="javea-vai-denia";
const ad=(id,brand,label)=>`<a data-offer="${id}" href="${urls[id].replaceAll("&","&amp;")}" target="_blank" rel="sponsored noopener noreferrer"><span>Mainoslinkki · ${brand}</span><u>${label} ↗</u></a>`;
const cities=["Jávea","Dénia"];
function area(id,i,options){
  return `<div class="jd-place"><h3>${cities[i]}</h3>
  <label for="jd-area${i}" hidden>Majoitusalue · ${cities[i]}<select id="jd-area${i}">${options.map(([name,n,tip])=>`<option value="${n}" data-tip="${tip}">${name}</option>`).join("")}</select></label>
  <p id="jd-tip${i}">${options[0][2]}</p>
  <a id="jd-read${i}" href="/kohteet/${id}/#alue-${options[0][1]}">Tutustu alueeseen · ${options[0][0]}</a>
  <div class="jd-links">${[id,"hotel:"+id].map(k=>partnerLink(k,slug).replace('rel="sponsored"','target="_blank" rel="sponsored noopener noreferrer"')).join("")}</div></div>`;
}
const row=(name,label,opts)=>`<div class="jd-row"><strong>${label}</strong>${cities.map((city,i)=>{
 const attr=`id="jd-${name}${i}" aria-label="${city} · ${label}"`;
 return `<label class="jd-field" for="jd-${name}${i}"><span>${city}</span>`+(opts?`<select ${attr}>${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join("")}</select>`:`<input ${attr} type="text" inputmode="decimal" placeholder="0 €">`)+"</label>";
}).join("")}</div>`;
export const marinaPrice=`<section class="guide-block" id="majoitushinta" aria-labelledby="jd-title">
<p class="eyebrow">Majoitus ja matkat</p><h2 id="jd-title">Kummassa loma tulee halvemmaksi?</h2>
<p>Rannan lähellä kalliimpikin asunto voi tulla halvemmaksi, jos pärjäät ilman vuokra-autoa. Vertaa tarjouksia samoille päiville ja tarkista kummankin peruutusehdot.</p>
<div id="jd-places">
<div id="jd-presets" hidden>${["Lasten kanssa","Kahdestaan","Talvella","Ilman autoa"].map((t,i)=>`<button type="button" data-preset="${i}" aria-pressed="false">${t}</button>`).join("")}</div>
<p id="jd-note" aria-live="polite">Tarkista myös, sisältyvätkö siivous ja liinavaatteet hintaan.</p>
<div class="jd-grid">
${area("javea-xabia",0,[["Arenal",3,"Arenalin hiekkarannalta on helppo poiketa asunnolle vaikka päiväunille, jos valitset majapaikan rantakadun tuntumasta."],["Satama",2,"Duanes de la Marin ravintolat ja La Gravan kiviranta ovat lähellä toisiaan. Arenalille on yli kaksi kilometriä."],["Vanhakaupunki",1,"Sant Bertomeun kirkolta on Arenalille noin 3,2 km. Valitse vanhakaupunki, jos käyt mieluummin torilla kuin päivittäin rannalla."]])}
${area("denia",1,[["Punta del Raset",2,"Punta del Rasetissa voit yhdistää hiekkarannan ja illallisen Baix la Marissa. Tarkista, ettei asunto ole kauempana Les Marinesin varrella."],["Keskusta",1,"Kauppahallilta kävelet Punta del Rasetiin noin 20 minuutissa. Keskustassa voit hoitaa ruokaostokset samalla kun käyt aamukahvilla."],["Marineta Cassiana",3,"Täältä pääset rantakävelylle kohti Les Rotesin kallioita. Jos jatkat pitkälle, tarkista L4-bussin paluuvuoro."]])}
</div></div>
<p><small>Mainoslinkit avautuvat uuteen välilehteen. Espanjaopas voi saada varauksesta palkkion. Tarkista haussa majoituksen sijainti, sillä aluevalinta ei rajaa hakutuloksia.</small></p>
<div id="kenttamatkat">
<p class="eyebrow">Pohjoinen Costa Blanca</p>
<h3>Alicanten vai Valencian lentokentältä Jáveaan ja Déniaan?</h3>
<p>Jos menet Déniaan, katso ensin Alicanten kentältä lähtevä L525. Jávean Arenalille pääset Alicantesta myös yhteiskuljetuksella. Jos Valenciaan on halvemmat lennot, laske mukaan matka kentältä bussin lähtöasemalle molempiin suuntiin.</p>
<details><summary>Alicante · bussilla tai yhteiskyydillä</summary>
<p><strong>Dénia.</strong> <a href="https://www.alsa.es/documents/d/bus/l525-denia-alicante-aeropuerto">Alsan L525 (PDF)</a> kulkee ilman vaihtoa Dénian linja-autoasemalle (José Moncho Ferrer). Maanantaista perjantaihin aikataulussa on esimerkiksi vuorot klo 9.00–10.55 ja 10.00–11.30. Tarkista oma matkapäiväsi ja myös paluuvuoro. Kaikki Alicanten kaupungista lähtevät bussit eivät käy kentällä.</p>
<p><strong>Jávea eli Xàbia.</strong> <a href="https://www.beniconnect.com/en/shuttle-airport-transfer/alicante-airport-alc/javea/costa-shuttle-connect/">Beniconnectin Costa Connect</a> maksaa alkaen 29,50 € hengeltä suuntaansa. Kahdelta meno ja paluu ovat 118 €, jos saat saman hinnan molempiin suuntiin. Varaa aikaa myös muiden matkustajien odottamiseen.</p>
</details>
<details><summary>Valencia · metrolla bussin lähtöasemalle</summary>
<p>Hae ensin <a href="https://www.alsa.es/es/ruta/valencia-javea">Jávean</a> tai <a href="https://www.alsa.com/en/coach/valencia-denia">Dénian bussivuoro</a>. <strong>Estación de Autobuses</strong> on linja-autoasema (Avenida Menéndez Pidal 13) ja <strong>Estación de AVE</strong> on suurnopeusjunien asema (Carrer de Bailèn). Valitse yhteys lipussa mainitulle asemalle.</p>
<p><a href="https://www.aena.es/es/valencia/como-llegar/metro.html">Kentältä pääset keskustaan metrolla 3 tai 5</a>. Tarkista vaihdot ja kävelymatka ennen bussilipun ostoa. Varaa tulomatkalla aikaa laukkujen odottamiseen. Katso paluumatkalle erikseen ensimmäinen yhteys lentoasemalle.</p>
</details>
<details><summary>Pysäkiltä majoitukseen ja takaisin</summary>
<p><strong>Jávea.</strong> Etsi Arenalilla pysäkkiä Katmandoo Playa del Arenal ja satamassa nimeä Rotonda de los Delfines. Vanhassakaupungissa vertaa kävelymatkaa bussiasemalta ja yhteiskyydin pysäkiltä. <a href="/kohteet/javea-xabia/#kenttapysakit">Katso pysäkit kartalta</a>.</p>
<p><strong>Dénia.</strong> Keskustassa voit päästä perille kävellen. Les Marines ja Les Rotes ovat eri suunnissa. Etsi <a href="https://denia.net/empresa/grupo-denibus/">paikallisbussin pysäkki</a> majoituksen osoitteella. Jos paluubussi lähtee ennen paikallisliikenteen alkua, lisää taksi asemalle vain paluuhintaan.</p>
<p>Jos vuokraat auton, tarkista myöhäisen noudon lisämaksu, pysäköinti ja avainten palautus ennen vuokraamon avautumista. <a href="/artikkelit/autonvuokraus-espanjassa/">Vertaa vuokrauksen kokonaiskuluja</a>.</p>
</details>
<small>Reitit ja esimerkkihinnat tarkistettu 1.1.2027. Varmista vuorot ja pysäkit matkapäivällesi.</small>
</div>
<div id="jd-calc" hidden>
<h3>Vertaa omia tarjouksiasi</h3>
<p>Merkitse euroina koko seurueen kulut koko matkalta. Laske lennot ja kenttämatkat molempiin suuntiin. Jätä hintaan jo sisältyvät kulut tyhjiksi.</p>
<div class="jd-party">${["Öitä","Aikuisia","Lapsia"].map((t,i)=>`<label for="jd-n${i}">${t}<input id="jd-n${i}" type="number" min="${i===2?0:1}" max="${i?12:89}" value="${[7,2,0][i]}"></label>`).join("")}</div>

${row("airport","Lentokenttä",[["a","Alicante"],["v","Valencia"]])}
${row("mode","Kentältä perille",[["bus","Bussi"],["shared","Yhteiskyyti"],["taxi","Tilauskyyti"],["car","Vuokra-auto"]])}
<div class="jd-links" id="jd-routes">
${ad("alc","Kiwi.com","Helsinki–Alicante")}${ad("vlc","Kiwi.com","Helsinki–Valencia")}
${ad("ja","Kiwitaxi","Alicanten kenttä – Jávea")}${ad("jv","Kiwitaxi","Valencian kenttä – Jávea")}${ad("da","Kiwitaxi","Alicanten kenttä – Dénia")}
${ad("dv","Kiwitaxi","Valencian kenttä – Dénia")}
${ad("car","EconomyBookings","Auto Valencian kentältä")}
<a data-offer="auto" href="#trip-extra-title">Autonvuokraus Alicanten kentältä ↓</a>
<a data-offer="shared" href="https://www.beniconnect.com/en/shuttle-airport-transfer/alicante-airport-alc/javea/costa-shuttle-connect/" target="_blank" rel="noopener noreferrer">Alicante–Jávea · Costa Connect ↗</a>
<a data-offer="bus" href="https://www.alsa.com/" target="_blank" rel="noopener noreferrer">Katso bussit ja vaihdot (ALSA) ↗</a>
</div>
<p id="jd-route-tip"></p>
<details id="jd-legs">
<summary>Laske meno ja paluu erikseen</summary>
<p>Voit mennä bussilla ja palata taksilla. Syötä lipun hinta hengeltä tai yksityiskyydin hinta koko seurueelle. Lisää muut kyydit koko seurueelta molempiin suuntiin. Jos vaihdat kenttää, kulkutapaa tai matkustajamäärää, syötä kyydit uudelleen.</p>
<div class="jd-grid">${cities.map((city,i)=>`<div class="jd-leg">
<strong>${city}</strong>
${["Meno","Paluu"].map((leg,j)=>`<div><label for="jd-unit${i}${j}">${leg}<select id="jd-unit${i}${j}" aria-label="${city} · ${leg} · hinnoittelu"><option value="person">€/hlö</option><option value="group">€/seurue</option></select></label>
<label for="jd-fare${i}${j}">Hinta (€)<input id="jd-fare${i}${j}" aria-label="${city} · ${leg} · hinta" inputmode="decimal"></label></div>`).join("")}
<label for="jd-plus${i}">Muut kyydit yhteensä (€)<input id="jd-plus${i}" inputmode="decimal" placeholder="0"></label>
<p id="jd-cost${i}" role="status"></p><button id="jd-use${i}" type="button" disabled>Siirrä kyydit laskuriin</button>
</div>`).join("")}</div></details>
${row("stay","Majoitus lisämaksuineen (€)")}
${row("flight","Lennot matkatavaroineen (€)")}
${row("transfer","Kyydit ja paikallismatkat (€)")}
${row("car","Auton vuokra, polttoaine ja pysäköinti (€)")}
<p id="jd-travel" role="status"></p>
<div class="jd-sum" aria-live="polite" aria-atomic="true"><div class="jd-grid" id="jd-totals"></div><p id="jd-result"></p></div>
<button type="button" id="pair-transfer" disabled>Jatka lomabudjettiin</button>
<p id="jd-help">Voit lisätä ruoan ja retket budjettilaskurissa. Hinnat siirtyvät vain tässä välilehdessä.</p>
</div></section>`;
