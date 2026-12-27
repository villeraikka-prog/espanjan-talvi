import { staySearch } from "./stay-search.mjs";
import { hotelSearch } from "./hotel-search.mjs";

// A holiday apartment is a lead for dates and terms. A hotel is for the first nights only.
export function winterStay(id){
  const stay=staySearch(id,"talvi-"+id);
  const ad=stay || hotelSearch(id,"eo-talvi-"+id);
  if(!ad)return "";
  return `<div class="ws-stay">
    <p>${stay?"Tarkista, voiko asunnon varata koko ajaksi ja mitä hintaan sisältyy.":"Käytkö katsomassa asuntoa paikan päällä? Tarkista hotelli ensimmäisiksi öiksi."}</p>
    <a href="${ad.href.replaceAll("&","&amp;")}" rel="sponsored" target="_blank" referrerpolicy="no-referrer"><small>Mainoslinkki · ${stay?"Interhome":"Expedia"}</small>${ad.label} ↗</a>
  </div>`;
}
