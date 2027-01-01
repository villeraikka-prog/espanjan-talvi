import { routes } from "../public/assets/airport-routes.mjs";

// The web guides are the source for ticket conditions and dated prices.
// Calpe departures vary. Do not use the duration from Alicante city for the airport.
const stops = {
  ALC: {
    alicante: ["Alicanten keskustaan","C6-bussi","20–30 min",routes.alicante[4]==null?"":(routes.alicante[4]/100).toFixed(2).replace(".",",")+" €","Jos jatkat junalla, jää pois rautatieasemalla. Lucerosilla voit vaihtaa ratikkaan."],
    torrevieja: ["Torreviejaan","L40-bussi","noin 1 h","esim. 7 €","Keskustan bussiasemalta jatkat tarvittaessa rannalle."],
    benidorm: ["Benidormiin","Alsa-bussi","45–55 min","","Vertaa Avenida de Europan pysäkkiä ja linja-autoasemaa."],
    calp: ["Calpiin (Calpe)","Alsa-bussi","Vuoron mukaan","","Katso lipusta, vaihdatko bussia Benidormissa."],
    javea: ["Jáveaan (Xàbia)","Yhteiskuljetus","noin 1 h","alk. 29,50 €","Varaa etukäteen. Varaa lisäksi aikaa odotukseen kentällä ja matkaan pysäkiltä majapaikkaan."],
  },
  AGP: {
    malaga: ["Málagan keskustaan","C1-juna","12 min","","Ota juna kohti Centro Alamedaa. Kaukojuniin vaihdat María Zambranolla."],
    fuengirola: ["Fuengirolaan","C1-juna","34 min","","Jos majoitut Los Bolichesiin, jää pois yhtä asemaa ennen päätepysäkkiä."],
    marbella: ["Marbellaan","Avanza-bussi","45 min","alk. 6,48 €","Suoraan linja-autoasemalle. Puerto Banúsiin tarvitset jatkoyhteyden."],
  }
};
const names={ALC:"Alicante", AGP:"Málaga"};
const exit={ALC:"Alicanten",AGP:"Málagan"};
const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 6 2-1 4 5 4 1-1-8 2 1 4 8 3 1q2 1 0 3L6 13 3 6Z"/><path d="M3 20h18"/></svg>';
function group(port,omit){
  const cards=Object.entries(stops[port]).filter(([key])=>key!==omit).map(([key,[label,line,time,fare,tip]])=>{
    const url=key==="javea"?"/kohteet/javea-xabia/#lentokentalta":"/artikkelit/"+routes[key][2]+"/";
    return `<li><a href="${url}"><strong>${label}</strong><span class="arr-facts">${line} · ${time}${fare?" · "+fare:""}</span><span class="arr-stop">${tip}</span></a></li>`;
  }).join("");
  return `<div class="arr-port" data-airfield="${port}"><p class="arr-caption">${icon} ${exit[port]} lentoasemalta <b>${port}</b></p><ul role="list">${cards}</ul></div>`;
}
const caveat='<p class="arr-note">Arvioitu matka-aika ei sisällä odotusta. Hinta on yhdelle aikuiselle yhteen suuntaan. Tarkista oman vuorosi hinta ja pysäkit liikennöitsijältä.</p>';

// Native controls also work offline and do not produce indexable variants.
export function routeBoard(){
  return `<nav class="arr" aria-label="Valitse reitti lentoasemalta">
    <fieldset class="arr-options"><legend>Mille kentälle saavut?</legend>
      ${Object.keys(names).map(port=>`<label><input type="radio" name="arr-port" value="${port}"${port==="ALC"?" checked":""}><span>${names[port]} · ${port}</span></label>`).join("")}
    </fieldset>
    ${group("ALC")}${group("AGP")}${caveat}
  </nav>`;
}

export function moreRoutes(slug){
  const found=Object.entries(routes).find(([,route])=>route[2]===slug);
  if(!found) throw Error("Missing airport route "+slug);
  const [id,[port]]=found;
  return `<details class="arr arr-other"><summary><b>${port}</b> Muut reitit ${exit[port]} kentältä</summary>
    <nav aria-label="Muut määränpäät">${group(port,id)}${caveat}</nav>
  </details>`;
}

export function cityRoutes(id){
  if(!["alicante","malaga"].includes(id)) return "";
  const port=routes[id][0];
  return `<nav class="arr arr-local" id="kenttareitit" aria-label="Reitit ${exit[port]} kentältä">
    ${group(port)}${caveat}
    <a class="arr-compare" href="/espanja-ilman-autoa/?reitti=${id}#kuljetusvertailu">Laske koko seurueen matka keskustaan →</a>
  </nav>`;
}
