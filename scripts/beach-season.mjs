import {season,periods,timeline} from "../public/assets/beach-season.mjs";
import {hotelSearch} from "../public/assets/hotel-search.mjs";
import {staySearch} from "../public/assets/stay-search.mjs";

const sample=["alicante","torrevieja","malaga","fuengirola","almeria","cadiz"];
const offShore=["la-manga-del-mar-menor","san-pedro-del-pinatar","los-alcazares"];
const options=values=>values.map(v=>`<option value="${v}"${v===22?" selected":""}>${v} °C</option>`).join("");
const fmt=n=>n.toFixed(1).replace(".",",");
function offers(id){
  const links=[["Expedia",hotelSearch(id,"eo-ranta-"+id)],["Interhome",staySearch(id,"ranta-"+id)]]
    .filter(([,offer])=>offer).map(([brand,offer])=>`<a href="${offer.href.replaceAll("&","&amp;")}" rel="sponsored noopener noreferrer" target="_blank">Mainoslinkki · ${brand} · ${offer.label} ↗</a>`);
  return links.length?`<p>Valitse varauspalvelussa matkapäivät ja matkustajamäärä. Voimme saada varauksesta palkkion.</p><div class="rc-offers">${links.join("")}</div>`:"";
}
export function beachSeason(data,months,regions,photos,escapeHtml){
  const coastal=data.filter(x=>!["murcia","huelva"].includes(x.id));
  const places=[...sample.map(id=>coastal.find(x=>x.id===id)),...coastal.filter(x=>!sample.includes(x.id))];
  return `<section class="rc" id="rantakausi" aria-labelledby="rc-title">
    <p class="eyebrow">Rantakausi · Manner-Espanja</p>
    <h2 id="rc-title">Milloin Espanjassa tarkenee uida?</h2>
    <p>Málagassa meriveden keskilämpötila yltää 22 asteeseen heinäkuussa ja elokuussa. Torreviejassa myös syyskuu sopii sinulle, jos toivot vähintään 22-asteista vettä.</p>
    <div id="rc-controls" hidden>
      <label for="rc-water">Merivesi vähintään<select id="rc-water">${options([18,20,22,24,26])}</select></label>
      <label for="rc-air">Päivän ylin vähintään<select id="rc-air"><option value="0">Ei alarajaa</option>${[18,20,22,24,26,28,30].map(v=>`<option value="${v}">${v} °C</option>`).join("")}</select></label>
      <label for="rc-area">Näytä<select id="rc-area"><option value="">Kuusi rantakohdetta</option>${[...regions].map(([key,name])=>`<option value="${key}">${key==="other-spain"?"Cádiz ja Valencia":name}</option>`).join("")}<option value="all">Kaikki ${coastal.length} rantakohdetta</option></select></label>
    </div>
    <noscript>Kalenteri näyttää kuukaudet, jolloin meriveden keskiarvo on vähintään 22 °C.</noscript>
    <p id="rc-result" role="status"></p>
    <div class="rc-key"><span class="rc-2">Sopii</span><span id="rc-only" class="rc-1" hidden>Vain meri yltää rajaan</span><span class="rc-0">Meri alle rajan</span></div>
    ${places.map(({id,name,year,thumbnail})=>{
      const flags=season(year,22,0);
      return `<details data-coast="${id}"${sample.includes(id)?"":" hidden"}>
        <summary><b>${name}</b><span class="rc-period">${periods(flags,months)||"Ei osumia"}</span><span aria-hidden="true" class="rc-line">${timeline(flags)}</span></summary>
        <div class="rc-content">
        <p><strong>Meri / päivän ylin (°C)</strong> · Kuukausien keskiarvot${offShore.includes(id)?". Veden lämpö kuvaa Välimeren puolta. Mar Menorin laguunissa vesi voi olla eri lämpöistä.":""}</p>
        <ul class="rc-year">${year.map(([sea,air],i)=>`<li class="rc-${flags[i]}"><b>${months[i]}</b><span>${fmt(sea)} / ${fmt(air)}</span><small>${flags[i]===2?"Sopii":"Meri alle rajan"}</small></li>`).join("")}</ul>
        <p><strong>Toukokuu vai lokakuu?</strong> Toukokuussa päivän ylin on keskimäärin ${fmt(year[4][1])} °C ja lokakuussa ${fmt(year[9][1])} °C. Meri on lokakuussa ${fmt(year[9][0]-year[4][0])} astetta lämpimämpi.</p>
        <div class="rc-stay"><img src="${thumbnail}" loading="lazy" alt="${escapeHtml(photos.get(id).alt)}" width="210" height="144">
        <div><h3>${name} · Missä kannattaa yöpyä?</h3>
        <a href="/kohteet/${id}/#majoitusalueet">Vertaa majoitusalueita</a> · <a href="/budjetti/?kohde=${id}#majoitusraja">Laske hotellin hintaraja</a>
        ${offers(id)}</div></div></div></details>`;
    }).join("")}
    <p class="rc-method">Numerot 1–12 tarkoittavat kuukausia tammikuusta joulukuuhun. Vertailu käyttää yhden desimaalin keskiarvoja. Esimerkiksi 22,0 °C on aivan rajan tuntumassa. Yksittäisen päivän uimavesi voi olla viileämpää. <a href="#aineisto">Lähteet ja mittaustapa</a></p>
    <a href="#uintikausi">Kevät vai syksy?</a> · <a href="/lomaviikon-saa/">Tarkista lomaviikon säätilastot</a>
  </section><script type="module" src="/assets/beach-season.mjs"></script>`;
}
