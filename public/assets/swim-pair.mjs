import {trip} from "./trip-state.mjs";

const number=n=>n.toFixed(1).replace(".",",");
export function overlap(a,b,min){
  return a.map(([sea],i)=>sea>=min && b[i][0]>=min);
}
function mount(){
  const {months,data}=JSON.parse(document.getElementById("sea-data").textContent);
  const el=id=>document.getElementById("sw-"+id);
  const cards=Array.from(el("cards").children);
  const year=card=>data.find(x=>x.id===card.dataset.town).year;
  const selectors=[el("a"),el("b")];
  const buttons=months.map((name,i)=>{
    const button=document.createElement("button");
    button.type="button";
    button.addEventListener("click",()=>{
      const month=document.getElementById("sea-month");
      month.value=String(i+1);
      month.dispatchEvent(new Event("change",{bubbles:true}));
    });
    el("year").append(button);
    return button;
  });
  function render(){
    const pair=selectors.map(s=>cards[Number(s.value)]);
    const [a,b]=pair;
    const min=Number(el("min").value);
    const month=Number(document.getElementById("sea-month").value || trip.month || 9)-1;
    const same=a.dataset.town===b.dataset.town;
    const shared=overlap(year(a),year(b),min);
    const names=months.filter((_,i)=>shared[i]);
    el("key").textContent=a.dataset.name+" / "+b.dataset.name+" · merivesi °C";
    const warm=pair.filter(card=>year(card)[month][0]>=min);
    const when=months[month]+"ssa";
    const verdict=warm.length===2?"molemmat merialueet yltävät":warm.length===1?"vain "+warm[0].dataset.name+" yltää":"kumpikaan merialue ei yllä";
    const summary=when+" "+verdict+" "+min+" asteen rajaan.";
    el("shared").textContent=names.length?"Yhteiset uimakuukaudet · "+new Intl.ListFormat("fi").format(names.map(m=>m.toLowerCase())):"Yhteisiä uimakuukausia ei ole. Kokeile alempaa lämpötilaa.";
    el("summary").textContent=summary+(same?" Jávean molemmat rannat kuuluvat samaan merialueeseen.":"");
    buttons.forEach((button,i)=>{
      const x=number(year(a)[i][0]),y=number(year(b)[i][0]);
      button.classList.toggle("warm",shared[i]);
      button.setAttribute("aria-pressed",String(i===month));
      button.setAttribute("aria-label",months[i]+", "+a.dataset.name+" "+x+" °C, "+b.dataset.name+" "+y+" °C"+(shared[i]?", molemmat yltävät rajaan":""));
      button.textContent=months[i].slice(0,-3)+(shared[i]?" ✓":"");
      const values=document.createElement("strong");
      values.textContent=x+" / "+y;
      button.append(values);
    });
    cards.forEach(card=>card.hidden=!pair.includes(card));
    if(el("cards").querySelector("article:not([hidden])")!==a)el("cards").append(b);
    for(const card of pair){
      const [water,air]=year(card)[month];
      const stats=card.querySelector(".sw-stats");
      stats.hidden=false;
      stats.textContent=months[month]+" · meri "+number(water)+" °C · päivä "+number(air)+" °C";
      card.querySelector("a[rel=sponsored]").hidden=same && card===b;
    }
    selectors.forEach((s,i)=>Array.from(s.options).forEach(o=>o.disabled=o.value===selectors[1-i].value));
  }
  function preset(){
    const key=location.hash.slice("#rannat-".length);
    const index=cards.findIndex(c=>c.dataset.town===key);
    if(!location.hash.startsWith("#rannat-") || index<0)return;
    selectors[0].value=String(index);
    selectors[1].value=String(key==="javea-xabia"?index+1:index===0?1:0);
  }
  if(selectors[0].value===selectors[1].value)selectors[1].value=selectors[0].value==="0"?"1":"0";
  preset();
  el("controls").addEventListener("change",render);
  document.getElementById("sea-month").addEventListener("change",render);
  document.getElementById("sea-reset").addEventListener("click",render);
  document.addEventListener("travel:restore",render);
  window.addEventListener("hashchange",()=>{preset();render()});
  render();
  el("controls").hidden=false;
  el("result").hidden=false;
  if(location.hash.startsWith("#rannat"))document.getElementById("rannat").scrollIntoView();
}
if(typeof document!=="undefined")mount();
