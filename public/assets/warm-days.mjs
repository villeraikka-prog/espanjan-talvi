const section = document.querySelector(".warm-days");
const select = section.querySelector("#warm-limit");
function refresh(){
  const choice = select.selectedIndex;
  section.querySelector(".warm-chart strong").textContent =
    select.value + " asteeseen";
  for (const row of section.querySelectorAll("[data-means]")){
    const days = Number(row.dataset.means.split(",")[choice]);
    row.querySelector("b").textContent = days.toFixed(1).replace(".",",") + " pv";
    row.querySelector("i").style.setProperty("--pct", days*100/7+"%");
  }
}
select.addEventListener("change",refresh);
window.addEventListener("pageshow",refresh);
refresh();
select.closest("label").hidden=false;
