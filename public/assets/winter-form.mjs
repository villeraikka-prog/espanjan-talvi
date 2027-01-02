import { towns, estimate, results } from "./winter-pair.mjs";
import { winterKey } from "./winter-handoff.mjs";
import { cents } from "./airport-routes.mjs";

const form=document.getElementById("ws-form");
const airports=JSON.parse(form.closest(".ws").dataset.airports);
const get=id=>document.getElementById("ws-"+id);
const output=get("output");
const error=get("error");
const fields=i=>["rent","local","transfer"].map(key=>get(key+i));
let selection;
function render(){
  const start=Number(get("start").value);
  const count=Number(get("count").value);
  const size=Number(get("size").value);
  let invalid=false;
  const pair=[0,1].map(i=>{
    const town=towns.find(d=>d.id===get("town"+i).value);
    form.querySelectorAll("legend")[i].textContent=town.name;
    const values=fields(i).map((field,index)=>{
      const empty=!field.value.trim();
      const value=empty?(index===0?null:0):cents(field.value);
      const bad=!empty && value===null;
      field.setAttribute("aria-invalid",String(bad));
      invalid ||= bad;
      return value;
    });
    return estimate(town,start,count,size,values);
  });
  const same=pair[0].town===pair[1].town;
  error.textContent=same?"Valitse kaksi eri kohdetta.":invalid?"Tarkista omat hinnat. Anna 0–99 999,99 euroa ilman valuuttamerkkiä.":"";
  output.hidden=same||invalid;
  selection=null;
  if (!output.hidden){
    output.innerHTML=results(pair,start,count,size,airports);
    selection={months:count,pair:pair.map((p,i)=>({
      id:p.town.id, custom:p.custom, rent:p.monthly, local:cents(get("local"+i).value), airport:cents(get("transfer"+i).value)
    }))};
    get("continue").hidden=false;
  }
  get("status").textContent=output.hidden?"":output.querySelector("strong").textContent;
}
form.addEventListener("input",event=>{
  for(const i of [0,1]) if(event.target===get("town"+i)) fields(i).forEach(field=>field.value="");
  render();
});
form.addEventListener("reset",()=>setTimeout(render,0));
form.addEventListener("submit",event=>event.preventDefault());
const incoming = new URLSearchParams(location.search);
const pair = incoming.get("kohteet")?.split(",") || [];
if (pair.length===2 && pair[0]!==pair[1] && pair.every(id=>towns.some(t=>t.id===id))) {
  pair.forEach((id,i)=>get("town"+i).value=id);
  for (const [field,param] of [["start","kuukausi"],["count","kk"],["size","ala"]]) {
    const value=incoming.get(param);
    if ([...get(field).options].some(o=>o.value===value)) get(field).value=value;
  }
}
render();
form.hidden=false;
output.addEventListener("click",event=>{
  if(!event.target.closest("#ws-continue")||!selection||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  try {
    sessionStorage.setItem(winterKey,JSON.stringify(selection));
  }catch{
    event.preventDefault();
    get("error").textContent="Selain estää siirron. Voit avata budjettilaskurin alempana olevasta linkistä ja syöttää luvut käsin.";
    get("error").scrollIntoView({block:"center"});
  }
});
