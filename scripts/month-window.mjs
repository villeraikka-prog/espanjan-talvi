import { trips } from "../public/assets/trip-data.mjs";
import { monthNames, monthWindow, swimStart } from "../public/assets/month-window.mjs";

const features = {
  1: ["alicante", "Tammikuu vai helmikuu?", "Alicantessa helmikuun päivät ovat hieman lämpimämpiä, mutta meri on silloin talven viileimmillään. Jos haluat leutoja iltoja, katso myös Cádizia. Sen tammikuun yölämpötila on keskimäärin noin kolme astetta Alicantea korkeampi."],
  2: ["fuengirola", "Helmikuu vai maaliskuu?", "Fuengirolassa kuukauden odotus kannattaa, jos vietät päivät ulkona. Málagan lentoasemalla päivän ylin nousee 17,7 asteesta 19,6 asteeseen. Fuengirolan edustalla meri lämpenee vain 0,2 astetta."],
  3: ["malaga", "Maaliskuu vai huhtikuu?", 'Málagassa päivän ylin nousee maaliskuun 19,6 asteesta huhtikuun 21,4 asteeseen. Meri jää vielä noin 16 asteeseen. <a href="/kohteet/benidorm/?kuukausi=3&amp;vertaa=4#kuukausivertailu">Benidormin edustalla</a> vesi on maaliskuussa keskimäärin 14,5 °C. Uimalomaa varten vertaa myös <a href="/artikkelit/espanja-syyskuussa/">syyskuun rantoja</a>.'],
  4: ["alicante", "Huhtikuu vai toukokuu?", "Alicantessa kuukauden odotus tuo lähes kolme astetta lisää päivälämpöä. Meri lämpenee 2,5 astetta. Vertaa maaliskuuta, huhtikuuta ja toukokuuta omassa kohteessasi ja katso, milloin vesi on sinulle tarpeeksi lämmintä."],
  5: ["torrevieja", "Toukokuu vai kesäkuu?", "Torreviejassa toukokuu sopii pitkiin kävelyihin. Jos haluat uida yli 20-asteisessa vedessä, kesäkuu on parempi valinta. Meriveden keskiarvo nousee 18,3 asteesta 21,6 asteeseen."],
  6: ["alicante", "Kesäkuu vai heinäkuu?", "Alicantessa meri lämpenee kuukaudessa keskimäärin runsaat kolme astetta. Jos haluat kävellä päivällä linnalle, kesäkuu on viileämpi. Pitkiin uintiretkiin heinäkuu tarjoaa lämpimämpää vettä."],
  9: ["alicante", "Syyskuu vai lokakuu?", "Alicantessa lokakuu sopii sinulle, jos haluat yhdistää kaupunkikävelyt ja uimisen. Päivän ylin laskee noin 25 asteeseen, mutta meri on vielä keskimäärin 22-asteista. Málagan edustalla vesi jää lokakuussa alle 20 asteen."],
};
export function renderMonthWindow(month) {
  const [id, title, lead] = features[month];
  const place = trips.find(d => d.id === id);
  const data = monthWindow(place, month);
  const options = [...trips].sort((a,b)=>a.name.localeCompare(b.name,"fi")).map(d =>
    `<option value="${d.id}"${d.id === id ? " selected" : ""}>${d.name}</option>`).join("");
  const headers = [-1,0,1].map(offset => {
    const name = monthNames[(month + offset + 11) % 12];
    return `<th scope="col"><span>${name}</span><span class="mw-suffix">kuu</span></th>`;
  }).join("");
  return `<section class="mw-panel" id="matka-aika" data-month-window="${month}" aria-labelledby="mw-title">
    <div><p class="eyebrow">Jos matkasi ajankohta joustaa</p><h2 id="mw-title">${title}</h2>
      <p>${lead}</p>
      <a class="mw-planner" href="/minne-espanjaan/?kuukausi=${month}#valitsin">${month === 4 ? "Minne huhtikuussa?" : `Valitse ${monthNames[month-1].toLowerCase()}kuun lomakohde`} →</a>
      <p class="mw-hint">Kohdevalitsimessa voit asettaa oman lämpörajan ilmalle ja merivedelle.</p>
    </div>
    <div class="mw-weather">
      <label hidden for="mw-place">Vaihda vertailukohdetta<select id="mw-place">${options}</select></label>
      <table><caption>${place.name}</caption><thead><tr><th scope="col">Kuukausi</th>${headers}</tr></thead>
      <tbody>${data.cells.map(([label,...row])=>`<tr><th scope="row">${label}</th>${row.map(value=>`<td>${value}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <p data-window-change>${data.change}</p>
      <p data-window-sea role="status">${data.sea}</p>
${month === 4 ? `      <div class="mw-swim">
        <label hidden for="mw-limit">Minulle sopiva meriveden lämpötila<select id="mw-limit">${[16,18,20,22,24].map(t=>`<option value="${t}"${t===20?" selected":""}>${t} °C</option>`).join("")}</select></label>
        <p data-swim-result role="status">${swimStart(place,20)}</p>
        <p class="mw-hint">Vertailu alkaa huhtikuusta. Kuukausikeskiarvo ei ennusta yksittäisen päivän uintikeliä.</p>
      </div>
` : ""}      <p class="mw-hint">Päivä ja yö ovat ylimpien ja alimpien lämpötilojen keskiarvoja. Sade on koko kuukauden kertymä. <span data-window-source>${data.source}</span></p>
      <a data-window-link href="${data.href.replace("&","&amp;")}">${place.name} · koko vuosi ja lähteet →</a>
    </div>
    <script type="module" src="/assets/month-window.mjs"></script>
  </section>`;
}
