import {makePair} from "./pair-transfer.mjs";
import { trips } from "./trip-data.mjs";
import { amount } from "./holiday-comparison.mjs";

import {createPlan} from "./pair-plan.mjs";
const renderPlan=createPlan();
const cities=["Fuengirola","Torrevieja"];
const towns=cities.map(city=>trips.find(t=>t.name===city));
const month=document.querySelector("#guide-month");
const choice=document.querySelector("#town-choice");
const bill=document.querySelector("#town-bill");
const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const temp=t=>String(t).replace(".",",")+" °C";
function show(box,title,lines) {
  const result=box.querySelector(".town-verdict");
  const heading=document.createElement("strong");
  heading.textContent=title;
  const list=document.createElement("ul");
  for (const text of lines) {
    const item=document.createElement("li");
    item.textContent=text;
    list.append(item);
  }
  result.replaceChildren(heading,...(lines.length?[list]:[]));
}
const el=id=>document.getElementById(id);
const fields=[...bill.querySelectorAll("input")];
const wishes=[...choice.querySelectorAll('input[type="checkbox"]')];
const nights=el("pair-nights"), cap=el("pair-cap"), unit=el("pair-unit");
const move=el("pair-move"), adults=el("pair-0"), kids=el("pair-1");
const read=field=>{
  const raw=field.value.trim();
  const value=amount(raw);
  field.setAttribute("aria-invalid",String(!!raw&&value===null));
  return value;
};

