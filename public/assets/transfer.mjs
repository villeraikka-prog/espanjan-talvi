import { decision } from "./airport-decision.mjs";
import { limitText, setupBags } from "./last-mile.mjs";
import { leaveAt } from "./airport-routes.mjs";
export { leaveAt };
// One-way totals in cents. See the operator links in the guide, reviewed 30 Dec 2026.
const estimates={
  keskusta:[7200,7900], "la-mata":[6300,7000], "orihuela-costa":[8200,9000]
};
export function cents(raw) {
  const match=/^(\d{1,4})(?:[,.](\d{1,2}))?$/.exec(raw.trim());
  return match ? Number(match[1])*100+Number((match[2]||"").padEnd(2,"0")) : null;
}

function directPrices(passengers,quote,night,area){
  const pickup=quote??(["keskusta","la-mata"].includes(area)?(passengers<=4?6000:7500):null);
  const taxi=passengers<=4?estimates[area]?.[night?1:0]??null:null;
  return {pickup,taxi,custom:quote!==undefined};
}
export function compareTransfer({people,ticket,onward,quote,night,group=false,area="keskusta"}) {
  const passengers=Number(people);
  const fares={ticket:cents(ticket),onward:cents(onward),quote:quote.trim()?cents(quote):undefined};
  const invalid=Object.keys(fares).filter(key=>fares[key]===null || (key!=="onward" && fares[key]===0));
  if(!Number.isInteger(passengers)||passengers<1||passengers>6)invalid.push("people");
  if(invalid.length)return {invalid};
  const tickets=(group?1:passengers)*fares.ticket;
  const bus=tickets+fares.onward;
  const {pickup,taxi}=directPrices(passengers,fares.quote,night,area);
  return {tickets,bus,taxi,pickup,custom:fares.quote!==undefined,passengers,difference:pickup===null?null:pickup-bus};
}

const format=new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const money=value=>format.format(value/100);
function bestDirect({taxi,pickup,custom}){
  if(taxi!==null&&(pickup===null||taxi<pickup))return {cost:taxi,name:"Kenttätaksi",label:"Kenttätaksin arvio"};
  return {cost:pickup,name:custom?"Tarjous":"Ennakkokyyti",label:custom?"Oma tarjous":"Ennakkokyydin arvio"};
}
export function transferText({bus,taxi,pickup,custom,passengers}){
  const price=total=>total===null?["Pyydä hinta","Omalle osoitteelle"]:[money(total),money(Math.round(total/passengers))+" / henkilö"];
  const kind=custom?"Oma tarjous":"Ennakkokyyti";
  const {cost,name}=bestDirect({taxi,pickup,custom});
  const delta=cost===null?null:cost-bus;
  const verdict=delta===null?"Syötä suoran kyydin hinta, niin näet koko seurueen hintaeron.":
    delta===0?name+" ja bussimatka jatkokyyteineen maksavat yhtä paljon.":
    name+" on koko seurueelle "+money(Math.abs(delta))+(delta>0?" kalliimpi":" edullisempi")+" kuin bussi jatkokyyteineen.";
  return {bus:price(bus),taxi:price(taxi),pickup:price(pickup),kind,verdict};
}

