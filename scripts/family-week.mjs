import { guidePhoto } from "./guide-photos.mjs";
import { trips } from "../public/assets/trip-data.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";
import { staySearch } from "../public/assets/stay-search.mjs";

const links={
  "2": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_ski_2&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fbioparc-fuengirola-tickets-l146001%2F",
  "alicante_kiwitaxi": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_ski_alicante_kiwitaxi&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-alicante",
  "fuengirola_kiwitaxi": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_ski_fuengirola_kiwitaxi&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-fuengirola",
  "1": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_ski_1&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F",
  "0": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_ski_0&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "malaga_paiva_pompidou": "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=eo_ski_malaga_paiva_pompidou&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fmalaga-attractions-c32%2Ftickets-for-centre-pompidou-malaga-p974652%2F"
};
const ad=(href,brand,name)=>`<a href="${href.replaceAll("&","&amp;")}" rel="sponsored" target="_blank" referrerpolicy="no-referrer"><small>Mainoslinkki · ${brand}</small>${name} ↗</a>`;
const weeks=[
  ["22.–26.2.","Helsinki, Espoo, Vantaa, Turku ja Pori","20.–28.2.","22 al 26 de febrero"],
  ["1.–5.3.","Tampere, Jyväskylä, Lahti ja Vaasa","27.2.–7.3.","1 al 5 de marzo"],
  ["8.–12.3.","Oulu, Kuopio, Joensuu ja Rovaniemi","6.–14.3.","8 al 12 de marzo"]
];
const towns=[
  ["fuengirola","Hiekkaleikkejä ja lyhyitä päiviä","Los Boliches","Etsi asunto aseman ja rannan välistä. Käykää aamupäivällä hiekalla ja palatkaa lounaaksi kotiin. Jos eläinpuisto on viikon tärkein retki, myös Fuengirolan keskustan aseman ympäristö on kätevä.",
   "C1-juna Málagan kentältä pysähtyy Los Bolichesissa ennen Fuengirolan pääteasemaa. Tarkista, kumpi on lähempänä ovea.","malagan-lentokentalta-fuengirolaan",
   "Säästä Bioparc kuivaan päivään. Pitkän sateen ajaksi vaihtoehtona on junaretki Málagaan. Junalta on vielä kävelyä satamaan, joten pidä sadevaatteet mukana."],
  ["malaga","Museoita ja kävelyjä satamassa","Centro Alameda tai Soho","Aseman lähellä säästyt pitkältä kävelyltä matkalaukkujen kanssa. Sohosta pääset kävellen satamaan ja vanhaankaupunkiin. Jos lapset menevät aikaisin nukkumaan, pyydä huonetta sisäpihan puolelta.",
   "Valitse C1-juna keskustan suuntaan. Jos hotelli on María Zambranon vieressä, jää pois jo ennen Centro Alamedaa.","malagan-lentokentalta-keskustaan",
   "Etsikää sataman värikäs lasikuutio ja käykää sen alla Centre Pompidoussa. Museo on yleensä kiinni tiistaisin. Alle 18-vuotiaat pääsevät maksutta."],
  ["alicante","Ranta ja vanhakaupunki samalla kävelyllä","Postiguet ja Puerta del Mar","Rantakadun päästä pääsee sekä hiekalle että keskustaan. Jos liikut rattaiden kanssa, tarkista kartalta kulku kadulta ulko-ovelle. Ylempänä Santa Cruzin kujilla on portaita.",
   "C6-bussi kulkee Alicanten kentältä keskustaan. Tarkista pysäkki erikseen molempiin suuntiin. Paluubussi ei välttämättä lähde tulopysäkin vastapäätä.","alicanten-lentokentalta-keskustaan",
   "Vaihda linnakäynti MACA- tai MUBAG-taidemuseoon. Molempiin on vapaa pääsy. Aloita yhdestä, jotta ehditte syödä ja levätä välissä."]
];
function cityCard([id,theme,area,stay,ride,slug,rain]) {
  const d=trips.find(t=>t.id===id);
  const hotel=hotelSearch(id,"eo-ski-"+id);
  const home=staySearch(id,"ski-"+id);
  const taxi=links[id+"_kiwitaxi"];
  return `<article id="perhe-${id}">
    <h3>${d.name}</h3><strong>${theme}</strong>
    <p><a href="/kohteet/${id}/#majoitusalueet">${area}</a> · ${stay}</p>
    <dl class="ski-climate">${[2,3].map(m=>{
      const [day,night,sea]=d.year[m-1].map(n=>n.toFixed(1).replace(".",","));
      return `<div data-month="${m}"><dt>${m===2?"Helmikuu":"Maaliskuu"}</dt><dd>Päivä ${day} °C · Yö ${night} °C<br>Meri ${sea} °C</dd></div>`;
    }).join("")}</dl>
    <h4>Lentokentältä ovelle</h4><p>${ride} <a href="/artikkelit/${slug}/">Pysäkit ja liput</a></p>
    <h4>Jos sataa</h4><p>${rain}</p>
    <a href="/kohteet/${id}/#paivaohjelma">Valitse päivän kävelyreitti →</a>
    <details><summary>Hae majoitusta${taxi?" ja kyytiä":""}</summary>
    <div class="ski-ads">${ad(hotel.href,"Expedia",hotel.label)}${ad(home.href,"Interhome",home.label)}${taxi?ad(taxi,"Kiwitaxi",id==="alicante"?"Alicanten kentältä keskustaan":"Málagan kentältä Fuengirolaan"):""}</div></details>
  </article>`;
}

