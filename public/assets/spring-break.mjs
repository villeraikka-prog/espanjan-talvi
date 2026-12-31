import {towns,score,stamp,period} from "./week-math.mjs";
import {lastStart,guides,guideUrl} from "./month-weeks.mjs";
import {trips} from "./trip-data.mjs";
import {amount} from "./holiday-comparison.mjs";
import {euros} from "./journey.mjs";

const months=[3,4,5,6];
const decimal=n=>n.toFixed(1).replace(".",",");
export function weeks(data,id,slot,low,rain){
  const city=trips.find(t=>t.id===id);
  return months.map(month=>{
    const start=stamp(month,slot==="last"?lastStart(month):Number(slot));
    const prefs={length:7,need:4,low,high:60,rain};
    const stats=score(data[id],start,prefs);
    const sea=id==="murcia"?null:city.year[month-1][2];
    return {month,dates:period(start,7),sea,...stats};
  });
}
export function displayWeek(w){
  return `<strong>${guides[w.month][0]}</strong><span>${w.dates}</span>
    <b>${w.ratio===null?"–":w.hits+"/"+w.count+" vuotta"}</b>
    <i aria-hidden="true" style="--part:${Math.round(100*(w.ratio??0))}%"></i>
    <span>${w.ratio===null?"Liian vähän havaintoja":decimal(w.average)+" pv / viikko"}</span>
    <span>${w.sea===null?"Sisämaassa":"Meri "+decimal(w.sea)+" °C"}</span>`;
}
export function mountSpring(data){
  const root=document.getElementById("kevat");
  const el=id=>document.getElementById("season-"+id);
  const quotes=new Map();
  let month=5,list;
  const key=m=>[el("city").value,el("slot").value,el("adults").value,el("children").value,m].join("|");
  const values=m=>(quotes.get(key(m))||["",""]).map(x=>x.trim()?amount(x):null);
  const inputs=[el("flight"),el("stay")];
  const buttons=months.map(m=>root.querySelector('[data-month="'+m+'"]'));
  function prices(){
    const costs=values(month);
    let invalid=false;
    inputs.forEach((f,i)=>{
      const bad=!!f.value.trim()&&costs[i]===null;
      f.setAttribute("aria-invalid",String(bad));
      invalid||=bad;
    });
    const priced=[];
    for(const m of months){
      const pair=values(m);
      const sum=pair.includes(null)?null:pair[0]+pair[1];
      el("sum-"+m).textContent=sum===null?"":euros(sum);
      if(sum!==null)priced.push({m,sum});
    }
    root.dataset.compared=priced.length>=2?"yes":"no";
    const current=priced.find(x=>x.m===month);
    const cheapest=priced.sort((a,b)=>a.sum-b.sum)[0];
    const note=!current?"Lisää lennot ja majoitus, niin näet niiden yhteishinnan.":
      "Lennot ja majoitus "+euros(current.sum)+". "+(priced.length===1?"Valitse toinen kuukausi ja lisää sen hinnat.":
      current.sum===cheapest.sum?"Edullisin hinta syöttämistäsi vaihtoehdoista.":
      euros(current.sum-cheapest.sum)+" enemmän kuin "+list.find(w=>w.month===cheapest.m).dates);
    let weather="";
    if(current&&priced.length>=2&&current.sum>cheapest.sum){
      const a=list.find(w=>w.month===month),b=list.find(w=>w.month===cheapest.m);
      const diff=Math.round(a.average*10)-Math.round(b.average*10);
      if(a.ratio!==null&&b.ratio!==null)weather=" Säätoiveesi täyttäviä päiviä oli keskimäärin "+(diff===0?"yhtä paljon.":decimal(Math.abs(diff)/10)+(diff>0?" enemmän.":" vähemmän."));
    }
    el("total").textContent=invalid?"Tarkista hinta. Anna 0–99 999,99 € ja enintään kaksi desimaalia.":note+weather;
    el("budget").hidden=invalid;
  }
  function select(m){
    month=m;
    const id=el("city").value;
    for(const b of buttons)b.setAttribute("aria-pressed",String(Number(b.dataset.month)===m));
    el("title").textContent=towns[id]+" · "+list.find(w=>w.month===m).dates;
    el("guide").href=guideUrl(m);
    el("guide").textContent=guides[m][0]+" Espanjassa";
    el("return")?.remove();
    el("search").href="#viikko-"+id;
    el("search").textContent=id==="murcia"?"Katso majoitus ↓":"Katso lennot ja majoitus ↓";
    el("budget").href="/budjetti/?kohde="+id+"&esimerkki=saamatka#lomabudjetti";
    const pair=quotes.get(key(m));
    inputs.forEach((f,i)=>f.value=pair?.[i]??"");
    prices();
  }
  function render(){
    list=weeks(data,el("city").value,el("slot").value,Number(el("low").value),el("rain").checked);
    buttons.forEach((b,i)=>b.querySelector(".season-data").innerHTML=displayWeek(list[i]));
    select(month);
  }
  buttons.forEach(b=>b.onclick=()=>select(Number(b.dataset.month)));
  for(const f of inputs)f.oninput=()=>{
    quotes.set(key(month),inputs.map(i=>i.value));
    prices();
  };
  root.onchange=e=>{if(!inputs.includes(e.target))render()};
  el("search").onclick=()=>{
    el("return")?.remove();
    const card=document.getElementById("viikko-"+el("city").value);
    const back=document.createElement("a");
    back.id="season-return";
    back.href="#kevat";
    back.textContent=list.find(w=>w.month===month).dates+" · Palaa syöttämään hinnat ↑";
    card.querySelector("h3").after(back);
  };
  el("budget").onclick=()=>{
    const [flight,stay]=values(month);
    const q={city:el("city").value,days:7,adults:Number(el("adults").value),children:Number(el("children").value),
      time:Date.now(),spring:{month,slot:el("slot").value,flight,stay}};
    try{sessionStorage.setItem("eo:weather",JSON.stringify(q))}catch{}
  };
  function preset(){
    const match=location.hash.match(/^#kevat-([3-6])$/);
    if(match){
      select(Number(match[1]));
      root.scrollIntoView();
    }
  }
  render();
  window.addEventListener("hashchange",preset);
  el("static").hidden=true;
  el("tool").hidden=false;
  preset();
}
