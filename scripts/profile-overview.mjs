const rides = {
  alicante:"Keskustasta pääset Postiguetille kävellen ja San Juaniin ratikalla.",
  torrevieja:"Playa del Curalta kävelet satamaan. La Mataan pääset bussilla.",
  benidorm:"Molemmille päärannoille pääsee kävellen vanhastakaupungista.",
  "orihuela-costa":"Valitse asunto oman rannan läheltä. Kauppareitillä tie voi katkaista suoran yhteyden.",
  "guardamar-del-segura":"Keskustasta pääset kävellen puistoon ja rannalle.",
  denia:"Satamassa pärjäät kävellen. Tarkista Les Marinesin bussit ennen varausta.",
  "javea-xabia":"Jos haluat uida joka aamu, valitse Arenal. Vanhakaupunki on sisämaassa.",
  calp:"Valitse majoitus oman rannan puolelta, niin voit hoitaa rantamatkat kävellen.",
  malaga:"Keskustassa pärjäät kävellen. Lentokentältä pääset perille junalla.",
  fuengirola:"Valitse asunto C1-aseman ja rannan välistä, jos teet myös junaretkiä.",
  cartagena:"Satamasta kävelet teatterille. Varaa asemalta satamaan noin 20 minuuttia.",
  "los-alcazares":"Los Alcázares sopii rantalomalle ilman autoa Espanjan kaakkoisrannikolla. Mar Menorin laguunin rantaa pitkin pääset vanhan keskustan Manzanaresista Los Narejosiin noin 2,1 kilometrin kävelyllä.",
  "san-pedro-del-pinatar":"San Pedro del Pinatarissa rantalomailijan kannattaa suunnata Lo Pagániin. Mar Menorin rannalta pääset kävellen mutakylvyille ja suola-altaiden vieritse kulkevalle myllyreitille. Sisämaassa sijaitseva keskusta sopii paremmin bussiretkien tukikohdaksi.",
  "la-manga-del-mar-menor":"Plaza Bohemialta kävelet kummallekin rannalle. Pohjoiseen jatkat bussilla.",
  "puerto-de-mazarron":"Sataman lähikortteleista kävelet kauppahalliin ja keskustan rannalle.",
  aguilas:"Keskustasta pääset kävellen satamaan ja kaupungin rannoille.",
  almeria:"Keskusta sopii kävelyyn. Lentoasemalle pääset bussilla 30.",
  "roquetas-de-mar":"Urbassa ranta ja Almeríaan vievä bussi ovat lähellä Plaza de Colónia.",
  almerimar:"Sataman lähellä pärjäät kävellen. El Ejidoon pääset bussilla.",
  vera:"Ranta ja keskusta ovat erillään. Tarkista viimeinen paluubussi.",
  valencia:"Vanhassakaupungissa kävelet. Rannalle pääset myös julkisilla.",
  murcia:"Keskustassa pärjäät kävellen. Rannalle kannattaa varata oma retkipäivä.",
  cadiz:"Vanhastakaupungista kävelet La Caletan rannalle.",
  huelva:"Keskustassa pärjäät kävellen. Selvitä rannikon bussivuorot erikseen.",
};

export const leads = {
  "los-alcazares":"Los Alcázaresissa voit kävellä Mar Menorin rantaa pitkin vanhasta keskustasta Los Narejosiin. Valitse majapaikka sen mukaan, missä haluat viettää illat.",
  "san-pedro-del-pinatar":"San Pedro del Pinatarin keskusta on sisämaassa. Jos haluat rannalle ja mutakylvyille kävellen, suuntaa Lo Pagániin Mar Menorin pohjoisrannalle.",
  "la-manga-del-mar-menor":"La Manga on kapea hiekkakannas Kaakkois-Espanjassa. Lännessä on Mar Menorin laguuni, idässä Välimeri. Plaza Bohemian pysäkiltä kävelet Galúan rannalle noin kahdeksassa minuutissa ja Cala del Pinon poukamaan vartissa.",
  cartagena:"Kahdessa tunnissa ehdit satamasta Calle Mayorin lasiparvekkeiden alle ja takaisin. Jos haluat nähdä myös roomalaisen teatterin, varaa kierrokseen vähintään kolme tuntia.",
  almeria:"Katedraalin lähellä asut vanhankaupungin kujien ja kauppahallin tuntumassa. Jos aloitat päiväsi mieluummin rantakävelyllä, katso El Zapillon asuntoja.",
  almerimar:"Almerimarin venesataman länsipuolella Ponienten ranta jatkuu dyyneille. Idässä Levanten rantakatu sopii pitkälle aamulenkille.",
  "roquetas-de-mar":"Aguadulcessa voit päättää rantapäivän illalliseen venesatamassa. Playa Serenasta kävelet kohti luonnonsuojelualuetta, Urbasta pääset bussilla Almeríaan.",
};

