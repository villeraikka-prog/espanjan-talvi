import {readFileSync} from "node:fs";
import {trips} from "../public/assets/trip-data.mjs";
import {towns,score,stamp} from "../public/assets/week-math.mjs";
import {guideUrl} from "../public/assets/month-weeks.mjs";
import {hotelSearch} from "../public/assets/hotel-search.mjs";
import {staySearch} from "../public/assets/stay-search.mjs";
const obs=JSON.parse(readFileSync(new URL("../public/assets/week-observations.json",import.meta.url)));
const city=id=>trips.find(t=>t.id===id);
const fmt=n=>n.toFixed(1).replace(".",",");
const info={
  10:["Espanja lokakuussa","sää, syysloma ja meriveden lämpö","Missä Espanjassa tarkenee uida lokakuussa? Vertaa syyslomaviikkojen 42 ja 43 säätä, Alicanten ja Málagan rantoja sekä kuun alkua ja loppua.",
  "Jos haluat uida meressä syyslomalla, aloita Alicantesta. Merivesi on lokakuussa keskimäärin 22 °C, Málagassa 19,5 °C. Päivän ylimmissä lämpötiloissa ero jää alle asteeseen."],
  11:["Espanja marraskuussa","missä on lämmintä ja vähän sadetta?","Marraskuun alussa vai lopussa Espanjaan? Vertaile lämpimiä ulkoilupäiviä Alicantessa ja Málagassa, katso meriveden lämpö ja vertaa Etelä-Teneriffaan.",
  "Alicantessa ja Málagassa lämpimiä ulkoilupäiviä on osunut useammin marraskuun alkuun kuin loppuun. Molemmissa kaupungeissa päivän ylin lämpötila on keskimäärin noin 20 °C. Jos haluat leutoja iltoja, katso myös Etelä-Teneriffan yölämpötilat."]
};
function climate(m){
  const oct=m===10;
  return `<section id="saa"><h2>${oct?"Missä Espanjassa voi uida lokakuussa?":"Marraskuun lämpötilat ja sateet rannikolla"}</h2>
  <p>${oct?"Valenciassa ja Torreviejassa merivesi on lähes yhtä lämmintä kuin Alicantessa. Jos oma uintirajasi on 22 astetta, varaudu silti viileämpään veteen etenkin kuun lopulla.":"Málagan lentoasemalla marraskuun sademäärä on lähes kolminkertainen Alicanteen verrattuna. Sade voi kertyä muutamana päivänä, joten millimetreistä ei voi päätellä, kuinka monena päivänä sateenvarjoa tarvitaan."}</p>
  <div class="au-coast">${(oct?["alicante","torrevieja","valencia","malaga","fuengirola","almeria"]:["alicante","malaga","almeria","cadiz"]).map(id=>{
    const t=city(id),[day,night,sea,rain]=t.year[m-1];
    return `<article><h3><a href="/kohteet/${id}/">${t.name}</a></h3><strong>${oct?"Meri "+fmt(sea)+" °C":rain+" mm sadetta"}</strong>
    <p>Päivä ${fmt(day)} °C · Yö ${fmt(night)} °C<br>${oct?"Sadetta "+rain+" mm":"Meri "+fmt(sea)+" °C"}</p></article>`;
  }).join("")}</div>
  <p class="au-note">Päivä ja yö tarkoittavat keskimääräistä ylintä ja alinta lämpötilaa. Sademäärä on koko kuukauden keskiarvo. Lähimmän sääaseman ja avomeren lukemat voivat poiketa yksittäisen rannan oloista. <a href="/artikkelit/milloin-espanjaan/#lampotiedot">AEMETin sääasemat ja vertailukaudet</a> · <a href="/meriveden-lampotila-espanjassa/#aineisto">Meriveden mittaustapa</a></p>
  <a class="au-link" href="/meriveden-lampotila-espanjassa/#haku-${m}">Vertaa rantoja oman uintirajasi mukaan →</a>${m===10?'<p><a href="/meriveden-lampotila-espanjassa/#rantakausi">Kuinka pitkälle syksyyn rantakausi jatkuu?</a></p>':""}</section>`;
}
function compare(m){
  const oct=m===10;
  const dates=oct?[18,25]:[1,24];
  const options=oct?["Vähintään 25 °C","Vähintään 20 °C"]:["Vähintään 20 °C ja alle 1 mm sadetta","Vähintään 20 °C"];
  const panels=options.map((label,i)=>{
    const low=oct&&!i?25:20,rain=!oct&&!i;
    return `<div data-view="${i}"><table><caption>${label} ainakin neljänä päivänä seitsemästä</caption>
    <thead><tr><th scope="col">Sääasema</th>${dates.map(d=>`<th scope="col">${d}.–${d+6}.${m}.</th>`).join("")}</tr></thead>
    <tbody>${Object.entries(towns).map(([id,name])=>`<tr><th scope="row">${name}</th>${dates.map(d=>{
      const s=score(obs[id],stamp(m,d),{length:7,need:4,low,high:60,rain});
      if(s.ratio===null)throw Error("Insufficient observations");
      return `<td>${s.hits}/${s.count}<i aria-hidden="true" style="--pct:${Math.round(s.ratio*100)}%"></i></td>`;
    }).join("")}</tr>`).join("")}</tbody></table>
    <p>${oct?(i?"Jos 20 astetta riittää, valitse matkaviikko myös lentojen hinnan ja hotellin sijainnin perusteella.":"Murciassa 25 asteen tavoite täyttyi kummallakin viikolla useammin kuin rannikon kaupungeissa. Murcia on sisämaassa, joten rantamatka on suunniteltava erikseen."):(i?"Pelkkä lämpötilaraja hyväksyy myös sateiset päivät. Vertailuun mahtuu enemmän vuosia, koska sateen mittaustieto ei ole tarpeen.":"Alicantessa tavoite täyttyi ensimmäisellä viikolla 16 vuonna 18:sta ja viimeisellä 9 vuonna 18:sta. Málagassa ero oli vielä suurempi.")}</p>
    <div class="au-weeks">${dates.map(d=>`<a href="/lomaviikon-saa/#kuu-${m}-${d}-${low}${rain?"-sade":""}">Tutki viikkoa ${d}.–${d+6}.${m}. →</a>`).join("")}</div></div>`;
  }).join("");
  return `<section id="viikkosaa" class="au-box"><p class="eyebrow">${oct?"Syysloma 2027 · viikot 42 ja 43":"Kävelysää · marraskuun alku ja loppu"}</p>
  <h2>${oct?"Kuinka usein syyslomalla on 25 astetta?":"Kuinka monena vuonna viikkoon mahtui neljä lämmintä ulkoilupäivää?"}</h2>
  <p>${oct?'Esimerkiksi <a href="https://karkkila.fi/kasvatus-ja-koulutus/perusopetus/tyo-ja-loma-ajat/">Karkkilassa</a> syysloma on 18.–22.10. ja <a href="https://www.ouka.fi/opiskelu-perusopetuksessa/koulujen-tyo-ja-loma-ajat">Oulussa</a> 25.–29.10. Tarkista oman koulun päivät. Vertailu ulottuu maanantaista sunnuntaihin.':'Jos haluat viettää päivät ulkona, katso kuinka usein lämpö nousi 20 asteeseen ja sadetta kertyi samana päivänä alle millimetri. Pieni kuuro mahtuu tähän rajaan.'}</p>
  <div class="au-toggle" hidden role="group" aria-label="Valitse vertailuehto">${options.map((v,i)=>`<button type="button" aria-pressed="${!i}">${v}</button>`).join("")}</div>
  <div aria-live="polite">${panels}</div>
  <p class="au-note">Ensimmäinen luku kertoo, monenako vuonna ehto täyttyi. Toinen kertoo, moneltako vuodelta koko viikon tiedot löytyvät. Vertailussa ovat samat kalenteripäivät vuosilta 2002–2026. Málagan mittaukset ovat lentoasemalta. <a href="/lomaviikon-saa/#menetelma">NOAA ja laskutapa</a></p>
  <a class="au-link" href="/lomaviikon-saa/#kuu-${m}">Valitse omat matkapäivät ja säätoiveet →</a></section>`;
}
function sleep(m){
  const oct=m===10;
  const options=oct?[["alicante","Postiguetin rannalta pääset kävellen keskustaan, jos rantapäivä jää lyhyeksi."],["fuengirola","Los Bolichesissa juna ja ranta ovat lähellä. Varmista, lämmitetäänkö allasta juuri syyslomalla ja pääsevätkö lapset sinne."]]:
  [["malaga","Keskustasta pääset museoihin kävellen. Jos varaat asunnon, tarkista, saako makuuhuoneen lämpimäksi myös illalla."],["alicante","Jos viivyt useita viikkoja, kysy sähkön laskutuksesta ja siitä, paistaako parvekkeelle aurinko iltapäivällä."]];
  return `<section id="viikon-hinta"><h2>${oct?"Syysloman majoitus lähellä rantaa":"Hotelli viikoksi vai asunto pidemmäksi aikaa?"}</h2>
  <p>${oct?"Vertaa saman viikon hintoja koko perheelle. Tarkista lasten iät, lisävuoteet ja mahdolliset allasmaksut.":"Laske yöhinnan lisäksi siivous, lämmitys ja aamiainen. Pyydä kuukaudesta oma tarjous ja tarkista, mitä hintaan sisältyy."}</p>
  <p class="au-note">Mainoslinkit avautuvat uuteen välilehteen. Voimme saada varauksesta palkkion. Valitse matkapäivät ja matkustajat varaussivulla.</p>
  <div class="au-plans">${options.map(([id,text])=>{
    const ref="eo-syksy-"+m+"-"+id;
    const link=(brand,item,txt)=>`<a href="${item.href.replaceAll("&","&amp;")}" target="_blank" rel="sponsored noopener" referrerpolicy="no-referrer"><small>Mainoslinkki · ${brand}</small>${txt} ↗</a>`;
    return `<article><h3>${city(id).name}</h3><p>${text}</p>${link("Expedia",hotelSearch(id,ref),"Vertaa majoituksia")}${link("Interhome",staySearch(id,ref),"Katso loma-asunnot")}</article>`;
  }).join("")}</div>
  <a class="au-link" href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/#laskuri">Laske tarjousten hintaero →</a></section>`;
}

