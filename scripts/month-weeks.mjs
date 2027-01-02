import {mayEvidence} from "./may-evidence.mjs";
import {readFileSync} from "node:fs";
import {guideUrl,guides,lastStart} from "../public/assets/month-weeks.mjs";
import {score,stamp,towns} from "../public/assets/week-math.mjs";
const obs=JSON.parse(readFileSync(new URL("../public/assets/week-observations.json",import.meta.url)));
export function springPath(){
  const cards=[3,4,5,6].map(m=>{
    const s=score(obs.alicante,stamp(m,15),{length:7,need:4,low:22,high:60,rain:false});
    if(s.ratio===null)throw Error("Insufficient Alicante observations");
    return `<a href="${guideUrl(m)}#viikkosaa"><strong>${guides[m][0]}</strong><span>${s.hits}/${s.count}</span><i aria-hidden="true" style="--w:${Math.round(100*s.ratio)}%"></i></a>`;
  });
  return `<div class="spring-path">
    <h3>Milloin Alicantessa on vähintään 22 astetta?</h3>
    <p>Vertasimme kuukauden 15.–21. päivää. Esimerkiksi 10/25 tarkoittaa, että kymmenenä vuonna 25:stä lämpötila nousi vähintään 22 asteeseen ainakin neljänä päivänä. Valitse kuukausi ja vertaa alku- ja loppukuuta.</p>
    <div class="spring-grid">${cards.join("")}</div>
    <div class="spring-foot"><span>NOAA · 2002–2026 · täydet havaintoviikot</span>
    <a class="spring-route" href="/lomaviikon-saa/#kevat-4">Vertaa lomaviikkojen säätä ja hintoja →</a></div>
  </div>`;
}
const notes={
  1:["Milloin Málagassa on tammikuussa lämmintä?","Málagassa lämpöä riitti hieman useammin alkukuusta, Valenciassa lämpimiä päiviä riitti useammin loppukuusta. Málagassa viikon voi hyvin valita lentohintojen perusteella.","Málagan viikon hinta"],
  2:["Milloin Málagassa on helmikuussa eniten lämpimiä päiviä?","Málagan lentoasemalla neljä lämmintä päivää osui useammin loppukuun viikolle. Fuengirolan rannalla merituuli voi silti viilentää iltapäivää.","Fuengirolan hiihtoloman hinta"],
  3:["Riittääkö lämpöä useaksi päiväksi?","Alicantessa 20 astetta mitattiin vähintään neljänä päivänä loppukuun viikolla 15 vuonna ja alkukuun viikolla 7 vuonna. Alempana näet, kuinka suuri osa päivistä ylitti 20 astetta.","Alicanten viikon hinta"],
  4:["Milloin tarkenee ulkona iltapäivisin?","Málagassa ero oli suuri. Jos matkapäivät joustavat ja haluat kiertää nähtävyyksiä kevyessä vaatetuksessa, suosi huhtikuun loppua.","Viikon kulut Fuengirolassa"],
  5:["Milloin Alicantessa on rantakeli toukokuussa?","Málagassa ja Alicantessa 25 asteeseen päästiin useammin kuun lopulla. Jos aiot uida, katso myös meriveden lämpötila. Vesi lämpenee ilmaa hitaammin.","Torreviejan viikon hinta"],
  6:["Milloin 30 asteen päiviä kertyy useita?","Jos haluat välttää helteet kaupunkilomalla, suosi Valenciassa kesäkuun alkua. Murciassa 30 asteen päiviä kertyi usein jo ensimmäisellä viikolla.","Benidormin viikon hinta"],
  9:["Jatkuuko kesä syyskuun lopulle?","Alicantessa ja Málagassa lämpöä riitti varmimmin alkukuusta. Jos kävelet mieluummin viileämmässä ja haluat silti uida, vertaa loppukuun ilmaa ja merivettä erikseen.","Vertaa syyskuun uimarantoja"]
};
export const features={
  1:["malaga","Málagassa","Kuun ensimmäisellä viikolla 18 asteen päiviä riitti hieman useammin kuin viimeisellä. Ero on pieni, joten valitsisin matkan lentojen ja hotellin hinnan perusteella."],
  2:["malaga","Málagassa","Lämpöraja täyttyi useimmin helmikuun viimeisellä viikolla. Fuengirolan säätä arvioimme Málagan lentoaseman mittauksista. Jos lapset haluavat uida joka päivä, varmista altaan lämmitys ja lasten vuorot hotellilta."],
  3:["alicante","Alicantessa","Jos toivot terassikelejä, katso etenkin kuun loppua. Vuonna 2027 pääsiäisviikko osuu samaan aikaan, joten vertaa myös majoituksen hintaa."],
  4:["malaga","Málagassa","Jos haluat istua lounaalla ulkona, suosi huhtikuun loppua. Silloin 22 asteen päiviä riitti vähintään neljä noin kolmena vuonna neljästä."],
  5:["alicante","Alicantessa","Jos haluat ottaa aurinkoa, kuun loppu on ollut parempi valinta. Merivesi lämpenee ilmaa hitaammin. Torreviejan rantakeli voi poiketa Alicanten lukemista."],
  6:["valencia","Valenciassa","Jos haluat välttää kovaa hellettä kaupunkilomalla, suosi kesäkuun alkua. Ensimmäisellä viikolla 30 asteen päiviä oli joka vuosi alle neljä."]
};
function featured(m,low,last){
  const [id,where,tip]=features[m];
  const bars=[1,15,last].map((d,i)=>{
    const w=score(obs[id],stamp(m,d),{length:7,need:4,low,high:60,rain:false});
    if(w.ratio===null)throw Error("Missing week data");
    return `<a href="/lomaviikon-saa/#viikot-${m}-${id}-${i}" aria-label="${d}.–${d+6}.${m}. · ${w.hits} vuotta ${w.count}:stä · vertaa säätä ja hintaa"><span>${d}.–${d+6}.${m}.</span><i aria-hidden="true" style="--pct:${Math.round(w.ratio*100)}%"></i><b>${w.hits}/${w.count}</b><span aria-hidden="true">→</span></a>`;
  }).join("");
  return `<article class="mw-window"><h3>Kolme viikkoa ${where}</h3>
    <p>Kuinka monena vuonna päivän ylin lämpötila nousi vähintään ${low} asteeseen neljänä tai useampana päivänä viikossa?</p>
    ${bars}<p>Valitse viikko ja vertaa säätä ja hintoja. Esimerkiksi 15/25 tarkoittaa 15 vuotta 25:stä.</p>
    <small><a href="/lomaviikon-saa/#menetelma">NOAA 2002–2026</a> · Mukana vain täydet havaintoviikot.</small></article>
    <p>${tip}</p>${m===3?'<p><a href="/lomaviikon-saa/#hiihtoviikko-9">Vertaa vuoden 2027 hiihtolomaviikkoja 8–10</a></p>':""}`;
}
export function weekPreview(m){
  if(m===5)return `<section class="mw-weeks may-layout" id="viikkosaa" aria-labelledby="mw-question">
    <h2 id="mw-question">Toukokuun sää Espanjassa – alku vai loppu?</h2>${mayEvidence(obs,true)}</section>`;
  const [title,note,cta]=notes[m],low=guides[m][2],last=lastStart(m);
  const cell=(id,d)=>{
    const s=score(obs[id],stamp(m,d),{length:7,need:4,low,high:60,rain:false});
    if(s.ratio===null)throw Error("Not enough weeks");
    return `<td><b>${s.hits}/${s.count}</b><span aria-hidden="true" style="--share:${Math.round(s.ratio*100)}%"></span></td>`;
  };
  return `<section class="mw-weeks${features[m]?" mw-feature":""}" id="viikkosaa" aria-labelledby="mw-question">
    <h2 id="mw-question">${title}</h2>${features[m]?featured(m,low,last):`<p>${note}</p>`}
    <details><summary>Kuun alku ja loppu neljällä sääasemalla · vähintään ${low} °C</summary>
    <table><caption>Kuinka monena vuonna päivän ylin oli vähintään ${low} °C ainakin neljänä päivänä seitsemästä?</caption>
    <thead><tr><th scope="col">Sääasema</th><th scope="col">1.–7.${m}.</th><th scope="col">${last}.–${last+6}.${m}.</th></tr></thead>
    <tbody>${Object.entries(towns).map(([id,name])=>`<tr><th scope="row">${name}</th>${cell(id,1)}${cell(id,last)}</tr>`).join("")}</tbody></table>
    <p>Esimerkiksi 15/25 tarkoittaa, että tavoite täyttyi 15 vuonna 25:stä. Mukana ovat vain viikot, joilta on kaikki seitsemän mittausta. Málagan luvut ovat lentoasemalta.</p>
    <p><a href="/lomaviikon-saa/#menetelma">NOAA 2002–2026 ja laskutapa</a> · Havainnot eivät ole ennuste.</p>
    <div><a href="/lomaviikon-saa/#kuu-${m}-alku">Valitse alkukuu</a><a href="/lomaviikon-saa/#kuu-${m}-loppu">Valitse loppukuu</a></div>
    </details><div><a href="/lomaviikon-saa/#${m>=3&&m<=6?"kevat-"+m:"kuu-"+m}">${m>=3&&m<=6?"Vertaa tammi–kesäkuun säätä ja hintoja":"Vertaa omia matkapäiviä ja hintoja"}</a><a href="${m===9?"#uimaan":"#viikon-hinta"}">${cta}</a></div>
  </section>`;
}

