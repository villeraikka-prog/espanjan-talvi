import {amount} from "./holiday-comparison.mjs";
const root=document.querySelector("#maaliskuun-hinta");
const cards=[...root.querySelectorAll("[data-march]")];
const status=root.querySelector("[role=status]");
const euros=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
function read(card){
  const values=[...card.querySelectorAll("input")].map(input=>{
    const value=amount(input.value);
    input.setAttribute("aria-invalid",String(value===null));
    return value;
  });
  if(values.includes(null))return null;
  const [flight,stay,meal,transfer,visit]=values;
  return {flight,stay,meal,transfer,visit,children:0,city:card.dataset.march,total:flight+stay+7*meal+transfer+visit};
}
function update(){
  const [a,b]=cards.map(card=>{
    const cost=read(card);
    card.querySelector("output").value=cost?"Viikko "+euros(cost.total)+" · "+euros(Math.round(cost.total/2))+" / hlö":"Anna kaikki hinnat väliltä 0–99 999,99 €.";
    card.querySelector("[data-next]").hidden=!cost;
    return cost;
  });
  status.textContent=!a||!b?"Täytä molempien kaupunkien hinnat. Käytä tarvittaessa nollaa.":a.total===b.total?"Molemmat viikot maksavat yhtä paljon.":(a.total<b.total?"Alicante":"Málaga")+" on näillä hinnoilla "+euros(Math.abs(a.total-b.total))+" edullisempi kahdelta.";
}
for(const card of cards){
  card.querySelector("[data-next]").addEventListener("click",event=>{
    const quote=read(card);
    try{
      if(!quote||event.ctrlKey||event.metaKey||event.shiftKey)throw Error();
      sessionStorage.setItem("eo:march",JSON.stringify({...quote,time:Date.now()}));
    }catch{
      event.preventDefault();
      status.textContent="Avaa linkki samassa välilehdessä. Jos selain estää siirron, kopioi summat käsin budjettilaskuriin.";
    }
  });
}
root.addEventListener("input",update);
root.querySelector("button").addEventListener("click",()=>{
  root.querySelectorAll("input").forEach(i=>i.value=i.defaultValue);
  update();
});
window.addEventListener("pageshow",update);
update();
root.querySelectorAll("#mar-help,fieldset").forEach(el=>el.hidden=false);
