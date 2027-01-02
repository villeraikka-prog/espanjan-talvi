import {skiWeather} from "./ski-weather.mjs";
import {finalBill,hasBill} from "./endbill.mjs";
import {marinaPrice} from "./marina-price.mjs";
import {winterChoice} from "./winter-choice.mjs";
import {coastPair,coastChooser} from "./menor-stays.mjs";
import { marchDates } from "./march.mjs";
import { monthActions, guideActions, guideIndex, pairIntro } from "./guide-start.mjs";
import { guidePhoto } from "./guide-photos.mjs";
import { chooser, costs, community } from "./two-towns.mjs";
import {plan} from "./pair-plan.mjs";
import {leiCompare,leiStyle} from "./lei.mjs";
const lei=g=>g.slug==="almeria-vai-almerimar";
const twoTowns = g => g.slug === "fuengirola-vai-torrevieja";
import { week } from "./week-plan.mjs";
import { warmDays, weekPreview, springPath } from "./month-weeks.mjs";
import { wishes, seasonDescriptions } from "./month-wishes.mjs";
import { renderMonthWindow } from "./month-window.mjs";
import { trips } from "../public/assets/trip-data.mjs";
import { pairs, months, guides, pairIds, routeFor, coastFor, localMap } from "./holiday-choices.mjs";

const names = "Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const get = id => trips.find(d=>d.id===id);
const fi = n => String(n).replace(".",",");
const preset = (m,ids) => `/?kuukausi=${m}&amp;kohteet=${ids.join(",")}#comparison-results`;
const temp = n => fi(n) + " °C";
const link = (href,label) => `<a href="${href}">${label}</a>`;
const toGuide = g => link(routeFor(g),g.name);
const pick = (m,options) => `<label for="guide-month">Kuukausi<select id="guide-month">${options.map(n=>`<option value="${n}"${n===m?" selected":""}>${names[n-1]}</option>`).join("")}</select></label>`;
const photoArea = (d,m) => `/kohteet/${d.id}/?kuukausi=${m}#majoitusalueet`;

function mapPreview([id,,,pin,label], maps) {
  // Reuse the precise IGN crop and marker from the published transport guide.
  const source = maps.get(coastFor(id))().html;
  const panel = source.split(`<section id="kartta-${id}"`)[1]?.split("</section>")[0];
  const image = panel?.match(/<img [^>]+>/)?.[0];
  const point = panel?.split(`href="#kartta-${id}-${pin}"`)[0].split('style="').at(-1).match(/^--x:[\d.]+%;--y:[\d.]+%/);
  if (!image || !point || !panel.includes(`href="#kartta-${id}-${pin}"`)) throw new Error("Missing map pin " + pin);
  return `<a class="coast-preview" href="${localMap(id,pin)}"><span>${image}<i style="${point[0]}" aria-hidden="true"></i></span>
    <strong>${label} ↗</strong><small>${get(id).name} · Avaa kartta ja pysäkit</small></a>`;
}
const refs = destinations => `<details class="guide-refs"><summary>Sääasemat, merialueet ja vuokralähteet</summary>
  <p>Espanjan ilmatieteen laitoksen (AEMET) tilastoista näet päivien ylimmät ja öiden alimmat lämpötilat keskimäärin sekä kuukauden sademäärän. Meriveden lämpötilat ovat vuosien 1991–2020 keskiarvoja (NOAA/OISST). Aineiston ruutukoko on 0,25 astetta. Rantavesi voi olla keskiarvoa lämpimämpää tai viileämpää.</p>
  <p>Kuukausivuokrat neliömetriä kohti perustuvat Idealistan syyskuun 2026 vuokrapyyntöihin. Kalustetun talvi- tai loma-asunnon kuukausivuokra voi poiketa arviosta.</p>
  <ul>${destinations.map(d=>`<li>${link(`/kohteet/${d.id}/#${d.id}-sources-title`,d.name)} · ${d.station} (${d.period}) · ${d.water} · ${d.rentArea}</li>`).join("")}</ul></details>`;

