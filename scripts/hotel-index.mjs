import {readFileSync,mkdirSync,writeFileSync} from "node:fs";
import {hotelSearch} from "../public/assets/hotel-search.mjs";
import {editorial} from "./editorial.mjs";

const read=p=>readFileSync(new URL(p,import.meta.url),"utf8").replaceAll("\r","");
// INE 46298, Tipo de dato = Dato, retrieved 2027-01-01. Rows are
// [city, municipality code, cents Jan-Nov 2026 then Dec 2025]. A dot becomes null.
// https://www.ine.es/jaxiT3/files/t/es/csv_bdsc/46298.csv
const data=JSON.parse(read("ine-46298.json"));
const base=read("../public/elinkustannukset/index.html");
const photo=read("../public/kohteet/roquetas-de-mar/index.html").match(/<figure class="destination-profile-photo *">[\s\S]*?<\/figure>/)[0].replace('destination-profile-photo','hi-photo');
const slug="espanjan-halvimmat-lomakohteet";
const url="https://espanjaopas.fi/"+slug+"/";
const title="Espanjan halvimmat lomakohteet – 12 kohteen hotellihinnat";
const description="Missä Espanjassa hotelliyö maksaa vähiten? Vertaa 12 lomakohteen hintoja kuukausittain ja laske, muuttavatko lennot ja kenttäkyydit järjestystä.";
const cities=Object.keys(data);
const money=c=>(c/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const months="Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const rank=m=>cities.filter(id=>data[id][2][m]!=null).sort((a,b)=>data[a][2][m]-data[b][2][m]);
const rows=rank(4).map(id=>{
 const [city,,p]=data[id];
 return `<li data-id="${id}" style="--w:${100*p[4]/15959}%"><a href="/kohteet/${id}/">${city}</a><span>${money(p[4])}</span><strong>${money(7*p[4])}</strong></li>`;
}).join("\n");
const cards=cities.map(id=>{
 const hotel=hotelSearch(id,"eo-hinta-"+id);
 return `<div data-hotel="${id}"><a href="${hotel.href.replaceAll("&","&amp;")}" rel="sponsored"><small>Mainoslinkki · Expedia</small>${hotel.label} ↗</a><a href="/budjetti/?kohde=${id}#lomabudjetti">Laske koko loman hinta →</a></div>`;
}).join("\n");
const controls=(i,selected)=>`<fieldset><legend>Kohde ${i}</legend>
<label>Matkakohde<select name="city">${cities.map(id=>`<option value="${id}"${id===selected?' selected':''}>${data[id][0]}</option>`).join("")}</select></label>
<p class="hi-stat"></p>
<label>Oma huonehinta koko ajalta (€)<input name="stay" inputmode="decimal" placeholder="Käytä tilastohintaa"></label>
<label>Lennot ja kenttäkyydit yhteensä (€)<input name="travel" inputmode="decimal" placeholder="Meno ja paluu"></label>
<strong></strong><div class="hi-links"></div></fieldset>`;
const html=editorial(`<!doctype html>
<html lang="fi"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.png">
<meta property="og:type" content="article"><meta property="og:site_name" content="Espanjaopas">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${url}"><meta property="og:image" content="https://espanjaopas.fi/assets/roquetas-castillo-santa-ana-v3.jpg">
<link rel="preload" href="/assets/fonts/source-sans-3.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/hotel-index.css">
<script type="module" src="/assets/hotel-index.mjs"></script>
${base.slice(base.indexOf('<script defer'),base.indexOf('<!-- End Cloudflare')+'<!-- End Cloudflare Web Analytics -->'.length)}
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:["Etusivu","Lomakohteet","Hotellihinnat"].map((name,i)=>({"@type":"ListItem",position:i+1,name,item:["https://espanjaopas.fi/","https://espanjaopas.fi/kohteet/",url][i]}))})}</script>
</head>
${base.slice(base.indexOf('<body>'),base.indexOf('<main')).trimEnd().replace(' aria-current="page"','')}
<main id="sisalto" class="article-shell article-shell-wide hi">
<nav class="breadcrumbs" aria-label="Murupolku"><a href="/">Etusivu</a> / <a href="/kohteet/">Lomakohteet</a> / Hotellihinnat</nav>
<header class="hi-head"><div><p class="eyebrow">Manner-Espanja · 12 kohdetta</p>
<h1>Espanjan halvimmat lomakohteet hotellihintojen mukaan</h1>
<p>Toukokuussa 2026 edullisin oli Roquetas de Mar (59,72 € yöltä). Elokuussa siellä hotelliyö maksoi keskimäärin 183,45 €. Silloin vertailun edullisin oli Murcia (60,53 €).</p>
<a href="#vertailu">Vertaa hotellihintoja ↓</a></div>${photo}</header>
<section id="vertailu"><h2>Missä hotelliyö maksoi vähiten?</h2>
<p>Hinnat ovat hotellien keskimääräisiä majoitustuloja yhdestä käytössä olleesta huoneesta. Ne kertovat aiemmasta hintatasosta. Tarkista omien matkapäiviesi tarjoukset erikseen.</p>
<div class="hi-controls" hidden><label for="hi-month">Vertailukuukausi<select id="hi-month">${months.map((m,i)=>`<option value="${i}"${i===4?' selected':''}>${m} ${i===11?2025:2026}</option>`).join("")}</select></label>
<label for="hi-nights">Öitä<select id="hi-nights">${Array.from({length:28},(_,i)=>`<option${i===6?' selected':''}>${i+1}</option>`).join("")}</select></label></div>
<p id="hi-best" role="status">Toukokuu 2026 · Roquetas de Mar · 418,04 € / 7 yötä</p>
<div class="hi-cols"><span>Kohde</span><span>Yö</span><span id="hi-period">7 yötä</span></div>
<ol id="hi-list">${rows}</ol>
<p id="hi-missing" hidden>Torreviejasta puuttuu tämän kuukauden tieto. Voit silti käyttää omaa tarjoustasi alla.</p>
<a href="#tarjoukset" id="hi-jump" hidden>Vertaa kahta matkaa omilla hinnoilla ↓</a>
<p class="hi-source">Lähde: <a href="#aineisto">INE, hotellien huonehinnat ja laskutapa</a>. Kohteen nimestä pääset matkaoppaaseen.</p></section>
<section id="tarjoukset" hidden><h2>Kumpi matka tulee halvemmaksi?</h2>
<template id="hi-offers">${cards}</template>
<a id="hi-current" href="#vertailu"></a>
<p>Vertaa yhtä huonetta samalle seurueelle. Vaihda tilastohinnat omiin tarjouksiisi ja lisää koko seurueen lennot ja kenttäkyydit molempiin suuntiin. Merkitse 0, jos kuluja ei ole.</p>
<p class="hi-source">Expedian hauissa valitset päivät ja matkustajat itse. Voimme saada varauksesta palkkion.</p>
<form autocomplete="off">${controls(1,'roquetas-de-mar')}${controls(2,'fuengirola')}</form>
<output id="hi-result" aria-live="polite"></output><button type="button" id="hi-reset">Tyhjennä omat hinnat</button>
<p class="hi-source">Kuukauden tai öiden määrän vaihto tyhjentää omat hinnat. Kohteen vaihto tyhjentää vain kyseisen kohteen hinnat.</p></section>
<section><h2>Milloin edullinen hotelli kannattaa?</h2>
<p><strong>Rantaviikko toukokuussa.</strong> Roquetas de Marissa seitsemän yötä maksoi tilastohinnalla 418,04 € ja Fuengirolassa 634,06 €. Jos lennot ja kyydit Roquetasiin maksavat yli 216,02 € enemmän, Fuengirola tulee näillä hinnoilla halvemmaksi.</p>
<p><strong>Kaupunkiloma vai rantahotelli?</strong> Murcia sijaitsee sisämaassa. Jos haluat uida meressä joka päivä, vertaa mieluummin saman rannikon kohteita. Elokuussa 2026 hotelliyö maksoi Fuengirolassa 135,78 € ja Málagassa 163,05 €. <a href="/artikkelit/malaga-vai-fuengirola/">Vertaa Málagaa ja Fuengirolaa</a>.</p>
<p><strong>Kevät vai alkukesä?</strong> Jos haluat kierrellä kaupunkia, katso <a href="/artikkelit/espanja-huhtikuussa/#viikkosaa">miten Málagan huhtikuun alku ja loppu eroavat</a>. Uimarille hyödyllisempi vertailukohta on <a href="/artikkelit/espanja-kesakuussa/#kesakuu-saataulukko">kesäkuun meriveden lämpötila eri rannikoilla</a>.</p>
<p><strong>Matkapäivät joustavat.</strong> Benidormissa huoneen keskihinta laski elokuun 175,18 eurosta syyskuun 132,50 euroon. Seitsemällä yöllä ero oli 298,76 €. <a href="/lomaviikon-saa/">Katso, millainen sää lomaviikolla on yleensä ollut</a>.</p>
<p><strong>Hotelli vai huoneisto?</strong> Jos olet lomailemassa lasten kanssa, yhden huoneen hinta voi johtaa harhaan. Tarkista vuodepaikat ja <a href="/artikkelit/hiihtoloma-espanjassa/#allas">talvilomalla myös altaan lämmitys</a>. Hotellien keskiarvosta ei voi päätellä perhehuoneen hintaa.</p>
<p>Lisää lopuksi <a href="/elinkustannukset/#paivabudjetti">ruoka ja muut päiväkulut</a> sekä retket <a href="/budjetti/#lomabudjetti">lomabudjettiin</a>.</p></section>
<section id="matkakulut"><h2>Syövätkö matkat hotellisäästön?</h2>
<p><strong>Alicanten lentoasemalta.</strong> Huhtikuussa 2026 hotelliyö maksoi Alicantessa keskimäärin 117,38 € ja Benidormissa 91,84 €. Kolmen yön ero oli 76,62 €. Vertaa <a href="/artikkelit/alicanten-lentokentalta-keskustaan/">C6-bussia Alicanten keskustaan</a> ja <a href="/artikkelit/alicanten-lentokentalta-benidormiin/">suoraa bussia Benidormiin</a>. Laske molempiin suuntiin koko seurueen liput ja matka pysäkiltä ovelle.</p>
<p><strong>Málagan lentoasemalta.</strong> Vertaa <a href="/artikkelit/malagan-lentokentalta-keskustaan/">junaa Málagan keskustaan</a> ja <a href="/artikkelit/malagan-lentokentalta-marbellaan/">bussia Marbellaan</a>. Jos harkitset autoa, lisää <a href="/artikkelit/autonvuokraus-espanjassa/#laskuri">vuokraan vakuutukset ja pysäköinti</a>. Älä laske samaan tarjoukseen sekä vuokra-autoa että sillä korvattavia kyytejä.</p>
</section>
<section id="aineisto"><h2>Miten vertailu on tehty?</h2>
<p>Poimimme Espanjan tilastokeskuksen <a href="https://www.ine.es/jaxiT3/Tabla.htm?t=46298">INE:n taulukosta 46298</a> kaksitoista Espanjaoppaan kohdetta joulukuulta 2025 marraskuuhun 2026. Mukana on 139 kuukausihintaa. Puuttuvia havaintoja ei ole arvioitu. Vertailu ei kata kaikkia Espanjan kuntia eikä saaria.</p>
<p><a href="https://www.ine.es/DEFIne/es/concepto.htm?c=4331">ADR</a> kuvaa hotellin saamaa majoitustuloa huoneyöltä. Ateriat ja muut lisäpalvelut eivät kuulu lukuun. Eri kaupungeissa on erilaisia hotelleja, joten keskiarvot eivät kuvaa samanlaista huonetta kaikkialla.</p>
<p>Kerromme kuukauden keskiarvon öiden määrällä. Sama hinta koskee laskelmassa joka yötä myös kuukauden vaihtuessa. Omalla tarjouksella voit korvata tämän arvion. Tilasto voi tarkentua myöhemmin.</p>
</section>
<script type="application/json" id="hi-data">${JSON.stringify(data)}</script>

</main>
${base.slice(base.indexOf('<footer class="site-footer">'))}`);
const dir=new URL("../public/"+slug+"/",import.meta.url);
mkdirSync(dir,{recursive:true});
const file=new URL("index.html",dir);
if(process.argv.includes("--check")){
 if(readFileSync(file,"utf8").replaceAll("\r","")!==html)throw Error("Stale hotel comparison");
}else writeFileSync(file,html);
