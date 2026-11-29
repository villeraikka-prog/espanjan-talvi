import assert from "node:assert/strict";

const placeKinds = Object.freeze({
  airport: "Lentoasema",
  transfer: "Vaihtopaikka",
  stay: "Majoitusalue",
  beach: "Ranta",
  outdoors: "Puisto",
});

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderMapView(view, assetPrefix) {
  const [west, south, east, north] = view.bounds;
  const [width, height] = view.dimensions;
  const panelId = "kartta-" + view.id;
  const markers = [];
  const names = [];
  const cards = [];
  for (const [index, place] of view.places.entries()) {
    const number = index + 1;
    const id = `${panelId}-${place.id}`;
    const [longitude, latitude] = place.coordinates;
    const x = 100 * (longitude - west) / (east - west);
    const y = 100 * (north - latitude) / (north - south);
    assert.ok(x > 0 && x < 100 && y > 0 && y < 100, `Map marker outside its map: ${id}`);
    const shift = place.offset ?? [0, 0];
    const angle = Math.atan2(shift[1], shift[0]) * 180 / Math.PI;
    const position = `--x:${x.toFixed(2)}%;--y:${y.toFixed(2)}%;--dx:${shift[0]}px;--dy:${shift[1]}px;--line:${Math.hypot(...shift).toFixed(1)}px;--angle:${angle.toFixed(1)}deg`;
    const name = escapeHtml(place.name);
    const category = escapeHtml(place.category ?? placeKinds[place.kind]);
    const links = place.links.map(([href, label]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("");
    markers.push(`<li class="coast-map-marker coast-map-kind--${place.kind}" style="${position}"><a href="#${id}" class="coast-map-pin" data-map-select aria-label="${number}. ${name}, ${category.toLowerCase()}">${number}</a></li>`);
    names.push(`<li><a class="coast-map-name coast-map-kind--${place.kind}" href="#${id}" data-map-select><span class="coast-map-number" aria-hidden="true">${number}</span>${name}</a></li>`);
    cards.push(`<article id="${id}" class="coast-map-card coast-map-kind--${place.kind}" data-map-place tabindex="-1" aria-labelledby="${id}-nimi"><p class="small-note">${category}</p><h4 id="${id}-nimi">${number}. ${name}</h4><p>${escapeHtml(place.description)}</p><ul>${links}</ul></article>`);
  }
  return `<section id="${panelId}" class="coast-map-panel" data-map-panel aria-labelledby="${panelId}-otsikko">
            <h3 id="${panelId}-otsikko">${escapeHtml(view.title)}</h3><p>${escapeHtml(view.intro)}</p>
            <div class="coast-map-layout">
              <figure class="coast-map-figure">
                <img src="/assets/${assetPrefix}-${view.image}.webp" alt="${escapeHtml(view.alt)}" width="${width}" height="${height}" loading="lazy" decoding="async">
                <ul class="coast-map-markers" aria-label="Kartan kohdemerkit">${markers.join("")}</ul>
              </figure>
              <div class="coast-map-details">
                <ul class="coast-map-names" aria-label="Valitse kohde" hidden>${names.join("")}</ul>
                <div class="coast-map-cards">${cards.join("")}</div>
              </div>
            </div>
          </section>`;
}

// Comparison URLs come from the guide generator with query separators escaped for HTML.
export function renderCoastMapSection({ views, assetPrefix, heading, comparisonHeading, comparisonLinks }) {
  const comparisonButtons = comparisonLinks.map(([href, label]) =>
    `<a class="profile-link" href="${href}">${escapeHtml(label)}</a>`
  ).join(" ");
  const usedKinds = new Set(views.flatMap(({ places }) => places.map(({ kind }) => kind)));
  const legend = Object.entries(placeKinds).filter(([kind]) => usedKinds.has(kind)).map(([kind, label]) =>
    `<li class="coast-map-kind--${kind}"><span class="coast-map-legend-key" aria-hidden="true"></span>${label}</li>`
  ).join("");
  const viewButtons = views.map(({ id, label }, index) =>
    `<button type="button" aria-pressed="${index === 0}" aria-controls="kartta-${id}">${escapeHtml(label)}</button>`
  ).join("");
  return {
    id: "kartta",
    heading,
    html: `<div class="coast-map" data-coast-map>
          <p>Valitse kartalta numero tai selaa kohdeluetteloa. Merkinnät auttavat hahmottamaan sijainnit. Ajantasaiset reitit ja vuorot löydät kohteiden linkeistä.</p>
          <div class="coast-map-views" role="group" aria-label="Valitse karttanäkymä" hidden>
            ${viewButtons}
          </div>
          <ul class="coast-map-legend" aria-label="Karttamerkkien selite">${legend}</ul>
          ${views.map((view) => renderMapView(view, assetPrefix)).join("\n          ")}
          <div class="coast-map-comparisons">
            <h3>${escapeHtml(comparisonHeading)}</h3>
            <p>${comparisonButtons}</p>
          </div>
          <p class="small-note">Karttapohja © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Pohjakartat on rajattu ja tallennettu WebP-muotoon. Karttamerkit ovat Espanjaoppaan lisäämiä.</p>
        </div>`,
  };
}