const october=`<section id="suunnitelma"><h2>Rantaloma lasten kanssa vai kaupunkiviikko?</h2>
  <div class="au-plans"><article><h3>Alicante ilman autoa</h3><p>Varaa ensimmäinen aurinkoinen aamupäivä Postiguetille. Jos tuulee, kävele sataman kautta vanhaankaupunkiin ja jätä Santa Bárbaran linna seuraavaan kirkkaaseen päivään.</p><a href="/artikkelit/alicanten-lentokentalta-keskustaan/">C6-bussilla kentältä keskustaan</a></article>
  <article><h3>Fuengirola ja Málaga</h3><p>Jätä retkipäivä avoimeksi. Kun rantakeli heikkenee, lähde C1-junalla Málagaan ja käy museossa. Jos merivesi tuntuu viileältä, lämmitetty allas voi olla lapsille rannan läheisyyttä tärkeämpi.</p><a href="/artikkelit/malaga-vai-fuengirola/">Kummassa kannattaa yöpyä?</a></article></div>
  <p>Alicantessa lokakuun ensimmäisellä viikolla oli joka vuosi ainakin neljä vähintään 25 asteen päivää. Mittauksia on 24 vuodelta. Viimeisellä viikolla näin kävi 9 vuonna 25:stä. Yksittäisen vuoden säätä luvut eivät ennusta.</p>
  <a class="au-link" href="/lomaviikon-saa/#kuu-10-alku">Vertaa lokakuun ensimmäistä viikkoa →</a></section>`;
