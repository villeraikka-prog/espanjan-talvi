import { offer } from "./booking-choice.mjs";

// Expedia Finland FI_HP · CJ Click URLs for EspanjaOpas, verified 2026-12-16.
// Each URL keeps its own SID and Expedia regionId. Dates are chosen on Expedia.
const hotels = new Map([
  ["roquetas-de-mar", [
    "https://www.jdoqocy.com/click-101957555-16953863?sid=eo-roquetas&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DRoquetas%2520de%2520Mar%252C%2520Andalusia%252C%2520Espanja%26regionId%3D5769",
    "Vertaa Roquetas de Marin hotelleja",
    "Jos haluat kävellä aamuisin Playa Serenalta luonnonsuojelualueen suuntaan, rajaa haku kartalla rannan eteläpäähän. Myös Aguadulcen hotellit voivat näkyä samoissa tuloksissa.",
  ]],
  ["almeria", [
    "https://www.tkqlhce.com/click-101957555-16953863?sid=eo-almeria&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DAlmeria%252C%2520Andalusia%252C%2520Espanja%26regionId%3D2045",
    "Vertaa Almerían hotelleja",
    "Lähdetkö aamulla bussilla rannikon pikkukaupunkeihin? Vertaa hotellilta kävelymatkaa Estación Intermodalille ja vanhankaupungin illallispaikkoihin.",
  ]],
  ["san-pedro-del-pinatar", [
    "https://www.kqzyfj.com/click-101957555-16953863?sid=eo-pinatar&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DSan%2520Pedro%2520del%2520Pinatar%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6049012",
    "Vertaa San Pedro del Pinatarin hotelleja",
    "Jos suuntaat aamuisin mutakylvyille, etsi kartalta Lo Pagánin Molino de Quintín. Kävelymatka myllylle kertoo sijainnista enemmän kuin etäisyys kaupungin keskustaan.",
  ]],
  ["cartagena", [
    "https://www.kqzyfj.com/click-101957555-16953863?sid=eo-cartagena&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DCartagena%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D5122",
    "Vertaa Cartagenan hotelleja",
    "Jos saavut ennen sisäänkirjautumista, kysy hotellilta, voitko jättää laukut säilytykseen. Silloin pääset suoraan satamaan ja roomalaiseen teatteriin.",
  ]],
  ["murcia", [
    "https://www.kqzyfj.com/click-101957555-16953863?sid=eo-murcia&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DMurcia%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D2320",
    "Vertaa Murcian hotelleja",
    "Jos saavut junalla, tarkista kävelyreitti Murcia del Carmenin asemalta hotellille. Katedraalin lähelle majoittuessasi ylität Segurajoen.",
  ]],
  ["los-alcazares", [
    "https://www.tkqlhce.com/click-101957555-16953863?sid=eo-los&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DLos%2520Alcazares%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6048972",
    "Vertaa Los Alcázaresin hotelleja",
    "Jos käyt iltaisin Río Nalónin ravintoloissa, vertaa kävelymatkaa sieltä Los Narejosin ja vanhan keskustan hotelleihin.",
  ]],
  ["vera", [
    "https://www.dpbolvw.net/click-101957555-16953863?sid=eo-vera&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DVera%252C%2520Andalusia%252C%2520Espanja%26regionId%3D6024012",
    "Vertaa Veran hotelleja",
    "Tarkista, lukeeko osoitteessa Vera Playa vai Vera Pueblo. Jos haluat uimaan kävellen, etsi hotelli rannikon puolelta ja katso reitti lähimmälle rantakäytävälle.",
  ]],
  ["aguilas", [
    "https://www.dpbolvw.net/click-101957555-16953863?sid=eo-aguilas&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DAguilas%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6034697",
    "Vertaa Águilasin hotelleja",
    "Jos vietät aamun La Colonian rannalla ja illan Plaza de Españalla, katso hotellilta kävelymatka molempiin. Sataman toisella puolella olet jo Levanten rannalla.",
  ]],
  ["almerimar", [
    "https://www.kqzyfj.com/click-101957555-16953863?sid=eo-almerimar&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DAlmerimar%252C%2520El%2520Ejido%252C%2520Andalusia%252C%2520Espanja%26regionId%3D6047523",
    "Vertaa Almerimarin hotelleja",
    "Tarkista, kummalla puolella venesatamaa hotelli on. Vastapäätä näkyvään ravintolaan voi joutua kiertämään satama-altaan ympäri.",
  ]],
  ["huelva", [
    "https://www.tkqlhce.com/click-101957555-16953863?sid=eo-huelva&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DHuelva%252C%2520Andalusia%252C%2520Espanja%26regionId%3D5132",
    "Vertaa Huelvan hotelleja",
    "Paseo de la Ría sopii iltakävelylle joen varrella. Jos aiot viettää päivän uimarannalla, tarkista hotellilta yhteys Punta Umbríaan.",
  ]],
  ["la-manga-del-mar-menor", [
    "https://www.anrdoezrs.net/click-101957555-16953863?sid=eo-manga&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DLa%2520Manga%2520del%2520Mar%2520Menor%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6050506",
    "Vertaa La Mangan hotelleja",
    "Jos haluat käydä saman päivän aikana molemmilla rannoilla, tarkista hotellin kohdalta, mistä pääset Gran Vían yli ja rantaan asti.",
  ]],
  ["puerto-de-mazarron", [
    "https://www.tkqlhce.com/click-101957555-16953863?sid=eo-puerto&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DPuerto%2520de%2520Mazarron%252C%2520Mazarr%25C3%25B3n%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6051714",
    "Vertaa Puerto de Mazarrónin hotelleja",
    "Tarkista kartalta, onko hotelli Puerto de Mazarrónin sataman lähellä vai sisämaassa Mazarrónin keskustassa. Rantakadulle pääset helpoimmin sataman puolelta.",
  ]],
  ["cadiz", [
    "https://www.dpbolvw.net/click-101957555-16953863?sid=eo-cadiz&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DC%25C3%25A1diz%252C%2520Andalusia%252C%2520Espanja%26regionId%3D5121",
    "Vertaa Cádizin hotelleja",
    "Jos saavut autolla La Viñaan, selvitä etukäteen, missä hotellin pysäköintipaikka on ja mitä se maksaa. Vertaa kokonaishintaa Playa de la Victorian hotelleihin.",
  ]],
  ["valencia", [
    "https://www.dpbolvw.net/click-101957555-16953863?sid=eo-valencia&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DValencia%252C%2520Valencian%2520itsehallintoalue%252C%2520Espanja%26regionId%3D3713",
    "Vertaa Valencian hotelleja",
    "Jos haluat yhdistää rantapäivät ja illat vanhassakaupungissa, tarkista paluuyhteys Ciutat Vellasta El Cabanyaliin siihen aikaan, jolloin lähtisit illalliselta.",
  ]],
]);

export function hotelChoice(id) {
  const hotel = hotels.get(id);
  if (!hotel) return "";
  const [url, label, advice] = hotel;
  return offer(url, "Expedia", label, advice);
}
