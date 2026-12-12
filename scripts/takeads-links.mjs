function takeAdsLink(code, reference, destination, label) {
  const params = new URLSearchParams({ model: "cpa", s: reference, url: destination });
  const href = `https://tatrck.com/h/${code}?${params.toString().replaceAll("&", "&amp;")}`;
  return `<a href="${href}" rel="sponsored">Mainoslinkki · ${label}</a>`;
}

export const torreviejaHotelsLink = takeAdsLink(
  "0Hu30_e30WpH", "torrevieja-hotellit", "https://www.sembo.fi/matkakohde/torrevieja-espanja",
  "Sembo · Torreviejan hotellit"
);

export const benalmadenaBeachLink = takeAdsLink(
  "0Hu30_e318jP", "aurinkorannikko-benalmadena", "https://benalmadenabeach.com/",
  "Spirit Hotel Benalmádena Beach · Katso huoneet"
);

export const costaBlancaHoliduLink = takeAdsLink(
  "0Hu30_e31AQG", "costa-blanca-majoitus", "https://www.holidu.dk/ferieboliger/spanien/costa-blanca",
  "Holidu · Costa Blancan loma-asunnot (tanskaksi)"
);
