import {readFileSync} from "node:fs";
import {hotelSearch} from "../public/assets/hotel-search.mjs";
import {autumnSlots,guides,guideUrl} from "../public/assets/month-weeks.mjs";
import {towns,score,stamp} from "../public/assets/week-math.mjs";
const flights={
  "malaga": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_agp&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "alicante": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_alc&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F",
  "valencia": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_vlc&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fvalencia-spain%2F"
};
const obs=JSON.parse(readFileSync(new URL("../public/assets/week-observations.json",import.meta.url)));
const months="Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const options=(a,b,value,suffix="")=>Array.from({length:b-a+1},(_,i)=>`<option value="${a+i}"${a+i===value?" selected":""}>${a+i}${suffix}</option>`).join("");
const entries=Object.entries(towns);
const ad=(url,label)=>`<a href="${url.replaceAll("&","&amp;")}" target="_blank" rel="sponsored">Mainoslinkki · ${label} ↗</a>`;
const sample=(id,day)=>{
  const s=score(obs[id],stamp(5,day),{length:7,need:4,low:25,high:60,rain:false});
  return `<td><b>${Math.round(s.ratio*100)} %</b> <small>${s.hits}/${s.count} vuotta</small></td>`;
};
export function weekPage({photo,renderImage,renderHead,renderHeader,renderBreadcrumbs,renderFooter,canonicalOrigin}){
 const route="/lomaviikon-saa/";
 const title="Espanjan sää lomaviikollasi – vertaa neljää kaupunkia | Espanjaopas";
 const description="Valitse matkapäivät ja vertaa lämpöä ja sadetta Alicantessa, Málagassa, Murciassa ja Valenciassa. Katso 25 vuoden havainnoista, kannattaako lähtöä siirtää.";
 const breadcrumb=[["Etusivu","/"],["Oppaat","/artikkelit/"],["Lomaviikon sää",route]].map(([name,url])=>({name,url:canonicalOrigin+url}));
 const mapStyles='<link rel="stylesheet" href="/assets/week-weather.css"><script type="module" src="/assets/week-weather.mjs"></script>';
 return `${renderHead({photo,route,title,description,breadcrumb,mapStyles})}
<body>
${renderHeader("/lomaviikon-saa/")}
<main id="sisalto" class="article-shell article-shell-wide wk">
${renderBreadcrumbs("Lomaviikon sää",'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
<div class="editorial-hero page-hero"><header class="page-heading">
<p class="eyebrow">Manner-Espanja · 2002–2026</p>
<h1>Millainen sää lomaviikolla on ollut?</h1>
<p class="lede">Kuinka usein Alicantessa on vähintään neljänä päivänä viikossa 25 astetta tai enemmän? Toukokuun ensimmäisellä viikolla näin kävi 4 vuonna 25:stä ja viimeisellä viikolla 18 vuonna 24:stä.</p>
<a href="#lomasaavertailu">Vertaa omia matkapäiviä ↓</a></header>${renderImage(photo,{eager:true})}</div>
<section id="lomasaavertailu">
${months.flatMap((_,i)=>(guides[i+1]?["","-alku","-loppu",...(autumnSlots[i+1]??[]).map(k=>"-"+k)]:[""]).map(suffix=>`<span class="wk-anchor" id="kuu-${i+1}${suffix}" aria-hidden="true"></span>`)).join("")}
<h2>Missä lämpöä riittää?</h2>
<p>Valitse matkan alku ja kesto. Vertailu kertoo, kuinka usein sää on vastannut toiveitasi samoina päivinä aiempina vuosina. Se ei ole sääennuste.</p>
<p id="wk-loading">Vertailu tarvitsee JavaScriptin ja säähavainnot. <a href="#toukokuu">Katso myös toukokuun esimerkki.</a></p>
<div id="wk-tool" hidden>
<div class="wk-presets"><button type="button" id="wk-first">Kuun alku</button><button type="button" id="wk-last">Kuun loppu</button><a href="#wk-results">Näytä tulokset ↓</a></div>
<div class="wk-grid">
<div class="wk-form">
<div class="wk-fields">
<label for="wk-month">Kuukausi<select id="wk-month">${months.map((m,i)=>`<option value="${i+1}"${i===4?" selected":""}>${m}</option>`).join("")}</select></label>
<label for="wk-day">Alkupäivä<select id="wk-day">${options(1,31,25)}</select></label>
<label for="wk-length">Matkan kesto<select id="wk-length">${options(2,21,7," pv")}</select></label>
<label for="wk-need">Sopivia päiviä vähintään<select id="wk-need">${options(1,7,4," pv")}</select></label>
<label for="wk-low">Päivän ylin vähintään<select id="wk-low">${options(10,35,25," °C")}</select></label>
<label for="wk-high">Enintään<select id="wk-high"><option value="60">Ei rajaa</option>${options(15,40,0," °C")}</select></label>
</div>
<label for="wk-rain" class="wk-check"><input id="wk-rain" type="checkbox"> Sadetta alle 1 mm samana päivänä</label>
<fieldset id="wk-cities"><legend>Vertailukohteet</legend>${entries.map(([id,name])=>`<label class="wk-check"><input type="checkbox" checked value="${id}">${name}</label>`).join("")}</fieldset>
</div>
<p id="wk-error" role="alert"></p>
<div id="wk-results">
<p class="eyebrow">Valittu ajankohta</p><h3 id="wk-title" tabindex="-1"></h3>
<p id="wk-guide" hidden></p><p id="wk-goal"></p><ol id="wk-bars"></ol><p id="wk-status" role="status"></p>
<a href="#wk-travel">Katso lennot ja majoitukset ↓</a> · <a href="#viikot">Vertaa muita lähtöpäiviä ↓</a> · <a href="#menetelma">Mistä luvut tulevat?</a>
</div></div>
<section id="viikot"><h2>Joustaako lähtöpäiväsi?</h2>
<p>Näet enintään kolme eri jaksoa. Ne eivät mene päällekkäin. Valitse jakso, niin näet sen kaikissa valitsemissasi kohteissa.</p>
<div class="wk-fields"><label for="wk-place">Kohde<select id="wk-place">${entries.map(([id,name])=>`<option value="${id}">${name}</option>`).join("")}</select></label>
<label for="wk-range">Haku lähtöpäivän ympäriltä<select id="wk-range"><option value="7">± 7 päivää</option><option value="14" selected>± 14 päivää</option><option value="30">± 30 päivää</option></select></label></div>
<div id="wk-best" aria-live="polite"></div></section>
</div></section>
<section id="toukokuu"><h2>Toukokuun alku vai loppu Espanjassa?</h2>
<p>Kuinka usein viikon aikana oli vähintään neljä päivää, joina lämpötila nousi 25 asteeseen tai sen yli? Taulukon luvut eivät muutu yllä olevien valintojen mukana.</p>
<table><thead><tr><th scope="col">Kohde</th><th scope="col">1.–7.5.</th><th scope="col">25.–31.5.</th></tr></thead><tbody>${entries.map(([id,name])=>`<tr><th scope="row">${name}</th>${sample(id,1)}${sample(id,25)}</tr>`).join("")}</tbody></table>
<p>Murcia on sisämaassa. Jos haet rantalomaa, katso myös <a href="/meriveden-lampotila-espanjassa/">meriveden lämpötilat</a> ja <a href="/artikkelit/espanja-kesakuussa/">kesäkuun uimakelit</a>.</p></section>
<section id="wk-travel"><h2>Suunnittele matka</h2><p id="wk-dates" hidden></p><p>Hae hinnat samoille päiville ja koko seurueelle. Valintasi eivät siirry varauspalveluihin. Mainoslinkit avautuvat uuteen välilehteen. Voimme saada varauksesta palkkion.</p>
<div class="wk-trips">${entries.map(([id,name])=>{
 const h=hotelSearch(id,"eo-week-"+id);
 return `<article id="viikko-${id}"><h3>${name}</h3>
 <a href="/kohteet/${id}/">Tutustu kohteeseen</a>
 <a href="/budjetti/?kohde=${id}#lomabudjetti">Laske matkan hinta</a>
 <a href="/espanja-ilman-autoa/?kohde=${id}#autottomuustesti">Pärjäänkö ilman autoa?</a>
 ${flights[id]?ad(flights[id],"Kiwi.com · Helsinki–"+name):'<a href="/kohteet/murcia/#rannikolta">Bussilla rannikolta Murciaan</a>'}
 ${ad(h.href,"Expedia · "+h.label)}</article>`;
}).join("")}</div></section>
<section id="menetelma"><h2>Näin luet tulosta</h2>
<p>Esimerkiksi 75 % tarkoittaa, että ehto täyttyi 18 vuonna 24:stä. Päivän ylin on vuorokauden korkein mitattu lämpötila. Se ei kerro, kuinka monta tuntia oli lämmintä. Alle millimetrin sade voi tarkoittaa myös lyhyttä sadekuuroa.</p>
<p>Jakso alkaa samana kalenteripäivänä vuosina 2002–2026 ja kestää valitun määrän peräkkäisiä päiviä. Karkauspäivä voi osua jakson sisään. Vuodenvaihteessa vertailu jatkuu tammikuulle. Jos yksikin tarvittava havainto puuttuu tai ei läpäise laatutarkistusta, kyseinen vuosi jää pois. Alle 15 vuoden aineistosta emme näytä prosenttia.</p>
<p>Joustavassa haussa valitsemme ensin jakson, jolla toive toteutui useimmin. Tasatilanteessa ratkaisee sopivien päivien keskiarvo ja sitten lähtöpäivän läheisyys. Seuraava jakso ei saa osua jo valituille päiville. Pienet erot voivat johtua sattumasta.</p>
<p>Aineisto on käsitelty 29.12.2026. Asemien viimeisimmät havaintopäivät vaihtelevat. Málagan havainnot ovat lentoasemalta. Rannikolla sää voi poiketa kaupungin tai lentoaseman säästä.</p>
<p><a href="https://www.ncei.noaa.gov/products/land-based-station/global-historical-climatology-network-daily">NOAA NCEI · GHCN-Daily</a> · <a href="https://www.ncei.noaa.gov/pub/data/ghcn/daily/readme.txt">Aineiston kuvaus</a></p>
<p>${entries.map(([id,name])=>`<a href="https://www.ncei.noaa.gov/pub/data/ghcn/daily/all/${obs[id].id}.dly">${name} (${obs[id].id})</a>`).join(" · ")}</p>
<nav class="wk-presets" aria-label="Kuukausioppaat">${Object.keys(guides).map(m=>`<a href="${guideUrl(m)}#viikkosaa">${guides[m][0]}</a>`).join("")}</nav>
<p>Vertaa myös <a href="/artikkelit/milloin-espanjaan/">koko vuoden säätä</a>, <a href="/artikkelit/hiihtoloma-espanjassa/">hiihtolomaviikkoja</a>, <a href="/artikkelit/espanja-huhtikuussa/">huhtikuun lämpötiloja</a> ja <a href="/artikkelit/espanja-toukokuussa/">toukokuun rantakohteita</a>.</p></section>
</main>${renderFooter()}</body></html>`;
}