const november=`<section id="suunnitelma"><h2>Manner-Espanja vai Kanariansaaret marraskuussa?</h2>
  <p>Jos illan lämpö ratkaisee, katso Etelä-Teneriffaa. Siellä yön alin on keskimäärin 18,2 °C eli vain pari astetta vähemmän kuin Málagan päivän ylin. Teneriffan eteläisen lentoaseman päivän ylin on 24,8 °C.</p>
  <p class="au-note"><a href="https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=C429I">AEMET · Tenerife Sur</a> ja <a href="https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=6155A">Málaga</a>, lentoasemien keskiarvot 1981–2010. Teneriffan pohjoisrannikon sää voi poiketa etelästä.</p>
  <h3>Kolme tapaa viettää marraskuu mantereella</h3>
  <dl><dt>Viikko ulkona Alicantessa</dt><dd>Valitse mieluiten alkukuu. Kävele aamupäivällä rantakadulla ja jätä pitkät lounaat päivän lämpimimpiin tunteihin. <a href="/artikkelit/alicante-ilman-autoa/">Katso ratikkaretket</a>.</dd>
  <dt>Pidennetty viikonloppu Málagassa</dt><dd>Varaa kirkas päivä Alcazaballe. Jos sataa, vaihda ohjelmaan museo ja lounas keskustassa. <a href="/kohteet/malaga/#paivaohjelma">Suunnittele kävelyreitti</a>.</dd>
  <dt>Talven aloitus Almeríassa</dt><dd>Marraskuun sademäärä on vertailun pienin. Ennen pitkää vuokrasopimusta käy asunnolla myös iltapäivällä, jolloin näet, jäävätkö oleskelutilat varjoon. <a href="/talvehtiminen-espanjassa/">Laske koko talven kulut</a>.</dd></dl></section>`;