function row(d,m) {
  const [day,night,sea,rain] = d.year[m-1];
  return `<tr data-town="${d.id}" role="row"><th scope="row" role="rowheader"><a data-stay href="${photoArea(d,m)}">${d.name}</a></th>${[temp(day),temp(night),temp(sea),rain+" mm",fi(d.rent)+" €"].map((item,i)=>`<td role="cell" data-label="${["Päivä","Yö","Meri","Sade","€/m²/kk"][i]}">${item}</td>`).join("")}</tr>`;
}
// One follow-up to the monthly averages, only where the comparison needs it.
const weatherSteps = {
  "fuengirola-vai-torrevieja": 'Matkustatko lasten kanssa talvella? <a href="/artikkelit/hiihtoloma-espanjassa/">Vertaa hiihtolomaviikkoja ja katso, mitä hotellin altaasta kannattaa kysyä</a>.',
  "almeria-vai-almerimar": 'Jos aiot kävellä paljon, <a href="/artikkelit/espanja-huhtikuussa/">katso, millainen sää Andalusiassa on huhtikuussa</a>.',
  "malaga-vai-alicante": 'Onko viikko jo tiedossa? <a href="/lomaviikon-saa/">Vertaa Málagan ja Alicanten lämpötiloja omille matkapäivillesi</a>.',
  "los-alcazares-vai-san-pedro-del-pinatar": 'Jos haluat uida myös Välimeressä, <a href="/artikkelit/torrevieja-vai-los-alcazares/#alueet">vertaa Los Alcázaresin ja Torreviejan rantoja</a>.',
  "costa-blanca-vai-costa-calida": 'Jos suunnittelet alkukesän rantalomaa, <a href="/artikkelit/espanja-kesakuussa/">vertaa kesäkuun meriveden lämpötiloja</a>.'
};
function climate(ids,month,mode,note,tool="") {
  const destinations = ids.map(get);
  const winter = mode==="winter";
  const initial = winter ? destinations.toSorted((a,b)=>a.rent-b.rent || a.name.localeCompare(b.name,"fi")) : destinations;
  const opt = winter ? [11,12,1,2,3] : names.map((_,i)=>i+1);
  const caption = winter ? "Kohteet vuokratason mukaan" : "Sää ja vuokrataso";
  return `<div class="season-panel" data-season="${mode}">
    ${mode==="month"?"":`<div class="season-tools" hidden>${pick(month,opt)}
      ${winter ? `<label for="guide-order">Järjestä<select id="guide-order"><option value="cost">Edullisin vuokrataso</option><option value="day">Lämpimin päivä</option><option value="night">Leudoin yö</option><option value="rain">Vähiten sadetta</option><option value="sea">Lämpimin meri</option></select></label>
         <label for="guide-region">Alue<select id="guide-region"><option value="">Kaikki alueet</option>${[...new Set(trips.map(t=>t.region))].map(r=>`<option>${r}</option>`).join("")}</select></label>` : ""}
      </div>`}
    ${tool}<p class="season-status" role="status">${names[month-1]} · ${caption} · ${ids.length} kohdetta</p>
    <table class="season-data" role="table"><caption>Sää ja meri keskimäärin · Vuokrataso 9/2026</caption>
    <thead role="rowgroup"><tr role="row"><th scope="col">Kohde</th><th scope="col">Päivä</th><th scope="col">Yö</th><th scope="col">Meri</th><th scope="col">Sade</th><th scope="col">€/m²/kk</th></tr></thead>
    <tbody role="rowgroup">${initial.map(d=>row(d,month)).join("")}</tbody></table>
    ${winter ? '<button hidden class="trip-action" id="guide-more" aria-expanded="false">Näytä kaikki kohteet</button>' : ""}
    <p class="season-note">${note} Vuokraindeksi kuvaa pitkäaikaisia vuokrapyyntöjä. Se ei muutu kuukautta vaihtaessa.</p>
    <div class="season-tools"><a class="trip-action trip-primary" data-compare href="${preset(month,initial.slice(0,4).map(d=>d.id))}">${winter?"Vertaa neljää ensimmäistä":"Avaa tarkempi vertailu"} →</a>
      <a data-sea href="/meriveden-lampotila-espanjassa/#haku-${month}">Valitse uintikohteet</a></div>
    ${refs(destinations)}
    </div>`;
}

