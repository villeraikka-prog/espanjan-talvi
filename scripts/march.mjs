import {readFileSync} from "node:fs";
import {hotelSearch} from "../public/assets/hotel-search.mjs";
import {staySearch} from "../public/assets/stay-search.mjs";
import {trips} from "../public/assets/trip-data.mjs";
import {weekExample} from "../public/assets/week-examples.mjs";

const records=JSON.parse(readFileSync(new URL("./march-stations.json",import.meta.url),"utf8"));
const fmt=n=>n.toFixed(1).replace(".",",");
function cell([hits,total,average]){
  const pct=Math.round(100*hits/total);
  return `<td><b>${pct} %</b><span>${hits}/${total} pv</span><i aria-hidden="true" style="--pct:${pct}%"></i></td>`;
}
export function marchDates(){
  return `<section class="mar" id="maaliskuun-lampotilat" aria-labelledby="mar-head">
    <h2 id="mar-head">Maaliskuun alku vai loppu?</h2>
    <p>Jos haet lämpimiä päiviä, valitse mieluummin loppukuu. Alicantessa 20 astetta ylittyi maaliskuun alussa noin joka kolmantena päivänä ja lopussa useammin kuin joka toisena. Murciassa raja ylittyi loppukuusta seitsemänä päivänä kymmenestä.</p>
    <table><caption>Kuinka usein päivän ylin lämpötila ylitti 20 °C?</caption>
    <thead><tr><th scope="col">Sääasema</th><th scope="col">1.–7.3.</th><th scope="col">25.–31.3.</th></tr></thead>
    <tbody>${records.map(([name,id,a,b])=>`<tr><th scope="row">${name.replace(" (lentoasema)","<span>lentoasema</span>")}</th>${cell(a)}${cell(b)}</tr>`).join("")}</tbody></table>
    <details><summary>Mistä luvut ovat peräisin?</summary>
      <p>Vertasimme vuosien 2002–2026 ensimmäistä ja viimeistä maaliskuun viikkoa. Mukana ovat päivät, joilta on hyväksytty havainto päivän ylimmästä ilman lämpötilasta. Tasan 20 °C ei riitä ylitykseen. Valencian viimeiseltä viikolta puuttuu yksi havainto.</p>
      <p>Sääasemien päivittäiset havainnot ovat peräisin <a href="https://www.ncei.noaa.gov/pub/data/ghcn/daily/readme.txt">NOAA:n GHCN-Daily-aineistosta</a> (TMAX). Asematunnukset ovat ${records.map(([name,id])=>name+" "+id).join(", ")}. Tarkistettu 29.12.2026.</p>
      <p>Prosentit kuvaavat havaittuja päiviä. Ne eivät ennusta yksittäisen lomaviikon säätä. Alempana kuukausivertailussa käytetään eri vertailukautta.</p>
    </details>
    <h3>Milloin matkustaa maaliskuussa 2027?</h3>
    <p><strong>Valencia 15.–19.3.</strong> Fallas huipentuu näinä päivinä. Jos kaipaat rauhaa, kysy hotellilta lähimmistä juhlateltoista. Äänekkäät <i lang="es">mascletà</i>-esitykset alkavat keskustassa tavallisesti jo 1.3. <a href="https://blog.visitvalencia.com/en/ten-must-sees-during-the-fallas-de-valencia">Katso Visit Valèncian juhlaopas</a>.</p>
    <p><a href="/artikkelit/paasiainen-espanjassa/">Pääsiäinen Espanjassa 2027</a> · 21.–28.3. Tarkista, mitkä kulkuepäivät osuvat matkallesi. Jos varaat hotellin kulkueiden varrelta, selvitä, pääseekö taksi ovelle saapumisiltana. Tarkista myös kävelyreitti pysäkiltä matkalaukun kanssa. Katso <a href="https://www.jerez.es/semana-santa-de-jerez">Semana Santan päivät</a> ja <a href="https://alicanteturismo.com/fiestas/semana-santa-de-alicante/">Alicanten kulkueet</a>. Varmista tarkat reitit lähempänä matkaa.</p>
    <a class="mar-jump" href="#maaliskuun-hinta">Vertaa Alicanten ja Málagan lomaviikkoa ↓</a>
  </section>`;
}
const flight="https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_march_agp&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F";
const taxi="https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_march_alc_ride&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-alicante";
const input=(label,value)=>`<label>${label} (€)<input type="text" inputmode="decimal" maxlength="10" autocomplete="off" value="${value}"></label>`;
function offer(id,ad){
  const d=trips.find(x=>x.id===id);
  const alc=id==="alicante";
  const stay=staySearch(id,"eo-mar-"+id);
  const {costs:c}=weekExample(id,alc?"viikko-3-1":"viikko-1-1");
  return `<article data-march="${id}">
    <h3>${d.name}</h3>
    <p><strong>Yön alin ${fmt(d.year[2][1])} °C · meri ${fmt(d.year[2][2])} °C</strong></p>
    <p>${alc?'Valitse Alicante, jos kaipaat pitkiä rantakävelyjä. Ota <a href="/artikkelit/alicanten-lentokentalta-keskustaan/">C6-bussi keskustaan</a> ja lähde ratikalla San Juaniin.':'Valitse Málaga, jos haluat yhdistää museot ja retken Fuengirolaan. <a href="/artikkelit/malagan-lentokentalta-fuengirolaan/">C1-junalla</a> pääset kentältä myös Málagan keskustaan.'}</p>
    <fieldset hidden><legend>${d.name} kahdelle</legend>
      ${input("Menopaluulennot",c.flight)}${input("Majoitus, 6 yötä",c.stay)}${input("Ruoka päivässä",c.shop+c.meal)}${input("Kenttämatkat ja paikallisliikenne",c.transfer)}${input("Retket ja pääsyliput",c.visit)}
      <output></output>
      <a data-next="maaliskuu-${id}" href="/budjetti/?kohde=${id}&amp;esimerkki=maaliskuu#lomabudjetti">Siirrä hinnat lomabudjettiin</a>
    </fieldset>
    <details><summary>Hae hinnat · ${d.name}</summary>
    ${alc?'<a href="#maaliskuun-haut">Lennot ja hotellit Alicantessa ↑</a>':ad(flight,"Kiwi.com","Lennot Helsingistä Málagaan")+ad(hotelSearch(id,"eo-mar-h-malaga").href,"Expedia","Málagan hotellit")}
    ${ad(stay.href,"Interhome",stay.label)}
    ${alc?ad(taxi,"Kiwitaxi","Kyyti Alicanten lentoasemalta keskustaan"):'<a href="/kohteet/malaga/#linnoitukset">Alcazaban ja Gibralfaron liput</a>'}
    </details>
  </article>`;
}
export function marchPrices(ad){
  return `<section class="mar" id="maaliskuun-hinta" aria-labelledby="mar-cost">
    <h2 id="mar-cost">Alicante vai Málaga maaliskuussa?</h2>
    <p>Molemmissa päivän ylin on keskimäärin 19,6 °C. Maaliskuussa sadetta kertyy Alicantessa 23 mm ja Málagassa 52 mm. Jos haluat uida joka päivä, <a href="#lammitetty-allas">tarkista altaan lämmitys</a>.</p>
    <div hidden id="mar-help"><p>Vertaa kahden aikuisen lomaviikkoa samoille matkapäiville. Vaihda esimerkkisummat omiin tarjouksiisi. Anna ruoka yhdeltä päivältä ja muut hinnat koko matkalta. Sisällytä matkatavarat lentoihin.</p><button type="button">Palauta esimerkkihinnat</button></div>
    <div class="mar-pair">${offer("alicante",ad)}${offer("malaga",ad)}</div>
    <p role="status"></p><a class="mar-jump" href="/artikkelit/malaga-vai-alicante/">Vertaa kaupunkien rantoja ja liikkumista</a>
    <script type="module" src="/assets/march.mjs"></script>
  </section>`;
}
