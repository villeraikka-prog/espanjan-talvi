const root=document.querySelector("#aluevalitsin.shore");
if(root){
  const wish=root.querySelector("select");
  const buttons=[...root.querySelectorAll("button")];
  const cards=[...root.querySelectorAll("[data-shore]")];
  const hotels=[...root.querySelectorAll("[rel~=sponsored]")];
  const map=root.querySelector("figure");
  const zoom=document.createElement("button");
  zoom.type="button";
  zoom.setAttribute("aria-expanded","false");
  zoom.textContent="Suurenna karttaa";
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
      title.textContent=n?"Vaihtoehto":"Suositus";
      const names=["Vanha keskusta","Los Narejos","Lo Pagán","San Pedro","Plaza Bohemia","Tomás Maestre"];
      b.replaceChildren(title,names[pair[n]]);
    });
    for(const prop of ["--mx","--my"])map.style.setProperty(prop,card.style.getPropertyValue(prop));
    map.querySelector("strong").textContent=card.querySelector("h3").textContent;
  }
  buttons.forEach((b,n)=>b.addEventListener("click",()=>show(n)));
  wish.addEventListener("change",()=>show(0));
  show(0);
  root.querySelector(".shore-controls").hidden=map.hidden=false;
}
