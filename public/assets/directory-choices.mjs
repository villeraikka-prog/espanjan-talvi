// Both the browser and the partner audit use these exact per-city searches.
import { hotelSearch } from "./hotel-search.mjs";
import { staySearch } from "./stay-search.mjs";

export const pairs = [
  ["torrevieja","los-alcazares","/artikkelit/torrevieja-vai-los-alcazares/"],
  ["fuengirola","benidorm","/artikkelit/fuengirola-vai-benidorm/"],
  ["alicante","torrevieja","/alicante-vai-torrevieja/"],
  ["malaga","alicante","/artikkelit/malaga-vai-alicante/"],
  ["fuengirola","torrevieja","/artikkelit/fuengirola-vai-torrevieja/"],
  ["javea-xabia","denia","/artikkelit/javea-vai-denia/"],
  ["los-alcazares","san-pedro-del-pinatar","/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/"],
  ["almeria","almerimar","/artikkelit/almeria-vai-almerimar/"],
  ["roquetas-de-mar","almerimar","/artikkelit/roquetas-de-mar-vai-almerimar/"],
];

export function cityOffers(id) {
  const hotel=hotelSearch(id,"eo-pari-"+id);
  const home=staySearch(id,"pari-"+id);
  return [["Expedia",hotel],["Interhome",home]].filter(([,offer])=>offer).map(([partner,{href,label}])=>
    `<a href="${href.replaceAll("&","&amp;")}" rel="sponsored" target="_blank" referrerpolicy="no-referrer"><small>Mainoslinkki · ${partner}</small>${label} ↗</a>`
  ).join("");
}

export function linkForBudget(a,b) {
  return "/budjetti/?kohde="+a+"&verrokki="+b+"#lomavertailu";
}
