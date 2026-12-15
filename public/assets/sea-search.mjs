import { trip, changeMonth } from "./trip-state.mjs";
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
  const state = () => /^#haku-(?:(1[0-2]|[1-9])(?:-|$))?([a-z][a-z-]*)?$/.exec(location.hash);
  const month = Number(state()?.[1] ?? params.get("kuukausi"));
  if (state()?.[1]) changeMonth(month);
  const place = el("place");
  el("month").value = Number.isInteger(month) && month >= 1 && month <= 12 ? month : trip.month ?? 9;
  place.value = data.find(d => d.id === (state()?.[2] ?? params.get("kohde")))?.id ?? "";
  const degrees = value => value.toFixed(1).replace(".", ",") + " °C";
  const make = (tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  const selected = new Set();
  const picks = make("div", "");
  picks.className = "sea-pick";
  const pickedStatus = make("strong", "");
  pickedStatus.setAttribute("role", "status");
  const clearPicks = make("button", "Tyhjennä valinnat");
  clearPicks.type = "button";
  clearPicks.addEventListener("click", () => { selected.clear(); render(); });
  el("matches").before(picks);
  const bottom = make("a", "");
  bottom.className = "profile-link";
  el("matches").after(bottom);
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
      if (!id) {
        const tools = make("div", "");
        tools.className = "sea-tools";
        const box = document.createElement("input");
        box.type = "checkbox";
        box.value = r.id;
        box.setAttribute("aria-label", "Vertaa kohdetta " + r.name);
        box.checked = selected.has(r.id);
        box.addEventListener("change", () => {
          if (box.checked) selected.add(r.id);
          else selected.delete(r.id);
          updatePicks();
        });
        const option = make("label", "Vertaa");
        option.className = "sea-opt";
        option.prepend(box);
        tools.append(option);
        tools.dataset.savePlace = r.id;
        row.append(tools);
      }
      list.append(row);
    }
    const compare = el("compare");
    if (id) {
      compare.hidden = !count;
      if (count) compare.href = list.querySelector("a").href;
      compare.textContent = "Vertaa kahta kuukautta kohdeoppaassa";
    }
    function updatePicks() {
      const ids = [...selected];
      picks.hidden = !!id;
      bottom.hidden = !!id || !count;
      if (id) return;
      const names = ids.map(key => data.find(d => d.id === key).name);
      pickedStatus.textContent = ids.length ? `Valittu ${ids.length}/4 · ${names.join(", ")}${ids.length === 4 ? ". Vapauta paikka poistamalla valinta." : ""}` : "Valitse itse 2–4 kohdetta tai avaa ehdotettu vertailu.";
      picks.replaceChildren(pickedStatus);
      for (const [i,key] of ids.entries()) {
        const remove = make("button", "Poista " + names[i]);
        remove.type = "button";
        remove.addEventListener("click", () => {
          selected.delete(key);
          const box = list.querySelector(`input[value="${key}"]`);
          if (box) box.checked = false;
          updatePicks();
          compare.focus();
        });
        picks.append(remove);
      }
      if (ids.length > 1) picks.append(clearPicks);
      for (const box of list.querySelectorAll("input[type=checkbox]")) box.disabled = ids.length >= 4 && !box.checked;
      const choices = ids.length ? ids : matches.slice(0, 4).map(r => r.id);
      compare.hidden = !choices.length;
      compare.href = choices.length === 1 ? `/kohteet/${choices[0]}/?kuukausi=${month}#kuukausivertailu`
        : `/?kuukausi=${month}&kohteet=${choices.join(",")}#comparison-results`;
      compare.textContent = choices.length === 1 ? "Avaa kohdeopas" : ids.length ? "Vertaa valittuja (" + ids.length + ")"
        : count <= 4 ? "Avaa kohteet vertailussa" : "Vertaa listan neljää ensimmäistä";
      bottom.href = compare.href;
      bottom.textContent = compare.textContent;
    }
    updatePicks();
    root.dispatchEvent(new CustomEvent("travel:results", { bubbles: true }));
  }
  root.addEventListener("change", event => {
    if (event.target.tagName !== "SELECT") return;
    if (event.target === el("month")) changeMonth(el("month").value);
    if (event.target === place) selected.clear();
    render();
  });
  el("reset").addEventListener("click", () => {
    selected.clear();
    for (const select of root.querySelectorAll("select")) select.selectedIndex = 0;
    el("month").value = 9;
    changeMonth(9);
    render();
  });
  render();
  document.addEventListener("travel:restore", () => {
    if (trip.month) el("month").value = String(trip.month);
    render();
  });
  root.hidden = false;
  window.addEventListener("hashchange",()=>{
    const match = state();
    if (!match) return;
    if (match[1]) {
      el("month").value = match[1];
      changeMonth(match[1]);
    }
    place.value = data.find(d=>d.id===match[2])?.id ?? "";
    selected.clear();
    render();
    root.scrollIntoView();
  });
  if (location.hash === "#haku" || state()) root.scrollIntoView();
}

if (typeof document !== "undefined") mount(document.getElementById("haku"));
