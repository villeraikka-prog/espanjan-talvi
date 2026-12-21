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
  "los-alcazares":"Rantakadulla pärjäät kävellen. Tarkista Cartagenan bussin pysäkki omalta alueeltasi.",
  "san-pedro-del-pinatar":"Lo Pagánissa pääset rantaan kävellen. Bussiretkille keskusta on kätevämpi.",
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
  "los-alcazares":"Vanhassa keskustassa aamu alkaa Manzanaresin rantakadulta. Los Narejosissa voit kävellä rannalta illalliselle Río Nalónin ravintoloihin.",
  "san-pedro-del-pinatar":"Lo Pagánin satamasta kävelet rantaa pitkin mutakylvyille ja vanhoille myllyille. Flamingoja voit nähdä Las Salinasin suola-altailla.",
  "la-manga-del-mar-menor":"La Mangan hiekkakannas erottaa Mar Menorin laguunin Välimerestä. Plaza Bohemian kohdalla voit kokeilla molempia rantoja samana päivänä.",
  cartagena:"Kolmessa tunnissa ehdit satamasta roomalaiseen teatteriin ja vanhankaupungin kahviloihin. Jos sinulla on kuusi tuntia, jää lounaalle ja kiipeä Molineten kukkulalle.",
  almeria:"Katedraalin lähellä asut vanhankaupungin kujien ja kauppahallin tuntumassa. Jos aloitat päiväsi mieluummin rantakävelyllä, katso El Zapillon asuntoja.",
  almerimar:"Almerimarin venesataman länsipuolella Ponienten ranta jatkuu dyyneille. Idässä Levanten rantakatu sopii pitkälle aamulenkille.",
  "roquetas-de-mar":"Aguadulcessa voit päättää rantapäivän illalliseen venesatamassa. Playa Serenasta kävelet kohti luonnonsuojelualuetta, Urbasta pääset bussilla Almeríaan.",
};

export function overview(id, map) {
  if (!rides[id]) throw new Error("Missing local travel note for " + id);
  const lagoon = ["los-alcazares","san-pedro-del-pinatar","la-manga-del-mar-menor"].includes(id);
  return `<div class="month-strip" hidden>
      <label for="quick-month">Matkakuukausi<select id="quick-month"></select></label>
      <dl aria-live="polite" aria-atomic="true">${["Päivän ylin",lagoon ? "Välimeri" : "Merivesi","Sade / kk"].map((label,i)=>`<div><dt>${label}</dt><dd data-reading="${["high","sea","rain"][i]}"></dd></div>`).join("")}</dl>
      <p><a href="#liikkuminen">Ilman autoa</a> · ${rides[id]}</p>
      <small><a href="#kuukausivertailu">Pitkän ajan keskiarvot ja lähteet</a>${lagoon ? " · Merilämpötila koskee avomerta. Laguunin lämpötila voi poiketa siitä." : id === "murcia" ? " · Merilämpötila koskee lähirannikkoa." : ""}</small>
    </div>
    <nav class="place-rail" aria-label="Kohdeoppaan osiot">
      <a href="#yleiskuva">Alku</a><a href="#majoitusalueet">Majoitus</a><a href="#${id}-context-title">Sää</a><a href="#liikkuminen">Liikkuminen</a><a href="${id==="fuengirola"?"#fuengirola-kartta":map || "/kohteet/#kartta"}">Kartta</a>
    </nav>`;
}

export function actions(id, links, map, extras) {
  const local = links?.match(/<a [^>]+>.*?<\/a>/g) ?? [];
  if (id === "cartagena") local.push('<a href="#cartagena-paivassa">Päiväretki · 3 tai 6 h</a>');
  if (id === "los-alcazares" || id === "san-pedro-del-pinatar") local.push('<a href="#uimavesi">Uimaveden laatu</a>');
  if (local[0]?.includes("#paivaohjelma")) {
    const duplicate = local.findIndex(a=>a.includes("#majoitusalueet"));
    if (duplicate>=0) local.splice(duplicate,1);
  }
  const stay = '<a href="#majoitusalueet">Majoitus</a>';
  const main = id === "los-alcazares" || !local.length ? stay : local.shift();
  const second = main.includes("#majoitusalueet") ? (local.shift() ?? '<a href="#liikkuminen">Liikkuminen</a>') : stay;
  return `<div class="profile-actions">${main.replace(' class="profile-link"', '').replace('<a ', '<a class="profile-link" ')}${second}<a href="#${id}-context-title">Sää ja meri</a></div>
    <div class="place-tools" data-save-place="${id}"><details><summary>Oppaan sisältö</summary>
      ${local.join("")}${second.includes("#liikkuminen") ? "" : '<a href="#liikkuminen">Liikkuminen</a>'}${map ? `<a href="${map}">Pysäkit kartalla</a>` : ""}
      <a href="#hyvat-ja-huonot-puolet">Hyvät ja huonot puolet</a>
      <a href="#kuukausivertailu">Vertaa kuukausia</a>
      <a href="/budjetti/?kohde=${id}#budget-form">Laske budjetti</a>${extras}
    </details></div>`;
}