function update(){
  const n=Number(nights.value);
  const people=Number(adults.value)+Number(kids.value);
  const durationOK=/^\d{1,3}$/.test(nights.value.trim())&&n>=1&&n<=180;
  nights.setAttribute("aria-invalid",String(!durationOK));
  const limit=read(cap);
  const values=fields.map(read);
  const bad=[cap,...fields].find(f=>f.getAttribute("aria-invalid")==="true");
  const byNight=unit.value==="night";
  const monthName=month.selectedOptions[0].textContent;
  const context=monthName+" · "+n+" "+(n===1?"yö":"yötä")+" · "+people+" hlö";
  el("pair-context").textContent=durationOK?context+". "+(byNight?"Yöhinta kerrotaan öiden määrällä. ":"")+"Anna muut kulut koko matkalta.":"Tarkista öiden määrä.";
  const selected=new Set(wishes.filter(w=>w.checked).map(w=>w.value));
  el("clear-wishes").disabled=!selected.size;
  if(!durationOK||bad){
    const error=!durationOK?"Anna matkan pituudeksi 1–180 yötä.":"Tarkista "+bad.labels[0].textContent.trim()+". Anna 0–99 999,99 ilman valuuttamerkkiä.";
    renderPlan({context:error});
    for(const box of [choice,bill]) show(box,error,[]);
    return;
  }
  const sums=[0,0], stay=[0,0];
  const full=values.every(v=>v!==null);
  const hasStay=values.slice(0,4).every(v=>v!==null);
  const mismatch=values.some((v,i)=>i%2===1&&((v===null)!==(values[i-1]===null)));
  values.forEach((v,i)=>{
    const price=(v??0)*(byNight&&i<2?n:1);
    sums[i%2]+=price;
    if(i<4) stay[i%2]+=price;
  });
  const cheaper=pair=>pair[0]===pair[1]?null:Number(pair[1]<pair[0]);
  const diff=Math.abs(sums[0]-sums[1]);
  const [f,t]=towns.map(d=>d.year[Number(month.value)-1]);
  const votes=[0,0], reasons=[];
  const add=(side,text)=>{
    if(side!==null) votes[side]++;
    reasons.push(text);
  };
  if(move.value==="walk"||selected.has("trips"))
    add(0,"Fuengirolasta pääset C1-junalla Málagaan ja Benalmádenaan. Torreviejassa Playa del Curan lähellä voi viettää rantaloman kävellen.");
  if(move.value==="car") add(null,"Pyydä pysäköinnin hinta molemmista majoituksista. Lisää se auton vuokran ja polttoaineen kanssa muuhun liikkumiseen.");
  if(selected.has("airport")) add(null,"Los Bolichesista pääset junalla Málagan kentälle ja Torreviejan linja-autoasemalta bussilla Alicanten kentälle. Tarkista vuorot lentoaikasi mukaan.");
  if(Number(kids.value)) add(null,"Lasten kanssa Fuengirolan keskustasta on helppo kävellä Bioparciin. Torreviejassa Playa del Curan läheltä pääset rannalta nopeasti takaisin päiväunille.");
  if(selected.has("local")) add(null,"Los Bolichesissa toimii suomalainen seurakunta ja Torreviejassa Suomi-Seura. Yhteystiedot löydät kohdasta Arki perillä.");
  if(selected.has("rent")){
    if(hasStay){
      const side=cheaper(stay);
      add(side,side===null?"Majoitukset maksavat lisineen yhtä paljon.":cities[side]+" on majoituksen osalta "+money(Math.abs(stay[0]-stay[1]))+" edullisempi.");
    } else if(n>=28) add(1,"Torreviejan vuokrapyynnöt ovat neliötä kohti alemmat. Tarkista kalustetun asunnon hinta omalle ajallesi.");
    else add(null,"Lyhyellä lomalla kuukausivuokra ei kerro yöhintaa. Syötä molemmat majoitustarjoukset lisämaksuineen.");
  }
  for(const [key,i,label] of [["mild",0,"Päivän ylin lämpötila"],["sea",2,"Meriveden lämpötila"]]){
    if(!selected.has(key))continue;
    const side=Math.abs(Math.round(f[i]*10)-Math.round(t[i]*10))<10?null:Number(t[i]>f[i]);
    add(side,label+" keskimäärin · Fuengirola "+temp(f[i])+", Torrevieja "+temp(t[i])+". "+(side===null?"Ero jää alle asteen.":cities[side]+" on lämpimämpi."));
  }
  const preferred=votes[0]===votes[1]?null:Number(votes[1]>votes[0]);
  let winner=preferred, title=winner===null?"Kumpikin on mahdollinen":cities[winner]+" sopii toiveisiisi paremmin";
  if(!reasons.length&&!full)title="Valitse matkatoive tai lisää omat hinnat";
  if(winner===null&&full&&diff){
    winner=cheaper(sums);
    title=cities[winner]+" on edullisempi valinta";
  }
  if(full)reasons.unshift(diff?cities[cheaper(sums)]+" maksaa koko seurueelle "+money(diff)+" vähemmän.":"Matkojen kokonaishinnat ovat samat.");
  if(limit!==null){
    if(hasStay){
      const fits=stay.map(v=>v<=limit);
      if(!fits[0]&&!fits[1]) title="Kumpikin majoitus ylittää budjetin";
      else if(fits[0]!==fits[1])title="Vain "+cities[Number(fits[1])]+" mahtuu majoitusbudjettiin";
      reasons.unshift(...cities.map((city,i)=>city+" · majoitus lisineen "+money(stay[i])+" ("+(fits[i]?"varaa jää ":"ylitys ")+money(Math.abs(limit-stay[i]))+")."));
    }else reasons.unshift("Majoitukseen on varaa keskimäärin "+money(Math.floor(limit/n))+" / yö lisineen. Täytä majoitus ja lisämaksut molemmille.");
  }
  const family=Number(kids.value)>0 && !selected.has("trips");
  const pair=full?makePair(false,values.map((v,i)=>byNight&&i<2?v*n:v),n,Number(adults.value),Number(kids.value)):null;
  renderPlan({pair,context:context+"\n",totals:full?sums:null,
    area:family?"Keskusta":"Los Boliches",
    tip:family?"Bioparciin pääsee keskustasta kävellen. Tarkista myös kävelymatka rannalle ja hotellin lisävuoteen hinta.":"Los Boliches sopii junaretkille. Tarkista matka ovelta asemalle, etenkin jos lähdet aikaisin lentokentälle.",
    extra:sums.map((sum,i)=>[
      full?money(Math.round(sum/people))+" henkilöä kohti.":"",
      move.value==="car"?"Tarkista, sisältyykö pysäköinti hintaan.":"",
      limit!==null&&hasStay&&stay[i]>limit?"Majoitus ylittää budjettisi "+money(stay[i]-limit)+".":""
    ].filter(Boolean).join(" "))});
  show(choice,title,[context,...reasons]);
  const hasPrices=values.some(v=>v!==null);
  const costLines=[];
  let heading=full?title:"Lisää molempien matkojen hinnat";
  if(hasPrices&&!full){
    heading=mismatch?"Täytä sama kulurivi kummallekin kohteelle.":"Vertailu on vielä kesken";
    costLines.push("Täytä puuttuvat hinnat tai merkitse 0, jos kulua ei ole.");
  }
  if(full||hasStay&&limit!==null)costLines.push(...reasons);
  if([6,7,8,9].every(i=>values[i]!==null)){
    const gap=values[6]+values[8]-values[7]-values[9];
    if(gap)costLines.push((gap>0?"Fuengirolassa":"Torreviejassa")+" kenttämatkat ja paikalliset kyydit maksavat "+money(Math.abs(gap))+" enemmän. Jos muut kulut ovat samat, eron kuittaa "+money(Math.ceil(Math.abs(gap)/n))+" edullisempi yö majoituksen lisämaksuineen.");
  }
  show(bill,heading,costLines);
  if(hasPrices){
    const cards=document.createElement("div");
    cards.className="pair-totals";
    cities.forEach((city,i)=>{
      const card=document.createElement("div");
      const price=document.createElement("b");
      price.textContent=money(sums[i]);
      const detail=document.createElement("small");
      detail.textContent=full?money(Math.round(sums[i]/people))+" / henkilö":"Täytetyt kulut";
      card.append(city,price,detail);
      cards.append(card);
    });
    bill.querySelector(".town-verdict strong").after(cards);
  }
}
for(const box of [choice,bill])box.addEventListener("input",update);
month.addEventListener("change",update);
window.addEventListener("pageshow",update);
document.addEventListener("travel:restore",()=>queueMicrotask(update));
el("clear-wishes").onclick=()=>{
  wishes.forEach(w=>w.checked=false);
  update();
  wishes[0].focus();
};
el("bill-reset").onclick=()=>{
  fields.forEach(f=>f.value="");
  update();
  fields[0].focus();
};
update();
choice.hidden=bill.hidden=false;
document.querySelectorAll(".pair-back").forEach(a=>a.hidden=false);
