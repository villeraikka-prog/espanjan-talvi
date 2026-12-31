import {readFileSync} from "node:fs";
import {guides,lastStart} from "../public/assets/month-weeks.mjs";
import {score,stamp,towns} from "../public/assets/week-math.mjs";
const obs=JSON.parse(readFileSync(new URL("../public/assets/week-observations.json",import.meta.url)));
const notes={
  1:["Kannattaako odottaa tammikuun loppuun?","Málagassa lämpöä riitti hieman useammin alkukuusta, Valenciassa lämpimiä päiviä riitti useammin loppukuusta. Málagassa viikon voi hyvin valita lentohintojen perusteella.","Málagan viikon hinta"],
  2:["Helmikuun alku vai loppu Málagassa?","Málagan lentoasemalla neljä lämmintä päivää osui useammin loppukuun viikolle. Fuengirolan rannalla merituuli voi silti viilentää iltapäivää.","Fuengirolan hiihtoloman hinta"],
  3:["Riittääkö lämpöä useaksi päiväksi?","Alicantessa 20 astetta mitattiin vähintään neljänä päivänä loppukuun viikolla 15 vuonna ja alkukuun viikolla 7 vuonna. Alempana näet, kuinka suuri osa päivistä ylitti 20 astetta.","Alicanten viikon hinta"],
  4:["Milloin tarkenee ulkona iltapäivisin?","Málagassa ero oli suuri. Jos matkapäivät joustavat ja haluat kiertää nähtävyyksiä kevyessä vaatetuksessa, suosi huhtikuun loppua.","Viikon kulut Fuengirolassa"],
  5:["Milloin toukokuussa on rantakeli?","Málagassa ja Alicantessa 25 asteeseen päästiin useammin kuun lopulla. Jos aiot uida, katso myös meriveden lämpötila. Vesi lämpenee ilmaa hitaammin.","Torreviejan viikon hinta"],
  6:["Milloin 30 asteen päiviä kertyy useita?","Jos haluat välttää helteet kaupunkilomalla, suosi Valenciassa kesäkuun alkua. Murciassa 30 asteen päiviä kertyi usein jo ensimmäisellä viikolla.","Benidormin viikon hinta"],
  9:["Jatkuuko kesä syyskuun lopulle?","Alicantessa ja Málagassa lämpöä riitti varmimmin alkukuusta. Jos kävelet mieluummin viileämmässä ja haluat silti uida, vertaa loppukuun ilmaa ja merivettä erikseen.","Vertaa syyskuun uimarantoja"]
};
export function weekPreview(m){
  const [title,note,cta]=notes[m],low=guides[m][2],last=lastStart(m);
  const cell=(id,d)=>{
    const s=score(obs[id],stamp(m,d),{length:7,need:4,low,high:60,rain:false});
    if(s.ratio===null)throw Error("Not enough weeks");
    return `<td><b>${s.hits}/${s.count}</b><span aria-hidden="true" style="--share:${Math.round(s.ratio*100)}%"></span></td>`;
  };
  return `<section class="mw-weeks" id="viikkosaa" aria-labelledby="mw-question">
    <h2 id="mw-question">${title}</h2><p>${note}</p>
    <details><summary>Vertaa kahta viikkoa · vähintään ${low} °C</summary>
    <table><caption>Kuinka monena vuonna päivän ylin oli vähintään ${low} °C ainakin neljänä päivänä seitsemästä?</caption>
    <thead><tr><th scope="col">Sääasema</th><th scope="col">1.–7.${m}.</th><th scope="col">${last}.–${last+6}.${m}.</th></tr></thead>
    <tbody>${Object.entries(towns).map(([id,name])=>`<tr><th scope="row">${name}</th>${cell(id,1)}${cell(id,last)}</tr>`).join("")}</tbody></table>
    <p>Esimerkiksi 15/25 tarkoittaa, että tavoite täyttyi 15 vuonna 25:stä. Mukana ovat vain viikot, joilta on kaikki seitsemän mittausta. Málagan luvut ovat lentoasemalta.</p>
    <p><a href="/lomaviikon-saa/#menetelma">NOAA 2002–2026 ja laskutapa</a> · Havainnot eivät ole ennuste.</p>
    <div><a href="/lomaviikon-saa/#kuu-${m}-alku">Valitse alkukuu</a><a href="/lomaviikon-saa/#kuu-${m}-loppu">Valitse loppukuu</a></div>
    </details><div><a href="/lomaviikon-saa/#${m>=3&&m<=6?"kevat-"+m:"kuu-"+m}">${m>=3&&m<=6?"Vertaa maalis–kesäkuun säätä ja lomahintoja":"Vertaa omia matkapäiviä ja hintoja"}</a><a href="${m===9?"#uimaan":"#viikon-hinta"}">${cta}</a></div>
  </section>`;
}
