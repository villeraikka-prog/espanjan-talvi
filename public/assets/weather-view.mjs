import { trips } from "./trip-data.mjs";

const monthNames = "Tammi Helmi Maalis Huhti Touko Kesä Heinä Elo Syys Loka Marras Joulu".split(" ");
const format = value => value.toLocaleString("fi-FI", { maximumFractionDigits: 1 });
const colors = ["#ac492a", "#644983", "#00726e"];
const labels = ["Päivä", "Yö", "Meri"];
const host = document.querySelector("[data-weather]");
const first = document.querySelector("[data-month-picker]");

if (host && first) {
  const local = trips.find(d => d.id === host.dataset.weather);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const top = el("div", "", "weather-top");
  const label = el("label", "Vertaa kohteeseen");
  const other = el("select");
  other.id = label.htmlFor = "weather-other";
  other.add(new Option("Vain " + local.name, ""));
  for (const d of trips.filter(d => d !== local).sort((a,b) => a.name.localeCompare(b.name, "fi"))) other.add(new Option(d.name, d.id));
  label.append(other);
  top.append(host.querySelector("h3"), label);
  const legend = el("div", "", "weather-legend");
  const chart = el("div", "", "weather-chart");
  const summary = el("div", "", "weather-reading");
  summary.setAttribute("aria-live", "polite");
  const source = el("p", "", "small-note");
  const monthBar = el("div", "", "weather-months");
  const measured = [true, true, true];
  function select(index) {
    first.value = String(index + 1);
    first.dispatchEvent(new Event("change", { bubbles: true }));
  }
  monthNames.forEach((name, i) => {
    const button = el("button", name.slice(0, 3));
    button.type = "button";
    button.setAttribute("aria-label", name + "kuu");
    button.addEventListener("click", () => select(i));
    monthBar.append(button);
  });
  labels.forEach((name, i) => {
    const button = el("button", name);
    button.type = "button";
    button.style.setProperty("--series", colors[i]);
    button.setAttribute("aria-pressed", "true");
    button.addEventListener("click", () => {
      measured[i] = !measured[i];
      button.setAttribute("aria-pressed", String(measured[i]));
      draw();
    });
    legend.append(button);
  });
  legend.append(el("span", "Sade (mm)"));
  const places = () => [local, trips.find(d => d.id === other.value)].filter(Boolean);
  function draw() {
    const group = places();
    const w = Math.max(220, Math.round(chart.clientWidth));
    const step = (w - 36) / 12;
    const x = i => 32 + step * (i + .5);
    const y = t => 194 - 4.4 * t;
    const current = Number(first.value) - 1;
    const maxRain = Math.max(50, Math.ceil(Math.max(...group.flatMap(d => d.year.map(m => m[3]))) / 50) * 50);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", `0 0 ${w} 328`);
    svg.setAttribute("aria-hidden", "true");
    function add(tag, props, text = "") {
      const node = document.createElementNS(svg.namespaceURI, tag);
      for (const [k,v] of Object.entries(props)) node.setAttribute(k, v);
      node.textContent = text;
      svg.append(node);
    }
    add("rect", { x:x(current)-step*.48, y:8, width:step*.96, height:291, rx:6, fill:"#f9e4c4" });
    for (const val of [0,10,20,30,40]) {
      add("line", { x1:32, x2:w-2, y1:y(val), y2:y(val), stroke:"#d7e1dc" });
      add("text", { x:27, y:y(val)+4, "text-anchor":"end" }, val+"°");
    }
    add("text", { x:27, y:235, "text-anchor":"end" }, maxRain);
    add("text", { x:27, y:253, "text-anchor":"end" }, "mm");
    for (const yy of [231,299]) add("line", {x1:32,x2:w-2,y1:yy,y2:yy,stroke:"#c2d4d0"});
    group.forEach((d,j) => {
      labels.forEach((_,k) => {
        if (!measured[k]) return;
        const points = d.year.map((v,i) => [x(i),y(v[k])].join(",")).join(" ");
        add("polyline",{ points, fill:"none", stroke:colors[k], "stroke-dasharray":j?"5 5":"none", "stroke-width":j?2:2.6 });
        add("circle",{ cx:x(current), cy:y(d.year[current][k]), r:j?3:4, fill:j?"white":colors[k], stroke:colors[k],"stroke-width":1.5 });
      });
      const bw = Math.min(20, step * .7 / group.length);
      d.year.forEach((v,i) => {
        const height = v[3] * 68 / maxRain;
        add("rect",{x:x(i)+(j-group.length/2)*bw,y:299-height,width:bw*.91,height,rx:1,fill:j?"#88b6d2":"#235979"});
      });
    });
    monthNames.forEach((name,i) => {
      add("text",{x:x(i),y:319,"text-anchor":"middle"},w < 475 ? i+1 : name.slice(0,3));
      add("rect",{x:x(i)-step/2,y:0,width:step,height:328,fill:"transparent",cursor:"pointer","data-column":i});
    });
    chart.replaceChildren(svg);
  }
  function update() {
    const i = Number(first.value)-1;
    [...monthBar.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    const group = places();
    summary.replaceChildren(el("h4", monthNames[i]+"kuu"));
    source.replaceChildren();
    for (const [j,d] of group.entries()) {
      const line = el("div","","weather-line");
      const title = el("strong", d.name);
      if (group.length > 1) title.append(el("small", j?"Katkoviiva · vaalea pylväs":"Yhtenäinen viiva · tumma pylväs"));
      line.append(title);
      d.year[i].forEach((v,k) => {
        const stat = el("span", format(v) + (k === 3 ? " mm" : " °C"));
        stat.prepend(el("small", labels[k] ?? "Sade"));
        line.append(stat);
      });
      summary.append(line);
      const a = el("a", d.name);
      a.href = `/kohteet/${d.id}/?kuukausi=${i+1}#kuukausivertailu`;
      source.append(a, ` · AEMET ${d.station} (${d.period}) · ${d.water} (NOAA 1991–2020). `);
    }
    draw();
  }
  chart.addEventListener("click",e=>{ if (e.target.hasAttribute("data-column")) select(Number(e.target.dataset.column)); });
  host.append(top, el("p","Valitse kuukausi kaaviosta tai painikkeista. Voit piilottaa lämpötilakäyriä ja verrata kahta kohdetta."),legend,chart,monthBar,summary,source);
  host.hidden = false;
  other.addEventListener("change",update);
  for (const picker of document.querySelectorAll("[data-month-picker]")) picker.addEventListener("change",update);
  update();
  new ResizeObserver(draw).observe(chart);
}
