import {holidayGuide} from "./holiday-guide.mjs";
import { pairs } from "../public/assets/directory-choices.mjs";
import { shortcut } from "./directory-pair.mjs";
import land from "./directory-land.json" with { type: "json" };
import { trips } from "../public/assets/trip-data.mjs";

// Natural Earth 1:10m Admin 0 countries, clipped and simplified to 0.004°.
// Equirectangular projection near 38°N. Coordinates identify places, not exact stops.
// The last two values move the touch target away from nearby coastal points.
const points = {
  denia:[.113,38.839,51,12], "javea-xabia":[.166,38.787,87,16], calp:[.033,38.65,83,39],
  benidorm:[-.125,38.549,43,36], alicante:[-.491,38.346,24,58],
  "guardamar-del-segura":[-.656,38.088,61,67], torrevieja:[-.671,37.979,52,89],
  "orihuela-costa":[-.735,37.929,23,87],
  malaga:[-4.427,36.715,74,31], fuengirola:[-4.624,36.542,32,73],
  "san-pedro-del-pinatar":[-.787,37.837,85,14], "los-alcazares":[-.852,37.739,56,17],
  "la-manga-del-mar-menor":[-.742,37.706,88,54], cartagena:[-.977,37.603,63,73],
  "puerto-de-mazarron":[-1.263,37.567,31,34], aguilas:[-1.572,37.409,13,70],
  vera:[-1.868,37.245,86,17], almeria:[-2.464,36.84,59,48],
  "roquetas-de-mar":[-2.616,36.747,42,76], almerimar:[-2.798,36.697,13,58],
  valencia:[-.377,39.47,85,11], murcia:[-1.13,37.985,44,46],
  cadiz:[-6.29,36.53,11,67], huelva:[-6.945,37.26,14,32],
};
const regions = {
  "costa-blanca": {
    color:"#16625d", pin:[58,24], view:[748,186,190],
    ids:["denia","javea-xabia","calp","benidorm","alicante","guardamar-del-segura","torrevieja","orihuela-costa"],
    base:"Alicante", route:"costa-blanca", label:"Costa Blancan kartat",
    copy:"Alicantesta pääset ratikalla Benidormiin. Jos suuntaat etelään Torreviejaan, katso bussiyhteydet.",
  },
  "costa-calida": {
    color:"#94501e", pin:[83,58], view:[688,310,145],
    ids:["san-pedro-del-pinatar","los-alcazares","la-manga-del-mar-menor","cartagena","puerto-de-mazarron","aguilas"],
    base:"Cartagena", route:"costa-calida-ilman-autoa", label:"Rannikon bussireitit",
    copy:"La Mangassa voit vaihtaa Mar Menorin rannalta Välimeren puolelle. Jos haluat myös Cartagenaan, katso paluubussi ennen kuin varaat majoituksen.",
  },
  "costa-de-almeria": {
    color:"#99432e", pin:[71,83], view:[554,381,160],
    ids:["vera","almeria","roquetas-de-mar","almerimar"],
    base:"Almería", route:"costa-de-almeria-ilman-autoa", label:"Bussit Almeríasta rannoille",
    copy:"Roquetas de Marista pääset Almeríaan ilman vaihtoa. Almerimar sopii sataman ja rantojen välillä kävelyyn, mutta kaupunkiretkellä vaihdat bussia El Ejidossa.",
  },
  "costa-del-sol": {
    color:"#365483", pin:[34,85], view:[373,454,80],
    ids:["malaga","fuengirola"],
    base:"Málaga", route:"aurinkorannikko-ilman-autoa", label:"C1-junan asemat",
    copy:"Málagan museot ja Fuengirolan rantakatu ovat saman lähijunan varrella. Rannan lähellä yöpyessäsi tarkista kävelymatka asemalta hotellille.",
  },
};
const places = Object.fromEntries(trips.map(t=>[t.id,t]));
const profile = id => "/kohteet/"+id+"/";
const overview = [0,0,1000];
const other = ["valencia","murcia","cadiz","huelva"];
const projection = ([lon,lat]) => [Math.round((lon+8.7)*10000)/100,Math.round((40.5-lat)*12700)/100];
function map(area, names) {
  const group = regions[area];
  const [left,top,width] = group?.view ?? overview;
  const ids = group?.ids ?? Object.keys(points);
  const items = group ? ids : [...Object.keys(regions), ...other];
  const pos = id => regions[id]?.pin ?? points[id].slice(2);
  const color = id => group?.color ?? regions[id]?.color ?? "#183f48";
  const leaders = items.map(id=>{
    const [x,y] = pos(id);
    const targets = regions[id]?.ids ?? [id];
    const xy = targets.map(key=>projection(points[key]));
    const middle = axis => (xy.reduce((sum,p)=>sum+p[axis],0)/xy.length).toFixed(2);
    return `<path d="M${left+x*width/100} ${top+y*width*.008} L${middle(0)} ${middle(1)}" stroke="${color(id)}" vector-effect="non-scaling-stroke" stroke-width="1.5"/>`;
  }).join("");
  const dots = ids.map(id=>{
    const [x,y]=projection(points[id]);
    const region=Object.keys(regions).find(k=>regions[k].ids.includes(id));
    return `<circle cx="${x}" cy="${y}" r="${width*(group ? .012 : .007)}" fill="${color(region)}" stroke="white" vector-effect="non-scaling-stroke" stroke-width="1.1"/>`;
  }).join("");
  return `<div class="atlas-map">
    <svg aria-hidden="true" viewBox="${left} ${top} ${width} ${width*.8}">
      <use href="#atlas-land"/>${leaders}${dots}
    </svg>
    <span class="atlas-sea" aria-hidden="true">Välimeri</span>
    ${items.map((id,i)=>{
      const [x,y]=pos(id);
      const region=regions[id];
      const label=region?names[id]:places[id].name;
      return `<a class="atlas-pin" style="--x:${x}%;--y:${y}%;--tone:${color(id)}" href="${region?'#region-'+id:profile(id)}" ${region?'data-coast="'+id+'"':'data-town-link="'+id+'"'} aria-label="${region?'Näytä alueen kohteet: ':''}${label}"><span>${group?i+1:label}</span></a>`;
    }).join("")}
  </div>`;
}