import {DESTINATION_AIRPORTS} from "../public/assets/elinkustannukset.mjs";
import {normalizeRentalPlaceName} from "../public/assets/rental-index.mjs";
const visits={
  alicante:"paivaohjelma",malaga:"paivaohjelma",fuengirola:"paivaohjelma",valencia:"paivaohjelma",cartagena:"paivaohjelma",
  benidorm:"paivaohjelma",aguilas:"rannat",denia:"linna","puerto-de-mazarron":"rannat",
  huelva:"huelva-paivassa",almeria:"kaupunkipaiva",almerimar:"satamakavely",cadiz:"cadiz-paivassa",murcia:"murcia-paivassa",
  "san-pedro-del-pinatar":"nahtavyydet","javea-xabia":"rannat",torrevieja:"suolajarvi","la-manga-del-mar-menor":"mar-menor"
};
export function overview(record, map, assessments, first) {
  const {id,name}=record;
  const airport=DESTINATION_AIRPORTS.get(normalizeRentalPlaceName(id==="alicante"?"Alicante / Alacant":name));
  if(!airport)throw new Error(name);
  const rating=k=>assessments.find(a=>a.categoryId===k).score.toLocaleString("fi-FI");
  const visit=visits[id]||id+"-highlights-title";
  const chart=id==="la-manga-del-mar-menor"?"#mar-menor-kartta":id==="san-pedro-del-pinatar"?"#nahtavyydet":["almeria","almerimar"].includes(id)?"#aluekartta":id==="javea-xabia"?"#javea-kartta":["murcia","cadiz"].includes(id)?"#kaupunkikartta":id==="los-alcazares"?"#rannat-kartalla":id==="fuengirola"?"#fuengirola-kartta":map||"/kohteet/#kartta";
  if (!rides[id]) throw new Error("Missing local travel note for " + id);
  const lagoon = ["los-alcazares","san-pedro-del-pinatar","la-manga-del-mar-menor"].includes(id);
  return `<div class="month-strip">
      <label for="quick-month">Matkakuukausi<select id="quick-month" disabled><option>${first.name}</option></select></label>
      <dl aria-live="polite" aria-atomic="true">${["Päivän ylin",id==="murcia" ? "Yön alin" : lagoon ? "Välimeri" : "Merivesi","Sade / kk"].map((label,i)=>`<div><dt>${label}</dt><dd data-reading="${["high",id==="murcia"?"low":"sea","rain"][i]}">${first.values[[1,id==="murcia"?2:5,3][i]]}</dd></div>`).join("")}</dl>
      <dl class="place-facts"><div><dt>Käveltävyys</dt><dd>${rating("walkability")}<span>/5</span></dd></div><div><dt>Joukkoliikenne</dt><dd>${rating("public-transport")}<span>/5</span></dd></div><div><dt>${airport.length>1?"Lentoasemat":"Lentoasema"}</dt><dd>${airport.join(" / ")}</dd></div></dl>
      <small><a href="#kuukausivertailu">Pitkän ajan keskiarvot</a> · <a href="#${id}-assessment-title">Arvioiden perusteet</a>${lagoon ? " · Merilämpötila koskee avomerta. Laguunin lämpötila voi poiketa siitä." : ""}</small>
    </div>
    <nav class="place-rail" aria-label="Kohdeoppaan osiot">
      <a href="#yleiskuva">Alku</a><a href="#${id}-context-title">Sää</a><a href="#majoitusalueet">Majoitus</a><a href="#${visit}">Tekemistä</a>
      <a href="#liikkuminen">Liikkuminen</a><a href="${chart}">Kartta</a><a href="#matkan-hinta">Hinnat</a>
      <details class="place-more"><summary>Lisää</summary><div>
        <a href="#ennen-varausta">Ennen varausta</a>
        <a href="#liikkuminen">Liikkuminen</a><a href="${chart}">Kartta</a>
        <a href="#matkan-hinta">Matkan hinta</a><a href="#${id}-assessment-title">Arviot</a>
        <a href="#${id}-sources-title">Lähteet</a><a href="/minne-espanjaan/#oma-matka">Oma matka</a>
      </div></details>
    </nav>`;
}

