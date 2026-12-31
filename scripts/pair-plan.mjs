import {hotelSearch} from "../public/assets/hotel-search.mjs";

const towns=[
  ["fuengirola","Fuengirola","Los Boliches","Jos käyt junalla Málagassa, mittaa kävelymatka asunnolta Los Bolichesin asemalle. Rantakadulta voi olla asemalle useampi kortteli.","Málagan kentältä C1-junalla Los Bolichesiin. Tarkista viimeinen juna, jos saavut illalla.","/artikkelit/malagan-lentokentalta-fuengirolaan/","/kohteet/fuengirola/#aluevalitsin"],
  ["torrevieja","Torrevieja","Playa del Cura","Rantalomalla kannattaa etsiä asuntoa rannan ja keskustan väliltä. Tarkista myös kävelyreitti ruokakauppaan.","Alicanten kentältä suoralla bussilla Torreviejan linja-autoasemalle. Laske mukaan matka asemalta ovelle.","/artikkelit/alicanten-lentokentalta-torreviejaan/","/artikkelit/torrevieja-majoitusalueet/"],
  ["almeria","Almería","Keskusta","Vanhassakaupungissa pääset illalliselle kävellen. Jos teet useita bussiretkiä, vertaa myös aseman lähellä olevia hotelleja.","Almerían lentoasemalta pääset kaupunkiin bussilla. Tarkista lähin pysäkki ja matka sieltä hotellille.","/kohteet/almeria/#lentokentat","/kohteet/almeria/#aluekartta"],
  ["almerimar","Almerimar","Venesatama","Sataman vieressä pääset kävellen molemmille rannoille. Tarkista talvella, mitkä lähiravintolat ovat auki.","Almerían lentoasemalta matkaan voi kuulua vaihto El Ejidossa. Vertaa vaihtoaikaa ja suoran kyydin hintaa.","/kohteet/almerimar/#lentokentat","/kohteet/almerimar/#aluekartta"]
];
export function plan(lei){
  const pair=lei?towns.slice(2):towns.slice(0,2);
  return `<section class="booking-plan" id="matkasuunnitelma">
    <p class="eyebrow">Majoitus ja matka lentokentältä</p>
    <h2>Missä kannattaa yöpyä?</h2>
    <p>${lei?"Vertaa keskustan ja venesataman hintoja samoille öille.":"Katso ensin, pääsetkö rannalle ja asemalle kävellen."}<span class="plan-edit" hidden> Valitse kohde. Näet, mitä majoitus saa maksaa, jotta matka pysyy toista edullisempana tai yhtä kalliina.</span></p>
    <div hidden class="plan-pick" role="group" aria-label="Näytä kohteen suunnitelma">${pair.map(([id,name])=>`<button type="button" aria-controls="plan-${id}" aria-pressed="false">${name}</button>`).join("")}</div>
    ${pair.map(([id,name,area,tip,ride,transport,map],i)=>{
      const hotel=lei?hotelSearch(id,"e-almeria-vai-almerimar-"+id):null;
      return `<article id="plan-${id}">
        <div><h3>${name} · <span>${area}</span></h3><p>${tip}</p><a href="${map}">Katso majoitusalueet kartalla</a>
        <h4>Perille ilman autoa</h4><p>${ride}</p><a href="${transport}">${lei?"Vertaa lentokenttämatkoja":"Tarkista vuorot ja hinnat"}</a></div>
        <div class="plan-next"><p role="status" aria-atomic="true"></p><div class="pair-threshold" hidden></div>
        <a href="#${lei?"lei-form":"town-bill"}" class="plan-edit" hidden>Muuta hintoja ↑</a>
        ${hotel?`<p>Hae hotellia samoille päiville ja koko seurueelle. Voimme saada varauksesta palkkion.</p><a class="plan-price" href="${hotel.href.replaceAll("&","&amp;")}" rel="sponsored noopener" target="_blank" referrerpolicy="no-referrer"><small>Mainoslinkki · Expedia</small>${hotel.label} ↗</a>`:`<a class="plan-price" href="#pair-${id}">Vertaa hotelleja, asuntoja ja kyytejä ↓</a>`}
        <div data-save-place="${id}"><a href="/minne-espanjaan/#oma-matka">Oma matka</a></div></div>
      </article>`;
    }).join("")}
    <div id="pair-actions" hidden>
      <h3>Vertaa matkojen kokonaishintoja</h3>
      <p id="pair-hint"></p>
      <div class="pair-buttons">
        <button type="button" id="pair-transfer">Vie molemmat matkat budjettiin</button>
        <button type="button" id="pair-copy">Kopioi vertailu</button>
        <button type="button" id="pair-download">Tallenna tekstitiedostona</button>
      </div>
      <p id="pair-notice" role="status"></p>
      <textarea hidden id="pair-text" readonly aria-label="Kopioitava hintavertailu" rows="8"></textarea>
    </div>
    <nav class="pair-more" aria-label="Muita tapoja vertailla matkan hintaa"><a href="/budjetti/?kohde=${pair[0][0]}&amp;verrokki=${pair[1][0]}&amp;esimerkki=tyhja#lomavertailu">Avaa kohteet ilman hintoja</a><a href="/budjetti/#majoitusraja">Laske hotellin hintaraja</a><a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/">Hotelli vai loma-asunto?</a></nav>
  </section>`;
}
