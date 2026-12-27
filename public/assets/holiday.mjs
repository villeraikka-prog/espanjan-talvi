import { weekExample } from "./week-examples.mjs";
import {showPrices} from "./trip-prices.mjs";
import {readJourney,writeJourney,changedJourney} from "./journey.mjs";
import { trips } from "./trip-data.mjs";
import { hotelSearch } from "./hotel-search.mjs";
import { staySearch } from "./stay-search.mjs";
import { cents } from "./airport-routes.mjs";

export const examples={
  pair:{flight:450,stay:630,transfer:60,shop:15,meal:30,visit:45,car:0,other:0,paid:1080},
  family:{flight:800,stay:840,transfer:100,shop:30,meal:50,visit:100,car:0,other:0,paid:1640}
};

export function holiday(days, adults, children, costs) {
  if (![days,adults,children].every(Number.isInteger) || days<1 || days>90 || adults<1 || adults>12 || children<0 || children>12) throw new RangeError();
  const {flight,stay,transfer,shop,meal,visit,car,other,paid}=costs;
  if (![flight,stay,transfer,shop,meal,visit,car,other,paid].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=9999999)) throw new RangeError();
  const food=days*(shop+meal);
  const total=flight+stay+transfer+food+visit+car+other;
  return {total,food,person:Math.round(total/(adults+children)),left:total-paid};
}

