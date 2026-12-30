import { trips } from "../public/assets/trip-data.mjs";
import { limits, monthNames, format } from "../public/assets/weather-match.mjs";

const field = (key,title,initial=0) => {
  const values = limits[key].map(value => `<option value="${value}"${value===initial?" selected":""}>${value ? value+(key==="rain"?" mm":" °C") : "Ei rajaa"}</option>`);
  return `<label for="year-${key}">${title}<select id="year-${key}">${values.join("")}</select></label>`;
};
const cities = [...trips].sort((a,b)=>a.name.localeCompare(b.name,"fi"));
const alicante = trips.find(d=>d.id==="alicante");
export const weatherCalendar = {
  id:"saakalenteri", heading:"Mikä kuukausi sopii lomallesi?",
  html:`<p>Valitse matkakohde ja kerro, millaisesta säästä pidät. Jos kohde on vielä auki, valitse kaikki kohteet ja katso, missä toiveesi täyttyvät.</p>
    <div id="weather-tool" hidden>
      <div class="year-controls">
        <label for="year-city">Matkakohde<select id="year-city"><option value="kaikki">Kaikki 24 kohdetta</option>${cities.map(d=>`<option value="${d.id}"${d.id==="alicante"?" selected":""}>${d.name}</option>`).join("")}</select></label>
        <div class="year-presets" role="group" aria-label="Valmiit säätoiveet">
          <button type="button" data-limits="22,28,0,0">Päivisin 22–28 °C</button>
          <button type="button" data-limits="0,0,22,0">Meri vähintään 22 °C</button>
          <button type="button" data-limits="18,25,0,30">Kävelyloma</button>
          <button type="button" data-limits="0,0,0,0">Poista rajat</button>
        </div>
        <div class="year-fields">
          ${field("air","Päivällä vähintään",22)}
          ${field("heat","Päivällä enintään",28)}
          ${field("water","Merivesi vähintään")}
          ${field("rain","Sadetta enintään / kk")}
        </div>
        <label for="year-car" class="year-car"><input type="checkbox" id="year-car"> Matkustan ilman autoa</label>
        <p id="year-hint">Päivälämpö on päivän ylimmän lämpötilan keskiarvo. Luvut kuvaavat pitkän ajan ilmastoa. Matkaviikon sää voi poiketa niistä.</p>
      </div>
      <p id="year-status" role="status" aria-atomic="true"></p>
      <div id="year-results">
        <p id="year-key"></p>
        <div id="year-grid" role="group" aria-label="Valitse kuukausi tarkempaan vertailuun"></div>
        <div id="year-detail" aria-live="polite"></div>
        <div class="year-actions"><button type="button" id="year-share">Kopioi vertailulinkki</button><span id="year-message" role="status"></span></div>
        <p id="year-source"></p>
      </div>
    </div>
    <div id="year-fallback">
      <h3>Alicanten sää kuukausittain</h3>
      <p>Jos toivot 22–28 asteen päiviä, Alicantessa rajoihin osuvat touko-, kesä- ja lokakuu. Lokakuussa meri on keskimäärin 22-asteinen, toukokuussa vasta 18,4-asteinen.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Alicanten kuukausikeskiarvot">
        <table><caption>Alicante · lämpötilat °C, sademäärä mm/kk</caption>
        <thead><tr><th scope="col">Kuukausi</th><th scope="col">Päivä</th><th scope="col">Yö</th><th scope="col">Meri</th><th scope="col">Sade</th></tr></thead>
        <tbody>${alicante.year.map((values,i)=>`<tr><th scope="row">${monthNames[i]}</th>${values.map(n=>`<td>${format(n)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      </div>
      <p><a href="/kohteet/alicante/#kuukausivertailu">Alicanten sääasema ja lähteet</a> · <a href="#lampimimmat">Vertaa alueita kuukausittain</a></p>
      <noscript>Ota JavaScript käyttöön, jos haluat vaihtaa kohdetta tai säätää rajoja.</noscript>
    </div>
    <p>Jos suunnittelet kevätlomaa, tarkista ensin <a href="/artikkelit/paasiainen-espanjassa/#paivat">pääsiäisen ajankohta Espanjassa</a>. Vuonna 2027 pääsiäisviikko osuu maaliskuulle, joten huhtikuun keskilämpötila voi antaa matkasta liian lämpimän kuvan.</p>
    <p class="small-note">Sademäärä ei kerro, monenako päivänä sataa. Merilämpö on avomeren keskiarvo. <a href="#lampotiedot">Lähteet ja vertailun rajat</a></p>`
};
