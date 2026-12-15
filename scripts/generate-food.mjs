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
