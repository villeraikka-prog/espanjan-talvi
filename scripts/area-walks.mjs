// Landmarks are examples, not measured routes from a particular rental.
const areas = {
  almeria: [
    ["Catedral de Almería", "Mercado Central", "Estación Intermodal", "Playa del Zapillo"],
    ["Playa del Zapillo", "Mercado Central", "Estación Intermodal", "Catedral de Almería"],
    ["Estación Intermodal", "Mercado Central", "Playa del Zapillo", "Catedral de Almería"],
  ],
  almerimar: [
    ["Puerto Deportivo de Almerimar", "Mercadona", "Playa de Poniente", "Playa de Levante"],
    ["Playa de Poniente", "Mercadona", "Puerto Deportivo de Almerimar"],
    ["Playa de Levante", "Mercadona", "Puerto Deportivo de Almerimar"],
  ],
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
const towns = { almeria:"Almería", almerimar:"Almerimar, El Ejido", cartagena:"Cartagena, Murcia", manga:"La Manga del Mar Menor", roquetas:"Roquetas de Mar" };

export function areaWalks(id, index) {
  if (!areas[id]) return "";
  const [origin, ...stops] = areas[id][index];
  const place = name => encodeURIComponent(name + ", " + towns[id] + ", España");
  const links = stops.map(stop => `<li><a href="https://www.google.com/maps/dir/?api=1&amp;origin=${place(origin)}&amp;destination=${place(stop)}&amp;travelmode=walking">${stop} ↗</a></li>`);
  return `<ul class="mar-menor-walks" aria-label="Kävelyreitit"><li><span>Lähtöpaikka · ${origin}</span></li>${links.join("")}</ul>`;
}

export const routeHelp = '<p class="walk-help">Kävelyreitit avautuvat Google Mapsissa. Vaihda lähtöpaikaksi majapaikkasi osoite ja tarkista, että reitti alkaa oikealta ovelta.</p>';

export function waterGuide(id) {
  const los = id === "los-alcazares";
  const town = los ? "Los Alcázares" : "San Pedro del Pinatar";
  const points = los ? "Playa Paseo de Manzanares ja Playa Los Narejos" : "Playa Villananitos ja Playa La Puntica";
  return `<aside class="shore-note" id="uimavesi"><h3>Miten tarkistan Mar Menorin uimaveden laadun?</h3>
    <p>Avaa <a href="https://www.murciasalud.es/en/web/sanidad-ambiental/aguas-de-bano-y-playas-de-la-region-de-murcia">MurciaSaludin uusin raportti</a> kunnasta <strong>${town}</strong>. Etsi oma rantasi nimellä. Esimerkiksi <span lang="es">${points}</span> ovat eri näytteenottopaikkoja.</p>
    <p>Katso näytepäivä (<i lang="es">Fecha de muestreo</i>) ja arvio (<i lang="es">Valoración provisional</i>). Vuosiluokitus voi koskea edellistä kesää. Tilanne voi muuttua näytteenoton jälkeen, joten noudata rannan varoituksia ja uimavalvojien ohjeita.</p>
    <a href="https://canalmarmenor.carm.es/laguna/calidad-de-las-aguas-de-bano/">Murcian aluehallinnon uimavesitiedot</a></aside>`;
}
