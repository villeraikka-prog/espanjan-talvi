import { offer } from "./booking-choice.mjs";

export const airportRides = {
  alicante: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=alc_c6_keskusta&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-alicante",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Alicanten keskustaan",
    "Jos hotelli on C6:n pysäkin vieressä, vertaa kyydin hintaa koko seurueen bussilippuihin. Lisää jatkokyyti vain, jos tarvitset sitä."
  ),
  malaga: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=agp_c1_keskusta&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fcheap-malaga-airport-transfers",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Málagan keskustaan",
    "Jos viimeinen juna on mennyt, tarkista ensin Express-bussin vuorot. Varmista ennen kyydin varaamista, kauanko kuljettaja odottaa myöhästyvää lentoa."
  ),
  benidorm: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=alc_ben_opas&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-alicante-airport-to-benidorm",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Benidormiin",
    "Vertaa koko auton hintaa bussilippuihin ja matkaan pysäkiltä ovelle. Tarkista, mahtuvatko kaikki laukut autoon."
  ),
  marbella: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=agp_mar_opas&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-marbella",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Marbellaan",
    "Jos majoitut Puerto Banúsiin, valitse hotellisi osoite. Vertaa hintaa bussilippuihin ja jatkokyytiin Marbellan asemalta."
  ),
  calp: offer(
    "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=alc_calp_opas&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-calp",
    "Kiwitaxi", "Tarkista ennakkokyydin hinta Calpiin",
    "Valitse kartalta majoituksesi osoite. Vertaa koko auton hintaa bussimatkaan vaihtoineen ja kyytiin Calpin asemalta rannalle."
  ),
};