function pairContent(g,{photos,renderImage,maps}) {
  const other = pairs.find(p=>p.slug===g.related);
  const rail = g.sides.some(([id])=>["malaga","fuengirola"].includes(id));
  return `<div class="split-places"${g.placeSectionId ? ` id="${g.placeSectionId}"` : ""}>${g.sides.map(([id,heading,body,,,region])=>{
    const d = get(id);
    return `<section class="place-option" id="opas-${id}">${renderImage(photos.get(id),{eager:true})}
      <div class="place-text"><p class="eyebrow">${region||d.name}</p><h2>${heading}</h2><p>${body}</p>${g.slug===coastPair ? '<p><a href="/kohteet/'+id+'/#rantaretki">'+(id==="los-alcazares"?"Laske neljän rannan kävelyaika":"Vertaa Lo Pagánin kahta kävelyreittiä")+'</a></p>' : ""}${id==="san-pedro-del-pinatar" ? '<p><a href="/kohteet/san-pedro-del-pinatar/#mutakylvyt">Katso reitti Lo Pagánin mutakylvyille</a></p>' : ""}
      <div class="option-links" data-save-place="${id}">${link(`/kohteet/${id}/#majoitusalueet`,d.name + (g.placeSectionId ? " · Majoitus ja kävelyreitit" : " · Majoitusalueet"))}</div></div></section>`;
  }).join("")}</div>
  ${g.slug===coastPair?coastChooser:""}${lei(g)?leiCompare+plan(true):""}${g.walkPlanner ? marinaPrice+g.walkPlanner : ""}<section id="vertailu" class="guide-block"><h2>${twoTowns(g)?"Kumpi sopii sinun matkallesi?":"Vertaa säätä ja vuokratasoa"}</h2>
  ${climate(pairIds(g),g.month,"pair",g.note,twoTowns(g)?chooser:"")}
  ${weatherSteps[g.slug] ? `<p class="season-note">${weatherSteps[g.slug]}</p>` : ""}</section>${twoTowns(g)?costs:""}
  ${finalBill(g)}<section class="decision-story" id="arki"><div><p class="eyebrow">Arki perillä</p><h2>${g.question}</h2><p>${g.story}</p>${g.slug === "fuengirola-vai-torrevieja" ? `
  <h3>Kuinka paljon aseman läheisyydestä kannattaa maksaa?</h3>
  <p>Jos Los Bolichesin asunto maksaa 50 €/kk enemmän, ero on kolmessa kuukaudessa 150 €. Jos säästät saman verran lentokenttämatkoissa ja iltakyydeissä, valinnan voi tehdä kävelymatkan perusteella. Kyseessä on laskuesimerkki.</p>
  ${community}
  <p><a href="/kohteet/fuengirola/#aluevalitsin">Mikä Fuengirolan alue sopii sinulle?</a></p>
  <h3>Entä jos haluat tehdä retkiä ilman autoa?</h3>
  <p>Jos aiot käydä usein Málagassa, <a href="/artikkelit/malaga-vai-fuengirola/">vertaa majoittumista C1-junan kummassakin päässä</a>. Costa Blancalla <a href="/artikkelit/benidorm-vai-torrevieja/">Benidormin ja Torreviejan vertailu</a> auttaa valitsemaan rannan ja arvioimaan paikallisliikenteen kuluja.</p>
  <p><a href="/budjetti/?kohde=fuengirola#budget-form">Laske Fuengirolan kulut</a> · <a href="/budjetti/?kohde=torrevieja#budget-form">Laske Torreviejan kulut</a></p>` : ""}
  <p>${link("/artikkelit/"+g.route[0],g.route[1])}${rail?' · <a href="/artikkelit/aurinkorannikko-ilman-autoa/#c1">C1-junan asemat</a>':""}</p></div>
  <aside><h3>Ennen varausta</h3><p>${g.tip}</p><a href="/vuokraus/#vertailu">Vertaa kahta tarjousta →</a></aside></section>
  <section id="kartat" class="guide-block"><h2>Katso sijainnit kartalta</h2>
  <p>Avaa kartta valitsemalla paikka. Karttojen mittakaavat voivat poiketa toisistaan.</p>
  <div class="split-places">${g.sides.map(side=>mapPreview(side,maps)).join("")}</div>
  <p class="season-note">Karttapohjat <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rajaus ja kohdemerkit Espanjaopas.</p></section>
  <nav class="season-next" aria-label="Lisää vertailuja">${toGuide(other)}<a href="/artikkelit/#kohdevertailut">Kaikki kohdevertailut</a><a href="/talvehtiminen-espanjassa/#talvivertailu">Talven 24 kohdetta</a><a href="/minne-espanjaan/">Kokeile kohdevalitsinta →</a></nav>`;
}

