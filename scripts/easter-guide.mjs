import { guidePhoto } from "./guide-photos.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";
import { staySearch } from "../public/assets/stay-search.mjs";

export const easterSlug="paasiainen-espanjassa";
const route="/artikkelit/"+easterSlug+"/";
const name="Pääsiäinen Espanjassa 2027";
const cities=[
  ["malaga","Málaga","Suuret kulkueet","Málagassa huomio kiinnittyy valtaviin kantolavoihin eli tronoihin. Jos haluat nähdä ne läheltä, valitse yksi kulkue ja jää sen reitin varrelle. Kaupungin halki voi olla vaikea ehtiä seuraavaan katselupaikkaan.",
  'Jos saavut myöhään, etsi huone läheltä Málaga Centro Alameda -asemaa. Tarkista, pääsetkö <a href="/artikkelit/malagan-lentokentalta-keskustaan/">kenttäjunalta</a> perille ylittämättä kulkuereittiä.'],
  ["alicante","Alicante","Kujat ja rantakävelyt","Santa Cruzin kulkue lähtee perinteisesti keskiviikkona kukkulan rinteellä olevalta kappelilta. Vuonna 2027 päivä on 24.3. Kapeilla kujilla näkymä avautuu läheltä, mutta kesken kulkueen voi olla vaikea päästä pois.",
  'Jos liikut lastenrattaiden kanssa, valitse majoitus alempaa keskustasta. Käy kujilla aamulla ja jätä iltapäiväksi tilaa kävelylle Postiguetin rannalla. Tarkista <a href="/artikkelit/alicanten-lentokentalta-keskustaan/">C6-bussin pysäkki</a> tulopäivänä.'],
  ["murcia","Murcia","Pitkäperjantain aamu","Jos haluat nähdä kuvanveistäjä Francisco Salzillon teoksia kulkueessa, tärkein hetki on pitkäperjantain aamu. Murcialainen erikoisuus ovat kulkueissa jaettavat makeiset ja muut herkut.",
  'Yövy Murciassa jo torstaina 25.3. Silloin aamun ohjelma ei riipu toisesta kaupungista lähtevästä ensimmäisestä bussista. Tarkista hotellilta aamiaisen alkamisaika.'],
  ["cartagena","Cartagena","Kukkakoristeet ja iltavalaistus","Cartagenan kulkueissa erottuvat tarkat rivit ja kukin koristellut veistokset. Monet kulkueet alkavat ja päättyvät Santa María de Gracian kirkolle. Kirkon luona kannattaa varautua väenpaljouteen myös illan päätteeksi.",
  'Käy roomalaisessa teatterissa päivällä ja jätä ilta kulkueelle. Jos palaat yöksi Murciaan, tarkista viimeinen yhteys ennen kuin päätät, kuinka pitkään jäät katsomaan.']
];
function city([id,title,theme,story,tip]){
  const ad=(brand,item)=>item?`<a href="${item.href.replaceAll("&","&amp;")}" target="_blank" rel="sponsored noopener" referrerpolicy="no-referrer"><small>Mainoslinkki · ${brand}</small>${item.label} ↗</a>`:"";
  return `<section id="${id}"><p class="eyebrow">${theme}</p><h3>${title}</h3>
    <p>${story}</p><p>${tip}</p>
    <p><a href="/kohteet/${id}/">${title} päivässä</a> · <a href="https://www.spain.info/es/agenda/semana-santa-${id}/">Juhlaperinteet ja päivät (espanjaksi)</a></p>
    <div class="easter-ads">${ad("Expedia",hotelSearch(id,"eo-easter-"+id))}${ad("Interhome",staySearch(id,"eo-easter-"+id))}</div>
  </section>`;
}
export function easterPage({renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin}){
  const photo=guidePhoto("/artikkelit/costa-calida-ilman-autoa/");
  const breadcrumb=[["Etusivu","/"],["Oppaat","/artikkelit/"],[name,route]].map(([name,url])=>({name,url:canonicalOrigin+url}));
  return `${renderHead({photo,route,breadcrumb,title:name+" – Semana Santa ja neljä kaupunkia",description:"Semana Santa on 21.–28.3.2027. Tarkista omat matkapäiväsi ja vertaa Málagan, Alicanten, Murcian ja Cartagenan kulkueita, majoitusta ja liikkumista.",mapStyles:'<link rel="stylesheet" href="/assets/easter.css"><script type="module" src="/assets/easter.mjs"></script>'})}
<body>
  ${renderHeader("/artikkelit/")}
  <main id="sisalto" class="article-shell article-shell-wide decisions easter">
    ${renderBreadcrumbs(name,'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
    <div class="month-top"><header class="decision-head">
      <p class="eyebrow">Kevät · 21.–28.3.2027</p>
      <h1>${name}</h1>
      <p class="lede">Espanjan hiljainen viikko eli Semana Santa alkaa palmusunnuntaina 21.3. ja päättyy pääsiäissunnuntaina 28.3. Valitse Málaga, jos haluat nähdä suuria kulkueita, tai Alicante, jos viettäisit osan lomasta rannalla. Murciassa kannattaa herätä aikaisin, Cartagenassa jäädä iltaan.</p>
      <nav class="guide-jumps" aria-label="Oppaan sisältö"><a href="#paivat">Tarkista matkapäivät</a><a href="#kaupungit">Vertaa kaupunkeja</a><a href="#rauha">Rauhallisempi loma</a></nav>
    </header>${renderImage(photo,{eager:true})}</div>
    <section class="guide-block" id="paivat"><h2>Milloin Espanjassa on pääsiäinen?</h2>
      <dl class="easter-dates">
        <div><dt>Pe 19.3.</dt><dd>Ensimmäisiä kulkueita Murciassa ja Cartagenassa</dd></div>
        <div><dt>Su 21.3.</dt><dd>Palmusunnuntai · Domingo de Ramos</dd></div>
        <div><dt>Ke 24.3.</dt><dd>Santa Cruzin perinteinen kulkue Alicantessa</dd></div>
        <div><dt>To 25.3.</dt><dd>Kiirastorstai · Jueves Santo</dd></div>
        <div><dt>Pe 26.3.</dt><dd>Pitkäperjantai · Viernes Santo</dd></div>
        <div><dt>Su 28.3.</dt><dd>Pääsiäissunnuntai · Domingo de Resurrección</dd></div>
      </dl>
      <p>Valitse saapumis- ja lähtöpäivä vuodelta 2027. Molemmat päivät lasketaan mukaan. Päivämäärät kertovat, milloin juhlaa vietetään. Tarkista kulkueiden kellonajat ja reitit lähempänä lähtöä.</p>
      <form hidden id="easter-check"><div class="easter-grid">
        <label>Saapuminen<input type="date" min="2027-01-01" max="2027-12-31" value="2027-03-22"></label>
        <label>Lähtö<input type="date" min="2027-01-01" max="2027-12-31" value="2027-03-28"></label>
      </div><output aria-live="polite"></output></form>
      <noscript><p><strong>Aamulento sunnuntaina 28.3.?</strong> Yöllä siirrytään kesäaikaan ja yö lyhenee tunnilla. Tarkista herätys ja noutoaika paikallisen ajan mukaan.</p></noscript>
    </section>
    <section class="guide-block" id="kaupungit"><h2>Missä Semana Santa kannattaa viettää?</h2>
      <p>Jos haluat seurata kulkuetta parvekkeelta, varmista näkymä juuri varaamastasi huoneesta. Jos taas haluat nukkua aikaisin, pyydä sisäpihan puoleista huonetta. Majoitushaut avautuvat uuteen välilehteen. Valitse matkapäivät hakupalvelussa uudelleen. Voimme saada varauksesta palkkion.</p>
      <div class="easter-grid">${cities.map(city).join("")}</div>
    </section>
    <section class="guide-block" id="rauha"><h2>Entä jos haluat välttää ruuhkat?</h2>
      <p>Voit yöpyä <a href="/kohteet/fuengirola/">Fuengirolassa</a> lähellä Los Bolichesin asemaa ja käydä Málagassa junalla vain yhtenä päivänä. Myös Fuengirolassa on pääsiäisohjelmaa, joten tarkista oman kadun tilanne. Jos ajankohta joustaa, vertaa samaa huonetta samoilla peruutusehdoilla esimerkiksi 22.–28.3. ja 5.–11.4.</p>
      <h3>Mitä viikko maksaa ilman autoa?</h3>
      <p>Jos huone maksaa maaliskuussa 145 €/yö ja huhtikuussa 105 €/yö, kuuden yön ero on 240 €. Jos kahden hengen lennot maksavat huhtikuussa yhteensä 160 € enemmän, säästöä jää 80 €. Nämä ovat laskuesimerkkejä. <a href="/budjetti/#tarjousvertailu">Vertaa kahta lähtöpäivää</a> tai <a href="/budjetti/#pakettimatka">laske, kannattaako pääsiäiseksi varata pakettimatka</a>.</p>
      <p><a href="/lomaviikon-saa/#kuu-3-loppu">Vertaa pääsiäisviikon ja seuraavan viikon säätä ja matkan hintaa</a>. Aseta ensin oma lähtöpäiväsi.</p>
      <ul><li><a href="/artikkelit/espanja-maaliskuussa/#lomaviikko">Maaliskuussa viikko Alicantessa</a> kävellen ja ratikalla.</li>
      <li><a href="/artikkelit/espanja-huhtikuussa/#lomaviikko">Huhtikuussa Fuengirolasta Málagaan</a> lähijunalla.</li>
      <li><a href="/artikkelit/espanja-toukokuussa/#lammitetty-allas">Toukokuussa rannalle</a> – laske, paljonko lämmitetystä altaasta kannattaa maksaa.</li></ul>
      <h3>Ovatko kaupat ja museot auki?</h3>
      <p>Kiirastorstai ja pitkäperjantai ovat Andalusiassa pyhäpäiviä vuonna 2027. Yhden alueen kalenteri ei kerro koko maan aukioloja. Tarkista museon omalta sivulta <em>horarios especiales</em> eli poikkeusaukioloajat ja liikennöitsijältä <em>desvíos</em> eli poikkeusreitit. Osta aamupala jo edellisenä iltana, jos lähdet aikaisin.</p>
    </section>
    <section class="guide-block"><h2>Lähteet ja ohjelman tarkistaminen</h2>
      <p>Tarkistettu 30.12.2026. Kaupunkien yhteydessä olevat Espanjan matkailutoimiston sivut kertovat juhlan päivistä ja perinteistä. Vuoden 2027 katujärjestelyjä ja yksittäisten kulkueiden lähtöaikoja ei ole vahvistettu tässä oppaassa.</p>
      <ul><li><a href="https://alicanteturismo.com/fiestas/semana-santa-de-alicante/">Alicanten Semana Santa</a> ja <a href="https://alicanteturismo.com/monumentos/barrio-de-santa-cruz/">Santa Cruzin kaupunginosa</a></li>
      <li><a href="https://www.turismodemurcia.es/es/semana-santa">Murcian kulkueet</a> ja <a href="https://turismo.cartagena.es/gestion/documentos/27345.pdf">Cartagenan perinteet (PDF)</a></li>
      <li><a href="https://www.juntadeandalucia.es/boja/2026/84/1">Andalusian pyhäpäivät</a> ja <a href="https://www.boe.es/buscar/doc.php?id=DOUE-Z-2026-70018&amp;lang=es">EU:n kesäaikakalenteri</a></li></ul>
    </section>
  </main>
  ${renderFooter()}
</body>
</html>`;
}
