import { offer } from "./booking-choice.mjs";

export const airportRides = {
  alicante: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=alc_c6_keskusta&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-alicante",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Alicanten keskustaan",
    "Kun vertaat tarjousta C6-bussiin, käytä hintaa koko seurueelle ja tarkista noutopaikka."
  ),
  malaga: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=agp_c1_keskusta&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fcheap-malaga-airport-transfers",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Málagan keskustaan",
    "Anna määränpääksi hotellin osoite ja tarkista, kuinka kauan kuljettaja odottaa myöhästyvää lentoa."
  ),
  benidorm: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=alc_ben_opas&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-alicante-airport-to-benidorm",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Benidormiin",
    "Tarkista, mahtuvatko kaikki laukut valitsemaasi autoon ja onko hinta koko autolle."
  ),
  marbella: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=agp_mar_opas&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-marbella",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Marbellaan",
    "Varmista, että tarjous kattaa matkan juuri oman hotellisi ovelle asti."
  ),
  calp: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=alc_calp_opas&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-calp",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Calpiin",
    "Valitse määränpää kartalta. Tarkista erityisesti, että kuljettaja vie sinut oikealle rannalle."
  ),
};
