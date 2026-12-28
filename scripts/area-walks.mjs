// Landmarks are examples, not measured routes from a particular rental.
const areas = {
  cartagena: [
    ["Plaza de San Francisco", "Estación de Autobuses", "Museo del Teatro Romano"],
    ["Monumento a los Héroes de Cavite", "Estación de Autobuses", "Plaza de San Francisco"],
    ["Estación de Autobuses", "Monumento a los Héroes de Cavite", "Plaza de San Francisco"],
  ],
  manga: [
    ["Hotel Entremares", "Playa de Levante", "Plaza Bohemia"],
    ["Plaza Bohemia", "Playa de Galúa", "Cala del Pino"],
    ["Puerto Tomás Maestre", "Playa Mistral"],
  ],
  roquetas: [
    ["Puerto Deportivo de Aguadulce", "Playa de Aguadulce"],
    ["Plaza de Colón", "Mercadona Urbanización", "Playa de la Urbanización"],
    ["Playa Serena", "Plaza de Colón", "Mercadona Urbanización"],
  ],
};
const towns = { cartagena:"Cartagena, Murcia", manga:"La Manga del Mar Menor", roquetas:"Roquetas de Mar" };

export function areaWalks(id, index) {
  if (!areas[id]) return "";
  const [origin, ...stops] = areas[id][index];
  const place = name => encodeURIComponent(name + ", " + towns[id] + ", España");
  const links = stops.map(stop => `<li><a href="https://www.google.com/maps/dir/?api=1&amp;origin=${place(origin)}&amp;destination=${place(stop)}&amp;travelmode=walking">${stop} ↗</a></li>`);
  return `<ul class="mar-menor-walks" aria-label="Kävelyreitit"><li><span>Lähtöpaikka · ${origin}</span></li>${links.join("")}</ul>`;
}

export const routeHelp = '<p class="walk-help">Kävelyreitit avautuvat Google Mapsissa. Vaihda lähtöpaikaksi majapaikkasi osoite ja tarkista, että reitti alkaa oikealta ovelta.</p>';

export { beachCheck as waterGuide } from "./menor-water.mjs";
