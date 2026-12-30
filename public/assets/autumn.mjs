const buttons=[...document.querySelectorAll('.au-toggle button')];
const panels=[...document.querySelectorAll('.au-box [data-view]')];
function choose(index){
  panels.forEach((panel,i)=>panel.hidden=i!==index);
  buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
}
buttons.forEach((b,i)=>b.addEventListener("click",()=>choose(i)));
choose(0);
document.querySelector(".au-toggle").hidden=false;
