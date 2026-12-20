import { hotelSearch } from "../public/assets/hotel-search.mjs";
export { hotelSearch };
import { offer } from "./booking-choice.mjs";

// Expedia Finland FI_HP · CJ Click URLs for EspanjaOpas, verified 2026-12-16.
// Each URL keeps its own SID and Expedia regionId. Dates are chosen on Expedia.
const adviceByCity = new Map([
  ["roquetas-de-mar", [
    "Jos haluat kävellä aamuisin Playa Serenalta luonnonsuojelualueen suuntaan, rajaa haku kartalla rannan eteläpäähän. Myös Aguadulcen hotellit voivat näkyä samoissa tuloksissa.",
  ]],
  ["almeria", [
    "Lähdetkö aamulla bussilla rannikon pikkukaupunkeihin? Vertaa hotellilta kävelymatkaa Estación Intermodalille ja vanhankaupungin illallispaikkoihin.",
  ]],
  ["san-pedro-del-pinatar", [
    "Jos suuntaat aamuisin mutakylvyille, etsi kartalta Lo Pagánin Molino de Quintín. Kävelymatka myllylle kertoo sijainnista enemmän kuin etäisyys kaupungin keskustaan.",
  ]],
  ["cartagena", [
    "Jos saavut ennen sisäänkirjautumista, kysy hotellilta, voitko jättää laukut säilytykseen. Silloin pääset suoraan satamaan ja roomalaiseen teatteriin.",
  ]],
  ["murcia", [
    "Jos saavut junalla, tarkista kävelyreitti Murcia del Carmenin asemalta hotellille. Katedraalin lähelle majoittuessasi ylität Segurajoen.",
  ]],
  ["los-alcazares", [
    "Jos käyt iltaisin Río Nalónin ravintoloissa, vertaa kävelymatkaa sieltä Los Narejosin ja vanhan keskustan hotelleihin.",
  ]],
  ["vera", [
    "Tarkista, lukeeko osoitteessa Vera Playa vai Vera Pueblo. Jos haluat uimaan kävellen, etsi hotelli rannikon puolelta ja katso reitti lähimmälle rantakäytävälle.",
  ]],
  ["aguilas", [
    "Jos vietät aamun La Colonian rannalla ja illan Plaza de Españalla, katso hotellilta kävelymatka molempiin. Sataman toisella puolella olet jo Levanten rannalla.",
  ]],
  ["almerimar", [
    "Tarkista, kummalla puolella venesatamaa hotelli on. Vastapäätä näkyvään ravintolaan voi joutua kiertämään satama-altaan ympäri.",
  ]],
  ["huelva", [
    "Paseo de la Ría sopii iltakävelylle joen varrella. Jos aiot viettää päivän uimarannalla, tarkista hotellilta yhteys Punta Umbríaan.",
  ]],
  ["la-manga-del-mar-menor", [
    "Jos haluat käydä saman päivän aikana molemmilla rannoilla, tarkista hotellin kohdalta, mistä pääset Gran Vían yli ja rantaan asti.",
  ]],
  ["puerto-de-mazarron", [
    "Tarkista kartalta, onko hotelli Puerto de Mazarrónin sataman lähellä vai sisämaassa Mazarrónin keskustassa. Rantakadulle pääset helpoimmin sataman puolelta.",
  ]],
  ["cadiz", [
    "Jos saavut autolla La Viñaan, selvitä etukäteen, missä hotellin pysäköintipaikka on ja mitä se maksaa. Vertaa kokonaishintaa Playa de la Victorian hotelleihin.",
  ]],
  ["valencia", [
    "Jos haluat yhdistää rantapäivät ja illat vanhassakaupungissa, tarkista paluuyhteys Ciutat Vellasta El Cabanyaliin siihen aikaan, jolloin lähtisit illalliselta.",
  ]],
]);

export function hotelChoice(id) {
  const hotel = hotelSearch(id);
  if (!hotel) return "";
  return offer(hotel.href, "Expedia", hotel.label, adviceByCity.get(id)[0]);
}
