import { decision } from "./airport-decision.mjs";
import { limitText, setupBags } from "./last-mile.mjs";
import { cents, compare, leaveAt } from "./airport-routes.mjs";

const el = key => document.getElementById("ride-"+key);
const euro = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const money = n => euro.format(n/100);
const form=el("form");
const limit=el("limit");
const stations=[...document.querySelectorAll("#c1-asemat [data-station]")];
const buttons=[...document.querySelectorAll("#c1-asemat nav a")];
let current;

function chooseStation(index){
  const stop=stations[index];
  if(current!==stop){
    // A hotel, price and transfer on one leg must never be assumed for another.
    el("ticket").value=el("group").checked?"":stop.dataset.price;
    el("onward").value="";
    el("quote").value="";
    el("walk").value="";
    el("time").value="";
    el("early").dispatchEvent(new Event("input",{bubbles:true}));
    current=stop;
  }
  stations.forEach(s=>s.hidden=s!==stop);
  buttons.forEach((b,i)=>b.setAttribute("aria-current",String(i===index)));
  const station=stop.dataset.station;
  const summary=document.getElementById("rail-chosen");
  summary.textContent="Aeropuerto → "+station+" · Kertalipun arvio "+stop.dataset.price+" €.";
  summary.hidden=false;
  el("early").querySelector("summary").textContent="Aamulento · "+station+" – milloin lähden?";
  render();
}

function render() {
  const people=Number(el("people").value);
  const total=el("total"), delta=el("delta");
  const child=document.getElementById("rail-child");
  if(child&&current){
    child.hidden=people!==4||!el("group").checked;
    child.textContent="Kaksi aikuista ja kaksi alle 6-vuotiasta? Käytä kahden aikuisen hintaa "+money(2*cents(current.dataset.price));
  }
  const [ticket,onward,quote]=["ticket","onward","quote"].map(key=>{
    const field=el(key);
    const value=cents(field.value);
    field.setAttribute("aria-invalid",String(!!field.value.trim() && (value===null || (value===0 && key!=="onward"))));
    return value;
  });
  if(current){
    const valid=ticket>0&&onward!==null&&el("quote").getAttribute("aria-invalid")!=="true";
    decision({area:current.dataset.station,people,rail:true,
      price:valid?compare(people,ticket,onward,[],el("group").checked)[0]:null,
      tickets:ticket>0?ticket*(el("group").checked?1:people):null,
      direct:quote>0?quote:null,kind:"Suora kyyti"});
  }
  delta.textContent="";
  if(limit)limit.hidden=true;
  if(form.querySelector('[aria-invalid="true"]')){
    total.textContent="Tarkista hinnat. Käytä enintään kahta desimaalia. Vain matka asemalta voi maksaa 0 €.";
    return;
  }
  if(ticket===null){
    total.textContent="Anna "+(el("group").checked?"lippujen yhteishinta":"yhden lipun hinta")+", niin näet matkan hinnan koko seurueelle.";
    return;
  }
  const [cost]=compare(people,ticket,onward??0,[],el("group").checked);
  if(limit&&quote!==null){
    limit.textContent=limitText(compare(people,ticket,0,[],el("group").checked)[0],quote,"Oma tarjous");
    limit.hidden=false;
  }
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
      el("ticket").value=target.checked?"":current?.dataset.price??"";
    }
    render();
  });
  render();
  form.hidden=false;
  if(stations.length){
    setupBags("ride");
    document.getElementById("rail-child").addEventListener("click",()=>{
      el("ticket").value=(2*cents(current.dataset.price)/100).toFixed(2).replace(".",",");
      render();
    });
    const restore=()=>{
      const i=buttons.findIndex(b=>b.hash===location.hash);
      if(i>=0||!current)chooseStation(i<0?stations.length-1:i);
      if(location.hash==="#ride-early")el("early").open=true;
    };
    buttons.forEach((button,index)=>button.addEventListener("click",event=>{
      if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
      event.preventDefault();
      chooseStation(index);
      history.replaceState(history.state,"",button.hash);
    }));
    restore();
    document.getElementById("early-link").hidden=false;
    function followAnchor(){
      restore();
      if(buttons.some(b=>b.hash===location.hash))document.getElementById("c1-asemat").scrollIntoView();
    }
    window.addEventListener("hashchange",followAnchor);
    window.addEventListener("pageshow",e=>{if(!e.persisted)followAnchor();render()});
  }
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