if (typeof document!=="undefined") {
  const root=document.getElementById("lomabudjetti");
  const el=id=>document.getElementById("loma-"+id);
  const inputs=[...root.querySelectorAll("input[inputmode=decimal]")];
  const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
  const city=el("city");
  const dest=new URLSearchParams(location.search).get("kohde")||readJourney()?.city;
  for(const d of [...trips].sort((a,b)=>a.name.localeCompare(b.name,"fi"))) city.add(new Option(d.name,d.id,false,d.id===dest));
  function offers(){
    const id=city.value;
    const links=el("offers");
    links.replaceChildren();
    showPrices(el("prices"),id,false);
    for(const [i,ids] of [["0",["malaga","fuengirola","torremolinos","benalmadena","marbella","nerja"]],["1",["alicante","torrevieja","benidorm","guardamar-del-segura","denia","javea"]],["2",["fuengirola"]],["3",["torrevieja"]]]){
      const a=root.querySelector('a[href*="eo_loma_'+i+'"]');
      if(a)a.hidden=!!id&&!ids.includes(id)||Number(i)<2&&Number(readJourney()?.origin)>1;
    }
    const airport=root.querySelector('a[href*="#kuljetusvertailu"]');
    if(airport)airport.href="/espanja-ilman-autoa/"+(id?"?reitti="+id:"")+"#kuljetusvertailu";
    if(!id) return;
    function link(url,text,ad=false){
      const a=document.createElement("a");
      a.href=url;
      a.textContent=text+" ↗";
      a.target="_blank";
      a.rel=ad?"sponsored noopener noreferrer":"noopener";
      links.append(a);
    }
    const place=trips.find(d=>d.id===id);
    const rent=document.createElement("p");
    rent.textContent="Pitkä vuokra-aika · "+place.rentArea+" · "+place.rent.toLocaleString("fi-FI")+" €/m²/kk (Idealista, syyskuu 2026). Lomamajoitukseen tarvitset oman tarjouksen.";
    links.append(rent);
    link("/kohteet/"+id+"/#"+id+"-sources-title","Vuokratiedon lähde");
    link("/kohteet/"+id+"/#majoitusalueet","Vertaa majoitusalueita");
    if(["malaga","alicante","cartagena"].includes(id)) link("/kohteet/"+id+"/#paivaohjelma","Valitse kävelyreitti ja laske pääsyliput");
    for(const [brand,item] of [["Expedia",hotelSearch(id,"eo-loma-"+id)],["Interhome",staySearch(id,"loma-"+id)]]) {
      if(item) link(item.href,"Mainoslinkki · "+brand+" · "+item.label,true);
    }
  }
  function update(){
    const own=el("days").value==="own";
    el("custom").parentElement.hidden=!own;
    const days=Number(own?el("custom").value:el("days").value);
    const bad=own && (!/^\d{1,2}$/.test(el("custom").value)||days<1||days>90);
    el("custom").setAttribute("aria-invalid",String(bad));
    let message=bad?"Anna kestoksi 1–90 kokonaista päivää.":"";
    const costs={};
    for(const field of inputs){
      const raw=field.value.trim();
      const n=raw?cents(raw):0;
      field.setAttribute("aria-invalid",String(n===null));
      if(n===null && !message) message="Tarkista "+field.labels[0].textContent.toLowerCase()+". Kirjoita 0–99 999,99 ilman valuuttamerkkiä.";
      costs[field.id.slice(5)]=n;
    }
    el("numbers").hidden=!!message;
    if(!message){
      const a=Number(el("adults").value), c=Number(el("children").value);
      const result=holiday(days,a,c,costs);
      el("summary").textContent=days+" pv · "+(a+c)+(a+c===1?" matkustaja":" matkustajaa");
      for(const key of ["total","food","person","left"]) el(key).textContent=result[key]<0?"—":money(result[key]);
      el("paid").setAttribute("aria-invalid",String(result.left<0));
      if(result.left<0) message="Jo maksettu summa ylittää kulut. Lisää myös etukäteen maksamasi hinnat kuluihin.";
      else if(inputs.some(f=>f.id!=="loma-paid" && !f.value.trim())) message="Vain täytetyt kulut ovat mukana. Merkitse 0, jos kulua ei ole.";
    }
    el("quick").textContent=el("numbers").hidden?"Tarkista luvut":"Yhteensä "+el("total").textContent;
    el("notice").textContent=message;
  }
  function fill(family) {
    status.textContent="";el("verified").checked=false;
    const empty=family===null;
    el("days").value="7";
    el("custom").value="";
    el("adults").value="2";
    el("children").value=family?"2":"0";
    const amounts=family?examples.family:examples.pair;
    for(const field of inputs) field.value=empty?"":amounts[field.id.slice(5)];
    el("sample").hidden=empty;
    update();
  }
  root.addEventListener("input",update);
  city.addEventListener("change",offers);
  root.querySelectorAll("[data-holiday]").forEach(b=>b.onclick=()=>{
    if(inputs.some(f=>f.value.trim()) && !confirm("Korvataanko lomabudjetin luvut?")) return;
    fill(b.dataset.holiday==="reset"?null:b.dataset.holiday==="family");
    el("days").focus({preventScroll:true});
    el("app").scrollIntoView({block:"start"});
  });
  offers();
  const plan=readJourney();
  const status=el("plan-note");
  function loadPlan(j){
    const same=city.value===j.city;
    el("adults").value=j.adults;
    el("children").value=j.children;
    el("days").value=[3,7,10,14].includes(j.days)?String(j.days):"own";
    el("custom").value=j.days;
    if(!same||!j.budget)return;
    for(const field of inputs){
      const n=j.budget.costs[field.id.slice(5)];
      field.value=n==null?"":(n/100).toFixed(2).replace(".",",");
    }
    el("sample").hidden=!j.budget.example;
    status.textContent=j.week?"Viikkotestistä tuotu "+(j.week.mode==="foot"?"autoton viikko. Kenttämatkat, paikallisliput, retkimatkat ja taksit ovat jo liikkumiskuluissa.":"vuokra-auto kaikkine kuluineen. Kenttämatkoihin on merkitty 0 €. ")+(j.week.estimate?" Mukana voi olla esimerkkihintoja.":""):"Oma matka · Tarkista aiemmin tallennetut hinnat.";
  }
  el("save-plan").onclick=()=>{
    update();
    if(!city.value||el("numbers").hidden||el("paid").getAttribute("aria-invalid")==="true"){
      el("plan-saved").textContent="Valitse kohde ja korjaa mahdolliset virheet.";return;
    }
    const j=readJourney();
    const next=changedJourney(j,city.value,+el("adults").value,+el("children").value,Number(el("days").value==="own"?el("custom").value:el("days").value));
    const costs=Object.fromEntries(inputs.map(f=>[f.id.slice(5),f.value.trim()?cents(f.value):null]));
    if(el("verified").checked||!el("sample").hidden)next.week=null;
    next.budget={costs,partial:inputs.some(f=>!f.value.trim()&&f.id!=="loma-paid"),example:!el("verified").checked&&(!el("sample").hidden||!!next.week?.estimate||!!j?.budget?.example)};
    if(writeJourney(next))location.assign("/minne-espanjaan/#oma-matka");
    else el("plan-saved").textContent="Selain esti tallennuksen.";
  };
  root.addEventListener("input",e=>{
    if(["loma-city","loma-adults","loma-children","loma-days","loma-custom"].includes(e.target.id)&&inputs.some(f=>f.value.trim()))status.textContent="Hinnat eivät päivity automaattisesti.";
    if(e.target!==el("verified")&&status.textContent)status.textContent="Tarkista summat koko seurueelle. Kohteen tai seurueen vaihto ei muuta syötettyjä hintoja.";
    if(e.target!==el("verified"))el("verified").checked=false;
  });
  const params=new URLSearchParams(location.search);
  const preset=params.get("esimerkki");
  const week=weekExample(params.get("kohde"),preset);
  if(week){
    el("days").value=String(week.days);
    el("adults").value=String(week.adults);
    el("children").value=String(week.children);
    for(const field of inputs)field.value=week.costs[field.id.slice(5)];
    el("verified").checked=false;
    el("sample").hidden=false;
    status.textContent=week.name+" · 6 yötä. Vaihda hinnat omiin tarjouksiisi. Aiempi matkasuunnitelma säilyy, kunnes tallennat uuden.";
  }else if(preset==="perhe"){
    if(!inputs.some(f=>f.value.trim()))fill(true);
  }else if(plan)loadPlan(plan);

  update();
  el("app").hidden=false;
  el("examples").hidden=false;
  if(location.hash==="#lomabudjetti") root.scrollIntoView();
}
