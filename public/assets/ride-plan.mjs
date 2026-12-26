import { cents, compare, leaveAt } from "./airport-routes.mjs";

const el = key => document.getElementById("ride-"+key);
const euro = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const money = n => euro.format(n/100);
const form=el("form");

function render() {
  const people=Number(el("people").value);
  const total=el("total"), delta=el("delta");
  const [ticket,onward,quote]=["ticket","onward","quote"].map(key=>{
    const field=el(key);
    const value=cents(field.value);
    field.setAttribute("aria-invalid",String(!!field.value.trim() && (value===null || (value===0 && key!=="onward"))));
    return value;
  });
  delta.textContent="";
  if(form.querySelector('[aria-invalid="true"]')){
    total.textContent="Tarkista hinnat. Käytä enintään kahta desimaalia. Vain matka asemalta voi maksaa 0 €.";
    return;
  }
  if(ticket===null){
    total.textContent="Anna "+(el("group").checked?"lippujen yhteishinta":"yhden lipun hinta")+", niin näet matkan hinnan koko seurueelle.";
    return;
  }
  const [cost]=compare(people,ticket,onward??0,[],el("group").checked);
  if(onward===null){
    total.textContent="Pelkkien lippujen hinta on "+money(cost)+".";
    delta.textContent="Lisää vielä matka asemalta. Jos kävelet, merkitse 0.";
    return;
  }
  total.textContent="Liput ja matka perille "+money(cost)+(people>1?" · "+money(Math.round(cost/people))+" / henkilö":"");
  delta.textContent=quote===null?"Syötä vielä suoran kyydin kokonaishinta, niin näet hintaeron.":
    quote===cost?"Suora kyyti maksaa saman verran.":
    "Suora kyyti on "+money(Math.abs(cost-quote))+(quote<cost?" halvempi.":" kalliimpi.");
}
if(form){
  form.addEventListener("input",({target})=>{
    if(target===el("people")){
      el("quote").value="";
      if(el("onward").value!=="0") el("onward").value="";
      if(el("group").checked) el("ticket").value="";
    }
    if(target===el("group")){
      el("label").textContent=target.checked?"Liput yhteensä (€)":"Lippu / henkilö (€)";
      el("ticket").value="";
    }
    render();
  });
  render();
  form.hidden=false;
}
for(const row of document.querySelectorAll("[data-party]")){
  const field=key=>document.getElementById(row.dataset.party+"-"+key);
  const people=field("people"), group=field("group");
  const sync=()=>row.querySelectorAll("button").forEach(button=>{
    button.setAttribute("aria-pressed",String(button.dataset.size===people.value && ((people.value==="4")===group.checked)));
  });
  row.addEventListener("click",event=>{
    const size=event.target.dataset.size;
    if(!size)return;
    if(people.value!==size){
      people.value=size;
      people.dispatchEvent(new Event("input",{bubbles:true}));
    }
    if(group.checked!==(size==="4"))group.click();
    sync();
  });
  people.addEventListener("input",sync);
  people.addEventListener("party-sync",sync);
  group.addEventListener("input",sync);
  window.addEventListener("pageshow",sync);
  document.getElementById(row.dataset.party+"-reset")?.addEventListener("click",()=>queueMicrotask(sync));
  sync();
}
if(el("early")){
  const update=()=>{
    const result=leaveAt(el("time").value,el("walk").valueAsNumber,el("margin").valueAsNumber);
    el("start").textContent=result?"Lähde majoituksesta viimeistään "+result+".":
      "Anna vuoron lähtöaika paikallista aikaa, matka pysäkille (0–720 min) ja lisäaika (0–180 min) kokonaisina minuutteina.";
  };
  el("early").addEventListener("input",update);
  el("early").hidden=false;
  update();
}
