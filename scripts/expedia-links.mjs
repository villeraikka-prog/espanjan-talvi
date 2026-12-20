import { hotelSearch } from "../public/assets/hotel-search.mjs";
export { hotelSearch };
import { staySearch } from "../public/assets/stay-search.mjs";
import { offer } from "./booking-choice.mjs";

// Expedia Finland FI_HP · CJ for EspanjaOpas. Pair with the existing apartment search where available.
const locationTips = new Map([
  ["alicante", "Jos palaat myöhään C6-bussilla, katso kävelyreitti pysäkiltä ovelle. Santa Cruzin kujilla lyhyeenkin matkaan voi osua portaita."],
  ["benidorm", "Vertaa Levanten ja Ponienten hintoja samalla ateriapaketilla. Jos aiot syödä vanhassakaupungissa, laske mukaan myös kävelymatka illalliselta takaisin."],
  ["calp", "Valitse ensin Arenal-Bol tai La Fossa. Tarkista sitten kartalta, pääsetkö rannalle suoraan vai kiertääkö reitti sataman kautta."],
  ["denia", "Jos lähdet aamulla lautalle, tarkista matka oikeaan terminaaliin. Les Marinesin rantamajoituksesta voi olla pitkä kävely satamaan."],
  ["fuengirola", "Jos palaat illalla junalla, katso reitti lähimmältä asemalta. Torreblancassa kannattaa tarkistaa myös ylämäki, jos kuljet matkalaukun kanssa."],
  ["guardamar-del-segura", "Mittaa matka rannalle kulkureittiä pitkin. Dyynien takana sijaitsevasta majoituksesta lyhin tie rantaan voi kiertää puiston kautta."],
  ["javea-xabia", "Jos haluat uida aamuisin Arenalilla, tarkista majoituksen sijainti kartalta. Myös sataman ja vanhankaupungin osoitteissa voi lukea Xàbia."],
  ["malaga", "Jos jatkat aamulla junalla, vertaa María Zambranon lähistön hotelleja keskustan asuntoihin. Tarkista myös, voiko avaimet palauttaa ennen lähtöä."],
  ["orihuela-costa", "Katso, kummalla puolella N-332-tietä majoitus sijaitsee. Jos kuljet jalan La Zenian rannalle, etsi kartalta myös tien ylityspaikka."],
  ["torrevieja", "Jos saavut lentoasemabussilla, vertaa kävelymatkaa asemalta Playa del Curan ja keskustan majoituksiin. Tarkista myöhäisen sisäänkirjautumisen hinta."],
]);

function stayLink(search, brand) {
  return `<a href="${search.href.replaceAll("&","&amp;")}" rel="sponsored"><span>Mainoslinkki · ${brand}</span><u>${search.label}</u></a>`;
}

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
  const stay = staySearch(id, "kohde-"+id);
  if (stay) {
    if (!locationTips.has(id)) throw Error("Missing stay comparison for "+id);
    return `<aside class="trip-booking stay-pair" aria-labelledby="stay-pair-title">
          <h3 id="stay-pair-title">Hotelli vai loma-asunto?</h3>
          <p>${locationTips.get(id)}</p>
          <div>${stayLink(hotel,"Expedia")}${stayLink(stay,"Interhome")}</div>
        </aside>`;
  }
  return offer(hotel.href, "Expedia", hotel.label, adviceByCity.get(id)[0]);
}
