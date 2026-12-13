export function seaResults(data, { place, region, month, minimum, high, order = "sea" }) {
  const candidates = data.flatMap(({ id, name, regionId, year }) => {
    if (place ? place !== id : region && region !== regionId) return [];
    return year.flatMap(([sea, air, rain], i) => place || month === i + 1
      ? [{ id, name, month: i + 1, sea, air, rain }]
      : []);
  });
  const matches = candidates.filter(r => r.sea >= minimum && r.air >= high);
  if (!place) {
    const byName = (a, b) => a.name.localeCompare(b.name, "fi");
    const sorters = { name: byName, sea: (a, b) => b.sea - a.sea, air: (a, b) => b.air - a.air, rain: (a, b) => a.rain - b.rain };
    matches.sort((a, b) => sorters[order](a, b) || byName(a, b));
  }
  return { matches, warmest: candidates.sort((a, b) => b.sea - a.sea)[0] };
}

function mount(root) {
  const { months, data } = JSON.parse(document.getElementById("sea-data").textContent);
  const el = key => root.querySelector("#sea-" + key);
  const params = new URLSearchParams(location.search);
  const month = Number(params.get("kuukausi"));
  const place = el("place");
  el("month").value = Number.isInteger(month) && month >= 1 && month <= 12 ? month : 9;
  place.value = data.find(d => d.id === params.get("kohde"))?.id ?? "";
  const degrees = value => value.toFixed(1).replace(".", ",") + " °C";
  const make = (tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  function render() {
    const id = place.value;
    for (const key of ["month", "region", "sort"]) el(key).parentElement.hidden = !!id;
    const month = Number(el("month").value);
    const { matches, warmest } = seaResults(data, {
      place: id, month, order: el("sort").value, region: el("region").value, minimum: Number(el("min").value), high: Number(el("high").value),
    });
    const target = id ? warmest.name : months[month - 1];
    const count = matches.length;
    const unit = id ? (count === 1 ? "kuukausi" : "kuukautta") : (count === 1 ? "kohde" : "kohdetta");
    el("summary").textContent = count ? `${target} · ${count} ${unit}` : `${target} · Ei osumia näillä rajoilla`;
    const nearest = el("nearest");
    nearest.hidden = !!count;
    nearest.textContent = count ? "" : `Lämpimin merivesi tässä vertailussa on ${degrees(warmest.sea)} (${id ? months[warmest.month - 1].toLowerCase() : warmest.name}, päivälämpö ${degrees(warmest.air)}). Kokeile alempaa lämpötilarajaa.`;
    const list = el("matches");
    list.replaceChildren();
    for (const r of matches) {
      const row = make("div", "");
      row.className = "sea-row";
      const link = make("a", id ? months[r.month - 1] : r.name);
      link.href = `/kohteet/${r.id}/?kuukausi=${r.month}#kuukausivertailu`;
      if (!id) {
        const image = new Image(64, 48);
        image.alt = "";
        image.loading = "lazy";
        image.src = data.find(d => d.id === r.id).thumbnail;
        link.prepend(image);
      }
      const sea = make("strong", degrees(r.sea));
      sea.style.setProperty("--warmth", Math.max(0, Math.min(100, (r.sea - 12) / 15 * 100)) + "%");
      sea.prepend(make("small", "Meri"));
      const air = make("span", degrees(r.air));
      air.prepend(make("small", "Päivä"));
      const rain = make("span", r.rain + " mm");
      rain.prepend(make("small", "Sade"));
      row.append(link, sea, air, rain);
      list.append(row);
    }
    const compare = el("compare");
    compare.hidden = !count;
    if (count) {
      const top = matches.slice(0, 4);
      compare.href = id || count === 1 ? list.querySelector("a").href
        : `/?kuukausi=${month}&kohteet=${top.map(d => d.id).join(",")}#comparison-results`;
      compare.textContent = id ? "Vertaa kahta kuukautta kohdeoppaassa" : count === 1 ? "Avaa kohdeopas"
        : count <= 4 ? "Avaa kohteet vertailussa" : "Vertaa listan neljää ensimmäistä";
    }
  }
  root.addEventListener("change", render);
  el("reset").addEventListener("click", () => {
    for (const select of root.querySelectorAll("select")) select.selectedIndex = 0;
    el("month").value = 9;
    render();
  });
  render();
  root.hidden = false;
  if (location.hash === "#haku") root.scrollIntoView();
}

if (typeof document !== "undefined") mount(document.getElementById("haku"));
