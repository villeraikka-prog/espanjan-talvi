import {lagoon,lagoonContent} from "./lagoon-pair.mjs";
import {beachWeek,beachContent} from "./beach-week.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";
import { staySearch } from "../public/assets/stay-search.mjs";

export const pairs=[lagoon,beachWeek,
  {
    slug:"benidorm-vai-torrevieja",name:"Benidorm vai Torrevieja?",mode:"cost",region:"Costa Blanca",
    title:"Benidorm vai Torrevieja? Rannat ja loman hinta",
    description:"Vertaa Benidormin ja Torreviejan rantoja ja majoitusalueita. Laske, kumpi loma tulee halvemmaksi, kun myös kenttäkyydit ja siivous ovat mukana.",
    lead:"Valitse Benidorm, jos haluat hotellilta kävellen kahdelle isolle rannalle ja iltaisin vanhaankaupunkiin. Torrevieja sopii, jos vuokraat asunnon, teet osan ruoista itse ja viihdyt saman lähirannan tuntumassa.",
    sides:[
      ["benidorm","Benidorm","Kaksi rantaa samalta ovelta","Etsi hotellia vanhankaupungin laidalta. Levante jää itään ja Poniente länteen. Jos palaat rannalta huoneeseen lasten päiväunien ajaksi, katso kartalta matka juuri sille rantakaistalle, jolla aiot viettää aamun.",
       "Levanten puolella iltaravintolat ovat lähellä. Jos nukut kevyesti, kysy ennen varausta, avautuuko huone kadulle vai sisäpihalle.","alicanten-lentokentalta-benidormiin","Bussipysäkiltä hotellille"],
      ["torrevieja","Torrevieja","Keskusta vai La Mata?","Playa del Cura sopii, jos haluat kävellä illalla keskustan ravintoloihin. Valitse La Mata, jos pitkä hiekkaranta on tärkeämpi kuin lyhyt matka satamaan.",
       "Jos asut La Matassa ja käyt keskustassa monta kertaa, lisää myös paikalliset bussiliput tai taksit hintavertailuun. Tarkista avainten noutopaikka erikseen.","alicanten-lentokentalta-torreviejaan","Kenttäbussilta asunnolle"]
    ]
  },
  {
    slug:"malaga-vai-fuengirola",name:"Málaga vai Fuengirola?",mode:"rail",region:"Costa del Sol",
    title:"Málaga vai Fuengirola? Vertaa rantoja ja junamatkoja",
    description:"Suunnittele viikko ilman autoa. Valitse päiväretket ja katso, säästätkö aikaa yöpymällä Málagan keskustassa vai Fuengirolan rannalla.",
    lead:"Jos haluat museoihin ja myöhäiselle illalliselle vanhaankaupunkiin, yövy Málagassa. Jos loma alkaa joka aamu rantakävelyllä ja kaupunkiin riittää yksi retki, valitse Fuengirola. Molempiin pääsee kentältä samalla C1-junalla eri suuntiin.",
    sides:[
      ["malaga","Málaga","Vanhaankaupunkiin kävellen","Soho ja Centro Alamedan aseman ympäristö sopivat, jos saavut junalla ja haluat käydä sekä satamassa että vanhassakaupungissa. Jos vietät aamupäivät uimassa, tarkista myös kävelymatka La Malaguetan rannalle.",
       "Yhdistä Alcazaba ja vanhankaupungin kujat samaan päivään. Jätä seuraavalle päivälle museo ja lounas satamassa. Illaksi voit jäädä keskustaan miettimättä viimeistä junaa.","malagan-lentokentalta-keskustaan","Kentältä keskustaan"],
      ["fuengirola","Fuengirola","Rannalle ennen aamupalaa","Etsi majoitusta Los Bolichesin aseman ja rannan välistä, jos haluat kävellä sekä junalle että uimaan. Jos satama ja keskustan ravintolat kiinnostavat enemmän, katso Fuengirolan pääteaseman ympäristöä.",
       "Vietä rantapäivä lähellä majoitusta ja tee yksi kokonainen retkipäivä Málagaan. Jos jäät illalliselle, tarkista viimeinen paluujuna ennen pöytävarausta.","malagan-lentokentalta-fuengirolaan","Kentältä Fuengirolaan"]
    ]
  }
];
function side([id,city,theme,first,second,airport,route]){
  const ad=(brand,item)=>`<a href="${item.href.replaceAll("&","&amp;")}" target="_blank" rel="sponsored noopener" referrerpolicy="no-referrer"><small>Mainoslinkki · ${brand}</small>${item.label} ↗</a>`;
  return `<section><p class="eyebrow">${theme}</p><h3>${city}</h3>
    <p>${first}</p><p>${second}</p>
    <p><a href="/kohteet/${id}/#majoitusalueet">Katso majoitusalueet kartalla</a> · <a href="/artikkelit/${airport}/">${route}</a></p>
    <div class="pair-ads">${ad("Expedia",hotelSearch(id,"eo-coast-"+id))}${ad("Interhome",staySearch(id,"eo-coast-"+id))}</div>
  </section>`;
}
const reset='<button type="reset">Palauta esimerkki</button>';
function priceTool(){
  const costs=(town,defaults)=>`<fieldset><legend>${town}</legend>${["Majoitus / yö","Kenttäkyydit yhteensä","Muut kulut yhteensä"].map((label,i)=>`<label>${label}<input required inputmode="decimal" value="${defaults[i]}"></label>`).join("")}</fieldset>`;
  return `<h2>Kumpi loma tulee halvemmaksi?</h2>
  <p>Esimerkissä Benidormin hotelli maksaa 110 euroa ja Torreviejan asunto 95 euroa yöltä. Seitsemän yön majoituksessa säästyy 105 euroa. Jos asunnon siivous maksaa 80 euroa ja kyyteihin kuluu 30 euroa enemmän, hotelli onkin viisi euroa halvempi.</p>
  <p>Syötä koko seurueen hinnat euroina. Laske kenttäkyyteihin meno ja paluu ovelle asti. Lisää muihin kuluihin esimerkiksi siivous, paikallismatkat ja erikseen maksettavat aamiaiset. Jätä molemmille yhteiset kulut pois.</p>
  <form hidden id="pair-tool" data-mode="cost" autocomplete="off">
    <div class="pair-control"><label>Öitä (1–90)<input required inputmode="numeric" value="7"></label>${reset}</div>
    <div class="pair-cols">${costs("Benidorm",[110,60,0])}${costs("Torrevieja",[95,90,80])}</div>
    <output aria-live="polite"></output>
  </form>
  <p>Luvut ovat esimerkkejä. Jos muutat matkan kestoa, päivitä myös koko loman lisäkulut. <a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/">Vertaa hotellin ja asunnon ruokakuluja ja vakuuksia</a>.</p>`;
}
function railTool(){
  return `<h2>Kummassa yöpyminen säästää aikaa?</h2>
  <p>Valitse kullekin päivälle kaupunki, jossa aiot viettää päivän. Valitse ”Vapaa”, jos pysyt majoituksen lähellä kummassakin vaihtoehdossa. Esimerkissä on neljä päivää Fuengirolassa, kaksi Málagassa ja yksi vapaa päivä.</p>
  <form hidden id="pair-tool" data-mode="rail">
    <div class="pair-days">${[1,1,0,2,1,0,1].map((choice,i)=>`<label>Päivä ${i+1}<select>${["Málaga","Fuengirola","Vapaa"].map((city,j)=>`<option value="${["m","f","free"][j]}"${j===choice?" selected":""}>${city}</option>`).join("")}</select></label>`).join("")}</div>
    <div class="pair-control"><label for="minutes">Retkimatka yhteen suuntaan<select id="minutes">${[45,60,75,90,105,120].map(m=>`<option value="${m}"${m===60?" selected":""}>${m} min</option>`).join("")}</select></label>${reset}</div>
    <output aria-live="polite"></output>
  </form>
  <p>Esimerkkiviikolla Fuengirolasta teet kaksi edestakaista retkeä ja Málagasta neljä. Tunnin matkalla yhteen suuntaan Fuengirolassa säästyy kenttämatkat huomioiden 3 tuntia 16 minuuttia.</p>
  <p>Retkiaika on oma arviosi kävelyineen ja odotuksineen. Laskuri käyttää samaa arviota molempiin suuntiin ja olettaa, että palaat joka yö samaan paikkaan. Lentokentältä lasketaan vain junamatka pääteasemalle, Málagaan noin 12 ja Fuengirolaan 34 minuuttia. Jos jäät pois Los Bolichesissa, matkasi on hieman lyhyempi.</p>`;
}
function detail(rail){
  return rail?`<h2>Milloin vaihtaisin hotellia kesken viikon?</h2>
  <p>Jos haluat viettää kaksi peräkkäistä iltaa Málagassa, aloita loma siellä. Jatka sen jälkeen junalla Fuengirolaan loppuviikoksi. Näin et joudu seuraamaan viimeisen junan lähtöaikaa kumpanakaan iltana. Laske mukaan myös pakkaamiseen ja huoneen vaihtoon kuluva aika.</p>
  <p>Jos pysyt yhdessä paikassa, <a href="/artikkelit/aurinkorannikko-ilman-autoa/#c1">katso C1-linjan pysäkit</a> ja <a href="/artikkelit/espanja-huhtikuussa/#lomaviikko">kokeile Fuengirolan viikko-ohjelmaa</a>.</p>
  <p>Lähteet 30.12.2026 · <a href="https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html">Aenan matka-ajat kentältä</a> ja <a href="https://www.renfe.com/es/es/cercanias/cercanias-malaga">Renfen lähijunat ja aikataulut</a>.</p>`:`<h2>Miten pääset Alicanten kentältä perille?</h2>
  <p>Benidormissa tarkista, pysähtyykö valitsemasi vuoro Avenida de Europalla vai päättyykö matka linja-autoasemalle. Alsan esimerkkivuoroilla ajo kestää noin 45–55 minuuttia. Torreviejassa kenttäbussi vie linja-autoasemalle. Jos jatkat La Mataan, selvitä jo etukäteen, millä pääset viimeiset kilometrit.</p>
  <p>Jos lento saapuu myöhään, vertaa ensin viimeistä mahdollista bussia ja suoran kyydin hintaa. Paluuaamuna ratkaisee, ehtiikö ensimmäisellä bussilla lähtöselvitykseen. <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#paluulento">Tarkista paluulennon aikavara</a>.</p>
  <p>Lähteet 30.12.2026 · <a href="https://www.alsa.es/es/ruta/aeropuerto-alicante-elche-benidorm">Alsa</a>, <a href="https://costazul.net/compra-billete-autobus-aeropuerto-alicante-elche/">Costa Azul</a>, <a href="https://www.spain.info/es/destino/benidorm/">Benidormin rannat</a> ja <a href="https://www.comunitatvalenciana.com/es/alacant-alicante/torrevieja/playas/playa-del-cura">Playa del Cura</a>.</p>`;
}
export function coastPage(g,{photos,renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin}){
  const route="/artikkelit/"+g.slug+"/";
  const ids=g.sides.map(s=>s[0]);
  const photo=photos.get(ids[0]);
  const beach=g===beachWeek;
  const rail=g.mode==="rail";
  const breadcrumb=[["Etusivu","/"],["Oppaat","/artikkelit/"],[g.name,route]].map(([name,url])=>({name,url:canonicalOrigin+url}));
  return `${renderHead({photo,route,breadcrumb,title:g.title,description:g.description,mapStyles:g===lagoon?'<link rel="stylesheet" href="/assets/coast-pairs.css"><link rel="stylesheet" href="/assets/lagoon-pair.css"><script type="module" src="/assets/lagoon-pair.mjs"></script>':beach?'<link rel="stylesheet" href="/assets/coast-pairs.css"><link rel="stylesheet" href="/assets/beach-week.css"><script type="module" src="/assets/beach-week.mjs"></script>':'<link rel="stylesheet" href="/assets/coast-pairs.css"><script type="module" src="/assets/coast-pairs.mjs"></script>'})}
<body>
  ${renderHeader("/artikkelit/")}
  <main id="sisalto" class="article-shell article-shell-wide decisions coast">
    ${renderBreadcrumbs(g.name,'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
    <div class="month-top"><header class="decision-head">
      <p class="eyebrow">${g.region} · Kohdevertailu</p>
      <h1>${g.name}</h1><p class="lede">${g.lead}</p>
      <nav class="guide-jumps" aria-label="Oppaan sisältö">${g===lagoon?'<a href="#alueet">Rannat ja majoitus</a><a href="#laskuri">Hinta ja kävelyaika</a><a href="#matkat">Viikko ilman autoa</a><a href="#haut">Tarkista hinnat</a>':beach?'<a href="#alueet">Rannat ja hotellit</a><a href="#laskuri">Laske viikon hinta</a><a href="#talvi">Talvisää</a><a href="#matkat">Kenttämatkat</a>':`<a href="#laskuri">${rail?"Suunnittele viikko":"Laske hintaero"}</a><a href="#alueet">Rannat ja majoitus</a><a href="#matkat">${rail?"Yksi vai kaksi hotellia?":"Kenttämatkat"}</a>`}</nav>
    </header>${renderImage(photo,{eager:true})}</div>
    ${g===lagoon?lagoonContent(renderImage(photos.get("los-alcazares"))):beach?beachContent(renderImage(photos.get("benidorm"))):`<section class="guide-block" id="laskuri">${rail?railTool():priceTool()}</section>
    <section class="guide-block" id="alueet"><h2>Missä kannattaa yöpyä?</h2>
      <p>Vertaa samoja päiviä ja peruutusehtoja. Haut avautuvat uuteen välilehteen, jossa valitset päivät ja matkustajat. Voimme saada varauksesta palkkion.</p>
      <div class="pair-cols">${g.sides.map(side).join("")}</div>
    </section>
    <section class="guide-block" id="matkat">${detail(rail)}</section>`}
    <nav class="season-next" aria-label="Jatka vertailua"><a href="/?kuukausi=5&amp;kohteet=${ids.join(",")}#comparison-results">Vertaa kohteiden säätä toukokuussa</a><a href="/budjetti/">Laske koko lomabudjetti</a><a href="/artikkelit/fuengirola-vai-torrevieja/">Fuengirola vai Torrevieja?</a></nav>
  </main>
  ${renderFooter()}
</body>
</html>`;
}
