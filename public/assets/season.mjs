import { trips } from "./trip-data.mjs";
import { trip, changeMonth, compareLink } from "./trip-state.mjs";

const panel = document.querySelector("[data-season]");
if (panel && panel.dataset.season !== "month") {
  const winter = panel.dataset.season === "winter";
  const month = panel.querySelector("#guide-month");
  const order = panel.querySelector("#guide-order");
  const region = panel.querySelector("#guide-region");
  const more = panel.querySelector("#guide-more");
  const table = panel.querySelector("tbody");
  const names = new Map(trips.map(d => [d.id,d]));
  const rows = [...table.rows].map(row => ({ row, d:names.get(row.dataset.town) }));
  const limited = 6;
  let expanded = false;

  function render() {
    const m = Number(month.value);
    const current = rows.filter(({d})=>!region?.value || region.value===d.region);
    const metric = d => {
      const [day,night,sea,rain] = d.year[m-1];
      return {day:-day, night:-night, sea:-sea, rain, cost:d.rent}[order.value];
    };
    if (winter) current.sort((a,b)=>metric(a.d)-metric(b.d) || a.d.name.localeCompare(b.d.name,"fi"));
    for (const [i,{d,row}] of current.entries()) {
      row.hidden = winter && !expanded && i >= limited;
      row.querySelector("[data-stay]").href=`/kohteet/${d.id}/?kuukausi=${m}#majoitusalueet`;
      d.year[m-1].forEach((value,k)=>{
        row.cells[k+1].textContent = String(value).replace(".",",") + (k === 3 ? " mm" : " °C");
      });
    }
    table.replaceChildren(...current.map(r=>r.row));
    const total = current.length;
    const ids = current.slice(0,4).map(({d})=>d.id);
    const compare = panel.querySelector("[data-compare]");
    compare.href = compareLink(ids,m);
    if (winter) {
      more.hidden = total <= limited;
      more.textContent = expanded ? "Näytä vähemmän" : `Näytä kaikki ${total} kohdetta`;
      more.setAttribute("aria-expanded",String(expanded));
      compare.textContent = total > 4 ? "Vertaa neljää ensimmäistä →" : "Vertaa kohteita →";
    }
    panel.querySelector("[data-sea]").href = `/meriveden-lampotila-espanjassa/?kuukausi=${m}#haku`;
    const showing = winter && !expanded && total > limited ? `${limited}/${total}` : total;
    const label = winter ? order.selectedOptions[0].textContent : "Sää ja vuokrataso";
    panel.querySelector(".season-status").textContent = `${month.selectedOptions[0].textContent} · ${label} · ${showing} kohdetta`;
  }
  function restore() {
    if ([...month.options].some(o=>+o.value===trip.month)) month.value=String(trip.month);
    else month.value = month.querySelector("[selected]").value;
    render();
  }
  month.addEventListener("change",()=>{
    changeMonth(month.value);
    const url = new URL(location.href);
    url.searchParams.set("kuukausi",month.value);
    history.replaceState(null,"",url);
    render();
  });
  order?.addEventListener("change",render);
  region?.addEventListener("change",()=>{ expanded=false; render(); });
  more?.addEventListener("click",()=>{
    expanded=!expanded;
    render();
    if (expanded) table.rows[limited]?.querySelector("a")?.focus();
    else panel.querySelector(".season-status").scrollIntoView({block:"start"});
  });
  document.addEventListener("travel:restore",restore);
  restore();
  panel.querySelector(".season-tools").hidden=false;
}
