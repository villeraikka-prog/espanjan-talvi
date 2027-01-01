import {readFileSync} from "node:fs";
import {weeks} from "../public/assets/spring-break.mjs";

const data=JSON.parse(readFileSync(new URL("../public/assets/week-observations.json",import.meta.url)));
const sites=["malaga","alicante"].map(id=>weeks(data,id,"15",18,false,"ski"));

export function skiWeather(family=false){
  const rows=sites[0].map((w,i)=>{
    const n=i+8;
    const label=`Viikko ${n}`;
    const date=`<span>${w.dates}</span>`;
    const cells=sites.map((station,j)=>{
      const s=station[i];
      if(s.ratio===null)throw Error("Missing ski week observations");
      const city=j?"Alicante":"Málaga";
      return `<td><a href="/lomaviikon-saa/#hiihtoviikko-${n}${j?"-alicante":""}" aria-label="${city}, viikko ${n}, ${s.hits} vuotta ${s.count}:stä. Vertaa säätä ja hintaa"><b>${s.hits}/${s.count}</b><i aria-hidden="true" style="--pct:${Math.round(100*s.ratio)}%"></i></a></td>`;
    });
    return `<tr data-snow="${n}"><th scope="row">${family?label+date:`<a href="/artikkelit/hiihtoloma-espanjassa/#loma-${n}">${label}${date}</a>`}</th>${cells.join("")}</tr>`;
  });
  return `<section class="snow" id="hiihtoviikot" aria-labelledby="snow-title">
    <h2 id="snow-title">${family?"Kuinka usein hiihtolomalla on lämmintä?":"Hiihtoloma Espanjassa 2027 – mikä viikko sopii sinulle?"}</h2>
    <p>${family?"Viikolla 8 Málagassa ja Alicantessa oli lähes yhtä usein lämmintä. Málagan lentoasemalla neljä lämmintä päivää osui viikon 8 ajalle 15 vuonna 25:stä ja viikon 10 ajalle 21 vuonna.":"Vain viikko 8 osuu helmikuulle. Jos voit valita matkaviikon, maaliskuun toinen viikko on ollut näistä kolmesta useimmin lämmin sekä Málagassa että Alicantessa."}</p>
    <table><caption>Vähintään 18 °C ainakin neljänä päivänä seitsemästä · osuus vuosista</caption>
    <thead><tr><th scope="col">Matka 2027</th><th scope="col">Málaga</th><th scope="col">Alicante</th></tr></thead>
    <tbody>${rows.join("")}</tbody></table>
    <p>Valitse taulukosta kaupungin lukema, niin pääset vertaamaan viikon säätä ja matkojen hintoja.${family?"":' Viikon numerosta näet koulujen lomapäivät ja Fuengirolan allasvinkit.'}</p>
    <small><a href="/lomaviikon-saa/#menetelma">NOAA · 2002–2026</a>. Mukana ovat samat päivämäärät eri vuosilta. Alicanten viikon 10 luvut perustuvat 24 vuoden havaintoihin. Málagan lentoaseman lukemat kuvaavat seudun säätä suuntaa antavasti. Fuengirolan rannalla voi olla viileämpää.</small>
  </section>`;
}
