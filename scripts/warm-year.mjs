import { trips } from "../public/assets/trip-data.mjs";

const stations = [
  ["alicante","Alicante"], ["torrevieja","Alicante-Elche (kenttä)"],
  ["malaga","Málaga (kenttä)"], ["almeria","Almería (kenttä)"],
  ["cadiz","Cádiz"], ["valencia","Valencia"], ["murcia","Murcia (sisämaa)"], ["huelva","Huelva"]
].map(([id,label]) => ({...trips.find(t => t.id === id), label}));
const coast = trips.filter(t => t.id !== "murcia").map(t => ({...t, label:t.name}));
const names = "Tammi Helmi Maalis Huhti Touko Kesä Heinä Elo Syys Loka Marras Joulu".split(" ").map(n=>n+"kuu");
const metrics = ["Lämpimin päivä","Lämpimin yö","Lämpimin meri","Vähiten sadetta"];
function monthGuide(m){
  if([6,7,11].includes(m))return "";
  const month=names[m].toLowerCase()+"ssa";
  return `<a href="/artikkelit/espanja-${month.replace("ä","a")}/">Espanja ${month}</a>`;
}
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
      const guide=monthGuide(m);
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

import { hotelSearch } from "../public/assets/hotel-search.mjs";
import { offer } from "./booking-choice.mjs";

