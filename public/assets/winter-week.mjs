import { weeks } from "./week-examples.mjs";
const root=document.querySelector("#sun-edit");
const month=Number(root.dataset.month);
const data=weeks[month];
const cards=[...root.querySelectorAll("article")];
const money=c=>(c/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const status=root.querySelector('[role="status"]');
function amount(input){
  const value=input.value.trim().replace(",",".");
  const valid=/^\d{1,5}(\.\d{1,2})?$/.test(value);
  input.setAttribute("aria-invalid",String(!valid));
  return valid?Math.round(Number(value)*100):null;
}
function read(card,i){
  const nums=[...card.querySelectorAll("input")].map(amount);
  if(nums.includes(null))return null;
  const [flight,stay,meal,transfer,visit]=nums;
  return {flight,stay,meal,transfer,visit,children:i*2,total:flight+stay+7*meal+transfer+visit};
}
function update(){
  const quotes=cards.map((card,i)=>{
    const q=read(card,i);
    card.querySelector("output").value=q?money(q.total)+" · "+money(Math.round(q.total/(2+q.children)))+" / hlö":"Anna kaikki hinnat. Käytä nollaa, jos kulua ei ole.";
    card.querySelector("a").hidden=!q;
    return q;
  });
  const [pair,family]=quotes;
  if(!pair||!family){status.textContent="";return}
  const diff=family.total-pair.total;
  status.textContent=diff===0?"Molemmat viikot maksavat yhtä paljon.":(diff>0?"Perheen":"Kahden aikuisen")+" viikko maksaa "+money(Math.abs(diff))+" enemmän.";
}
function reset(){
  const unit=data.flights/(2+data.children);
  const night=data.options[0][1]-(month===2?35:0);
  cards.forEach((card,i)=>{
    const values=[unit*(2+2*i),(night+35*i)*6,i?64:36,i?90:40,0];
    card.querySelectorAll("input").forEach((input,j)=>input.value=values[j]);
  });
  update();
}
cards.forEach((card,i)=>card.querySelector("a").addEventListener("click",event=>{
  const q=read(card,i);
  try{
    if(!q||event.ctrlKey||event.metaKey||event.shiftKey)throw Error();
    sessionStorage.setItem("eo:winter-week",JSON.stringify({...q,city:data.city,time:Date.now()}));
  }catch{
    event.preventDefault();
    status.textContent="Avaa linkki samassa välilehdessä. Jos selain estää siirron, kopioi hinnat käsin lomabudjettiin.";
  }
}));
root.addEventListener("input",update);
root.querySelector("button").onclick=reset;
reset();
root.hidden=false;
