import { mountCosts } from "./day-cost.mjs";
const root = document.querySelector(".outing");
if (root) {
  const groups = [...root.querySelectorAll(".outing-pick")].map(g=>[...g.querySelectorAll("button")]);
  const cards = [...root.querySelectorAll(".outing-plan")];
  const setRoute=mountCosts(root);
  const state = [0,0];
  const status = root.querySelector(".outing-status");
  function show() {
    const [length,theme]=state;
    groups.forEach((list,k)=>list.forEach((button,j)=>button.setAttribute("aria-pressed",String(j===state[k]))));
    cards.forEach((card,j)=>{
      card.hidden=j!==theme;
      card.querySelector("li:last-child").hidden=length===0;
      card.querySelectorAll("[data-length]").forEach(w=>w.hidden=Number(w.dataset.length)!==length);
      card.querySelectorAll("[data-walk]").forEach(w=>w.hidden=Number(w.dataset.walk)!==length);
    });
    setRoute(length,theme);
    status.textContent=groups[0][length].textContent+" · "+cards[theme].querySelector("h3").innerText;
  }
  groups.forEach((list,k)=>list.forEach((button,j)=>button.addEventListener("click",()=>{
    state[k]=j;
    show();
  })));
  function reveal() {
    const index=cards.findIndex(c=>"#"+c.id===location.hash);
    if(index>=0) {
      state[1]=index;
      show();
      root.scrollIntoView({block:"start"});
    }
  }
  root.querySelector(".outing-controls").hidden=false;
  show();
  reveal();
  window.addEventListener("hashchange",reveal);
}