export function autumnPage(m,{photos,renderHead,renderImage,renderHeader,renderBreadcrumbs,renderFooter,canonicalOrigin}){
  const [name,tail,description,lead]=info[m],oct=m===10,route=guideUrl(m);
  const photo=photos.get(oct?"torrevieja":"malaga");
  const breadcrumb=[["Etusivu","/"],["Oppaat","/artikkelit/"],[name,route]].map(([name,url])=>({name,url:canonicalOrigin+url}));
  const mapStyles='<link rel="stylesheet" href="/assets/autumn.css"><script type="module" src="/assets/autumn.mjs"></script>';
  return `${renderHead({photo,route,breadcrumb,title:name+" – "+tail,description,mapStyles})}
<body>
  ${renderHeader("/artikkelit/")}
  <main id="sisalto" class="article-shell article-shell-wide decisions au">
    ${renderBreadcrumbs(name,'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
    <div class="month-top"><header class="decision-head">
      <p class="eyebrow">${oct?"Syysloma · Costa Blanca ja Aurinkorannikko":"Kaupunkiloma ja talven alku"}</p><h1>${name}</h1>
      <p class="lede">${lead}</p>
      <nav class="guide-jumps" aria-label="Oppaan sisältö"><a href="#viikkosaa">${oct?"Viikot 42 ja 43":"Ulkoilupäivät"}</a><a href="#saa">Sää ja merivesi</a><a href="#suunnitelma">${oct?"Loma lasten kanssa":"Kanariansaaret vai manner?"}</a><a href="#viikon-hinta">Majoitus</a></nav>
    </header>${renderImage(photo,{eager:true})}</div>
    ${compare(m)}${oct?climate(m)+october:november+climate(m)}${sleep(m)}
    <nav class="season-next" aria-label="Vertaa matka-aikoja"><a href="${guideUrl(oct?9:10)}">${oct?"Syyskuun uimakelit":"Lokakuun lämpötilat"}</a><a href="${oct?guideUrl(11):"/talvehtiminen-espanjassa/#talvivertailu"}">${oct?"Marraskuun ulkoilupäivät":"Talven kohdevertailu"}</a><a href="/artikkelit/milloin-espanjaan/#lampokuu-${oct?10:11}">Kanaria vai manner?</a></nav>
  </main>
  ${renderFooter()}
</body>
</html>`;
}
