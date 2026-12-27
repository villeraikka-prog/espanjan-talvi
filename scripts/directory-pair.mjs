import { trips } from "../public/assets/trip-data.mjs";
import { linkForBudget, pairs } from "../public/assets/directory-choices.mjs";

const towns=new Map(trips.map(t=>[t.id,t]));
const months="Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const degrees=n=>n.toFixed(1).replace(".",",")+" °C";
const score=n=>String(n).replace(".",",")+" / 5";
export const shortcut = (a,b,label) => `<a href="#kohdepari" hidden data-pair="${a},${b}">${label || `${towns.get(a).name} vai ${towns.get(b).name}? →`}</a>`;

export function directoryPair(groups) {
  const initial=["alicante","malaga"];
  const selection=initial.map(key=>towns.get(key));
  const options=id=>groups.map(g=>`<optgroup label="${g.name}">${g.destinations.map(t=>`<option value="${t.id}"${t.id===id?" selected":""}>${t.name}</option>`).join("")}</optgroup>`).join("");
  const metrics=[
    ["Päivä",t=>degrees(t.year[4][0])],["Yö",t=>degrees(t.year[4][1])],
    ["Meri",t=>degrees(t.year[4][2])],["Sadetta",t=>t.year[4][3]+" mm"],
    ["Kävely",t=>score(t.scores.walkability)],["Julkinen liikenne",t=>score(t.scores["public-transport"])],
  ];
  return `<section class="pair" id="kohdepari" aria-labelledby="pair-title" tabindex="-1">
    <h2 id="pair-title">Vertaa kahta lomakohdetta</h2>
    <p>Missä merivesi on lämpimämpää? Kummassa pärjäät paremmin ilman autoa? Valitse matkakuukausi ja vertaa kohteita rinnakkain.</p>
    <div class="pair-form" hidden>
      <label for="pair-first">Ensimmäinen kohde<select id="pair-first">${options(initial[0])}</select></label>
      <label for="pair-second">Toinen kohde<select id="pair-second">${options(initial[1])}</select></label>
      <label for="pair-month">Matkakuukausi<select id="pair-month">${months.map((m,i)=>`<option value="${i+1}"${i===4?" selected":""}>${m}</option>`).join("")}</select></label>
    </div>
    <div class="pair-columns">
      <div>
        <table aria-describedby="pair-note">
          <caption id="pair-status" role="status">Toukokuu · Alicante ja Málaga</caption>
          <thead><tr><th scope="col">Kohde</th>${selection.map(t=>`<th scope="col"><a href="/kohteet/${t.id}/">${t.name}</a></th>`).join("")}</tr></thead>
          <tbody>${metrics.map(([label,read])=>`<tr><th scope="row">${label}</th>${selection.map(t=>`<td>${read(t)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
        <p id="pair-note" hidden></p>
        <details class="pair-about"><summary>Mistä luvut tulevat?</summary>
          <p>Päivä ja yö kertovat kuukauden keskimääräisen ylimmän ja alimman lämpötilan. Sademäärä on koko kuukaudelta. Meriveden lämpötila on rannikon edustalta. Luvut ovat pitkän ajan keskiarvoja. Sääasema voi sijaita toisessa kaupungissa.</p>
          <div id="pair-sources">${selection.map(t=>`<a href="/kohteet/${t.id}/#${t.id}-sources-title">${t.name} · ${t.station} (${t.period})</a>`).join("")}</div>
          <p>Kävelyn ja joukkoliikenteen arviot ovat asteikolla 1–5. <a href="/toimitusperiaatteet/#arviointiperusteet">Näin arvioimme kohteita</a>.</p>
        </details>
      </div>
      <div class="pair-tips">
        ${selection.map(t=>`<article class="pair-info"><h3>${t.name}</h3><p>${t.good}</p><a href="/kohteet/${t.id}/#majoitusalueet">Katso majoitusalueet →</a></article>`).join("")}
        <a id="pair-story" href="/artikkelit/malaga-vai-alicante/">Alicante vai Málaga? Lue kohdevertailu →</a>
      </div>
    </div>
    <div class="pair-actions">
      <a id="pair-budget" href="${linkForBudget(...initial).replaceAll("&","&amp;")}">Vertaa matkojen hintoja →</a>
      <a id="pair-weather" href="/?kuukausi=5&amp;kohteet=alicante,malaga#comparison-results">Vertaa säätä ja vuokria</a>
    </div>
    <details id="pair-stays" hidden>
      <summary>Vertaa majoitusta molemmissa kohteissa</summary>
      <p>Syötä molempiin hakuihin samat päivät ja matkustajat. Kirjaa loppuhinnat maksuineen budjettilaskuriin. Haut aukeavat uuteen välilehteen. Voimme saada varauksesta palkkion.</p>
      <div class="pair-searches"></div>
    </details>
    <details class="pair-about"><summary>Seitsemän valmista kohdevertailua</summary>
      <ul>${pairs.map(([a,b,path])=>`<li><a href="${path}">${towns.get(a).name} vai ${towns.get(b).name}?</a></li>`).join("")}</ul>
    </details>
  </section>`;
}
