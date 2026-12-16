// Generated tracking URLs for the EspanjaOpas project. Keep each sub_id tied to one placement.
function offer(url, partner, label, advice) {
  return `<div class="booking-choice"><p>${advice}</p><a href="${url.replaceAll("&", "&amp;")}" rel="sponsored"><span>Mainoslinkki · ${partner}</span><u>${label}</u></a></div>`;
}

export const torreviejaRide = offer(
  "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=alc_torrevieja_kyyti&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-torrevieja",
  "Kiwitaxi", "Tarkista kyydin hinta Torreviejaan",
  "Kiwitaxin hinta voi poiketa laskurin esimerkistä. Tarkista koko seurueen hinta lisämaksuineen. Voit verrata sitä bussimatkaan syöttämällä summan kohtaan ”Oma kyytitarjous”."
);

export const cartagenaTicket = offer(
  "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=cartagena_teatteri&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fcartagena-attractions-c267870%2Ftickets-for-museum-of-the-roman-theatre-of-cartagena-p1066782%2F",
  "Tiqets", "Katso roomalaisen teatterin museolippu",
  "Tiqets myy lippuja roomalaisen teatterin museoon. Jos jatkat myös foorumin museoon, tarkista ennen ostoa, mihin kohteisiin lippu käy."
);

export const fuengirolaRide = offer(
  "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=agp_fuengirola&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftaxi-from-malaga-airport-to-fuengirola",
  "Kiwitaxi", "Katso kyydin hinta Fuengirolaan",
  "Jos saavut viimeisen C1-junan jälkeen, voit varata kyydin suoraan majoitukseen. Tarkista, mahtuvatko kaikki matkustajat ja laukut samaan autoon."
);

export const picassoTickets = offer(
  "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=malaga_picasso&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fmuseo-picasso-malaga-tickets-l149376%2F",
  "Tiqets", "Vertaa Picasso-museon lippuja ja kierroksia",
  "Katso ensin <a href=\"https://www.museopicassomalaga.org/en/visita\">Picasso-museon aukioloajat ja liput</a>. Jos haluat opastetun kierroksen, tarkista myös opastuksen kieli ja sisältyykö pääsylippu hintaan."
);

export const zambranoStorage = offer(
  "https://tp.media/r?campaign_id=209&marker=770258&p=5867&sub_id=malaga_zambrano&trs=617588&u=https%3A%2F%2Fradicalstorage.com%2Fluggage-storage%2Fmalaga%2Fmalaga-bus-station%2Fluggage-storage-malaga-maria-zambrano-station",
  "Radical Storage", "Etsi säilytyspaikka María Zambranon läheltä",
  "Jos junanvaihtoon jää aikaa ja haluat käydä keskustassa ilman laukkuja, tarkista säilytyspaikan osoite ja viimeinen noutoaika. Varaa aikaa myös paluuseen laiturille."
);
