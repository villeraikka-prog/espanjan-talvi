import { readFileSync,writeFileSync } from "node:fs";
import { MAPA_FOOD_PRODUCTS as products, MAPA_FOOD_REGIONS as regions, MAPA_FOOD_PERIOD, calculateMapaFoodMetrics, sampleBasket, basketTotals, euro } from "../public/assets/elinkustannukset.mjs";

const file = new URL("../public/elinkustannukset/index.html",import.meta.url);
const html = readFileSync(file,"utf8").replaceAll("\r\n","\n");
const number = (v,n) => v.toLocaleString("fi-FI",{minimumFractionDigits:n,maximumFractionDigits:n});
const labels = ["Espanja","Valencian alue","Murcian alue","Andalusia"];
const totals = basketTotals(sampleBasket);
const fields = products.map(({id,name,unit})=>`
            <label for="basket-${id}">${id==="milk"?"Maito":name} (${unit.slice(2)})<input data-item="${id}" id="basket-${id}" type="text" inputmode="${id==="eggs"?"numeric":"decimal"}" value="${String(sampleBasket[id]).replace(".",",")}" aria-describedby="basket-error"></label>`).join("");
const rows = products.map(product=>{
  const cells = regions.map((region,i)=>{
    const {average,index} = calculateMapaFoodMetrics(product,region);
    return `<td role="cell" data-region="${labels[i]}"><span class="cost-food-cell-price">${number(average,3)} ${product.unit}</span><span class="cost-food-cell-index${i?"":" cost-food-baseline"}">Indeksi ${number(index,1)}</span></td>`;
  }).join("");
  return `<tr role="row" data-product-id="${product.id}"><th role="rowheader" scope="row">${product.name}<span class="cost-food-definition">${product.definition}</span></th>${cells}</tr>`;
}).join("\n");
const block = `<!-- food:start -->
        <div id="ruokakori" class="basket">
          <h3>Paljonko ostoskorisi maksaisi Espanjassa?</h3>
          <p>Yhden hengen esimerkkikori maksaa Espanjan vuoden 2025 keskihinnoilla <strong>${euro(totals[0])}</strong>. Muuta määriä oman ostoslistasi mukaan.</p>
          <noscript>Voit vertailla esimerkkihintoja ilman JavaScriptiä. Määrien muuttaminen vaatii JavaScriptin.</noscript>
          <fieldset disabled>
            <legend>Muokkaa määriä</legend>
            <div class="basket-buttons">
              <button type="button" data-size="1">Yhdelle</button><button type="button" data-size="2">Kahdelle</button><button type="button" data-size="0">Tyhjennä</button>
            </div>
            <p class="small-note">Kahden hengen korissa on kaksinkertaiset määrät. Käytä kiloja, litroja ja kappaleita. Esimerkiksi 250 g on 0,25 kg. Tyhjä kenttä vastaa nollaa.</p>
            <div class="basket-items">${fields}
            </div>
            <p id="basket-error" role="alert"></p>
          </fieldset>
          <h4>Ostoskorisi hinta alueittain</h4>
          <div class="basket-totals" role="status" aria-atomic="true">${labels.map((label,i)=>`
            <div><span>${label}</span><strong data-sum>${euro(totals[i])}</strong></div>`).join("")}
          </div>
          <p class="small-note">Laskuri pyöristää vasta loppusumman. <a href="/kohteet/alicante/">Alicante</a> kuuluu Valencian alueeseen, <a href="/kohteet/aguilas/">Águilas</a> Murcian alueeseen ja <a href="/kohteet/malaga/">Málaga</a> Andalusiaan. Aluekeskiarvot eivät kerro yksittäisen kaupan hintoja.</p>
        </div>
        <section class="food-plan" id="paivabudjetti" aria-labelledby="fp-title">
          <h2 id="fp-title">Mitä lomapäivä maksaa yhdelle tai kahdelle?</h2>
          <p>Esimerkiksi Alicantessa Lunzar Barin aamupala maksaa 4,20 €. Hintaan kuuluu kahvi ja paahtoleipä serranokinkulla, tomaatilla ja oliiviöljyllä. Kana-caesarsalaatti ja puolen litran vesi maksavat yhteensä 13,50 €. Näistä tulee päivässä <strong>17,70 € hengeltä</strong>. Lisää illallisen ainekset <a href="#ruokakori">ostoslistaan</a> tai nosta ravintolasummaa.</p>
          <p>Maitokahvi erikseen maksaa Lunzarissa 1,70 € ja Harry’sissa 2 €. Hinnat ovat esimerkkejä kahdesta kahvilasta. <a href="https://lunzarbar.com/es/carta">Lunzarin ruokalista</a> ja <a href="https://www.harryscoffee.es/carta.html">Harry’sin hinnasto</a> tarkistettu 23.12.2026.</p>
          <div id="fp-tool" hidden>
            <h3>Sama ostoslista Suomessa ja Espanjassa</h3>
            <p>Yllä oleva kori kattaa koko seurueen ostokset yhdellä kauppareissulla. Valitse ostoskertojen määrä viikossa. Henkilömäärän vaihto palauttaa esimerkkikorin. Korin muuttaminen tyhjentää kuitin hinnan.</p>
            <div class="fp-fields">
              <label for="fp-people">Seurue<select id="fp-people"><option value="1">Yksi henkilö</option><option value="2">Kaksi henkilöä</option></select></label>
              <label for="fp-times">Ostoskertoja viikossa<select id="fp-times"><option>1</option><option selected>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option></select></label>
              <label for="fp-receipt">Sama kori Suomessa (€)<input id="fp-receipt" inputmode="decimal" type="text" placeholder="Oma kuitti, jos tiedät"></label>
            </div>
            <p class="small-note">Ilman kuittia laskuri arvioi Suomen hinnan kertomalla Espanjan valtakunnallisen korihinnan Eurostatin vuoden 2025 indeksien suhteella 105,7 / 94,9. Tämä on karkea arvio koko ruokaryhmästä. Tuotekohtaiset hintaerot voivat olla aivan toiset. <a href="#suomi">Katso erot tuoteryhmittäin</a>.</p>
            <div class="fp-sums" role="status" aria-atomic="true">
              <span>Espanja / viikko<b id="fp-week"></b></span><span><span id="fp-source"></span> / viikko<b id="fp-reference"></b></span><span>Espanja / kk<b id="fp-month"></b></span>
              <strong id="fp-difference"></strong>
            </div>
            <h3>Lisää muut kulut</h3>
            <p>Vaihda esimerkkihinnat omiin arvioihisi. Majoitus on koko seurueelle. Jos aamupala kuuluu huonehintaan, vähennä se ravintolakuluista.</p>
            <div class="fp-fields">
              <label for="fp-meals">Kahvilat ja ravintolat<br>€/henkilö päivässä<input id="fp-meals" type="text" inputmode="decimal" value="17,70"></label>
              <label for="fp-bus">Paikallismatkat<br>€/henkilö päivässä<input id="fp-bus" type="text" inputmode="decimal" value="3"></label>
              <label for="fp-room">Majoitus yhteensä<br>€/yö<input id="fp-room" type="text" inputmode="decimal" value="80"></label>
            </div>
            <p id="fp-error" role="alert"></p>
            <div class="fp-sums fp-total" role="status" aria-atomic="true"><strong id="fp-label"></strong><span>Päivässä<b id="fp-daily"></b></span><span>7 päivää ja 7 yötä<b id="fp-seven"></b></span></div>
            <p>Viikon hinta lasketaan ennen päiväsumman pyöristystä. Kuukausiarvio perustuu 52 viikkoon vuodessa. Lisää lennot, retket ja kenttämatkat <a href="/budjetti/#lomabudjetti">lomabudjettiin</a>.</p>
          </div>
        </section>
        <details class="basket-prices" open>
          <summary>Ruokakaupan hinnat tuoteryhmittäin</summary>
          <div class="table-wrap cost-food-table-wrap" role="region" aria-label="Ruoan keskihinnat ja indeksit" tabindex="0">
            <table id="cost-food-table" class="cost-food-table" role="table">
              <caption id="cost-food-caption">Kotitalouksien maksamat keskihinnat · MAPA ${MAPA_FOOD_PERIOD} · Espanja = 100</caption>
              <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Tuoteryhmä ja yksikkö</th>${labels.map(label=>`<th role="columnheader" scope="col">${label}<small>Hinta · indeksi</small></th>`).join("")}</tr></thead>
              <tbody role="rowgroup" id="cost-food-rows">${rows}</tbody>
            </table>
          </div>
        </details>
        <!-- food:end -->`;
const pattern = /<!-- food:start -->[\s\S]*?<!-- food:end -->/;
if (!pattern.test(html)) throw Error("Missing food section");
const next = html.replace(pattern,block);
if (process.argv.includes("--check")) {
  if (next!==html) throw Error("Run node scripts/generate-food.mjs");
} else writeFileSync(file,next);
