import { trips } from "../public/assets/trip-data.mjs";

const stations = [
  ["alicante","Alicante"], ["torrevieja","Alicante-Elche (kenttä)"],
  ["malaga","Málaga (kenttä)"], ["almeria","Almería (kenttä)"],
  ["cadiz","Cádiz"], ["valencia","Valencia"], ["murcia","Murcia (sisämaa)"], ["huelva","Huelva"]
].map(([id,label]) => ({...trips.find(t => t.id === id), label}));
const coast = trips.filter(t => t.id !== "murcia").map(t => ({...t, label:t.name}));
const names = "Tammi Helmi Maalis Huhti Touko Kesä Heinä Elo Syys Loka Marras Joulu".split(" ").map(n=>n+"kuu");
const metrics = ["Lämpimin päivä","Lämpimin yö","Lämpimin meri","Vähiten sadetta"];
const guides = [1,2,3,4,5,9];
const units = (value,k) => k===3 ? value+" mm" : value.toFixed(1).replace(".",",")+" °C";
export function leaders(m,k) {
  const ranked = (k===2 ? coast : stations).map(({id,label,year}) => ({id,label,value:year[m][k]}))
    .sort((a,b) => (k===3 ? 1 : -1)*(a.value-b.value) || a.label.localeCompare(b.label,"fi"));
  return ranked.filter((row,i)=>i<3 || row.value===ranked[2].value);
}

function calendar(k) {
  const rows = names.map((name,m) => leaders(m,k));
  const values = rows.map(r=>r[0].value);
  const low = Math.min(...values), high = Math.max(...values);
  return `<div class="warm-year wy-${k}">
    <p class="warm-scale">${["Päivän ylimmän lämpötilan keskiarvo","Yön alimman lämpötilan keskiarvo","Meren pintalämpötilan keskiarvo 23 rannikkokohteen edustalla","Kuukauden sademäärä yhteensä"][k]}. ${k===3 ? "Tummin sävy kertoo pienimmästä sademäärästä." : "Mitä tummempi sävy, sitä lämpimämpää."}</p>
    ${rows.map((rank,m)=>{
      const first=rank[0], ties=rank.filter(r=>r.value===first.value).length;
      const tint=Math.round(4*(k===3 ? high-first.value : first.value-low)/(high-low));
      const guide = guides.includes(m+1) ? `<a href="/artikkelit/espanja-${names[m].toLowerCase()}ssa/">Espanja ${names[m].toLowerCase()}ssa</a>` : "";
      return `<details>
        <summary><strong>${names[m]}</strong><span>${first.label}${ties>1 ? ` <small>+ ${ties-1} samalla lukemalla</small>` : ""}</span><b class="heat-${tint}">${units(first.value,k)}</b></summary>
        <div class="warm-rank">
          ${rank.map(({id,label,value})=>`<a href="/kohteet/${id}/?kuukausi=${m+1}#kuukausivertailu"><span>${label}${k!==2 && id==="torrevieja" ? " · Torreviejan vertailuasema" : ""}</span><b>${units(value,k)}</b></a>`).join("")}
          <p>${guide}${guide ? " · " : ""}<a href="/minne-espanjaan/?kuukausi=${m+1}#valitsin">Rajaa kohteita omilla säätoiveilla</a></p>
        </div>
      </details>`;
    }).join("")}
  </div>`;
}

export const warmYear = {
  id:"lampimimmat", heading:"Missä Manner-Espanjassa on lämpimintä?",
  html:`<p>Valitse, mitä haluat verrata. Avaa kuukausi, niin näet kolme kärkisijaa ja tasatulokset. Ilman lämpöä ja sadetta verrataan kahdeksalla sääasemalla. Murcia on sisämaassa.</p>
  <fieldset class="warm-picker">
    <legend>Vertaa koko vuotta</legend>
    ${metrics.map((label,k)=>`<input type="radio" name="warm" id="warm-${k}"${k===0?" checked":""}><label for="warm-${k}">${label}</label>`).join("")}
    ${metrics.map((_,k)=>calendar(k)).join("")}
  </fieldset>
  <p class="small-note">Luvut ovat pitkän ajan keskiarvoja. Pienet erot voivat kadota jo saman kaupungin sisällä. <a href="#lampotiedot">Mistä luvut tulevat?</a></p>
  <div class="warm-tips">
    <div><h3>Talvella päivällä vai illalla?</h3><p>Tammikuussa Alicanten päivät ovat keskimäärin asteen lämpimämpiä kuin Cádizissa. Yöllä ero kääntyy toisin päin. Cádizissa yön alin on keskimäärin 9,4 °C ja Alicantessa 6,3 °C.</p><a href="/talvehtiminen-espanjassa/#talvivertailu">Vertaa myös talvivuokria</a></div>
    <div><h3>Uimaan touko- vai syyskuussa?</h3><p>Alicanten edustalla meri on toukokuussa keskimäärin 18,4 °C ja syyskuussa 24,8 °C. Jos toivot yli 22-asteista vettä, syyskuu on näistä kahdesta parempi valinta.</p><a href="/meriveden-lampotila-espanjassa/#kalenteri">Katso meriveden vuosikalenteri</a></div>
  </div>
  <details id="lampotiedot"><summary>Lähteet ja vertailun rajat</summary>
    <p>Mukana on kohteita Manner-Espanjan etelä- ja itäosista. Kanariansaaret, Baleaarit ja Pohjois-Espanja jäävät vertailun ulkopuolelle. Kuukauden kärki koskee vain tätä joukkoa.</p>
    <p>AEMETin ilmastotilastot kattavat vuodet 1981–2010, Murciassa ja Huelvassa 1984–2010. Yksi asema voi palvella useaa kohdetta, joten kukin asema on mukana vain kerran. Kenttä tarkoittaa lentoaseman mittauspistettä. Sademäärä ei kerro sadepäivien lukua.</p>
    <p>Meriveden lämpö perustuu NOAA:n OISST-aineistoon vuosilta 1991–2020. Viereiset kohteet voivat jakaa saman 0,25 asteen ruudun. Mar Menorin luvut kuvaavat Välimeren puolta. Rantavedessä lämpö voi poiketa keskiarvosta. Tasatulokset näytetään lukujen esitystarkkuudella aakkosjärjestyksessä.</p>
    <p>Avaa kuukauden kohdelinkki, niin löydät mittauspisteen ja lähteet kohdeoppaasta.</p>
  </details>`
};