// AEMET 1981–2010, TM, Tm, R. Airport stations only. Checked 2026-12-31.
const islands=[
  ["Teneriffa, etelä","C429I",[[21.7,15.2,17],[22,15,20],[23.1,15.6,15],[23.1,16,7],[23.9,17,1],[25.4,18.8,0],[27.7,20.2,0],[28.4,21.1,1],[27.9,21.1,4],[26.8,20,12],[24.8,18.2,26],[22.8,16.5,30]]],
  ["Gran Canaria","C649I",[[20.8,15,25],[21.2,15,24],[22.3,15.7,12],[22.6,16.2,6],[23.6,17.3,1],[25.3,19.2,0],[26.9,20.8,0],[27.5,21.6,0],[27.2,21.4,9],[26.2,20.1,16],[24.2,18.1,22],[22.2,16.2,31]]]
];
const notes=[
  "Alicantessa päivät ovat asteen lämpimämpiä kuin Cádizissa, mutta öisin ero kääntyy toisin päin. Cádizissa yöt ovat noin kolme astetta leudompia.",
  "Murcian lämpimät päivät houkuttelevat kaupunkilomalle. Jos haluat myös rantakävelylle, vertaa Huelvaa ja Málagaa. Päivän ylimmät eroavat niissä vain asteen kymmenyksen.",
  "Murciassa päivän ylin lämpötila ylittää maaliskuussa keskimäärin 20 astetta. Cádizissa päivä on pari astetta viileämpi, mutta yöllä lämpötila laskee selvästi vähemmän.",
  "Jos matkan pääasia on ulkoilu, katso myös sadetta. Málagan ja Almerían lentoasemilla päivät ovat yhtä lämpimiä, mutta Almeríassa sataa keskimäärin 17 mm kuukaudessa ja Málagassa 44 mm.",
  "Rannalla voi jo olla lämmintä, vaikka vesi tuntuu viileältä. Alicanten edustalla meri on toukokuussa keskimäärin 18,4 °C. Jos haluat uida pitkään, tarkista myös hotellin altaan lämmitys.",
  "Alicantessa meri lämpenee toukokuusta kesäkuuhun keskimäärin 3,4 astetta. Málagan edustalla kesäkuun lukema jää vielä alle 20 asteen.",
  "Murciassa päivän ylin on keskimäärin 34 °C. Cádizissa vastaava lukema jää alle 28 asteen. Jos haluat kävellä paljon päivällä, rannikko voi sopia sinulle paremmin.",
  "Jos nukut huonosti kuumassa, tarkista makuuhuoneen viilennys. Almerían lentoasemalla jopa vuorokauden alin lämpötila on keskimäärin yli 22 °C.",
  "Syyskuussa meri on Alicanten edustalla lähes yhtä lämmin kuin heinäkuussa. Päivän ylin on samalla laskenut heinäkuusta lähes kaksi astetta.",
  "Alicanten päivät ovat lokakuussa vain hieman toukokuuta lämpimämpiä. Meressä eron huomaa helpommin. Lokakuun keskiarvo on 22 °C, toukokuun 18,4 °C.",
  "Alicante ja Almería jakavat kärkisijan päivän lämmössä. Jos haluat välttää sadetta, katso Almeríaa. Siellä marraskuun sademäärä on 28 mm, Cádizissa 98 mm.",
  "Almerían lentoasemalla päivän ylin jää keskimäärin alle 18 asteen. Jos toivot joululomalle yli 20 asteen päiviä, vertaa eteläistä Teneriffaa ja Gran Canariaa."
];
function monthView(name,m){
  const winners=new Set([0,1].flatMap(k=>{
    const rank=leaders(m,k);
    return rank.filter(r=>r.value===rank[0].value).map(r=>r.id);
  }));
  const places=[...islands.map(([name,,year])=>[name,year[m]]),...[...winners].map(id=>{
    const {label,year}=stations.find(s=>s.id===id);
    const [day,night,,rain]=year[m];
    return [label,[day,night,rain],id];
  })];
  const guide=monthGuide(m);
  return `<details class="sun-month" id="lampokuu-${m+1}">
    <summary>${name}</summary>
    <div class="sun-body">
      <p class="sun-note">${notes[m]}</p>
      <table aria-label="${name} · sääasemien vertailu">
        <thead><tr><th scope="col">Sääasema</th><th scope="col">Päivä</th><th scope="col">Yö</th><th scope="col">Sade</th></tr></thead>
        <tbody>${places.map(([name,values,id])=>`<tr><th scope="row">${id?`<a href="/kohteet/${id}/?kuukausi=${m+1}#kuukausivertailu">${name}</a>`:name}</th>${values.map((n,k)=>`<td>${k===2?n+" mm":n.toFixed(1).replace(".",",")+"°"}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
      <div class="sun-links">${guide}<a href="/meriveden-lampotila-espanjassa/#haku-${m+1}">Merivesi rannikolla</a><a href="#saakalenteri?kohde=kaikki&amp;kk=${m+1}">Kaikki 24 kohdetta</a></div>
    </div>
  </details>`;
}
const hotel=(id,advice)=>{
  const {href,label}=hotelSearch(id,"eo-lampo-"+id);
  return offer(href,"Expedia",label,advice,{noReferrer:true});
};
export const sunny={
  id:"kanaria-vai-manner",heading:"Missä Espanjassa on lämpimintä talvella?",
  html:`<p>Jos toivot tammikuussa yli 20 asteen päiviä, katso ensin Kanariansaaria. Teneriffan eteläisellä lentoasemalla päivän ylin on keskimäärin 21,7 °C ja Gran Canarian lentoasemalla 20,8 °C. Oppaan kahdeksasta Manner-Espanjan vertailuasemasta lämpimin on Alicante (17,0 °C).</p>
  <div class="sun-panel">
    <div class="sun-top" hidden><label for="sun-select">Kanariansaaret vai Manner-Espanja?</label><select id="sun-select">${names.map((n,i)=>`<option value="${i+1}">${n}</option>`).join("")}</select></div>
    <div id="sun-results" aria-live="polite">${names.map(monthView).join("")}</div>
  </div>
  <p class="small-note">Taulukossa ovat kaksi Kanariansaarten lentoasemaa ja ne mantereen sääasemat, joilla päivät tai yöt ovat vertailun lämpimimmät. Päivä ja yö kertovat vuorokauden ylimmän ja alimman lämpötilan keskiarvon (°C). Alin lämpötila voi olla selvästi iltaa viileämpi. Sademäärä on koko kuukauden keskiarvo.</p>
  <details class="sun-source"><summary>Mistä saarten luvut tulevat?</summary><p>Espanjan ilmatieteen laitoksen AEMETin ilmastotilastot vuosilta 1981–2010 kattavat tässä <a href="https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?k=val&amp;l=C429I">Teneriffan eteläisen lentoaseman</a> ja <a href="https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?k=val&amp;l=C649I">Gran Canarian lentoaseman</a>. Rannikon ja vuoriston sää voi erota lentoaseman oloista. <a href="#lampotiedot">Mantereen asemat ja vertailujaksot</a>.</p></details>`
};

export const warmYear = {
  id:"lampimimmat", heading:"Missä Manner-Espanjassa on lämpimintä?",
  html:`<p>Valitse, mitä haluat verrata. Avaa kuukausi, niin näet kolme kärkisijaa ja tasatulokset. Ilman lämpöä ja sadetta verrataan kahdeksalla sääasemalla. Murcia on sisämaassa.</p>
  <fieldset class="warm-picker">
    <legend>Vertaa koko vuotta</legend>
    ${metrics.map((label,k)=>`<input type="radio" name="warm" id="warm-${k}"${k===0?" checked":""}><label for="warm-${k}">${label}</label>`).join("")}
    ${metrics.map((_,k)=>calendar(k)).join("")}
  </fieldset>
  <p class="small-note">Luvut ovat pitkän ajan keskiarvoja. Pienet erot voivat kadota jo saman kaupungin sisällä. <a href="#lampotiedot">Mistä luvut tulevat?</a></p>
  <h3>Missä meri lämpenee ensimmäisenä?</h3>
  <p>Toukokuussa lämpimin kuukausikeskiarvo on Alicanten edustalla 18,4 °C. Kesäkuussa siellä päästään jo 21,8 asteeseen. Jos toivot vähintään 22-asteista merivettä, ensimmäinen tämän rajan saavuttava kuukausi on vertailussamme heinäkuu. <a href="/meriveden-lampotila-espanjassa/#kalenteri">Vertaa uimakauden pituutta rannoittain</a>.</p>
  <h3>Alicante vai Cádiz talvella?</h3>
  <p>Tammikuussa Alicantessa sataa keskimäärin 23 mm ja Cádizissa 69 mm. Päivälämpötilassa eroa on vain aste Alicanten hyväksi. Cádizissa yöt ovat leudompia. Kysy kummassakin kaupungissa ennen varausta, miten huone lämmitetään. <a href="/talvehtiminen-espanjassa/#talvivertailu">Vertaa myös talvivuokria</a>.</p>
  <div class="warm-tips">
    <div><h3>Alicante · ranta ja keskusta</h3><a href="/kohteet/alicante/#aluehinta">Vertaa majoitusalueita kartalla</a>
    ${hotel("alicante","Jos haluat rannalle kävellen keskustasta, etsi hotellia Postiguetin läheltä.")}</div>
    <div><h3>Cádiz · vanhakaupunki</h3><a href="/kohteet/cadiz/">Suunnittele kaupunkipäivä Cádizissa</a>
    ${hotel("cadiz","Jos saavut junalla, tarkista myös kävelyreitti asemalta hotellille.")}</div>
  </div>
  <details id="lampotiedot"><summary>Lähteet ja vertailun rajat</summary>
    <p>Mukana on kohteita Manner-Espanjan etelä- ja itäosista. Mantereen taulukoissa ei ole mukana Kanariansaaria, Baleaareja eikä Pohjois-Espanjaa. <a href="#kanaria-vai-manner">Vertaa erikseen kahta Kanariansaarten asemaa</a>. Kuukauden kärki koskee vain tätä joukkoa.</p>
    <p>AEMETin ilmastotilastot kattavat vuodet 1981–2010, Murciassa ja Huelvassa 1984–2010. Yksi asema voi palvella useaa kohdetta, joten kukin asema on mukana vain kerran. Kenttä tarkoittaa lentoaseman mittauspistettä. Sademäärä ei kerro sadepäivien lukua.</p>
    <p>Meriveden lämpö perustuu NOAA:n OISST-aineistoon vuosilta 1991–2020. Viereiset kohteet voivat jakaa saman 0,25 asteen ruudun. Mar Menorin luvut kuvaavat Välimeren puolta. Rantavedessä lämpö voi poiketa keskiarvosta. Tasatulokset näytetään lukujen esitystarkkuudella aakkosjärjestyksessä.</p>
    <p>Avaa kuukauden kohdelinkki, niin löydät mittauspisteen ja lähteet kohdeoppaasta.</p>
  </details>`
};
