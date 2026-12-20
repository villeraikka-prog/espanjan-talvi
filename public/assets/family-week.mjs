const weeks=[...document.querySelectorAll(".ski-weeks button")];
const status=document.getElementById("ski-selection");
const message=document.getElementById("ski-message");
const copied=document.getElementById("ski-copied");
const copy=document.getElementById("ski-copy");
function choose(i) {
  const box=weeks[i].parentElement;
  weeks.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
  document.querySelectorAll(".ski-climate [data-month]").forEach(row=>row.classList.toggle("selected",row.dataset.month===(i?"3":"2")));
  const month=i?"maaliskuun":"helmikuun";
  status.textContent="Viikko "+(8+i)+" · Viikonloput mukaan lukien "+box.dataset.range+"2027. Vertailussa on korostettu "+month+" keskiarvot. Ne eivät ole sääennuste.";
  status.hidden=false;
  message.querySelector("span").textContent="del "+box.dataset.spanish+" de 2027";
  copied.textContent="";
}
weeks.forEach((b,i)=>{
  b.hidden=false;
  b.addEventListener("click",()=>choose(i));
});
choose(0);
if(navigator.clipboard?.writeText){
  copy.hidden=false;
  copy.addEventListener("click",async()=>{
    try {
      await navigator.clipboard.writeText(message.textContent);
      copied.textContent="Viesti kopioitu.";
    } catch {
      copied.textContent="Valitse viesti ja kopioi se käsin.";
    }
  });
}
