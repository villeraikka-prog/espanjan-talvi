// Travelpayouts · EspanjaOpas. Use a separate placement for each guide.
const cars = {
  "eo_car_alc_bus": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_car_alc_bus&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falicante",
  "eo_car_blanca": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_car_blanca&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland%2Falicante",
  "eo_car_coasts": "https://tp.media/r?campaign_id=10&marker=770258&p=2018&sub_id=eo_car_coasts&trs=617588&u=https%3A%2F%2Fwww.economybookings.com%2Fcar-rental%2Feurope%2Fspain-mainland"
};

export function economyBookingsLink(slot) {
  const label = slot === "eo_car_coasts" ? "Vertaa vuokra-autoja Manner-Espanjassa" : "Vertaa vuokra-autoja Alicantessa";
  return `<a href="${cars[slot].replaceAll("&","&amp;")}" rel="sponsored">Mainoslinkki · EconomyBookings · ${label}</a>`;
}
