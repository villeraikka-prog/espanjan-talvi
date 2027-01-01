import {amount} from "./holiday-comparison.mjs";
const root=document.querySelector("#aluevalitsin.shore");
if(root){
  const wish=root.querySelector("select");
  const buttons=[...root.querySelectorAll(".shore-controls button")];
  const cards=[...root.querySelectorAll("[data-shore]")];
  const hotels=[...root.querySelectorAll("[rel~=sponsored]")];
  const map=root.querySelector("figure");
  const zoom=document.createElement("button");
  zoom.type="button";
  zoom.setAttribute("aria-expanded","true");
  zoom.textContent="Pienennä karttaa";
  zoom.addEventListener("click",()=>{
    const large=map.classList.toggle("is-large");
    zoom.textContent=large?"Pienennä karttaa":"Suurenna karttaa";
    zoom.setAttribute("aria-expanded",String(large));
  });
  map.querySelector("figcaption").append(zoom);
  const initial=new URLSearchParams(location.search).get("toive");
  const index=cards.findIndex(c=>c.dataset.shore===initial);
  const preset=[...wish.options].find(o=>Number(o.dataset.first)===index);
  if(preset)wish.value=preset.value;
  const prices=document.getElementById("mm-prices");
  const bids=[...prices.querySelectorAll("[data-bid]")];
  const euro=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
  function compare(){
    const option=wish.selectedOptions[0];
    const pair=[Number(option.dataset.first),Number(option.dataset.next)];
    bids.forEach((b,i)=>b.hidden=!pair.includes(i));
    let invalid=false;
    const container=prices.querySelector(".mm-bids");
    if(container.firstElementChild!==bids[pair[0]])container.prepend(...pair.map(i=>bids[i]));
    const totals=pair.map(i=>{
      const bid=bids[i];
      const fields=[...bid.querySelectorAll("input")];
      const values=fields.map((f,j)=>{
        const raw=f.value.trim();
        const value=!raw&&j===1?0:amount(raw);
        const bad=!!raw&&value===null;
        f.setAttribute("aria-invalid",String(bad));
        invalid ||= bad;
        return value;
      });
      const sum=values.includes(null)?null:values[0]+values[1];
      bid.querySelector("span").textContent=sum===null?"":"Yhteensä "+euro(sum);
      return sum;
    });
    const diff=totals[0]-totals[1];
    document.getElementById("mm-gap").textContent=invalid?"Tarkista korostetut hinnat. Anna 0–99 999,99 euroa.":
      totals.includes(null)?"Täytä molemmat majoitushinnat.":diff===0?"Majoitus ja kyydit maksavat yhtä paljon.":
      cards[pair[diff<0?0:1]].querySelector("h3").textContent+" · säästät "+euro(Math.abs(diff))+" koko matkalta.";
  }
  prices.oninput=compare;
  document.getElementById("mm-clear").onclick=()=>{
    prices.querySelectorAll("input").forEach(f=>{f.value="";f.removeAttribute("aria-invalid")});
    compare();
  };
  prices.hidden=false;
  const season=new URLSearchParams(location.search).get("kausi");
  if(season==="kesa"||season==="talvi")wish.selectedIndex=season==="kesa"?8:9;
  function show(side){
    const option=wish.selectedOptions[0];
    const pair=[Number(option.dataset.first),Number(option.dataset.next)];
    const i=pair[side];
    const card=cards[i];
    cards.forEach((c,n)=>c.hidden=n!==i);
    hotels.forEach((a,n)=>a.hidden=n!==Math.floor(i/2));
    buttons.forEach((b,n)=>{
      b.setAttribute("aria-pressed",String(n===side));
      const title=document.createElement("span");
      title.textContent=n===side?"Valittu":"Vertaa";
      const names=["Los Alcázares","Los Narejos","Lo Pagán","San Pedro","Plaza Bohemia","Tomás Maestre"];
      b.replaceChildren(title,names[pair[n]]);
    });
    for(const prop of ["--mx","--my"]){
      map.style.setProperty(prop,card.style.getPropertyValue(prop));
      map.querySelector(".shore-other").style.setProperty(prop,cards[pair[1-side]].style.getPropertyValue(prop));
    }
    compare();
    map.querySelector("strong").textContent=card.querySelector("h3").textContent;
  }
  buttons.forEach((b,n)=>b.addEventListener("click",()=>show(n)));
  wish.addEventListener("change",()=>show(0));
  show(0);
  root.querySelector(".shore-controls").hidden=map.hidden=false;
}