const coastPairs = {
  "costa-blanca":["alicante","torrevieja"],
  "costa-calida":["los-alcazares","san-pedro-del-pinatar"],
  "costa-de-almeria":["roquetas-de-mar","almerimar"],
  "costa-del-sol":["malaga","fuengirola"],
};
function coastGuide(id) {
  if (id==="costa-del-sol") return '<a href="/kohteet/fuengirola/">Fuengirolan rannat ja majoitusalueet</a>';
  const [a,b]=coastPairs[id];
  const [, ,url]=pairs.find(([first,second])=>first===a && second===b);
  return `<a href="${url}">${places[a].name} vai ${places[b].name}?</a>`;
}
function pairLink(id) {
  const [a,b]=coastPairs[id];
  return shortcut(a,b,`${places[a].name} vai ${places[b].name}?`);
}

export function atlas(groups) {
  const names=Object.fromEntries(groups.map(g=>[g.id,g.name]));
  return `<section class="atlas" id="kartta" aria-label="Lomakohteet kartalla">
    <div class="atlas-locator" hidden>
      <label for="atlas-place">Näytä kartalla</label>
      <select id="atlas-place" autocomplete="off"><option value="">Valitse kohde</option>${groups.flatMap(g=>g.destinations).sort((a,b)=>a.name.localeCompare(b.name,"fi")).map(t=>`<option value="${t.id}">${t.name}</option>`).join("")}</select>
      <div id="atlas-result" hidden>
        <p role="status"></p>
        <div><a id="atlas-guide"></a><a href="#kohdepari" hidden data-pair></a></div>
      </div>
    </div>
    <svg width="0" height="0" aria-hidden="true" class="atlas-defs"><defs><g id="atlas-land">
      ${Object.entries(land).map(([country,d])=>`<path fill="${country==="Spain"?"#f6edd6":"#dfdfc9"}" stroke="#fffdf3" stroke-width="2" vector-effect="non-scaling-stroke" d="${d}"/>`).join("")}
    </g></defs></svg>
    <div class="atlas-view" data-view="all">${map("all",names)}
      <div class="atlas-menu"><h2 tabindex="-1">Valitse rannikko</h2>
      <p>Avaa rannikko kartalta tai luettelosta. Numero kertoo kohteiden määrän.</p>
      ${Object.entries(regions).map(([id,r])=>`<a href="#region-${id}" data-coast="${id}" style="--tone:${r.color}"><b>${r.ids.length}</b><span class="atlas-area-name">${names[id]}<small>${({ "costa-blanca":"Alicante, Torrevieja ja Jávea · rantoja ja kaupunkielämää", "costa-calida":"Mar Menorin laguuni ja Cartagenan vanhakaupunki", "costa-de-almeria":"Almerían linnoitus ja Roquetas de Marin rannat", "costa-del-sol":"Aurinkorannikko · junalla Málagasta Fuengirolaan" })[id]}</small></span><span aria-hidden="true">→</span></a>`).join("")}
      <a href="#region-other-spain" data-coast="other-spain"><b>4</b><span class="atlas-area-name">Muut kaupungit<small>Valencia, Murcia, Cádiz ja Huelva</small></span><span aria-hidden="true">↓</span></a>
      </div>
    </div>
    ${Object.entries(regions).map(([id,r])=>`<div class="atlas-view" data-view="${id}" style="--tone:${r.color}" hidden>
      <div class="atlas-bar"><button type="button" data-overview>← Koko kartta</button><h2 tabindex="-1">${names[id]}</h2></div>
      ${map(id,names)}
      <div class="atlas-menu">${r.ids.map((key,i)=>`<a href="${profile(key)}" data-town-link="${key}"><b>${i+1}</b>${places[key].name}<span aria-hidden="true">→</span></a>`).join("")}
      ${pairLink(id)}<a href="#kohdelista">Katso alueen kaikki kohteet ↓</a></div>
    </div>`).join("")}
    <p class="atlas-note">Etelä- ja Itä-Espanja · Pohjoinen on ylhäällä. Pisteet kuvaavat sijainteja likimääräisesti. Karttapohja <a href="https://www.naturalearthdata.com/">Natural Earth</a>.</p>
  </section>`;
}

const fi = n => n.toFixed(1).replace(".",",");
export function coastChoices(groups) {
  return `${holidayGuide()}
  <section class="atlas-compare" id="rannikot"><h2>Neljä Espanjan rannikkoa vertailussa</h2>
    <p>Valitse kuukausi. Näet kultakin rannikolta yhden kaupungin lämpötilat sekä alueen kohteiden vuokrapyynnöt. Rannikon eri osissa sää voi poiketa esimerkkikaupungista.</p>
    <label for="atlas-month" hidden>Matkakuukausi <select id="atlas-month">${"Tammi Helmi Maalis Huhti Touko Kesä Heinä Elo Syys Loka Marras Joulu".split(" ").map((m,i)=>`<option value="${i+1}"${i===4?" selected":""}>${m}kuu</option>`).join("")}</select></label>
    <p id="atlas-caption" role="status">Toukokuu · päivän ylimmän lämpötilan ja meriveden keskiarvot</p>
    <div class="atlas-regions">${Object.entries(regions).map(([id,r])=>{
      const t=places[r.ids.find(key=>places[key].name===r.base)];
      const rents=r.ids.map(key=>places[key].rent);
      const name=groups.find(g=>g.id===id).name;
      return `<article style="--tone:${r.color}" data-climate="${t.id}">
        <h3>${name}</h3><p class="coast-city">Esimerkkikohde · ${t.name}</p><p>${r.copy}</p>
        <dl><div><dt>Päivä</dt><dd>${fi(t.year[4][0])} °C</dd></div><div><dt>Meri</dt><dd>${fi(t.year[4][2])} °C</dd></div><div><dt>Vuokra €/m²/kk</dt><dd>${fi(Math.min(...rents))}–${fi(Math.max(...rents))}</dd></div></dl>
        <p class="small-note">Sääasema · ${id==="costa-calida"?"Murcia (sisämaassa, rannikolla voi olla viileämpää)":t.station}<br>Meri · ${t.name} · <a href="${profile(t.id)}#${t.id}-sources-title">Lähteet</a></p>
        ${coastGuide(id)}
        ${shortcut(...coastPairs[id],"Vertaa säätä ja liikkumista")}<a href="/artikkelit/${r.route}/">${r.label} →</a>
      </article>`;
    }).join("")}</div>
    <p class="small-note">Vuokraväli kertoo alueen edullisimman ja kalleimman vertailukohteen neliövuokran syyskuussa 2026. Pitkäaikaisvuokrien pyyntihinnat eivät kerro viikon lomamajoituksen hintaa. <a href="/vuokraus/">Katso kohdekohtaiset vuokrat</a>.</p>
    <p>Jos haluat liikkua <a href="/espanja-ilman-autoa/">Espanjassa ilman autoa</a>, tarkista myös matka asemalta rannalle. <a href="/artikkelit/costa-blanca-vai-aurinkorannikko/">Costa Blanca vai Aurinkorannikko?</a> · <a href="/artikkelit/costa-blanca-vai-costa-calida/">Costa Blanca vai Costa Cálida?</a></p>
  </section>`;
}
