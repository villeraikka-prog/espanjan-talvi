import { hotelSearch } from "../public/assets/hotel-search.mjs";
export { hotelSearch };
import { staySearch } from "../public/assets/stay-search.mjs";
import { offer } from "./booking-choice.mjs";

// Expedia Finland FI_HP · CJ for EspanjaOpas. Pair with the existing apartment search where available.
const locationTips = new Map([
  ["alicante", "<strong id='alc-hint'>Etsi kartalta Luceros, Puerta del Mar tai Avenida de Niza.</strong> Molemmat haut kattavat koko Alicanten. Valitse alue ja päivät varauspalvelussa. Voimme saada varauksesta palkkion."],
  ["benidorm", "Vertaa Levanten ja Ponienten hintoja samalla ateriapaketilla. Jos aiot syödä vanhassakaupungissa, katso myös, kuinka pitkä kävelymatka hotellille on illallisen jälkeen."],
  ["calp", "Jos saavut autolla, kysy pysäköinnin viikkohinta sekä hotellilta että huoneiston vuokraajalta."],
  ["denia", "Jos haluat kävellä sekä keskustaan että hiekkarannalle, etsi majoitusta Baix la Marin ja Punta del Rasetin väliltä. Tarkista Les Marinesin asuntojen lähin bussipysäkki ja aikaiselle lautalle lähtiessäsi matka oikeaan terminaaliin."],
  ["fuengirola", "Vertaa viikon loppusummaa samalla alueella. Laske huoneistoon mukaan siivous ja hotelliin tarvitsemasi ateriat."],
  ["guardamar-del-segura", "Rantalomalle kannattaa etsiä hotellia Playa Centren läheltä. Jos käyt usein bussilla Torreviejassa, vertaa myös keskustan asuntoja lähempänä Calle Moliventin asemaa. Laske loppusiivous mukaan hintaan."],
  ["javea-xabia", "Molemmat haut kattavat koko Jávean. Hiekkarantaa varten etsi kartalta Playa del Arenal, satamaa varten Duanes de la Mar. Vertaa koko oleskelun hintaa loppusiivouksineen."],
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
    "Expedian haussa on hotelleja eri puolilta San Pedro del Pinataria. Jos haluat mutakylvyille, tarkista kävelymatka hotellilta Molino de Quintínille. Rantalomaa varten etsi kartalta Playa de Villananitos.",
  ]],
  ["cartagena", [
    "Jos saavut ennen sisäänkirjautumista, kysy hotellilta, voitko jättää laukut säilytykseen. Silloin pääset suoraan satamaan ja roomalaiseen teatteriin.",
  ]],
  ["murcia", [
    "Etsi hotellia katedraalin ja Plaza de Santo Domingon väliltä, jos haluat aamulla suoraan vanhaankaupunkiin. Jos lähdet aikaisin junalla, vertaa myös Murcia del Carmenin aseman ympäristöä joen toisella puolella.",
  ]],
  ["los-alcazares", [
    "Expedian haku kattaa koko Los Alcázaresin. Etsi kartalta Playa de Manzanares, jos haluat vanhaan keskustaan, tai Playa de Los Narejos, jos haluat yöpyä lähellä pohjoisia rantoja.",
  ]],
  ["vera", [
    "Haku kattaa koko Veran. Valitsemasi alue ei siirry hakuun. Etsi kartalta Plaza Mayor, jos haluat yöpyä vanhassakaupungissa, tai oma rantasi, jos suuntaat Vera Playaan.",
  ]],
  ["aguilas", [
    "Rajaa hotellihaku Plaza de Españan ja La Colonian välisiin kortteleihin, jos haluat kävellä sekä illalliselle että rannalle. Aikaiselle bussille lähtiessäsi vertaa myös Las Deliciasin puolta.",
  ]],
  ["almerimar", [
    "Tarkista hotellin sisäänkäynti kartalta. Jos haluat aamulla suoraan rantakadulle, etsi majoitusta Levanten puolelta.",
  ]],
  ["huelva", [
    "Kaupunkilomalla hyvä kiintopiste on Plaza de las Monjas. Jos käyt usein Punta Umbríassa, tarkista myös kävelymatka hotellilta bussiasemalle.",
  ]],
  ["la-manga-del-mar-menor", [
    "Aloita hotellihaku Plaza Bohemian ympäristöstä, jos haluat kävellä molemmille rannoille. Tarkista myös, missä pääset Gran Vían yli. Sataman lähellä vertaa kävelymatkaa Playa Mistralille.",
  ]],
  ["puerto-de-mazarron", [
    "Jos saavut myöhään, sovi avainten nouto ja anna kuljettajalle hotellin katuosoite sataman nimen sijaan.",
  ]],
  ["cadiz", [
    "Jos haluat illalla La Caletan rannalle, etsi hotellia La Viñasta. Aamujunalle on lyhyempi kävely Plaza de San Juan de Diosin ympäristöstä. Tarkista hotellin sijainti ennen varausta.",
  ]],
  ["valencia", [
    "Vertaa saman viikon hintoja El Cabanyalissa ja Ciutat Vellassa. Lisää arvioon matkat rannalle tai keskustaan.",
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
          <p>${locationTips.get(id)}</p>${["malaga","torrevieja","benidorm"].includes(id)?`<p>Aluevalinta ei siirry hakuihin. ${id==="malaga"?"Hotellihaku kattaa Málagan ja asuntohaku keskustan.":"Hae valitsemasi alue varauspalvelun kartalta."} Voimme saada varauksesta palkkion.</p>`:""}
          <div>${stayLink(hotel,"Expedia")}${stayLink(stay,"Interhome")}</div>
        </aside>`;
  }
  return offer(hotel.href, "Expedia", hotel.label, adviceByCity.get(id)[0]);
}
