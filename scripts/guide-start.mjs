// Both month templates use the same three destinations. Preserve existing deep links.
const weather = {5:"toukokuu-saataulukko",6:"kesakuu-saataulukko",9:"syyskuu-saataulukko"};

export function guideActions(items) {
  return `<nav class="guide-actions" aria-label="Oppaan pikavalinnat">${items.map(([id,label]) =>
    `<a href="#${id}">${label}</a>`).join("")}</nav>`;
}

export function monthActions(month) {
  if(month===5) return guideActions([["kohdetoive","Valitse kohde"],["toukokuu-saataulukko","Sää ja merivesi"],["rantavalinta","Milloin rannalle?"]]);
  if(month===2) return guideActions([["kohdetoive","Valitse kohde"],["saa","Sää ja merivesi"],["lomaviikko","Hiihtoloma lasten kanssa"]]);
  return guideActions([["kohdetoive","Valitse kohde"],[weather[month] || "saa","Sää ja merivesi"],["matka-aika",month>=3 && month<=6?"Maalis–kesäkuu":"Vertaa kuukausia"]]);
}

export function airportActions(slug, doorId) {
  if (slug==="alicanten-lentokentalta-torreviejaan") {
    return guideActions([["kuljetuslaskuri","Laske matkan hinta"],["bussi-lyhyesti","Bussipysäkki"],["paluumatka","Paluu kentälle"],["meno-paluu","Vertaa meno–paluuhintoja"]]);
  }
  if (slug==="malagan-lentokentalta-fuengirolaan") {
    return guideActions([["jaamispaikka","Asemat ja hinnat"],["ehdinko","Viimeinen juna"],["paluu","Paluu kentälle"],["meno-paluu","Vertaa meno–paluuhintoja"]]);
  }
  const train = slug==="malagan-lentokentalta-keskustaan";
  return guideActions([["lahto",train?"Asema ja liput":"Pysäkki ja liput"],
    doorId?["ehdinko",train?"Viimeinen juna":doorId==="alicante"?"Ehdinkö bussiin?":"Viimeinen bussi"]:["perilla",train?"Valitse asema":"Valitse pysäkki"],
    ["paluu","Paluu kentälle"]]);
}

const differences = {
  "javea-vai-denia":["Vietä rantapäivä ja ilta Arenalissa.","Kävele vanhastakaupungista hiekkarannalle."],
  "almeria-vai-almerimar":["Lähde bussiretkelle tai illaksi vanhaankaupunkiin.","Kävele rannalta sataman ravintoloihin."],
  "los-alcazares-vai-san-pedro-del-pinatar":["Kävele rantaa pitkin Los Narejosiin.","Yhdistä Lo Pagánin mutakylvyt ja suola-altaat."],
  "fuengirola-vai-torrevieja":["Pääset junalla Málagaan ja lentoasemalle.","Vuokrataso on alempi ja meri kesällä lämpimämpi."],
  "malaga-vai-alicante":["Kiertele museoissa ja tee retkiä junalla.","Yhdistä kauppahalli, linna ja ranta samaan päivään."],
  "roquetas-de-mar-vai-almerimar":["Jatka Playa Serenalta kohti luonnonsuojelualuetta.","Sataman molemmilla puolilla on uimaranta."],
  "costa-blanca-vai-costa-calida":["Tee Alicantesta päiväretkiä ratikalla.","Valitse Cartagenan satama tai Mar Menorin rannat."]
};

export function pairIntro(slug, places) {
  const hints = differences[slug];
  if (!hints) throw new Error("Missing comparison summary: "+slug);
  return `<nav class="pair-intro" aria-label="Kohteiden erot">${places.map(([id,name],i)=>
    `<a href="#opas-${id}"><strong>${name}</strong><span>${hints[i]}</span></a>`).join("")}</nav>`;
}

export function guideIndex(items) {
  const links = [...new Map(items).entries()].map(([id,label]) => `<a href="#${id}">${label}</a>`);
  return `<div class="guide-index"><details><summary>Oppaan sisältö</summary><nav aria-label="Siirry oppaan osioon">${links.join("")}</nav></details><a href="#sisalto">Alkuun ↑</a></div>`;
}

// Shortcuts on long planning pages point to existing sections, not hidden result panels.
const plans = {
  "/talvehtiminen-espanjassa/": [["talvikohteet","Vertaa kahta talvikohdetta"],["talvivertailu","Kaikki 24 kohdetta"],["asunto","Asunnon valinta"],["liikkuminen","Liikkuminen"],["budjetti","Talven budjetti"],["terveydenhuolto","Terveydenhuolto"],["lista","Muistilista"]],
  "/espanja-ilman-autoa/": [["autottomuustesti","Testaa viikon hinta"],["vertailu","Vertaa kohteita"],["kuljetusvertailu","Lentokentältä majoitukseen"],["paivaretket","Päiväretket"],["osoitetesti","Tarkista majoituksen sijainti"]],
  "/elinkustannukset/": [["ruokakori","Laske ruokakulut"],["paivabudjetti","Päiväbudjetti"],["kulut","Vertaa kuluja"],["kuukausimenot","Kuukausimenot"]],
  "/vuokraus/": [["vertailu","Vertaa vuokratarjouksia"],["vuokrahinta","Vuokrat kohteittain"],["ennen-varausta","Ennen varausta"],["asunnon-talvi","Asunto talvella"],["kysy","Kysy vuokranantajalta"],["laki","Vuokrasopimus"]],
  "/budjetti/": [["lomabudjetti","Laske loman hinta"],["lomakori","Alicanten esimerkkimatkat"],["pakettimatka","Pakettimatka vai omatoimimatka?"],["tarjousvertailu","Vertaa matkatarjouksia"],["lomavertailu","Vertaa päiväbudjetteja"],["matkahaut","Tarkista matkan hinnat"],["talven-hinta","Talven pika-arvio"],["esimerkit","Esimerkit"],["budget-form","Talven budjettilaskuri"]],
  "/artikkelit/hiihtoloma-espanjassa/": [["viikot","Valitse lomaviikko"],["kohteet","Vertaa kolmea kohdetta"],["allas","Fuengirolan hotellien altaat"],["hotelliviikko","Laske Fuengirolan viikon hinta"],["viikko","Viikko Alicantessa"],["kulut","Alicanten esimerkkibudjetti"]],
  "/meriveden-lampotila-espanjassa/": [["rantakausi","Rantakausi"],["haku","Kuukausihaku"],["rannat","Vertaa rantoja"],["kalenteri","Vuositaulukko"],["uintikausi","Kevät vai syksy?"],["aineisto","Tietolähteet"]],
  "/minne-espanjaan/": [["valitsin","Valitse matkatoiveet"],["oma-matka","Oma matka"],["matkatavat","Matkatavat"],["pisteytys","Miten suosittelemme kohteita?"]],
  "/artikkelit/autonvuokraus-espanjassa/": [["laskuri","Vertaa tarjouksia"],["kortti","Kortti ja vakuutus"],["nouto","Nouto kentältä"]]
};

export function addPlanIndex(html, path, block) {
  if (!plans[path]) return html;
  const end = html.indexOf("</div>", html.indexOf("</figure>"));
  if (end < 0 || !html.includes("</figure>")) throw new Error("Missing introduction: "+path);
  return html.slice(0,end+6)+block(guideIndex(plans[path]))+html.slice(end+6);
}
