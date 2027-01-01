import {features} from "./month-weeks.mjs";
import {weeks,displayWeek} from "../public/assets/spring-break.mjs";
import {towns} from "../public/assets/week-math.mjs";
import {guides,guideUrl} from "../public/assets/month-weeks.mjs";
export function springBreak(data,options){
  const weeksHtml=weeks(data,"alicante","15",22,false);
  return `<section id="kevat" aria-labelledby="season-heading">
${weeksHtml.map(w=>`<span class="wk-anchor" id="kevat-${w.month}" aria-hidden="true"></span>`).join("")}
${Object.entries(features).flatMap(([m,[id]])=>[0,1,2].map(i=>`<span class="wk-anchor" id="viikot-${m}-${id}-${i}" aria-hidden="true"></span>`)).join("")}
${[8,9,10].map(i=>`<span class="wk-anchor" id="hiihtoviikko-${i}" aria-hidden="true"></span><span class="wk-anchor" id="hiihtoviikko-${i}-alicante" aria-hidden="true"></span>`).join("")}
<p class="eyebrow">Tammikuusta kesäkuuhun · 7 päivää</p>
<h2 id="season-heading">Mikä viikko sopii lomallesi?</h2>
<p>Vertaa, kuinka usein viikkoon osui vähintään neljä toiveesi mukaista päivää.</p>
<div id="season-static"><p>Ota JavaScript käyttöön, jos haluat vaihtaa viikkoa tai vertailla hintoja.</p><p>Alicante kuun puolivälissä · päivän ylin vähintään 22 °C</p>
<div class="season-weeks">${weeksHtml.map(w=>`<div class="season-data">${displayWeek(w)}<a href="${guideUrl(w.month)}">${guides[w.month][0]} Espanjassa</a></div>`).join("")}</div></div>
<div id="season-tool" hidden>
<div class="season-fields">
<label for="season-mode">Vertailu<select id="season-mode"><option value="all">Tammi–kesäkuu</option><option value="ski">Hiihtolomaviikot 8–10</option>${weeksHtml.map(w=>`<option value="${w.month}">${w.label} · kolme viikkoa</option>`).join("")}</select></label>
<label for="season-city">Kohde<select id="season-city">${Object.entries(towns).map(([id,name])=>`<option value="${id}">${name}</option>`).join("")}</select></label>
<label for="season-slot">Lomaviikko<select id="season-slot"><option value="1">1.–7. päivä</option><option value="15" selected>15.–21. päivä</option><option value="last">Viimeiset 7 päivää</option></select></label>
<label for="season-low">Päivän ylin vähintään<select id="season-low">${options(16,30,22," °C")}</select></label>
</div>
<label class="wk-check" for="season-rain"><input type="checkbox" id="season-rain"> Laske mukaan vain päivät, joina satoi alle 1 mm</label>
<p id="season-ski" hidden>Viikot 8–10 vuonna 2027 alkavat maanantaina. <a href="/artikkelit/hiihtoloma-espanjassa/">Tarkista oman koulusi lomapäivät ja katso vinkit allaslomalle</a>.</p>
<p>Valitse viikko, jolle haluat laskea hinnan.</p>
<div class="season-weeks">${weeksHtml.map(w=>`<button type="button" data-month="${w.month}"><span class="season-data"></span><strong class="season-sum"></strong></button>`).join("")}</div>
<div class="season-price" id="season-price">
<div><h3 id="season-title" aria-live="polite"></h3>
<p id="season-advice"></p><p>Syötä koko seurueen hinnat lisämaksuineen. Voit vaihtaa viikkoa ja palata hintoihin, kunnes lataat sivun uudelleen.</p>
<a id="season-search" href="#wk-travel">Tarkista hinnat ↓</a> <a id="season-guide" href="/artikkelit/">Kuukausiopas</a></div>
<div><div class="season-fields">
<label for="season-adults">Aikuisia<select id="season-adults">${options(1,12,2)}</select></label>
<label for="season-children">Lapsia<select id="season-children">${options(0,12,0)}</select></label>
<label for="season-flight">Lennot, €<input inputmode="decimal" id="season-flight" autocomplete="off" placeholder="Meno–paluu"></label>
<label for="season-stay">Majoitus, €<input inputmode="decimal" id="season-stay" autocomplete="off" placeholder="6 yötä"></label>
</div><p id="season-total" role="status"></p><a id="season-budget" href="/budjetti/#lomabudjetti">Jatka lomabudjettiin →</a></div>
</div></div>
<p class="season-source">Luvut perustuvat vuosien 2002–2026 havaintoihin samoilta kalenteripäiviltä. Yksittäisen viikon sää voi poiketa keskiarvosta. Päivien määrä on keskiarvo täysiltä havaintoviikoilta. Meriveden lämpö on koko kuukauden keskiarvo. <a href="/meriveden-lampotila-espanjassa/">Meriveden lämpötilat</a> · <a href="#menetelma">Lähteet ja laskutapa</a></p></section>`;
}
