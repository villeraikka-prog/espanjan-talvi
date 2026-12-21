const root = document.querySelector(".fue");
const find = s=>root.querySelector(s);
const map=find("svg"), stops=find("#fue-stops"), line=find("#fue-line");
const goal=find("select"), message=find("[role=status]"), go=find(".fue-go");
const tabs=[...root.querySelectorAll("nav a")];
const panels=[...root.querySelectorAll(".fue-list article")];
const items=panels.map(panel=>[...panel.querySelectorAll("li a")].map(link=>{
  const button=document.createElement("button");
  button.type="button";
  button.append(...link.childNodes);
  link.replaceWith(button);
  return {button,href:link.href,points:link.dataset.route};
}));
const overview=map.getAttribute("aria-label");
const caption=find(".fue-caption span");
function show(i,j){
  panels.forEach((p,k)=>p.hidden=k!==i);
  tabs.forEach((t,k)=>t.setAttribute("aria-current",String(k===i)));
  items.forEach((group,k)=>group.forEach(({button},n)=>button.setAttribute("aria-pressed",String(k===i&&n===j))));
  const full=j===undefined;
  go.hidden=full;
  stops.style.display=full?"":"none";
  line.replaceChildren();
  if(full){
    map.setAttribute("viewBox","0 0 1400 1500");
    map.setAttribute("aria-label",overview);
    caption.textContent="Valitse asema tai kävelykohde.";
    return;
  }
  const {button,points,href}=items[i][j];
  const pairs=points.split(" ").map(p=>p.split(",").map(Number));
  const bounds=[0,1].map(axis=>{
    const v=pairs.map(p=>p[axis]);
    return [Math.min(...v),Math.max(...v)];
  });
  const w=Math.max(410,...bounds.map(([a,b])=>(b-a)*1.32));
  const h=w*15/14;
  const [x,y]=bounds.map(([a,b],k)=>Math.max(0,Math.min((a+b-(k?h:w))/2,k?1500-h:1400-w)));
  map.setAttribute("viewBox",[x,y,w,h].join(" "));
  const dots=[pairs[0],pairs.at(-1)].map(([cx,cy],n)=>
    `<circle cx="${cx}" cy="${cy}" r="${w*.023}" fill="${n?"#b33c18":"#123e3c"}" stroke="white" stroke-width="${w*.006}"/>`);
  line.innerHTML=`<g stroke-linejoin="round" fill="none"><polyline points="${points}" stroke="white" stroke-width="${w*.021}"/><polyline points="${points}" stroke="#123e3c" stroke-width="${w*.011}"/></g>${dots.join("")}`;
  caption.textContent=panels[i].querySelector("h3").textContent.split(" ·")[0]+" → "+button.firstChild.textContent+" · "+button.lastChild.textContent;
  map.setAttribute("aria-label",caption.textContent);
  go.href=href;
}
function reset(){goal.value="";message.textContent="";}
tabs.forEach((tab,i)=>{
  tab.addEventListener("click",e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();
    reset();
    show(i,0);
  });
  items[i].forEach(({button},j)=>button.addEventListener("click",()=>{
    show(i,j);
    if(map.getBoundingClientRect().top<60)map.scrollIntoView({block:"start"});
  }));
});
goal.addEventListener("change",()=>{
  const {area,place,tip}=goal.selectedOptions[0].dataset;
  message.textContent=tip||"";
  if(tip)show(Number(area),Number(place));
  else show(0);
});
find(".fue-caption button").addEventListener("click",()=>show(panels.findIndex(p=>!p.hidden)));
function restore(){
  const i=panels.findIndex(p=>"#"+p.id===location.hash);
  if(i>=0){reset();show(i,0);}
}
window.addEventListener("hashchange",restore);
stops.addEventListener("click",event=>{
  const stop=event.target.closest("[data-stop]");
  if(stop)tabs[stop.dataset.stop].click();
});
find(".fue-choice").hidden=find(".fue-caption").hidden=false;
reset();
show(0);
restore();
