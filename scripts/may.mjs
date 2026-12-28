import { trips } from "../public/assets/trip-data.mjs";

// NASA POWER T2M_MAX, 2001–2025. Verify with python scripts/check-may-climate.py.
const coast = [
  ["torrevieja", "2,9", 22, "Torrevieja"],
  ["alicante", "3,4", 20, "Alicante"],
  ["malaga", "2,4", 22, "Málaga"]
];
const temp = n => n.toFixed(1).replace(".", ",") + " °C";

export const mayWeeks = `<div id="rantakausi" class="may-weeks">
  <h3>Toukokuun alku vai loppu?</h3>
  <p>Jos haluat ottaa aurinkoa, valitse mieluummin kuun viimeinen viikko. Torreviejan seudulla päivän ylin lämpötila oli silloin keskimäärin 2,9 astetta korkeampi kuin kuun alussa. Kolmena vuonna 25:stä etua ei ollut.</p>
  <table>
    <caption>Päivän ylin lämpötila 25.–31.5. verrattuna 1.–7.5.</caption>
    <thead><tr><th scope="col">Seutu</th><th scope="col">Ero</th><th scope="col">Loppukuu lämpimämpi</th></tr></thead>
    <tbody>${coast.map(([,delta,count,name])=>`<tr><th scope="row">${name}</th><td>+${delta} °C</td><td>${count} / 25 vuotta</td></tr>`).join("")}</tbody>
  </table>
  <details><summary>Miten viikkoja verrattiin?</summary>
    <p>Laskimme kullekin vuodelle 2001–2025 molempien viikkojen päivittäisten ylimpien ilman lämpötilojen keskiarvot ja niiden erotuksen. Taulukossa näkyvät erojen keskiarvo ja vuodet, joina viimeinen viikko oli lämpimämpi.</p>
    <p>Lähde on <a href="https://power.larc.nasa.gov/docs/methodology/data/processing/">NASA POWER (MERRA-2, T2M_MAX)</a>. Alueellinen malli kuvaa seudun lämpenemistä. Yksittäisellä rannalla voi olla viileämpää. Kuukausitaulukon ilman lämpötilat perustuvat eri aineistoon.</p>
  </details>
  <p><strong>Entä jos haluat uida 20-asteisessa meressä?</strong> Valitse kesäkuu ja Costa Blanca. Torreviejassa ja Alicantessa meriveden keskiarvo ylittää silloin 21 astetta. Viikkovertailu kertoo ilman lämpenemisestä, joten siitä ei voi päätellä, milloin meri ylittää 20 astetta.</p>
  <a href="#kaupunkiloma">Valitse ranta ja varasuunnitelma ↓</a>
</div>`;

export function beach(id, plan) {
  const name = coast.find(row=>row[0]===id)[3];
  const {year} = trips.find(d=>d.id===id);
  return `<li><strong>${name}</strong><span class="may-sea">Meri · toukokuu ${temp(year[4][2])} → kesäkuu ${temp(year[5][2])}</span>
    <p>${plan}</p><a class="may-pick" data-may-city="${id}" href="/kohteet/${id}/?kuukausi=5&amp;vertaa=6#kuukausivertailu">Vertaa kuukausia · ${name} ↑</a></li>`;
}
