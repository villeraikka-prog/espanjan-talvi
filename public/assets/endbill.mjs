import {amount} from "./holiday-comparison.mjs";
import {asEuros,sendPair,fits,makePair} from "./pair-transfer.mjs";
const root=document.querySelector("#loppuhinta");
const cities=root.dataset.cities.split(",");
const names=[...root.querySelectorAll(".end-grid b")].map(b=>b.textContent);
const keys=["stay","flight","transfer","local","car","meal","other"];
const find=id=>document.getElementById(id);
const el=id=>find("end-"+id);
const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
let edited=false;
let quick=false;
const basic=new Set(["stay","transfer"]);
function mode(short){
  quick=short;
  el("quick").setAttribute("aria-pressed",String(short));
  el("full").setAttribute("aria-pressed",String(!short));
  for(const node of root.querySelectorAll("[data-cost]"))node.hidden=short&&!basic.has(node.dataset.cost);
  for(const node of root.querySelectorAll(".end-party label:not(:first-child)"))node.hidden=short;
  el("tip").hidden=el("help").hidden=el("send").hidden=short;
  el("total").textContent=short?"Majoitus ja kyydit":"Yhteensä";
  el("short").hidden=el("expand").hidden=!short;
  update();
}
function source(){
  const lei=cities[0]==="almeria",town=cities[0]==="fuengirola";
  const controls=lei?["lei-nights","lei-party-0","lei-party-1"]:town?["pair-nights","pair-0","pair-1"]:["jd-n0","jd-n1","jd-n2"];
  controls.forEach((id,i)=>el("n"+i).value=find(id).value);
  for(const i of [0,1]){
    let values;
    if(lei){
      const f=k=>find("lei-form").elements.namedItem(k);
      const cost=k=>amount(f(k+i).value);
      const days=f("days"+i);
      const car=!days.value||!days.validity.valid?null:+days.value===0?0:
        cost("rate")===null||cost("extra")===null?null:cost("rate")*Number(days.value)+cost("extra");
      values=[cost("stay"),null,cost("ride"),0,car,null,amount(f("common").value)];
    }else if(town){
      const cost=k=>amount(find("bill-"+k+"-"+i).value);
      const stay=cost("stay"),fees=cost("fees");
      const factor=find("pair-unit").value==="night"?Number(el("n0").value):1;
      values=[stay===null||fees===null?null:stay*factor+fees,cost("flight"),cost("ride"),cost("local"),0,null,cost("other")];
    }else{
      const cost=k=>amount(find("jd-"+k+i).value);
      values=[cost("stay"),cost("flight"),cost("transfer"),0,cost("car"),null,0];
    }
    keys.forEach((k,j)=>el(k+i).value=values[j]===null?"":asEuros(values[j]));
  }
}
function update(){
  const party=[0,1,2].map(i=>el("n"+i));
  const [n,a,c]=party.map(f=>f.valueAsNumber);
  for(const f of party)f.setAttribute("aria-invalid",String(!f.value||!f.validity.valid));
  const badParty=party.slice(0,quick?1:3).some(f=>f.getAttribute("aria-invalid")==="true");
  let missing=0,invalid=false;
  el("error").textContent="";
  const rows=[0,1].map(i=>{
    const row={};
    for(const k of keys){
      if(quick&&!basic.has(k)){row[k]=0;continue;}
      const f=el(k+i),raw=f.value.trim(),v=amount(raw);
      const bad=!!raw&&v===null;
      f.setAttribute("aria-invalid",String(bad));
      if(!raw)missing++;
      invalid ||= bad;
      row[k]=v??0;
    }
    row.transfer+=row.local;
    delete row.local;
    return row;
  });
  const q=makePair(true,rows,n,a,c,cities);
  const totals=rows.map(r=>r.flight+r.stay+r.transfer+r.car+r.meal*(n+1)+r.other);
  const ready=!badParty&&!invalid&&!missing;
  el("send").disabled=!ready||!fits(q);
  totals.forEach((v,i)=>el("sum"+i).textContent=ready?money(v):"–");
  let text;
  if(badParty)text=quick?"Anna 1–89 yötä kokonaislukuna.":"Anna 1–89 yötä, 1–12 aikuista ja 0–12 lasta kokonaislukuina.";
  else if(invalid)text="Tarkista korostetut hinnat. Anna 0–99 999,99 € ilman valuuttamerkkiä.";
  else if(missing)text="Täytä vielä "+missing+(missing===1?" hintakenttä":" hintakenttää")+"."+(quick?"":" Ruokakulut lasketaan "+(n+1)+" päivältä.");
  else if(quick){
    const cheaper=Number(totals[1]<totals[0]),diff=Math.abs(totals[1]-totals[0]);
    text=diff?names[cheaper]+" on "+money(diff)+" edullisempi.":"Majoitus ja kyydit maksavat yhtä paljon.";
    text+="\nMajoitus ja kyydit yöltä · "+names.map((name,i)=>name+" "+money(Math.round(totals[i]/n))).join(", ")+".";
    if(diff)text+="\nJos muihin kuluihin menee säästöä enemmän, "+names[1-cheaper]+" tulee halvemmaksi.";
  }
  else{
    const i=Number(totals[1]<totals[0]),diff=totals[1-i]-totals[i];
    text=(diff?names[i]+" on "+money(diff)+" edullisempi.":"Matkat maksavat yhtä paljon.")+
      "\nHinta henkilöä kohti · "+(n+1)+" päivää\n"+names.map((name,j)=>name+" "+money(Math.round(totals[j]/(a+c)))).join(", ")+".";
    if(diff)text+="\n"+names[i]+" · Majoituksen hintaraja on "+money(rows[i].stay+diff)+" koko ajalta eli "+money(Math.floor((rows[i].stay+diff)/n))+" yöltä, jos muut kulut pysyvät samoina.";
    if(!fits(q))text+=" Kyydit ylittävät budjettilaskurin 99 999,99 € rajan.";
  }
  const status=root.querySelector(".end-status");
  status.replaceChildren();
  text.split("\n").forEach((value,i)=>{
    const line=document.createElement(ready&&i===0?"strong":"span");
    line.textContent=value;
    status.append(line);
  });
  return ready&&!quick?q:null;
}
function sync(){
  if(!edited&&el("load"))source();
  update();
}
if(el("load")){
  el("load").onclick=()=>{
    if(edited&&!confirm("Korvataanko tämän vertailun kaikki luvut ylemmän laskurin tiedoilla?"))return;
    edited=false;sync();
  };
  for(const event of ["input","change","reset","click"])document.addEventListener(event,e=>{
    if(!edited&&!root.contains(e.target)&&e.target.closest?.("#town-bill,#vertailu,#jd-calc,#lei-form,#lomavalinta"))setTimeout(sync,0);
  });
}
el("app").addEventListener("input",()=>{edited=true;update();});
el("send").onclick=()=>{
  const q=update();
  if(!q||!sendPair({...q,finalBill:true})){
    el("error").textContent="Siirto ei onnistunut. Tarkista hinnat ja selaimen tallennusasetukset.";
    return;
  }
  location.assign("/budjetti/?kohde="+cities[0]+"&verrokki="+cities[1]+"&esimerkki=pari#lomavertailu");
};
sync();
el("quick").onclick=()=>mode(true);
el("full").onclick=()=>mode(false);
el("expand").onclick=()=>{mode(false);el("flight0").focus();};
if(["alicante","roquetas-de-mar"].includes(cities[0]))mode(true);
window.addEventListener("pageshow",sync);
el("app").hidden=false;
