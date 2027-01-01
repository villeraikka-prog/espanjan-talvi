import {showPrices} from "./trip-prices.mjs";
import {readJourney,writeJourney,applyWeek} from "./journey.mjs";
import { cents, routes } from "./airport-routes.mjs";

export function weekCost(people,days,{airport,taxi,rent,fuel,park,extra}){
  if(!Number.isInteger(people)||people<1||people>12||days.length!==7||
    ![airport,taxi,rent,fuel,park,extra,...days.map(d=>d.price)].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=9999999))throw new RangeError();
  const local=days.reduce((sum,d)=>sum+(d.kind==="local"?d.price*people:0),0);
  const outings=days.reduce((sum,d)=>sum+(d.kind!=="local"&&d.kind!=="walk"?d.price*people:0),0);
  const foot=airport+taxi+local+outings;
  const fixed=fuel+park+extra;
  const car=rent+fixed;
  return {local,outings,foot,car,limit:foot-fixed,saving:car-foot};
}

if(typeof document!=="undefined"&&document.getElementById("wk-tool")){
  const el=id=>document.getElementById("wk-"+id);
  const city=el("city"),people=el("people"),output=el("output");
  const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:n%100?2:0});
  const fields=["airport","taxi","rent","fuel","park","extra"];
  const rows=Array.from({length:7},(_,i)=>[el("day"+i),el("cost"+i)]);
  const saved=new Map();
  let active,comparison;
  const children=el("children");
  const action=document.createElement("a");
  action.className="week-next-price";
  el("advice").after(action);
  action.addEventListener("click",e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    if(action.hash==="#wk-offers")el("offers").open=true;
    else document.dispatchEvent(new CustomEvent("week:airport",{detail:{id:city.value,people:people.value}}));
  });
  function syncChildren(){
    for(const o of children.options)o.disabled=Number(o.value)>=Number(people.value);
    if(+children.value>=+people.value)children.value=String(+people.value-1);
  }
  function carry(event){
    event.preventDefault();
    const j=readJourney();
    const count=Number(people.value);
    if(!comparison||comparison[el("mode").value]>9999999){
      el("notice").textContent="Tarkista hinnat. Budjettiin voi siirtää enintään 99 999,99 €.";
      return;
    }
    const mode=el("mode").value;
    if(j?.budget&&!confirm("Korvataanko suunnitelman liikkumiskulut? Jos kohde, seurue tai kesto vaihtuu, vanha budjetti jää pois."))return;
    const next=applyWeek(j,city.value,count,+children.value,comparison,mode,true);
    if(writeJourney(next))location.assign(el("budget").href);
    else el("notice").textContent="Selain esti siirron. Kirjaa tulos käsin lomabudjettiin.";
  }
  el("budget").addEventListener("click",carry);
  people.addEventListener("change",syncChildren);
  el("reset").addEventListener("click",()=>{children.value="0";syncChildren()});
  syncChildren();
  const initial=["walk","local","first","walk","next","local","walk"];
  const examples={walk:"0",local:"3",first:"10",next:"10",third:"10",other:""};
  function remember(){
    saved.set(active,{values:fields.map(k=>el(k).value),days:rows.map(([s,c])=>[s.value,c.value]),people:people.value});
  }
  function show(){
    comparison=null;el("notice").textContent="";
    const opt=city.selectedOptions[0];
    const picks=rows.map(([s])=>s.value);
    const car=opt.dataset.region==="Costa Blanca"?"alc":opt.dataset.region==="Costa del Sol"?"agp":opt.dataset.region==="Costa de Almería"?"lei":"spain";
    for(const a of document.querySelectorAll("[data-week-ad]")){
      const id=a.dataset.weekAd;
      a.hidden=id!==car&&!(id===city.value&&picks.includes("first"));
    }
    const invalid=[];
    for(const [select] of rows)select.title=select.selectedOptions[0].textContent;
    function read(input,label){
      const price=cents(input.value);
      input.setAttribute("aria-invalid",String(price===null));
      if(price===null)invalid.push(label);
      return price;
    }
    const days=rows.map(([s,c],i)=>({kind:s.value,price:read(c,"päivä "+(i+1))}));
    const costs=Object.fromEntries(fields.map(k=>[k,read(el(k),el(k).labels[0].textContent)]));
    const advice=el("advice");
    action.hidden=true;
    if(invalid.length){
      el("quick").textContent="Täydennä puuttuvat hinnat ↓";
      output.textContent="Täytä tai korjaa "+invalid.join(", ")+". Käytä lukuja 0–99 999,99. Jos matka ei maksa mitään, merkitse 0.";
      advice.textContent="";
      return;
    }
    const count=Number(people.value);
    const {foot,car:total,limit,saving,local,outings}=weekCost(count,days,costs);
    comparison={foot,car:total};
    const transfer=saving>0 && Object.hasOwn(routes,city.value);
    const rental=saving<=0 && car!=="spain";
    action.hidden=!transfer&&!rental;
    action.href=transfer?"#kuljetusvertailu":"#wk-offers";
    action.textContent=transfer?"Vertaa kenttäkyytiä ja julkista liikennettä ↓":"Tarkista vuokra-auton hinta ↓";
    el("offers").querySelector("summary").textContent=picks.includes("first")&&document.querySelectorAll("[data-week-ad]:not([hidden])").length>1?"Autonvuokra ja retkiliput":"Vuokra-auton hinta";

    const verdict=saving===0?"Vaihtoehdot maksavat yhtä paljon":(saving>0?"Ilman autoa säästät ":"Autolla säästät ")+money(Math.abs(saving));
    el("quick").textContent=verdict+" · Katso erittely ↓";
    const point=limit>0?"Samalla ohjelmalla auto tulee halvemmaksi, jos viikon vuokra vakuutuksineen jää alle "+money(limit)+".":limit===0?"Jo auton muut kulut maksavat yhtä paljon kuin autoton viikko.":"Auton muut kulut ylittävät autottoman viikon hinnan jo ilman vuokraa.";
    output.innerHTML=`<strong>${verdict}</strong><div><p>Ilman autoa <b>${money(foot)}</b>${money(Math.round(foot/count))} / hlö</p><p>Vuokra-autolla <b>${money(total)}</b>${money(Math.round(total/count))} / hlö</p></div><p>Paikallisliikenne ${money(local)} · Retkimatkat ${money(outings)} · Kenttämatkat ${money(costs.airport)} · Taksit ${money(costs.taxi)}</p><p>${point}</p>`;
    const walks=picks.filter(k=>k==="walk").length;
    advice.textContent=(count>4?"Varmista, että kaikki matkustajat ja laukut mahtuvat valitsemaasi autoon. ":"")+
      (saving>0?(walks>=4?"Ainakin neljä päivää kuluu kävellen. Koko viikon vuokrausta on vaikea perustella, jos pääset myös retkiltä takaisin.":"Jätä auto vuokraamatta, jos viimeiset paluuvuorot sopivat ohjelmaasi. ")+
        (walks>=4?" ":"")+"Voit käyttää vielä "+money(saving)+" lisäkyyteihin ennen kuin hinnat ovat tasoissa.":
       saving<0?"Vuokra-auto voittaa hinnassa näillä luvuilla. Tarkista vielä hotellin pysäköintimaksu ja auton nouto lennon saapuessa.":
       "Ratkaise valinta vertaamalla pysäköintiä ja viimeisiä paluuvuoroja.");
  }
  function load(reset=false){
    el("import").hidden=true;
    active=city.value;
    showPrices(el("prices"),active,true);
    const state=reset?null:saved.get(active);
    if(reset)people.value="2";
    else if(state)people.value=state.people;
    syncChildren();
    const stops=city.selectedOptions[0].dataset.trips.split("|");
    const options={walk:"Kävellen",local:"Paikallisliikenne",first:stops[0],next:stops[1],third:stops[2],other:"Oma retki"};
    rows.forEach(([s,c],i)=>{
      s.replaceChildren(...Object.entries(options).map(([v,t])=>new Option(t,v)));
      s.value=state?.days[i][0]??initial[i];
      c.value=state?.days[i][1]??examples[s.value];
      c.disabled=s.value==="walk";
    });
    fields.forEach((k,i)=>el(k).value=state?.values[i]??el(k).defaultValue);
    for(const d of document.querySelectorAll("[data-base]"))d.hidden=d.dataset.base!==active;
    el("budget").href="/budjetti/?kohde="+active+"#lomabudjetti";
    el("air-link").hidden=!routes[active];
    el("offers").open=false;
    show();
  }
  for(const [s,c] of rows)s.addEventListener("change",()=>{
    c.disabled=s.value==="walk";
    c.value=c.disabled?"0":"";
    show();
  });
  city.addEventListener("change",()=>{remember();load()});
  el("tool").addEventListener("input",e=>{if(e.target.tagName!=="SELECT"||e.target===people)show()});
  el("reset").addEventListener("click",()=>load(true));
  const params=new URLSearchParams(location.search);
  const requested=params.get("kohde")||params.get("reitti")||readJourney()?.city;
  city.value=[...city.options].some(o=>o.value===requested)?requested:"alicante";
  const plan=readJourney();
  if(plan&&plan.adults+plan.children<=12){
    people.value=String(plan.adults+plan.children);
    children.value=String(plan.children);
    el("mode").value=plan.week?.mode==="car"?"car":"foot";
  }
  load();
  if(params.get("vertailu")==="auto"){
    const note=el("import");
    note.hidden=false;
    note.textContent="Tarjouksen siirto ei onnistunut. Tarkista auton hinnat ennen vertailua.";
    try{
      const data=JSON.parse(sessionStorage.getItem("eo-rental"));
      sessionStorage.removeItem("eo-rental");
      if(data && ["A","B"].includes(data.k) && Math.abs(Date.now()-data.at)<120000 &&
         Array.isArray(data.values) && data.values.length===4 &&
         data.values.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=9999999)){
        fields.slice(2).forEach((key,i)=>el(key).value=(data.values[i]/100).toFixed(2).replace(".",","));
        el("mode").value="car";
        show();
        note.textContent="Auton kulut siirrettiin tarjouksesta "+data.k+". Tarkista muut hinnat ja seurueen koko.";
      }
      params.delete("vertailu");
      history.replaceState(null,"",location.pathname+"?"+params+location.hash);
    }catch{}
  }
  el("tool").hidden=false;
  for(const a of document.querySelectorAll("[data-week-city]")){
    a.hidden=false;
    a.addEventListener("click",()=>{
      remember();
      city.value=a.dataset.weekCity;
      load();
    });
  }
  el("air-link").addEventListener("click",e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    document.dispatchEvent(new CustomEvent("week:airport",{detail:{id:city.value,people:people.value}}));
  });
  document.addEventListener("week:import",({detail:{id,count,total}})=>{
    if(![...city.options].some(o=>o.value===id))return;
    if(city.value!==id){remember();city.value=id;load()}
    people.value=String(count);syncChildren();
    el("airport").value=(total/100).toFixed(2).replace(".",",");
    show();
    el("airport").focus({preventScroll:true});
    el("airport").scrollIntoView({block:"center"});
  });
}
