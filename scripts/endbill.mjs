const plans={
  "alicante-vai-torrevieja":["","Jos säästät Torreviejan asunnossa 70 € viikossa, saman verran kalliimmat kyydit syövät säästön. Laske mukaan myös matka bussiasemalta ovelle ja takaisin.","Vertaa Postiguetin ja Playa del Curan majoituksia samoille öille. Lisää loppusiivous majoituksen hintaan."],
  "roquetas-de-mar-vai-almerimar":["","Jos Almerimarin kyyti maksaa meno–paluuna 56 € enemmän, viikon majoituksen pitää olla 8 € halvempi yöltä, jotta hinnat ovat tasan.","Käytä kyydin määränpäänä hotellin osoitetta Playa Serenassa tai Almerimarin satamassa. Tarkista, onko tarjouksessa mukana myös paluu."],
  "fuengirola-vai-torrevieja":["kulut","Los Bolichesissa mittaa kävelymatka asemalle, Playa del Curalla bussiasemalle. Jos säästät seitsemän yön aikana kyydeissä 56 €, voit maksaa lähempänä sijaitsevasta huoneesta 8 € enemmän yöltä.","Ruoka ja retket voivat jo sisältyä muihin menoihin. Jos erittelet ruoan, vähennä se muista menoista."],
  "almeria-vai-almerimar":["matkahinta","Almerimarin asunto voi näyttää edulliselta, kunnes lisäät auton. Jos viikon vuokra, polttoaine ja pysäköinti maksavat 210 €, asunnon pitäisi olla seitsemältä yöltä 30 € halvempi yötä kohti, kun muut kulut ovat samat.","Yhteiset menot näkyvät muissa kuluissa. Tarkista esimerkkihinnat ja vältä laskemasta lentoja tai ruokaa kahdesti."],
  "javea-vai-denia":["majoitushinta","Jos Jávean kenttäkyydit maksavat 90 € enemmän kuin Dénian, kuuden yön majoituksen pitää olla 15 € halvempi yöltä saman loppuhinnan saavuttamiseksi. Tarkista myös kävelyreitti rannalta ruokakauppaan.","Jos lisäsit paikallismatkat jo kyyteihin, merkitse niille tässä nolla."],
  "malaga-vai-alicante":["","Kahden yön viikonlopulla 60 € halvemmat lennot antavat huonehintaan 30 € lisää varaa yöltä. Tarkista, ehditkö Málagassa C1-junaan tai Alicantessa C6-bussiin ja mitä kyyti hotellille maksaa.","Syötä molempiin sarakkeisiin samojen päivien tarjoukset. Tarkista, sisältyvätkö aamiainen ja matkatavarat hintaan."]
};
export const hasBill=slug=>Object.hasOwn(plans,slug);
export function finalBill(g){
  if(!hasBill(g.slug))return "";
  const [source,lead,tip]=plans[g.slug];
  const names=g.name.replace("?","").split(" vai ");
  const ids=g.sides.map(s=>s[0]);
  const rows=[["stay","Majoitus lisämaksuineen"],["flight","Lennot laukkuineen"],["transfer","Kenttäkyydit molempiin suuntiin"],["local","Paikallisliikenne"],["car","Auto kuluineen"],["meal","Ruoka päivässä"],["other","Retket ja muut menot"]];
  return `<section id="loppuhinta" class="endbill" data-cities="${ids.join(",")}" aria-labelledby="end-title">
  <p class="eyebrow">Ennen varausta · ${g.name}</p>
  <h2 id="end-title">Kumpi tulee halvemmaksi?</h2>
  <details class="end-example"><summary>Miten sijainti vaikuttaa hintaan?</summary><p>${lead}</p></details>
  <p class="end-find"><a href="#${({"almeria-vai-almerimar":"matkasuunnitelma","fuengirola-vai-torrevieja":"kulut","javea-vai-denia":"majoitushinta"})[g.slug]||"majoitushaut"}">Hae majoitushinnat</a></p>
  <div id="end-app" hidden>
    <div class="end-mode" role="group" aria-label="Vertailun laajuus">
      <button type="button" id="end-quick" aria-pressed="false">Majoitus ja kyydit</button>
      <button type="button" id="end-full" aria-pressed="true">Koko matka</button>
    </div>
${source?`<p>Aluksi näet <a href="#${source}">ylemmän laskurin</a> luvut. Kun muokkaat tätä vertailua, hinnat säilyvät tässä erikseen.</p><button id="end-load" type="button">Hae luvut uudelleen ylempää</button>`:""}
    <p id="end-tip">${tip}</p>
    <div class="end-party">${["Öitä","Aikuisia","Lapsia"].map((label,i)=>`<label for="end-n${i}">${label}<input type="number" id="end-n${i}" min="${i===2?0:1}" max="${i?12:89}" value="${[g.slug==="malaga-vai-alicante"?2:7,2,0][i]}"></label>`).join("")}</div>
    <p id="end-help">Anna koko seurueen hinnat euroina. Laske ruoka yhdeltä päivältä ja muut kulut koko matkalta. Merkitse 0, jos kulu sisältyy hintaan tai sitä ei ole.</p>
    <p id="end-short" hidden>Anna koko seurueen hinnat kaikilta öiltä. Jos kyydit sisältyvät hintaan, merkitse niille 0.</p>
    <div class="end-grid">
    <span>Kulu (€)</span>${names.map(n=>`<b>${n}</b>`).join("")}
    ${rows.map(([key,label])=>`<span data-cost="${key}">${label}</span>${names.map((n,i)=>`<label data-cost="${key}" for="end-${key}${i}"><span class="end-hidden">${n} · ${label} (€)</span><input id="end-${key}${i}" inputmode="decimal" autocomplete="off" placeholder="–"></label>`).join("")}`).join("")}
    <strong id="end-total">Yhteensä</strong><strong id="end-sum0"></strong><strong id="end-sum1"></strong></div>
    <div class="end-status" role="status" aria-atomic="true"></div>
    <button id="end-expand" type="button" hidden>Lisää lennot ja muut kulut</button>
    <button id="end-send" type="button" disabled>Vie molemmat lomabudjettiin</button>
    <p id="end-error" role="status"></p>
  </div>
  <nav aria-label="Hinnat matkapäivillesi">${ids.map((id,i)=>`<a href="/budjetti/?kohde=${id}#matkahaut" target="_blank" rel="noopener">${names[i]} · hinnat ↗</a>`).join("")}</nav>
  <p>Hintahaku aukeaa uuteen välilehteen. Vertaa samoja peruutusehtoja ja huonetyyppejä. <a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/">Hotelli vai loma-asunto?</a></p>
  </section>`;
}