// Compare the same observation years across all three calendar windows.
const focus = {
  1: ["Alicante tammikuussa", "alicante", "Alicante", "Alicanten sääasema", "Alicantessa on ollut vähintään 18 astetta keskimäärin kolmena päivänä sekä kuun ensimmäisellä että viimeisellä viikolla. Jos lennot ovat halvempia alkukuusta, lämpötilan takia matkaa tuskin kannattaa siirtää.", "#talvilomavertailu", "Vertaa talviloman hintoja"],
  2: ["Fuengirolan sää helmikuussa", "malaga", "Fuengirola", "Málagan lentoasema", "Helmikuun viimeisellä viikolla vähintään 18 asteen päiviä on ollut keskimäärin neljä, ensimmäisellä kolme. Jos uiminen on lapsille tärkeää, kysy hotellilta altaan lämpötila ja lasten uintivuorot ennen varausta.", "#talvihaut", "Tarkista perheloman hinnat"],
  5: ["Torreviejan sää toukokuussa", "alicante", "Torrevieja", "Alicanten sääasema", "Alicanten sääasemalla vähintään 25 asteen päiviä on ollut toukokuun viimeisellä viikolla keskimäärin viisi, ensimmäisellä alle kaksi. Torreviejassa meriveden toukokuun keskiarvo on 18,3 °C.", "#toukokuun-haut", "Vertaa lentoja ja majoitusta"]
};
export function warmDays(m){
  if(!focus[m])return "";
  const [title,station,town,source,tip,href,label]=focus[m];
  const starts=[1,15,lastStart(m)];
  const limits=m===5?[22,25,28]:[16,18,20];
  const samples=limits.map(low=>starts.map(day=>{
    const years=new Map();
    score(obs[station],stamp(m,day),{length:7,need:1,low,high:60,rain:false},years);
    return years;
  }));
  const common=[...samples[0][0].keys()].filter(y=>samples.flat().every(set=>set.has(y)));
  if(common.length<15)throw Error("Too few matching weeks for "+title);
  const rows=starts.map((day,i)=>{
    const data=samples.map(weeks=>common.reduce((sum,y)=>sum+weeks[i].get(y),0)/common.length);
    return `<li data-means="${data.join(",")}"><span>${day}.–${day+6}.${m}.</span><i aria-hidden="true" style="--pct:${data[1]*100/7}%"></i><b>${data[1].toFixed(1).replace(".",",")} pv</b></li>`;
  }).join("");
  return `<section class="warm-days" aria-labelledby="lomaviikon-lampo">
    <div><h2 id="lomaviikon-lampo">${title}</h2><p>${tip}</p>
    <a href="/kohteet/${town.toLowerCase()}/?kuukausi=${m}#majoitusalueet">Majoitusalueet · ${town}</a>
    <a href="${href}">${label} →</a></div>
    <div class="warm-chart">
      <label for="warm-limit" hidden>Valitse lämpöraja
        <select id="warm-limit">${limits.map((n,i)=>`<option value="${n}"${i===1?" selected":""}>Vähintään ${n} °C</option>`).join("")}</select>
      </label>
      <div aria-live="polite" aria-atomic="true">
        <p>Monenako päivänä viikossa lämpötila nousi vähintään <strong>${limits[1]} asteeseen</strong>?</p>
        <ul>${rows}</ul>
      </div>
      <small>${source} · keskiarvot ${common.length} vuodelta. Mukana ovat vain vuodet, joilta kaikki kolme viikkoa ovat täydellisiä. ${m===1?"":"Lämpötila rannalla voi poiketa aseman lukemasta. "}<a href="/lomaviikon-saa/#menetelma">NOAA 2002–2026 ja laskutapa</a></small>
    </div>
  </section><script type="module" src="/assets/warm-days.mjs"></script>`;
}
