const searches = new Map([
  ["alicante", ["5bab3c0e5ae8a", "Alicanten loma-asunnot"]],
  ["benidorm", ["594b577ecc3f8", "Benidormin loma-asunnot"]],
  ["calp", ["5460aeae7180f", "Calpen loma-asunnot"]],
  ["costa-blanca", ["5460aeae7e340", "Costa Blancan loma-asunnot"]],
  ["costa-del-sol", ["5460aecaa212c", "Läntisen Aurinkorannikon loma-asunnot"]],
  ["denia", ["594b5705a0e5d", "Dénian loma-asunnot"]],
  ["fuengirola", ["5460aecfe8a47", "Fuengirolan loma-asunnot"]],
  ["guardamar-del-segura", ["594b572e8fa69", "Guardamar del Seguran loma-asunnot"]],
  ["javea-xabia", ["594b56d5b4c99", "Jávean loma-asunnot"]],
  ["malaga", ["56fb86f622554", "Málagan keskustan loma-asunnot"]],
  ["orihuela-costa", ["5460aeae7cfb8", "Orihuela Costan loma-asunnot"]],
  ["torrevieja", ["5460aecd130a6", "Torreviejan seudun loma-asunnot"]],
]);

export function renderInterhomeLink(destination, reference) {
  const search = searches.get(destination);
  if (!search) return "";

  const [searchId, label] = search;
  const query = new URLSearchParams({
    c: "9825",
    m: "12",
    a: "526550",
    r: reference,
    u: `/search/${searchId}`,
  });
  const url = `https://tc.tradetracker.net/?${query.toString().replaceAll("&", "&amp;")}`;
  return `<a href="${url}" rel="sponsored">Mainoslinkki · Interhome · ${label}</a>`;
}