function monthContent(g) {
  const next = g.next === 5 ? link("/artikkelit/espanja-toukokuussa/","Espanja toukokuussa") : toGuide(months[g.next-1]);
  return `<section class="guide-block" id="saa"><h2>${g.question}</h2><p>${g.answer}</p>
    ${climate(g.ids,g.month,"month","Luvut kuvaavat pitkän ajan keskiarvoja. Oman matkan sää voi poiketa niistä.")}</section>
    ${g.month<=3?winterChoice(g.month)+"\n    ":""}${[2,3].includes(g.month)?'<p><a href="/artikkelit/hiihtoloma-espanjassa/">Hiihtoloma Espanjassa 2027 lasten kanssa</a> · Tarkista lomaviikko, vertaile kolmea kohdetta ja kysy hotellilta altaan lämmityksestä espanjaksi.</p>':""}${g.month>=3 ? renderMonthWindow(g.month)+week(g.month) : week(g.month)+renderMonthWindow(g.month)}
    <section class="guide-block" id="matkavinkit"><h2>Kolme tapaa viettää loma</h2>
    <div class="month-ideas">${g.plans.map(([title,copy,url,label,route,routeLabel])=>`<article><h3>${title}</h3><p>${copy}</p>${link(url,label)}${route ? `<p>${link(route,routeLabel)}</p>` : ""}</article>`).join("")}</div></section>
${g.month===4 ? `    <section class="guide-block april-dates" id="paasiainen">
      <p class="eyebrow">Sevilla keväällä 2027</p>
      <h2>Osuuko pääsiäinen huhtikuulle?</h2>
      <p><a href="/artikkelit/paasiainen-espanjassa/">Pääsiäinen Espanjassa 2027</a> osuu maaliskuulle. Pääsiäissunnuntai on 28.3. <a href="/artikkelit/espanja-maaliskuussa/#maaliskuun-lampotilat">Katso, kuinka lämmintä maaliskuun lopussa on ollut</a>. Jos haluat nähdä Sevillan pääsiäiskulkueet, ajoita matka <a href="https://visitasevilla.es/la-semana-santa-de-sevilla/">Semana Santan ajalle 21.–28.3.2027</a>.</p>
      <p>Huhtikuun iso juhla Sevillassa on <a href="https://visitasevilla.es/fiestas-de-sevilla/">Feria de Abril 13.–18.4.2027</a>. Jos suunnittelet rauhallista kaupunkilomaa, vertaa majoituksen hintoja ja saatavuutta myös juhlaa edeltävälle tai seuraavalle viikolle.</p>
    </section>
` : ""}    <section class="decision-story" id="uinti"><div><h2>Voiko meressä uida?</h2><p>${g.swim}</p>
    ${link(`/meriveden-lampotila-espanjassa/#haku-${g.month}`,g.month>=3?"Vertaa meriveden lämpöä eri rannoilla":"Vertaa 24 kohteen merivettä")}${g.month===4?link("/meriveden-lampotila-espanjassa/#rantakausi","Milloin rantakausi alkaa?"):""}</div>
    <aside><h3>Entä jos loma siirtyy?</h3><p>${g.nextText}</p>${next}</aside></section>
    <nav class="season-next" aria-label="Suunnittele matkaa">${months.filter(m=>m!==g && m.month!==g.next).map(toGuide).join("")}<a href="/artikkelit/milloin-espanjaan/#saakalenteri?kohde=kaikki&amp;kk=${g.month}">Vertaa koko vuotta omilla säätoiveilla</a><a href="/artikkelit/milloin-espanjaan/#lampokuu-${g.month}">Vertaa Kanariansaaria ja Manner-Espanjaa</a>
    ${g.month === 4 ? link("/artikkelit/espanja-syyskuussa/","Entä uintiloma syyskuussa?") : link(`/talvehtiminen-espanjassa/?kuukausi=${g.month}#talvivertailu`,"Vertaa 24 talvikohdetta")}</nav>`;
}

export function decisionPages(env) {
  const {photos,renderImage,renderHead,renderHeader,renderBreadcrumbs,renderFooter,canonicalOrigin} = env;
  return guides.map(g=>{
    const route = routeFor(g);
    const photo = guidePhoto(route, photos.get(g.ids?.[0] ?? g.sides[0][0]));
    const breadcrumb = [["Etusivu","/"],["Oppaat","/artikkelit/"],[g.name,route]].map(([name,url])=>({name,url:canonicalOrigin+url}));
    const head = renderHead({photo,title:g.title+" | Espanjaopas",description:g.sides?g.summary:seasonDescriptions[g.month],route,breadcrumb,mapStyles:(hasBill(g.slug)?'<link rel="stylesheet" href="/assets/endbill.css"><script type="module" src="/assets/endbill.mjs"></script>':"")+(g.walkPlanner?'<link rel="stylesheet" href="/assets/marina-price.css"><script type="module" src="/assets/marina-price.mjs"></script>':g.slug===coastPair?'<link rel="stylesheet" href="/assets/menor-stays.css">':lei(g)?'<link rel="stylesheet" href="/assets/pair-plan.css">'+leiStyle+'<script type="module" src="/assets/lei.mjs"></script>':twoTowns(g)?'<link rel="stylesheet" href="/assets/pair-plan.css"><link rel="stylesheet" href="/assets/two-towns.css">':!g.sides ? '<link rel="stylesheet" href="/assets/month-wishes.css">'+(g.month<=2?'<link rel="stylesheet" href="/assets/winter-week.css"><script type="module" src="/assets/winter-week.mjs"></script>':"")+(g.month===2?'<link rel="stylesheet" href="/assets/ski-weather.css">':"")+(g.month===3?'<link rel="stylesheet" href="/assets/march.css">':"")+(g.month>=3?'<link rel="stylesheet" href="/assets/spring.css">':"") : "")});
    const places = g.sides?.map(([id,,,,,region])=>[id,region || get(id).name]);
    const tools = g.slug===coastPair?[["aluevalitsin","Valitse majoitusalue"]]:lei(g) ? [["lomavalinta","Valitse kohde"],["matkahinta","Laske hinta"]]
      : g.walkPlanner ? [["majoitushinta","Vertaa majoituksia"],["kenttamatkat","Kenttämatkat"],["rantamatka","Laske kävelymatka"]]
      : twoTowns(g) ? [["kulut","Laske matkakulut"]] : [];
    if(hasBill(g.slug))tools.push(["loppuhinta","Vertaa tarjouksia"]);
    const pairActions = [...tools,["vertailu",twoTowns(g)?"Kumpi sopii minulle?":"Sää ja vuokrat"],...(!tools.length ? [["arki","Arki perillä"]] : []),["kartat","Kartat"]];
    const sections = g.sides
      ? [...places.map(([id,name])=>["opas-"+id,name]),...tools,["vertailu","Sää ja vuokrat"],["arki","Arki perillä"],["kartat","Kartat"]]
      : [["kohdetoive","Valitse kohde"],["saa","Sää ja merivesi"],...(g.month>=3?[["matka-aika","Maalis–kesäkuu"],["lammitetty-allas","Lämmitetty allas"]]:[]),["lomaviikko","Viikon ohjelma"],["viikon-hinta","Viikon hinta"],...(g.month<3?[["matka-aika","Vertaa kuukausia"]]:[]),["matkavinkit","Matkavinkit"],g.month===4?["paasiainen","Pääsiäinen 2027"]:["uinti","Uiminen"]];
    if(!g.sides && g.month<=3)sections.splice(1,0,["talvilomavertailu","Talviloman hinta"]);
    if(!g.sides && g.month===3)sections.splice(1,0,["maaliskuun-lampotilat","Maaliskuun alku vai loppu?"],["maaliskuun-hinta","Alicante vai Málaga?"]);
    if(lei(g)||twoTowns(g))sections.splice(sections.findIndex(([key])=>key==="arki"),0,["matkasuunnitelma","Majoitus ja matka perille"]);
    const heading = `<header class="${g.sides?"decision-head pair-head":"page-heading"}"><p class="eyebrow">${g.topic||"Matka-aika"} · Manner-Espanja</p><h1>${g.name}</h1>
      ${g.sides ? pairIntro(g.slug,places)+guideActions(pairActions.slice(0,3)) : `<p class="lede">${g.lead}</p>${monthActions(g.month)}`}</header>`;
    return [g.slug,`${!g.sides&&g.month<=3?head.replace("</head>",'<link rel="stylesheet" href="/assets/winter-choice.css"><script type="module" src="/assets/winter-choice.mjs"></script></head>'):head}
<body>
  ${renderHeader("/artikkelit/")}
  <main id="sisalto" class="article-shell article-shell-wide decisions">
    ${renderBreadcrumbs(g.name,'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
    ${g.sides ? heading+guideIndex(sections)+pairContent(g,env) : `<div class="guide-start">${heading}${renderImage(photo,{eager:true})}</div>${guideIndex(sections)}<p class="rail-next">${g.month===2?'<a href="#hiihtoviikot">Hiihtolomaviikkojen 8–10 sää</a> · ':""}${g.month<=3?'<a href="#talvilomavertailu">Vertaa kuuden kohteen talvilomaa</a> · ':""}<a href="#viikkosaa">${g.month<=6?"Kuun alku, puoliväli vai loppu?":"Kuun alku vai loppu?"} Vertaa viikkoja</a></p>${warmDays(g.month)}${wishes(g.month)}${g.month===2?skiWeather():""}${weekPreview(g.month)}${g.month===3?marchDates():""}${monthContent(g)}`}
  </main>
  ${renderFooter()}${g.sides?'<script type="module" src="/assets/season.mjs"></script>':""}${twoTowns(g)?'<script type="module" src="/assets/two-towns.mjs"></script>':""}
</body>
</html>
`.replace(/[ \t]+$/gm,"")];
  });
}

export function directoryChoices() {
  const section = (id,title,items) => `<section id="${id}"><h2>${title}</h2><ul class="guide-directory-grid" role="list">
    <li><a href="/artikkelit/torrevieja-vai-los-alcazares/">Torrevieja vai Los Alcázares?</a><p>Vertaa Välimeren ja Mar Menorin rantoja. Laske majoituksen hinta ja kävelyaika rannalle.</p></li>
    <li><a href="/artikkelit/fuengirola-vai-benidorm/">Fuengirola vai Benidorm?</a><p>Vertaa talvisäätä ja laske, kannattaako hotellin puolihoito.</p></li>
    <li><a href="/artikkelit/benidorm-vai-torrevieja/">Benidorm vai Torrevieja?</a><p>Vertaa rantoja ja laske majoituksen ja kenttäkyytien yhteishinta.</p></li>
    <li><a href="/artikkelit/malaga-vai-fuengirola/">Málaga vai Fuengirola?</a><p>Valitse retkipäivät ja vertaa viikon junamatkoihin kuluvaa aikaa.</p></li>
    ${items.map(g=>`<li>${toGuide(g)}<p>${g.teaser}</p></li>`).join("")}
  </ul></section>`;
  return `<nav class="guide-jumps" aria-label="Opasaiheet"><a href="#kohdevertailut">Kohdevertailut</a><a href="#talvikuukaudet">Kuukaudet</a><a href="#matkan-suunnittelu">Matka ja reitit</a><a href="#lentokentat">Lentokentät</a><a href="#costa-blanca-oppaat">Costa Blanca</a><a href="#lisaa-oppaita">Pidempi matka</a></nav>
  <section id="talvikuukaudet"><h2>Espanja kuukausittain</h2>
    <div class="guide-year">${"Tammi Helmi Maalis Huhti Touko Kesä Heinä Elo Syys Loka Marras Joulu".split(" ").map((start,i)=>{
      const month=i+1;
      const name=start+"kuu";
      const guide=months.find(m=>m.month===month)?.slug || ({5:"espanja-toukokuussa",6:"espanja-kesakuussa",9:"espanja-syyskuussa",10:"espanja-lokakuussa",11:"espanja-marraskuussa"})[month];
      const href=guide?"/artikkelit/"+guide+"/":"/artikkelit/milloin-espanjaan/#saakalenteri?kk="+month+"";
      return `<a href="${href}"><strong>${name}</strong><span>${guide?"Opas":"Säävertailu"}</span></a>`;
    }).join("")}</div>
    <p><a href="/artikkelit/hiihtoloma-espanjassa/">Hiihtoloma Espanjassa 2027 lasten kanssa</a> · Vertaa viikkojen 8–10 ajankohtia ja laske perheen matkabudjetti.</p>
    ${springPath()}
  </section>
  ${section("kohdevertailut","Kumpi kohde sopii sinulle?",pairs)}`;
}

const marMenorOptions = [
  ["cartagena", "Cartagena", "Sopii kaupunkipäiviin, satamaan ja nähtävyyksille. Cala Cortinaan kannattaa suunnitella erillinen rantaretki."],
  ["los-alcazares", "Los Alcázares", "Sopii pitkille kävelyille Mar Menorin rantapromenadilla. Valitse keskusta tai Los Narejos sen mukaan, missä asioit päivittäin."],
  ["san-pedro-del-pinatar", "San Pedro del Pinatar", "Sopii Lo Pagánin rannan ja Salinasin luontoreittien yhdistämiseen. Keskusta ja rantakorttelit ovat erillään, joten majapaikan sijainti ratkaisee."],
  ["la-manga-del-mar-menor", "La Manga del Mar Menor", "Sopii, jos haluat valita Mar Menorin ja Välimeren rannoista. Pitkällä niemellä tarkka osoite vaikuttaa etäisyyksiin ja bussin käyttöön."],
];

function marMenorChoiceContent() {
  return `<section class="guide-block mar-menor-choices" id="mar-menor" aria-labelledby="mar-menor-heading">
    <p class="eyebrow">Costa Cálida · talviarki</p>
    <h3 id="mar-menor-heading">Mikä Mar Menorin kohde sopii talveksi?</h3>
    <p>Cartagena, Los Alcázares, San Pedro del Pinatar ja La Manga ovat lähellä toisiaan, mutta arki ja rantayhteydet eroavat. Valitse tukikohta sen mukaan, mihin haluat päästä kävellen ja kuinka usein aiot liikkua bussilla.</p>
    <div class="comparison-grid mar-menor-choice-grid">
      ${marMenorOptions.map(([id, name, copy]) => `<article class="comparison-column"><h4><a href="/kohteet/${id}/">${name}</a></h4><p>${copy}</p></article>`).join("")}
    </div>
    <p class="season-note">Vertaa majoitusalueita ja katso, miten niillä pääsee liikkumaan talvella. Tarkista matkapäivän reitit ja vuorot liikennöitsijältä.</p>
    <p class="mar-menor-links"><a href="/kohteet/la-manga-del-mar-menor/#uimavesi">Tarkista La Mangan uimavesi rannoittain</a><a href="/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/">Los Alcázares vai San Pedro del Pinatar?</a><a href="/artikkelit/costa-blanca-vai-costa-calida/">Costa Blanca vai Costa Cálida?</a></p>
  </section>`;
}

export function winterContent() {
  return `<section class="guide-block winter-guide" id="talvivertailu">
    <p class="eyebrow">Marras–maaliskuu · 24 kohdetta</p>
    <h2>Missä Espanjassa on lämpimintä talvella?</h2>
    <p>Joulukuussa päivän ylin lämpötila on keskimäärin korkein Almerían lentoasemalla (17,9 °C). Tammikuussa kärjessä on Alicante (17 °C). Leudoimmat tammikuun yöt ovat Cádizissa, missä yön alin on keskimäärin 9,4 °C. Vertailu kattaa kahdeksan sääasemaa Manner-Espanjassa.</p>
    <nav class="guide-jumps" aria-label="Kuukausioppaat">${months.map(toGuide).join("")}</nav>
    <h3>Missä Espanjassa on edullisinta talvehtia?</h3>
    <p>Vertailun alin vuokraindeksi on Águilasissa (8,3 €/m²/kk). Seuraavana on Roquetas de Mar (9,2 €/m²/kk). Pyydä talviasunnosta erillinen tarjous. Lämmitys, siivous ja päivittäiset matkat voivat muuttaa järjestystä.</p>
    ${climate(trips.map(t=>t.id),1,"winter","Monella kohteella on sama sääasema. Murcian asema on sisämaassa. Mar Menorin luvut kuvaavat Välimeren puolta. Huelvan ja Murcian kohdalla meriluku on lähirannikolta.")}
    <details class="shoulder"><summary>Marraskuu vai joulukuu?</summary><p>Alicantessa päivän ylin laskee marraskuun 20,5 asteesta joulukuun 17,7 asteeseen. Myös meri viilenee 18,9 asteesta 16,3 asteeseen. Málagan lentoasemalla kumpanakin kuukautena sataa keskimäärin 100 mm.</p>
    <p>Jos pidät pitkistä ulkoilupäivistä, katso ensin <a href="/artikkelit/espanja-marraskuussa/#viikkosaa">marraskuun alku- ja loppukuun kävelysäät</a>. Joulukuun majoitusta valitessa kannattaa kysyä erikseen olohuoneen ja makuuhuoneen lämmityksestä. <a href="/kohteet/alicante/?kuukausi=11&amp;vertaa=12#kuukausivertailu">Vertaa kuukausia Alicantessa</a>.</p></details>
    ${marMenorChoiceContent()}
    <div class="season-next"><a href="/artikkelit/fuengirola-vai-torrevieja/">Fuengirola vai Torrevieja?</a><a href="/artikkelit/costa-blanca-vai-costa-calida/">Costa Blanca vai Costa Cálida?</a><a href="#budjetti">Kuukauden kulut</a></div>
  </section>`;
}