if(typeof document!=="undefined"){
  const box=document.querySelector("#kuljetuslaskuri");
  const field=name=>box.querySelector("#fare-"+name);
  const inputs=["people","ticket","onward","quote"];
  const routes=[...box.querySelectorAll("[data-area]")];
  const buttons=[...box.querySelectorAll("#maaranpaa nav a")];
  const ads=box.querySelector("#area-rides");

  setupBags("fare");
  const values=new Map();
  let area;
  function refresh(){
    const result=compareTransfer({
      ...Object.fromEntries(inputs.map(key=>[key,field(key).value])),
      group:field("group").checked,night:field("time").value==="night",area
    });
    // A missing last mile must not erase a separate airport pickup offer.
    const quote=field("quote").value.trim();
    const arrival=result.invalid?.every(key=>key==="ticket"||key==="onward")
      ?directPrices(Number(field("people").value),quote?cents(quote):undefined,field("time").value==="night",area)
      :result;
    const best=arrival.invalid?{}:bestDirect(arrival);
    const ticket=cents(field("ticket").value);
    const tickets=ticket>0?ticket*(field("group").checked?1:Number(field("people").value)):null;
    decision({area:routes.find(r=>!r.hidden).querySelector("h3,h4").textContent,
      people:field("people").value,rail:false,tickets,price:result.bus,direct:best.cost,kind:best.label});
    const limit=field("limit");
    limit.hidden=true;
    if(field("group").checked&&!field("ticket").value.trim()){
      field("ticket").setAttribute("aria-invalid","false");
      field("results").hidden=field("error").hidden=true;
      field("pending").hidden=false;
      field("pending").textContent="Anna L40-lippujen yhteishinta. Laske mukaan lasten liput niiden omilla hinnoilla.";
      return;
    }
    const pending=result.invalid?.length===1&&result.invalid[0]==="onward"&&!field("onward").value.trim();
    for(const key of inputs)field(key).setAttribute("aria-invalid",String(!pending&&!!result.invalid?.includes(key)));
    const error=field("error");
    field("results").hidden=!!result.invalid;
    const hint=field("pending");
    hint.hidden=!pending;
    if(pending){
      error.hidden=true;
      const base=(field("group").checked?1:Number(field("people").value))*cents(field("ticket").value);
      showLimit(compareTransfer({people:field("people").value,ticket:field("ticket").value,onward:"0",quote:field("quote").value,
        group:field("group").checked,night:field("time").value==="night",area}));
      hint.textContent="L40 koko seurueelle "+money(base)+". Lisää vielä matka asemalta perille euroina koko seurueelle. Jos kävelette, merkitse 0.";
      return;
    }
    error.hidden=!result.invalid;
    if(result.invalid){
      error.textContent="Tarkista "+result.invalid.map(key=>field(key).labels[0].textContent).join(", ")+". Käytä enintään kahta desimaalia. Vain jatkokyyti voi olla 0 €.";
      return;
    }
    showLimit(result);
    const text=transferText(result);
    for(const key of ["bus","taxi","pickup"]){
      const row=box.querySelector('[data-fare="'+key+'"]');
      row.querySelector("strong").textContent=text[key][0];
      row.querySelector("small").textContent=text[key][1];
    }
    field("kind").textContent=text.kind;
    field("verdict").textContent=text.verdict;
  }
  function showLimit(result){
    const {cost,name,label}=bestDirect(result);
    const text=limitText(result.tickets,cost,name==="Kenttätaksi"&&area==="orihuela-costa"?"Kenttätaksi La Zeniaan, arvio":label);
    field("limit").textContent=text;
    field("limit").hidden=!text;
  }
  function updateTime(){
    const start=leaveAt(field("depart").value,field("minutes").valueAsNumber,field("margin").valueAsNumber);
    field("start").textContent=start?"Lähde viimeistään "+start+". Jos jatkat paikallisbussilla, valitse riittävän aikainen vuoro.":"Anna bussin lähtöaika, matka (0–720 min) ja vara (0–180 min) kokonaisina minuutteina.";
  }
  const defaults=()=>[["keskusta","playa-del-cura"].includes(area)?"0":"","",""];
  function select(index){
    if(area)values.set(area,["onward","quote","minutes"].map(k=>field(k).value));
    const {area:id,zone}=routes[index].dataset;
    area=id;
    routes.forEach((r,i)=>r.hidden=index!==i);
    buttons.forEach((b,i)=>b.setAttribute("aria-current",String(index===i)));
    const saved=values.get(area)??defaults();
    ["onward","quote","minutes"].forEach((key,i)=>field(key).value=saved[i]);
    field("time").disabled=!estimates[area]||Number(field("people").value)>4;
    field("area").textContent=buttons[index].textContent+" · Kentältä majoitukseen";
    field("note").textContent=zone==="lazenia"?"Kenttätaksin arvio La Zeniaan on 82 € päivällä ja 90 € yöllä. Cabo Roigiin arvio on 84 € päivällä ja 92 € yöllä. Syötä oman osoitteesi tarjous.":!estimates[area]?"Tälle alueelle ei ole vahvistettua osoitekohtaista taksiarviota. Pyydä hinta ennen vertailua.":area==="la-mata"?"La Matan kenttätaksiarvio on päivällä 63 € ja yöllä 70 €. Ennakkokyydin esimerkki on 60 € (1–4 henkeä) tai 75 € (5–6 henkeä).":"Ennakkokyydin esimerkkihinta on Radio Taxi Torreviejan hinnastosta. Kiwitaxi näyttää oman hintansa.";

    for(const link of ads.querySelectorAll("[data-ride]")){
      link.hidden=link.dataset.ride!==zone;
      if(link.hidden)link.removeAttribute("id");
      else link.id=link.dataset.direction==="from"?"ride-to-airport":"ride-from-airport";
    }
    ads.querySelector("h3").textContent="Suora kyyti · "+buttons[index].textContent;
    ads.querySelector("#ride-note").textContent=zone==="lazenia"?"Haut koskevat vain La Zeniaa. Vaihda määränpää, jos yövyt muualla Orihuela Costalla.":["los-locos","playa-del-cura"].includes(area)?"Haku avautuu Torreviejaan. Lisää majoituksen osoite ja tarkista hinta omalle rannallesi.":"Vahvista tarkka osoite, auton koko ja hinta lisineen. Paluukyyti varataan erikseen.";
    refresh();
    updateTime();
  }
  function restore(){
    select(Math.max(0,buttons.findIndex(b=>b.hash===location.hash)));
  }
  buttons.forEach((button,i)=>button.addEventListener("click",event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    select(i);
    history.replaceState(history.state,"",button.hash);
  }));
  window.addEventListener("hashchange",()=>{
    if(location.hash==="#fare-back")field("back").open=true;
    if(buttons.some(b=>b.hash===location.hash)){restore();box.scrollIntoView()}
  });
  function clearGroup(){
    field("quote").value="";
    field("onward").value=defaults()[0];
    for(const [id,saved] of values){
      saved[0]=["keskusta","playa-del-cura"].includes(id)?"0":"";
      saved[1]="";
    }
  }
  field("inputs").addEventListener("input",event=>{
    if(event.target===field("people")){
      clearGroup();
      if(field("group").checked)field("ticket").value="";
    }
    if(event.target===field("group")){
      field("ticket").value=field("group").checked?"":"7";
      field("label").textContent=field("group").checked?"L40-liput yhteensä (€)":"L40-lippu €/hlö";
    }
    field("time").disabled=!estimates[area]||Number(field("people").value)>4;
    refresh();
  });
  field("back").addEventListener("input",updateTime);
  field("reset").addEventListener("click",()=>{
    if(field("people").value!=="2")clearGroup();
    field("people").value="2";
    field("group").checked=false;
    field("label").textContent="L40-lippu €/hlö";
    field("ticket").value="7";
    field("onward").value=defaults()[0];
    field("quote").value="";
    field("time").value="day";
    field("time").disabled=!estimates[area];
    field("people").dispatchEvent(new Event("party-sync"));
    refresh();
  });
  restore();
  field("times").hidden=false;
  field("inputs").hidden=ads.hidden=field("back").hidden=false;
  field("fallback").hidden=true;
  document.getElementById("back-jump").hidden=false;
  window.addEventListener("pageshow",e=>{
    if(location.hash==="#fare-back")field("back").open=true;
    refresh();
    updateTime();
    if(!e.persisted&&buttons.some(b=>b.hash===location.hash))box.scrollIntoView();
  });
}
