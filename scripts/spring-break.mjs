import {weeks,displayWeek} from "../public/assets/spring-break.mjs";
import {towns} from "../public/assets/week-math.mjs";
import {guides,guideUrl} from "../public/assets/month-weeks.mjs";
export function springBreak(data,options){
  const weeksHtml=weeks(data,"alicante","15",22,false);
  return `<section id="kevat" aria-labelledby="season-heading">
${weeksHtml.map(w=>`<span class="wk-anchor" id="kevat-${w.month}" aria-hidden="true"></span>`).join("")}
<p class="eyebrow">Maaliskuusta kesäkuuhun · 7 päivää</p>
<h2 id="season-heading">Milloin Espanjaan keväällä?</h2>
<p>Kuinka monena vuonna toivomasi lämpötila saavutettiin ainakin neljänä päivänä seitsemästä? Vertaa myös meriveden lämpöä, jos haluat uida.</p>
<div id="season-static"><p>Alicante kuun puolivälissä · päivän ylin vähintään 22 °C</p>
<div class="season-weeks">${weeksHtml.map(w=>`<div class="season-data">${displayWeek(w)}<a href="${guideUrl(w.month)}">${guides[w.month][0]} Espanjassa</a></div>`).join("")}</div></div>
<div id="season-tool" hidden>
<div class="season-fields">
<label for="season-city">Kohde<select id="season-city">${Object.entries(towns).map(([id,name])=>`<option value="${id}">${name}</option>`).join("")}</select></label>
<label for="season-slot">Lomaviikko<select id="season-slot"><option value="1">Kuun alku</option><option value="15" selected>Kuun puoliväli</option><option value="last">Kuun loppu</option></select></label>
<label for="season-low">Päivän ylin vähintään<select id="season-low">${options(16,30,22," °C")}</select></label>
</div>
<label class="wk-check" for="season-rain"><input type="checkbox" id="season-rain"> Laske mukaan vain päivät, joina satoi alle 1 mm</label>
<p>Valitse viikko ja vertaa omia tarjouksiasi.</p>
<div class="season-weeks">${weeksHtml.map(w=>`<button type="button" data-month="${w.month}"><span class="season-data"></span><strong id="season-sum-${w.month}"></strong></button>`).join("")}</div>
<div class="season-price">
<div><h3 id="season-title" aria-live="polite"></h3>
<p>Syötä koko seurueen hinnat lisämaksuineen. Hinnat säilyvät tässä näkymässä kullekin kohteelle, viikolle ja seurueelle erikseen, kunnes lataat sivun uudelleen.</p>
<a id="season-search" href="#wk-travel">Tarkista hinnat ↓</a> <a id="season-guide" href="/artikkelit/">Kuukausiopas</a></div>
<div><div class="season-fields">
<label for="season-adults">Aikuisia<select id="season-adults">${options(1,12,2)}</select></label>
<label for="season-children">Lapsia<select id="season-children">${options(0,12,0)}</select></label>
<label for="season-flight">Lennot, €<input inputmode="decimal" id="season-flight" autocomplete="off" placeholder="Meno–paluu"></label>
<label for="season-stay">Majoitus, €<input inputmode="decimal" id="season-stay" autocomplete="off" placeholder="6 yötä"></label>
</div><p id="season-total" role="status"></p><a id="season-budget" href="/budjetti/#lomabudjetti">Jatka lomabudjettiin →</a></div>
</div></div>
<p class="season-source">Luvut perustuvat vuosien 2002–2026 havaintoihin. Päivien määrä on keskiarvo täysiltä havaintoviikoilta. Meriveden lämpö on koko kuukauden keskiarvo. <a href="/meriveden-lampotila-espanjassa/">Meriveden lämpötilat</a> · <a href="#menetelma">Lähteet ja laskutapa</a></p></section>`;
}
