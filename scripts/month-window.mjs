import { trips } from "../public/assets/trip-data.mjs";
import { monthNames, monthWindow } from "../public/assets/month-window.mjs";
import { springPanel } from "./spring.mjs";

const features = {
  1: ["alicante", "Tammikuu vai helmikuu?", "Alicantessa helmikuun päivät ovat hieman lämpimämpiä, mutta meri on silloin talven viileimmillään. Jos haluat leutoja iltoja, katso myös Cádizia. Sen tammikuun yölämpötila on keskimäärin noin kolme astetta Alicantea korkeampi."],
  2: ["fuengirola", "Helmikuu vai maaliskuu?", "Fuengirolassa kuukauden odotus kannattaa, jos vietät päivät ulkona. Málagan lentoasemalla päivän ylin nousee 17,7 asteesta 19,6 asteeseen. Fuengirolan edustalla meri lämpenee vain 0,2 astetta."],
  3: ["malaga"],
  4: ["alicante"],
  5: ["torrevieja"],
  6: ["alicante"],
  9: ["alicante", "Syyskuu vai lokakuu?", "Alicantessa voit lokakuussa yhdistää kaupunkikävelyn ja uinnin. Päivän ylin lämpötila on keskimäärin noin 25 astetta ja merivesi vielä 22-asteista. Málagan edustalla veden lämpötila jää jo alle 20 asteen."],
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
  const adjacent = `      <table><caption>${place.name}</caption><thead><tr><th scope="col">Kuukausi</th>${headers}</tr></thead>
      <tbody>${data.cells.map(([label,...row])=>`<tr><th scope="row">${label}</th>${row.map(value=>`<td>${value}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <p data-window-change>${data.change}</p>
      <p data-window-sea role="status">${data.sea}</p>
      <p class="mw-hint">Päivä ja yö ovat ylimpien ja alimpien lämpötilojen keskiarvoja. Sade on koko kuukauden kertymä. <span data-window-source>${data.source}</span></p>
      <a data-window-link href="${data.href.replace("&","&amp;")}">${place.name} · koko vuosi ja lähteet →</a>`;
  if (month>=3 && month<=6) return springPanel(month,place,options,adjacent);
  return `<section class="mw-panel" id="matka-aika" data-month-window="${month}" aria-labelledby="mw-title">
    <div><p class="eyebrow">Jos matkasi ajankohta joustaa</p><h2 id="mw-title">${title}</h2>
      <p>${lead}</p>
      <a class="mw-planner" href="/minne-espanjaan/?kuukausi=${month}#valitsin">${`Valitse ${monthNames[month-1].toLowerCase()}kuun lomakohde`} →</a>
      <p class="mw-hint">Kohdevalitsimessa voit asettaa oman lämpörajan ilmalle ja merivedelle.</p>
    </div>
    <div class="mw-weather">
      <label hidden for="mw-place">Vaihda vertailukohdetta<select id="mw-place">${options}</select></label>
${adjacent}
    </div>
    <script type="module" src="/assets/month-window.mjs"></script>
  </section>`;
}
