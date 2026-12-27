import { weekExample } from "../public/assets/week-examples.mjs";
import { holiday } from "../public/assets/holiday.mjs";
import { links } from "./partner-urls.mjs";
import { extraLinks } from "./extra-links.mjs";

const outings = {
  1: [
    "Málagassa museoon sunnuntaina",
    '<a href="https://centrepompidou-malaga.eu/visita/">Centre Pompidou Málagaan</a> pääsee sunnuntaisin maksutta klo 16 alkaen. Muulloin kahden aikuisen yhdistelmäliput maksavat museon hinnaston mukaan yhteensä 18 €. Hotelliviikon retkibudjetista jää silloin 42 € muille käynneille.',
    links.eo_jan, "Centre Pompidou Málagan liput"
  ],
  2: [
    "Mitä Bioparc maksaa perheelle?",
    '<a href="https://bioparcfuengirola.es/en/entradas/">Bioparcin vuoden 2026 hinnaston</a> mukaan kahden aikuisen ja kahden 3–9-vuotiaan lapsen liput maksavat yhteensä 105 € (2 × 29,50 € ja 2 × 23 €). Tarkista hiihtolomasi hinta ja lasten ikärajat ennen ostoa. Ilmaisen päivän voi viettää Los Bolichesin rannalla.',
    links.eo_week_bioparc, "Bioparc Fuengirolan liput"
  ],
  3: [
    "Linnalle kävellen vai hissillä?",
    '<a href="https://castillodesantabarbara.com/preguntas-frecuentes/">Santa Bárbaran linnaan</a> pääsee maksutta. <a href="https://castillodesantabarbara.com/informacion-del-castillo/">Nousu hissillä</a> maksaa tavallisesti 2,70 € aikuiselta. Jos nousette hissillä ja palaatte jalan, kahden aikuisen kulu on 5,40 €. Opastuksen voi ostaa erikseen.',
    extraLinks.eo_a_espanjamaal_castle, "Santa Bárbaran opastukset"
  ],
  4: [
    "Sunnuntaina museoon maksutta",
    '<a href="https://carmenthyssenmalaga.org/horarios-tarifas-ubicacion">Carmen Thyssenin taidemuseon</a> tavallinen lippu maksaa 12 € aikuiselta. Sunnuntaisin klo 16 alkaen sisään pääsee maksutta. Sunnuntaikäynti säästää kahdelta 24 €. Molemmissa esimerkeissä junamatkat sisältyvät liikkumiskuluihin.'
  ],
  6: [
    "Mitä Altean retki lisää budjettiin?",
    'Olemme varanneet hotelliviikon budjetista 20 € kahden hengen junaretkeen. Katso <a href="https://www.tramalacant.es/es/consulta-estaciones/">yhteys Alteaan</a> ja tarkista lipun hinta ennen lähtöä. Jos vietät päivän mieluummin <a href="https://www.comunitatvalenciana.com/es/alacant-alicante/benidorm/playas/playa-poniente-benidorm">Ponienten rannalla</a>, voit vähentää 20 € liikkumiskuluista.'
  ],
  5: [
    "Tunti Torreviejan suolajärvellä",
    '<a href="https://www.visitasalinasdetorrevieja.com/es/tren-turistico/">Suola-alueen kiertoajelu</a> maksaa kahdelta aikuiselta 20 €. Tarkista toukokuun lähdöt ja reitti Calle Portalicosin sisäänkäynnille. Jos jätät kierroksen väliin, lähde kävelylle <a href="/kohteet/guardamar-del-segura/#torreviejasta">Guardamarin dyyneille</a>. Laske bussiliput mukaan liikkumiskuluihin.'
  ]
};
const euro = n => n.toLocaleString("fi-FI",{minimumFractionDigits:Number.isInteger(n)?0:2})+" €";
export function weekCosts(month, city) {
  const cases=[1,2].map(n=>{
    const key="viikko-"+month+"-"+n;
    const ex=weekExample(city,key);
    const cents=Object.fromEntries(Object.entries(ex.costs).map(([k,v])=>[k,v*100]));
    return {...ex,key,...holiday(ex.days,ex.adults,ex.children,cents)};
  });
  const [title,detail]=outings[month];
  const row=(text,value)=>`<tr><th scope="row">${text}</th>${cases.map(ex=>`<td>${euro(value(ex))}</td>`).join("")}</tr>`;
  return `<section class="week-costs" id="viikon-hinta" aria-labelledby="week-budget-title">
    <h3 id="week-budget-title">Paljonko viikko maksaisi?</h3>
    <p><strong>${month===2?"Kaksi aikuista ja kaksi lasta":"Kaksi aikuista"} · 7 päivää ja 6 yötä.</strong> Summat ovat laskuesimerkkejä koko seurueelle. Lennot ovat meno-paluulentoja. Liikkumiseen sisältyvät myös kenttämatkat.</p>
    <table aria-labelledby="week-budget-title">
      <thead><tr><th scope="col">Kulut</th>${cases.map(ex=>`<th scope="col">${ex.name}</th>`).join("")}</tr></thead>
      <tbody>
        ${row("Lennot",ex=>ex.costs.flight)}
        ${row("Majoitus",ex=>ex.costs.stay)}
        ${row("Ruoka",ex=>ex.food/100)}
        ${row("Liikkuminen",ex=>ex.costs.transfer)}
        ${row("Retket ja liput",ex=>ex.costs.visit)}
      </tbody>
      <tfoot>${row("Yhteensä",ex=>ex.total/100)}${row("Henkilöä kohti",ex=>ex.person/100)}</tfoot>
    </table>
    <details><summary>Mistä hintaero syntyy?</summary>
      <p>${cases.map(ex=>`<strong>${ex.name}</strong> · Majoitus ${euro(ex.night)} yöltä, ruokaostokset ${euro(ex.costs.shop)} ja kahvilat sekä ravintolat ${euro(ex.costs.meal)} päivässä.`).join("</p><p>")}</p>
      <p>Viikkojen hintaero on ${euro((cases[1].total-cases[0].total)/100)}. Lisää laskuriin tarvittaessa vakuutukset, matkatavarat ja matkat Suomessa. Tarkista myös majoituksen loppusiivous.</p>
    </details>
    <p>Avaa esimerkki laskurissa ja syötä omat hintasi.</p>
    <div class="week-edits">${cases.map(ex=>`<a href="/budjetti/?kohde=${city}&amp;esimerkki=${ex.key}#lomabudjetti">Muokkaa · ${euro(ex.total/100)} →</a>`).join("")}</div>
    <h3>${title}</h3>
    <p>${detail}</p>
    <p class="week-source">Retkitiedot tarkistettu 27.12.2026. Lipunmyyjien hinnat ja ehdot voivat poiketa toisistaan.</p>
  </section>`;
}
export function activity(month,ad) {
  const [,,url,label]=outings[month];
  return url?ad(url,"Tiqets",label):"";
}