export function costs(id) {
  return `<section class="trip-spend" id="matkan-hinta" aria-labelledby="spend-title">
    <div><h2 id="spend-title">Mitä matka maksaa?</h2>
    <p>${rides[id]}</p><p>Voit siirtää viikon liikkumiskulut lomabudjettiin.</p></div>
    <div><a href="/espanja-ilman-autoa/?kohde=${id}#autottomuustesti">Vertaa autoa ja julkista liikennettä</a>
    <a href="/budjetti/?kohde=${id}#lomabudjetti">Laske koko loman hinta</a>
    <a href="/budjetti/?kohde=${id}#budget-form">Arvioi talven kustannukset</a></div></section>`;
}
// Keep the first three jumps visible on phones. Retain the other options in the contents menu.
const localShortcuts = {
  almeria: ["lentokentat","Kentältä perille"], almerimar: ["satamakavely","Rannat ja reitit"],
  murcia:["paivaretki-vai-yoksi","Päiväretki vai yöksi?"],
  cadiz:["paivaretki-vai-yoksi","Päiväretki vai yöksi?"],
  vera: ["vera-pueblo","Vera Pueblo"],
  "javea-xabia": ["lentokentalta","Kentältä perille"],
  cartagena: ["cartagena-paivassa", "Paluu laivalle"],
  alicante: ["majoitusalueet", "Alueet kartalla"],
  "los-alcazares": ["hyvat-ja-huonot-puolet", "Plussat ja miinukset"],
  "san-pedro-del-pinatar": ["mutakylvyt", "Mutakylvyt"],
  "la-manga-del-mar-menor": ["uimavesi", "Uimaveden laatu"],
  "guardamar-del-segura": ["dyynit", "Dyynipolut"],
  aguilas: ["aguilas-paivassa", "Águilas päivässä"],
  denia: ["linna", "Päivä Déniassa"],
};

export function actions(id, links, map, extras) {
  const local = links?.match(/<a [^>]+>.*?<\/a>/g) ?? [];
  if (id === "cartagena") local.push('<a href="#cartagena-paivassa">Satamasta kävellen · 2–6 h</a>');
  if (id === "los-alcazares" || id === "san-pedro-del-pinatar") local.push('<a href="#uimavesi">Uimaveden laatu</a>');
  if (local[0]?.includes("#paivaohjelma")) {
    const duplicate = local.findIndex(a=>a.includes("#majoitusalueet"));
    if (duplicate>=0) local.splice(duplicate,1);
  }
  const stay = ["torrevieja","malaga"].includes(id)?'<a href="#majoitusalueet">Majoitus kartalla</a>':'<a href="#majoitusalueet">Majoitus</a>';
  let main = id === "los-alcazares" ? '<a href="#rannat-kartalla">Rannat kartalla</a>' : !local.length ? stay : local.shift();
  let second = main.includes("#majoitusalueet") ? (local.shift() ?? '<a href="#liikkuminen">Liikkuminen</a>') : stay;
  if (id==="fuengirola") {
    local.unshift(second);
    second=main;
    main='<a href="#fuengirola-kartta">Nähtävyydet kartalla</a>';
    const mapIndex=local.findIndex(link=>link.includes("#fuengirola-kartta"));
    if(mapIndex>=0) local.splice(mapIndex,1);
  }
  if (id==="almerimar") local.unshift(`<a href="#lentokentat">Kentältä perille</a>`);
  const shortcut = localShortcuts[id];
  if (shortcut) {
    const [target, label] = shortcut;
    const index = local.findIndex(link => link.includes(`href="#${target}"`));
    if (index >= 0) local.splice(index, 1);
    if (!second.includes(`href="#${target}"`)) local.unshift(second);
    second = `<a href="#${target}">${label}</a>`;
  }
  return `<div class="profile-actions">${main.replace(' class="profile-link"', '').replace('<a ', '<a class="profile-link" ')}${second}<a href="#${id}-context-title">${id==="murcia"?"Sää kuukausittain":"Sää ja meri"}</a></div>
    <div class="place-tools" data-save-place="${id}"><details><summary>Oppaan sisältö</summary>
      ${local.join("")}${second.includes("#liikkuminen") ? "" : '<a href="#liikkuminen">Liikkuminen</a>'}${id==="javea-xabia"?'<a href="#kenttapysakit">Alicanten kenttäpysäkit</a>':map ? `<a href="${map}">Pysäkit kartalla</a>` : ""}
      ${shortcut?.[0] === "hyvat-ja-huonot-puolet" ? "" : '<a href="#hyvat-ja-huonot-puolet">Kenelle kohde sopii?</a>'}<a href="#ennen-varausta">Ennen varausta</a>
      <a href="#kuukausivertailu">Vertaa kuukausia</a>
      <a href="#matkan-hinta">Matkan hinta</a>${extras}
    </details></div>`;
}