export const skiSlug="hiihtoloma-espanjassa";
export const skiName="Hiihtoloma Espanjassa 2027";
export const skiRoute="/artikkelit/"+skiSlug+"/";
export function skiPage({renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin}) {
  const photo=guidePhoto(skiRoute);
  const breadcrumb=[["Etusivu","/"],["Oppaat","/artikkelit/"],[skiName,skiRoute]].map(([name,url])=>({name,url:canonicalOrigin+url}));
  return `${renderHead({photo,route:skiRoute,breadcrumb,title:skiName+" lasten kanssa | Espanjaopas",description:"Minne hiihtolomalla lasten kanssa? Vertaa Fuengirolaa, Málagaa ja Alicantea viikoilla 8–10. Katso lomapäivät, uintivinkit, retket ja perheen budjetti.",mapStyles:'<link rel="stylesheet" href="/assets/family-week.css"><script type="module" src="/assets/family-week.mjs"></script>'})}
<body>
  ${renderHeader("/artikkelit/")}
  <main id="sisalto" class="article-shell article-shell-wide decisions ski">
    ${renderBreadcrumbs(skiName,'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
    <div class="month-top"><header class="decision-head">
      <p class="eyebrow">Manner-Espanja · Viikot 8–10</p>
      <h1>Hiihtoloma Espanjassa 2027 lasten kanssa</h1>
      <p class="lede">Fuengirola sopii perheelle, joka haluaa leikkiä rannalla joka päivä. Málagassa riittää museoita sadepäiviksi. Alicantessa ranta ja vanhakaupunki mahtuvat samalle aamukävelylle.</p>
      <nav class="guide-jumps" aria-label="Oppaan sisältö"><a href="#viikot">Lomaviikot</a><a href="#kohteet">Kolme kohdetta</a><a href="#allas">Lämmitetty allas</a><a href="#viikko">Viikko Alicantessa</a><a href="#kulut">Budjetti</a></nav>
    </header>${renderImage(photo,{eager:true})}</div>
    <section class="guide-block" id="viikot">
      <h2>Milloin koululaisilla on hiihtoloma vuonna 2027?</h2>
      <p>Alla ovat koulujen lomapäivät maanantaista perjantaihin ja esimerkkejä kunnista. Tarkista oman koulun päivät ennen varausta.</p>
      <div class="ski-weeks">${weeks.map(([dates,cities,range,spanish],i)=>`<div data-range="${range}" data-spanish="${spanish}"><strong>Viikko ${i+8}</strong><b>${dates}2027</b><span>${cities}</span><button hidden type="button" aria-pressed="false">Valitse viikko ${i+8}</button></div>`).join("")}</div>
      <p id="ski-selection" role="status" hidden></p>
      <p class="small-note">Lähde · <a href="https://www.oph.fi/fi/uutiset/2026/koulujen-tyo-ja-loma-ajat-lukuvuonna-2026-2027">Opetushallituksen koulujen työ- ja loma-ajat</a>. Tarkistettu 21.12.2026.</p>
    </section>
    <section class="guide-block" id="kohteet">
      <h2>Minne Espanjaan hiihtolomalla?</h2>
      <p>Helmikuun päivälämpötiloissa on näissä kohteissa vain asteen kymmenyksen ero. Ratkaisevampaa voi olla, jaksavatko lapset kävellä hotellille vielä illalla. Pakkaa mukaan tuulta pitävä takki ja lämmin välikerros.</p>
      <p class="small-note">Luvut kuvaavat päivän ylimmän ja yön alimman lämpötilan kuukausikeskiarvoja. Illallisella on yleensä lämpimämpää kuin yön kylmimpänä hetkenä. <a href="#lahteet">Mistä luvut tulevat?</a></p>
      <div class="ski-cities">${towns.map(cityCard).join("")}</div>
      <p>Jos lento saapuu myöhään, laske mukaan laukkujen odotus ja kävely pysäkiltä. Varmista ennakkokyydin tarjoajalta turvaistuinten määrä, sopivuus ja hinta sekä rattaiden mahtuminen autoon. <a href="/espanja-ilman-autoa/#kuljetusvertailu">Vertaa koko perheen kenttämatkoja</a>.</p>
    </section>
    <section class="guide-block ski-pool" id="allas">
      <div><h2>Voiko hiihtolomalla uida?</h2>
      <p>Merivesi on näissä kohteissa helmi–maaliskuussa keskimäärin noin 14–15 °C. Jos lapset haluavat uida joka päivä, pyydä majoituspaikalta kirjallinen vahvistus ennen kuin varaat huoneen.</p>
      <p>Ilmoituksen <em lang="es">piscina climatizada</em> voi tarkoittaa myös kylpylän allasta. Kysy, onko allas lämmitetty juuri lomaviikollanne, mikä veden lämpötila on, pääsevätkö lapset sinne ja sisältyykö uinti hintaan.</p></div>
      <div><h3>Viesti hotellille espanjaksi</h3>
      <p lang="es" id="ski-message">Hola, vamos a viajar con niños <span>en febrero o marzo de 2027</span>. ¿Estará abierta y climatizada la piscina durante esas fechas? ¿A qué temperatura estará el agua? ¿Hay límites de edad u horarios para los niños? ¿Está incluido el acceso en el precio de la habitación? Muchas gracias.</p>
      <button id="ski-copy" type="button" hidden>Kopioi viesti</button> <span id="ski-copied" role="status"></span>
      <p class="small-note">Muuta päivät vastaamaan koko oleskelua ja lisää lasten iät ennen lähettämistä.</p></div>
    </section>
    <section class="guide-block" id="viikko">
      <h2>Viikko Alicantessa lasten kanssa ilman autoa</h2>
      <p>Pidä linnapäivä ja museopäivä vaihdettavissa. Tällä viikolla ei tarvita joka päivälle pääsylippuja.</p>
      <ol class="ski-days">
        <li><h3>Saapuminen</h3>Jättäkää laukut majoitukseen. Etsikää lähikauppa ja testatkaa kävely Postiguetin rannalle ennen iltapalaa.</li>
        <li><h3>Hiekkaa ja mosaiikkeja</h3>Kävelkää Explanadaa Canalejasin puistoon. Laskekaa, montako väriä katukiveyksen aalloissa näkyy. Palatkaa rannalle eväiden kanssa.</li>
        <li><h3>Linna aamupäivällä</h3>Nouskaa Santa Bárbaraan hissillä Postiguetin puolelta. Etsikää ylhäältä eilinen kävelyreitti. <a href="/kohteet/alicante/#paivan-hinta">Tarkista hissin hinta</a>.</li>
        <li><h3>Hidas päivä</h3>Jos hotellin allas on käytössä, varatkaa aamupäivä uintiin. Muuten käykää katsomassa veneitä satamassa. Pitäkää iltapäivä vapaana.</li>
        <li><h3>Ratikalla San Juaniin</h3>Ottakaa rantatavarat mukaan vain poutapäivänä. <a href="/artikkelit/alicante-ilman-autoa/">Tarkista ratikkareitti</a> ja etsikää paluupysäkki ennen rannalle lähtöä.</li>
        <li><h3>Lasten valinta</h3>Palatkaa viikon mieluisimpaan paikkaan tai valitkaa <a href="/kohteet/alicante/#retki-3">sadepäivän museoreitti</a>. Lyhentäkää kierrosta, jos pakkaaminen on vielä edessä.</li>
        <li><h3>Kotimatka</h3>Jos lennätte illalla, sopikaa laukkujen säilytyksestä. Tarkistakaa C6-bussin lähtöpysäkki ja varatkaa aikaa matkaan tavaroiden kanssa.</li>
      </ol>
      <p>Matkustatteko muulloin kuin hiihtolomalla? <a href="/kohteet/#loma-perhe">Vertaa perhekohteita eri kuukausina</a>.</p>
      <p>Suunnitteletteko lomaa Aurinkorannikolle? Katso myös <a href="/artikkelit/espanja-helmikuussa/#lomaviikko">viikko Fuengirolassa</a> ja <a href="/kohteet/malaga/#paivaohjelma">Málagan lasten kierros</a>.</p>
    </section>
    <section class="guide-block" id="kulut">
      <h2>Mitä nelihenkisen perheen hiihtoloma maksaa?</h2>
      <p>Esimerkkiperheen kaksi aikuista ja kaksi lasta käyttävät viikkoon 2 400 €. Voit vaihtaa laskurin esimerkkihinnat omiin tarjouksiisi. Tarkista ensin lennot laukkuineen ja majoitus kaikkine maksuineen.</p>
      <div class="ski-money"><dl><div><dt>Lennot ja laukut</dt><dd>800 €</dd></div><div><dt>Loma-asunto</dt><dd>840 €</dd></div><div><dt>Kenttämatkat molempiin suuntiin</dt><dd>100 €</dd></div><div><dt>Ruoka 7 × 80 €</dt><dd>560 €</dd></div><div><dt>Retket ja liput</dt><dd>100 €</dd></div><div><dt>Yhteensä</dt><dd>2 400 €</dd></div></dl>
      <div><h3>Halvempi lento, ylimääräinen yö?</h3>
      <p>Jos sunnuntain paluulento säästää 35 € matkustajalta, säästö on neljältä 140 €. Kun lisäyö maksaa 120 € ja ylimääräisen päivän ruoka 80 €, sunnuntaina palaaminen tuleekin 60 € kalliimmaksi.</p>
      <a class="ski-action" href="/budjetti/?kohde=alicante&amp;esimerkki=perhe#lomabudjetti">Muokkaa perheen esimerkkibudjettia →</a></div></div>
      <h3>Vertaa lentoja ja retkiä omille päiville</h3>
      <p>Vertaa <a href="/kohteet/fuengirola/#fuengirola-kartta">kävelymatkoja Fuengirolan asemilta rannalle ja Bioparciin</a> ennen kuin valitset hotellin.</p>
      <p>Haut avautuvat uuteen välilehteen. Lisää päivät ja lasten iät itse. Tarkista ensin <a href="https://www.bioparcfuengirola.es/entradas/">Bioparcin liput</a> ja <a href="https://centrepompidou-malaga.eu/visita/">Pompidoun maksuttomat ajat</a>.</p>
      <div class="ski-ads">${ad(links[0],"Kiwi.com","Helsinki–Málaga")}${ad(links[1],"Kiwi.com","Helsinki–Alicante")}${ad(links[2],"Tiqets","Bioparc Fuengirola")}${ad(links.malaga_paiva_pompidou,"Tiqets","Centre Pompidou Málaga")}</div>
    </section>
    <section class="guide-block" id="lahteet"><h2>Sääluvut ja lähteet</h2>
      <p>Päivä- ja yölämpötilat perustuvat AEMETin vuosien 1981–2010 keskiarvoihin. Fuengirolan ja Málagan havaintoasema on Málagan lentoasemalla, Alicanten asema kaupungissa. Meriveden luvut ovat NOAA/OISSTin vuosien 1991–2020 keskiarvoja. Vesi yksittäisellä rannalla voi olla eri lämpöistä.</p>
      <p>Katso havaintopaikat ja alkuperäislähteet · <a href="/kohteet/fuengirola/#fuengirola-sources-title">Fuengirola</a> · <a href="/kohteet/malaga/#malaga-sources-title">Málaga</a> · <a href="/kohteet/alicante/#alicante-sources-title">Alicante</a>.</p>
      <p>Yhteydet ja museot tarkistettu 21.12.2026 · <a href="https://www.aena.es/es/malaga-costa-del-sol/como-llegar/tren.html">Aenan kenttäjuna</a> · <a href="https://www.aena.es/es/alicante-elche-miguel-hernandez/como-llegar/autobus.html">Aenan C6-bussiohje</a> · <a href="https://alicanteturismo.com/museos/museo-de-arte-contemporaneo-de-alicante-maca/">MACA</a> · <a href="https://alicanteturismo.com/museos/museo-de-bellas-artes-alicante-mubag/">MUBAG</a>.</p>
    </section>
    <nav class="season-next" aria-label="Lisää matkavinkkejä"><a href="/artikkelit/espanja-helmikuussa/">Espanja helmikuussa</a><a href="/artikkelit/espanja-maaliskuussa/">Espanja maaliskuussa</a><a href="/minne-espanjaan/">Vertaa muita kohteita</a></nav>
  </main>
  ${renderFooter()}
</body>
</html>`;
}
