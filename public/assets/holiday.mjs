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
  const dest=new URLSearchParams(location.search).get("kohde");
  for(const d of [...trips].sort((a,b)=>a.name.localeCompare(b.name,"fi"))) city.add(new Option(d.name,d.id,false,d.id===dest));
  function offers(){
    const id=city.value;
    const links=el("offers");
    links.replaceChildren();
    if(!id) return;
    function link(url,text,ad=false){
      const a=document.createElement("a");
      a.href=url;
      a.textContent=text+" ↗";
      a.target="_blank";
      a.rel=ad?"sponsored noopener noreferrer":"noopener";
      links.append(a);
    }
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
  if(new URLSearchParams(location.search).get("esimerkki")==="perhe" && !inputs.some(f=>f.value.trim())) fill(true);
  update();
  el("app").hidden=false;
  el("examples").hidden=false;
  if(location.hash==="#lomabudjetti") root.scrollIntoView();
}
