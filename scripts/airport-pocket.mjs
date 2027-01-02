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
function wayBack(rail){
  const [out,back]=rail
    ? ["Seuraa opasteita Tren ja Cercanías. Valitse Aeropuerto-asemalla C1 suuntaan Fuengirola.", "Valitse C1 suuntaan Málaga Centro Alameda. Jää pois Aeropuerto-asemalla."]
    : ["Seuraa bussien opasteita kerrokseen −2 (Sótano 2). Katso näytöltä Torreviejan L40-bussin laituri.", "Mene Torreviejan linja-autoasemalle osoitteeseen Calle del Mar 40. Nouse L40-bussiin kohti lentoasemaa (Aeropuerto Alicante/Elche)."];
  return `<div class="way-card">
    <strong class="ap-line">${rail?"C1 · Fuengirola":"L40 · Torrevieja"}</strong>
    <div id="way-text"><p><b>Meno</b> ${out} <span id="way-out"></span></p>
      <p><b>Paluu</b> <span id="way-back"></span> ${back}</p></div>
    <div class="way-save" hidden><button type="button" id="way-copy">Kopioi matkaohje</button><a href="#ovelle">${rail?"Vaihda asemaa":"Vaihda aluetta"}</a></div>
    <small role="status" id="way-status"></small>
    <textarea id="way-manual" aria-label="Kopioitava matkaohje" rows="5" readonly hidden></textarea>
  </div>`;
}

export function airportPocket(id){
  const [line,tip,where,label,price,back,dest]=tips[id];
  const train=["fuengirola","malaga"].includes(id);
  const airport=routes[id][0]==="ALC"?"Alicante-Elche":"Málaga";
  const provider=train?"Renfe":id==="torrevieja"?"Costa Azul":id==="alicante"?"Vectalia":id==="marbella"?"Avanza":"Alsa";
  const mainRoute=["fuengirola","torrevieja"].includes(id);
  const html=`<div class="ap-pocket"${mainRoute?' id="matkaohje"':""}>
    <div><p class="eyebrow">${routes[id][0]} · ${mainRoute?"Meno ja paluu":"Kentällä"}</p>${mainRoute?wayBack(train):`<strong class="ap-line">${line}</strong><p>${tip}</p>`}
    <details><summary>Kysy reittiä espanjaksi</summary>
      <p>Mistä ${train?"juna":"bussi"} lähtee?<br><strong lang="es">¿De dónde sale el ${train?"tren":"autobús"} a ${dest}?</strong></p>
      <p>Milloin seuraava ${train?"juna":"bussi"} lähtee kentälle?<br><strong lang="es">¿A qué hora sale el próximo ${train?"tren":"autobús"} al aeropuerto de ${airport}?</strong></p>
    </details></div>
    <nav aria-label="Reitti ja aikataulut">
      <a href="${routes[id][6].replaceAll("&","&amp;")}" target="_blank" rel="noopener">Aikataulut · ${provider} ↗</a>
      <a href="#${where}">${label}</a><a href="#ehdinko">Ehdinkö vuoroon?</a><a href="#${price}">${id==="torrevieja"?"Taksin hinta":"Kyydin hinta"}</a><a href="#${back}">Takaisin kentälle</a>${["torrevieja","fuengirola"].includes(id)?'<a href="#meno-paluu">Meno ja paluu · hinnat</a>':""}
    </nav></div>`;
  return mainRoute?doorPrice(id==="fuengirola")+html:`<details class="ap-more"><summary>Kentällä · ${line} ja ohjeet espanjaksi</summary>${html}</details>`;
}

// The non-JS example uses the destination terminal and adult single tickets.
function doorPrice(rail){
  const example=rail?["Fuengirolan pääteasema","2,70","5,40","10,80"]:["Torreviejan bussiasema","7","14","28"];
  const [stop,one,two,four]=example;
  return `<section class="door-price" id="ovelle" aria-labelledby="door-heading">
    <h3 id="door-heading">Mitä matka maksaa ovelle asti?</h3>
    <p id="door-fallback">${stop} · Esimerkki yhteen suuntaan. Aikuisen lippu ${one} €, kahdelta ${two} € ja neljältä ${four} €. Lisää mahdollinen kyyti asemalta majapaikkaan.</p>
    <div id="door-tool" hidden>
      <div class="door-fields">
        <label for="door-area">${rail?"Jää pois asemalla":"Majoitusalue"}<select id="door-area"></select></label>
        <label for="door-people">Matkustajia<select id="door-people"></select></label>
        <label for="door-cost">Asemalta perille, €<input inputmode="decimal" id="door-cost" autocomplete="off" placeholder="Kävellen 0" aria-describedby="door-hint"></label>
      </div>
      <p id="door-hint">Anna jatkomatkan hinta koko seurueelle. <button id="door-walk" type="button">Kävelen · 0 €</button></p>
      <div class="door-bill" role="status" aria-atomic="true"><div><strong id="door-total"></strong><span id="door-math"></span></div><b id="door-unit"></b><span id="door-diff" hidden></span></div>
      <p id="door-tip"></p>
      <p class="door-links"><a href="#${rail?"kyytihinta":"fare-inputs"}">Muuta lippuja</a><a href="#${rail?"suora-kyyti":"area-rides"}">Hae suoran kyydin hinta</a><a href="#meno-paluu">Laske myös paluu</a></p>
    </div>
  </section>`;
}
