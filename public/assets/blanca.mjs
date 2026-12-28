import { trips } from "./trip-data.mjs";
import { amount } from "./holiday-comparison.mjs";

const root=document.querySelector("#kohdevertailu");
const all=s=>[...root.querySelectorAll(s)];
const places=all("[data-place]");
const cards=all("[data-cb]");
const topic=root.querySelector("#cb-topic");
const month=root.querySelector("#cb-month");
const money=root.querySelector("#cb-money");
const line=root.querySelector(".cb-line");
const note=root.querySelector("#cb-note");
const euros=new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const value=el=>{
  const n=amount(el.value);
  el.setAttribute("aria-invalid",String(n===null));
  return n;
};
function totals(selected){
  const common=all("#cb-money input").map(value);
  const sums=selected.map(card=>{
    const numbers=[...common,...[...card.querySelectorAll("input")].map(value)];
    const total=numbers.includes(null)?null:numbers.reduce((a,b)=>a+b,0);
    card.querySelector("output").textContent=total===null?"Tarkista summat":"Yhteensä "+euros.format(total/100);
    return total;
  });
  if(sums.includes(null))return "Täytä kaikki hinnat väliltä 0–99 999,99 €. Käytä tarvittaessa nollaa.";
  const min=Math.min(...sums),diff=Math.max(...sums)-min;
  if(!diff)return "Matkat maksavat yhtä paljon. Muuta majoituksen ja kyytien hintoja kohteittain.";
  const names=selected.filter((_,i)=>sums[i]===min).map(c=>c.querySelector("h3").textContent);
  return "Pienin summa on "+euros.format(min/100)+" ("+names.join(" ja ")+"). Ero kalleimpaan on "+euros.format(diff/100)+".";
}
function render(){
  const ids=places.map(s=>s.value).filter(Boolean);
  for(const s of places)for(const o of s.options)o.disabled=ids.includes(o.value)&&o.value!==s.value;
  const selected=ids.map(id=>cards.find(c=>c.dataset.cb===id));
  const mode=topic.value;
  for(const card of cards)card.hidden=!selected.includes(card);
  for(const card of selected){
    if(line.children[selected.indexOf(card)]!==card)line.insertBefore(card,line.children[selected.indexOf(card)]);
    const d=trips.find(t=>t.id===card.dataset.cb);
    card.querySelector("[data-water]").textContent="Meri "+d.year[month.value][2].toFixed(1).replace(".",",")+" °C";
  }
  line.style.setProperty("--count",selected.length);
  for(const part of all("[data-topic]"))part.hidden=part.dataset.topic!==mode;
  money.hidden=mode!=="5";
  root.querySelector("#cb-season").hidden=mode!=="0";
  note.textContent=mode==="5"?totals(selected):[
    "Meriveden lämpötila rannikon edustalla on kuukauden pitkän ajan keskiarvo.",
    "Vertaa matkaa ovelle asti. Tarkista viimeinen yhteys illalla ja ensimmäinen paluukyyti aamulla.",
    "Missä haluat päättää illan? Mittaa kävelymatka sieltä majoitukseen.",
    "Paljonko kävelyä kertyy, jos palaatte rannalta kesken päivän?",
    "Idealistan pyyntihinnat syyskuussa 2026 kuvaavat pitkäaikaista vuokrausta. Pyydä talveksi kalustetun asunnon tarjous sähköineen."
  ][mode];
  const summary=root.querySelector("#cb-summary");
  summary.hidden=!["0","4","5"].includes(mode);
  if(!summary.hidden)summary.replaceChildren(...selected.map(card=>{
    const row=document.createElement("li");
    const result=document.createElement("b");
    result.textContent=card.querySelector(mode==="5"?"output":'[data-topic="'+mode+'"] strong').textContent;
    row.append(card.querySelector("h3").textContent,result);
    return row;
  }));
}
root.addEventListener("change",e=>{if(e.target.matches("select"))render()});
root.addEventListener("input",e=>{if(e.target.matches("input"))render()});
money.querySelector("button").addEventListener("click",()=>{
  for(const el of all("input"))el.value=el.defaultValue;
  render();
});
window.addEventListener("pageshow",render);
render();
root.classList.add("cb-ready");
root.querySelector(".cb-tools").hidden=false;
