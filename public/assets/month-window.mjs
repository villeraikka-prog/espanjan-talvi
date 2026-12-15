import { trips } from "./trip-data.mjs";

export const monthNames = "Tammi Helmi Maalis Huhti Touko Kesä Heinä Elo Syys Loka Marras Joulu".split(" ");
const fmt = new Intl.NumberFormat("fi-FI", { maximumFractionDigits: 1 });
const number = value => fmt.format(value);

export function monthWindow(place, month) {
  const values = [-1, 0, 1].map(offset => place.year[(month + offset + 11) % 12]);
  const difference = Math.round((values[2][2] - values[1][2]) * 10) / 10;
  const following = monthNames[month % 12] + "kuussa";
  const current = monthNames[month - 1].toLowerCase() + "kuussa";
  const sea = difference === 0
    ? `${following} meriveden keskilämpötila on sama kuin ${current}.`
    : `${following} meri on keskimäärin ${number(Math.abs(difference))} °C ${difference > 0 ? "lämpimämpi" : "viileämpi"} kuin ${current}.`;
  return {
    cells: ["Päivä", "Yö", "Meri", "Sade"].map((label, i) =>
      [label, ...values.map(row => number(row[i]) + (i === 3 ? " mm" : " °C"))]),
    sea,
    source: `Ilma ja sade: ${place.station} (${place.period}). Merivesi: ${place.water} (1991–2020).`,
    href: `/kohteet/${place.id}/?kuukausi=${month}&vertaa=${month % 12 + 1}#kuukausivertailu`,
  };
}

if (typeof document !== "undefined") {
  const box = document.querySelector("[data-month-window]");
  const select = box.querySelector("select");
  function refresh() {
    const place = trips.find(d => d.id === select.value);
    const data = monthWindow(place, Number(box.dataset.monthWindow));
    box.querySelector("caption").textContent = place.name;
    box.querySelectorAll("tbody tr").forEach((row, i) => {
      data.cells[i].forEach((value, j) => { row.cells[j].textContent = value; });
    });
    box.querySelector("[data-window-source]").textContent = data.source;
    box.querySelector("[data-window-link]").href = data.href;
    box.querySelector("[data-window-link]").textContent = place.name + " · koko vuosi ja lähteet →";
    box.querySelector("[data-window-sea]").textContent = data.sea;
  }
  select.addEventListener("change", refresh);
  window.addEventListener("pageshow", refresh);
  refresh();
  select.parentElement.hidden = false;
}
