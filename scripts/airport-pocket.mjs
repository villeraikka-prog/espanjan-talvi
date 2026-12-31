import {routes} from "../public/assets/airport-routes.mjs";

const tips={
  torrevieja:["L40 · Torrevieja","Bussit lähtevät kerroksesta −2 (Sótano 2). Katso laituri näytöltä. Torreviejan bussiasema on keskustassa, joten La Mataan tai Punta Primaan tarvitset vielä jatkoyhteyden.","bussi-lyhyesti","Bussipysäkki","taksi","paluumatka","Torrevieja"],
  fuengirola:["C1 · Fuengirola","Seuraa Tren / Cercanías -opasteita Aeropuerto-asemalle. Carvajal, Torreblanca ja Los Boliches ovat ennen Fuengirolan pääteasemaa.","jaamispaikka","Valitse asema","kyytihinta","paluu","Fuengirola"],
  alicante:["C6 · Alicante","Etsi kerroksesta −2 (Sótano 2) C6-bussi. Jos jatkat junalla, jää pois rautatieasemalla. Ratikkaan voit vaihtaa Lucerosilla.","perilla","Valitse pysäkki","kyyti","paluu","Alicante"],
  benidorm:["Alsa · Benidorm","Katso kerroksen −2 näytöltä laituri. Tarkista lipusta, onko pysäkkisi Avenida de Europa vai linja-autoasema.","perilla","Valitse pysäkki","kyyti","paluu","Benidorm"],
  calp:["Alsa · Calpe","Hae vuoro nimellä Calpe. Tarkista jo ennen lähtöä, vaihdatko bussia Benidormissa. Laiturin löydät kerroksen −2 näytöltä.","perilla","Matka rannalle","kyyti","paluu","Calpe"],
  malaga:["C1 · Málaga Centro Alameda","Seuraa Tren / Cercanías -opasteita. Jos jatkat kaukojunalla, jää pois María Zambranossa ennen pääteasemaa.","perilla","Valitse asema","kyyti","paluu","Málaga Centro Alameda"],
  marbella:["Avanza · Marbella","Valitse lähtöpaikaksi Aeropuerto de Málaga. Bussimatka päättyy Marbellan linja-autoasemalle. Tarkista siitä matka omalle hotellille.","perilla","Asemalta perille","kyyti","paluu","Marbella"]
};
export function airportPocket(id){
  const [line,tip,where,label,price,back,dest]=tips[id];
  const train=["fuengirola","malaga"].includes(id);
  const airport=routes[id][0]==="ALC"?"Alicante-Elche":"Málaga";
  const provider=train?"Renfe":id==="torrevieja"?"Costa Azul":id==="alicante"?"Vectalia":id==="marbella"?"Avanza":"Alsa";
  const html=`<div class="ap-pocket">
    <div><p class="eyebrow">${routes[id][0]} · Kentällä</p><strong class="ap-line">${line}</strong><p>${tip}</p>
    <details><summary>Kysy reittiä espanjaksi</summary>
      <p>Mistä ${train?"juna":"bussi"} lähtee?<br><strong lang="es">¿De dónde sale el ${train?"tren":"autobús"} a ${dest}?</strong></p>
      <p>Milloin seuraava ${train?"juna":"bussi"} lähtee kentälle?<br><strong lang="es">¿A qué hora sale el próximo ${train?"tren":"autobús"} al aeropuerto de ${airport}?</strong></p>
    </details></div>
    <nav aria-label="Reitti ja aikataulut">
      <a href="${routes[id][6].replaceAll("&","&amp;")}" target="_blank" rel="noopener">Aikataulut · ${provider} ↗</a>
      <a href="#${where}">${label}</a><a href="#ehdinko">Ehdinkö vuoroon?</a><a href="#${price}">${id==="torrevieja"?"Taksin hinta":"Kyydin hinta"}</a><a href="#${back}">Takaisin kentälle</a>${["torrevieja","fuengirola"].includes(id)?'<a href="#meno-paluu">Meno ja paluu · hinnat</a>':""}
    </nav></div>`;
  return ['fuengirola','torrevieja'].includes(id)?html:`<details class="ap-more"><summary>Kentällä · ${line} ja ohjeet espanjaksi</summary>${html}</details>`;
}
