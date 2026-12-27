// The directions links and all three descriptions are available without JS.
function bindMap(root) {
  const tabs = [...root.querySelectorAll(".lw-switch button")];
  const panels = [...root.querySelectorAll("article")];
  const pins = root.querySelectorAll(".lw-pin");
  const map = root.querySelector(".lw-map");
  const end = map.querySelector("circle");
  const caption = root.querySelector(".lw-caption");
  let stop = 0;
  let active = 0;
  const frame = map.querySelector(".lw-frame");
  const zoom = root.querySelector(".lw-zoom");
  let closer = false;

  function fit(points) {
    // All coordinates are in thousandths of the IGN frame. Leave room for the pin and control.
    const coords = points.split(" ").map(p=>p.split(",").map(Number));
    const bounds = [0,1].map(axis=>{
      const values = coords.map(pair=>pair[axis]);
      const low = Math.min(...values), high = Math.max(...values);
      return { center:(low+high)/2, span:high-low };
    });
    const scale = closer ? Math.min(4,680/bounds[0].span,565/bounds[1].span) : 1;
    const shift = (center,mid)=>Math.min(0,Math.max(1-scale,mid-scale*center/1000))*100+"%";
    frame.style.width = frame.style.height = scale*100+"%";
    frame.style.left = shift(bounds[0].center,.5);
    frame.style.top = shift(bounds[1].center,.46);
    end.setAttribute("r",13/scale);
    zoom.textContent = closer ? "Koko kartta" : "Tarkenna";
    zoom.setAttribute("aria-label",closer ? "Koko kartta" : "Tarkenna valittuun reittiin");
    pins.forEach((pin,i)=>pin.hidden = closer && i!==active);
  }
  zoom.hidden=false;
  zoom.addEventListener("click",()=>{
    closer=!closer;
    draw();
  });

  function draw() {
    const rows = panels[active].querySelectorAll("[data-route]");
    rows.forEach((row,i)=>{
      row.querySelector("button").setAttribute("aria-pressed",i===stop);
      row.querySelector("a").hidden = i!==stop;
    });
    const row = rows[stop];
    const points = row.dataset.route;
    map.querySelectorAll("polyline").forEach(line=>line.setAttribute("points",points));
    const [x,y] = points.split(" ").at(-1).split(",");
    end.setAttribute("cx",x);
    end.setAttribute("cy",y);
    fit(points);
    caption.textContent = tabs[active].textContent + " → " + row.querySelector("button span").textContent;
  }

  function show(i) {
    active=i;
    tabs.forEach((button,j)=>{
      panels[j].hidden = i!==j;
      button.setAttribute("aria-pressed",i===j);
      pins[j].classList.toggle("lw-current",i===j);
      if(i===j) pins[j].setAttribute("aria-current","location");
      else pins[j].removeAttribute("aria-current");
    });
    draw();
  }

  function fromHash() {
    const i = panels.findIndex(panel=>"#"+panel.id===location.hash);
    if(i>=0) {
      show(i);
      root.scrollIntoView({behavior:"instant"});
    }
  }

  tabs.forEach((tab,i)=>{
    pins[i].addEventListener("click",event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      tab.click();
    });
    tab.addEventListener("click",()=>{
      show(i);
      history.replaceState(history.state,"","#"+panels[i].id);
    });
    panels[i].querySelectorAll("[data-route]").forEach((row,j)=>{
      const button = row.querySelector("button");
      button.hidden=false;
      row.querySelector("a span").hidden=true;
      button.addEventListener("click",()=>{
        stop=j;
        draw();
      });
    });
  });
  root.querySelector(".lw-switch").hidden=false;
  root.classList.add("lw-ready");
  show(0);
  window.addEventListener("hashchange",fromHash);
  if(document.readyState==="complete") fromHash();
  else window.addEventListener("load",fromHash,{once:true});
}

function cents(input) {
  const value = input.value.trim().replace(",",".");
  if (!value) return null;
  if (!/^\d{1,6}(?:\.\d{1,2})?$/.test(value)) return NaN;
  return Math.round(Number(value)*100);
}
const currency = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const euro = n=>currency.format(n/100);
function bindCosts(form) {
  const stay = form.dataset.calc==="stay";
  const labels = [...form.querySelectorAll(".lw-head strong")].map(el=>el.textContent);
  const fields = [...form.querySelectorAll("input")];
  const totals = form.querySelectorAll(".lw-total strong");
  const result = form.querySelector('[role="status"]');
  const example = form.querySelector("[data-example]");
  const people = form.querySelector("select");
  let sample = false;
  function update() {
    const amounts = fields.map(cents);
    const invalid = amounts.some(Number.isNaN);
    fields.forEach((input,i)=>input.setAttribute("aria-invalid",Number.isNaN(amounts[i])));
    if(example) example.hidden = amounts.some(v=>v!==null);
    const prices = [];
    labels.forEach((name,i)=>{
      const parts = amounts.filter((_,k)=>k%labels.length===i);
      totals[i].textContent="–";
      if (!parts.every(Number.isFinite)) return;
      const total = stay ? parts.reduce((s,n)=>s+n,0) : parts[0]*Number(people.value)+parts[1];
      totals[i].textContent=euro(total);
      prices.push({name,total});
    });
    if(invalid) {
      result.textContent="Tarkista korostetut hinnat. Käytä lukuja 0–999 999,99 ja enintään kahta desimaalia.";
      return;
    }
    const partial = amounts.filter(v=>v!==null).length > prices.length*(stay?3:2);
    if(prices.length<2 || partial) {
      result.textContent = partial ? "Täytä kaikki aloittamasi sarakkeet. Merkitse puuttuva kulu nollaksi." :
        stay ? "Näet hintaeron, kun olet täyttänyt vähintään kaksi saraketta." : "Täytä molempien reittien hinnat, niin näet koko seurueen hintaeron.";
      return;
    }
    prices.sort((a,b)=>a.total-b.total);
    const [low,next] = prices;
    const diff = next.total-low.total;
    let message;
    if(diff===0) {
      message=prices.at(-1).total===low.total ? "Vertailun vaihtoehdot maksavat yhtä paljon." :
        low.name+" ja "+next.name+" ovat yhtä edullisia. "+prices[2].name+" maksaa "+euro(prices[2].total-low.total)+" enemmän.";
    } else if(stay) {
      message=low.name+" on edullisin. Säästö seuraavaan vaihtoehtoon ("+next.name+") on "+euro(diff)+".";
    } else {
      message="Edullisempi kenttä on "+low.name+". Seurue säästää yhteensä "+euro(diff)+".";
    }
    result.textContent=(sample?"Mukana on esimerkkihintoja neljälle viikolle. ":"")+message;
  }
  example?.addEventListener("click",()=>{
    const values=[900,820,850,40,40,40,20,110,60];
    fields.forEach((input,i)=>input.value=values[i]);
    sample=true;
    update();
  });
  form.addEventListener("submit",e=>e.preventDefault());
  form.addEventListener("input",update);
  form.addEventListener("reset",()=>{sample=false;setTimeout(update,0)});
  update();
  form.hidden=false;
}

document.querySelectorAll("[data-lei-areas]").forEach(bindMap);
document.querySelectorAll(".lei [data-calc]").forEach(bindCosts);
