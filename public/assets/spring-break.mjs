import {towns,score,stamp,period} from "./week-math.mjs";
import {lastStart,guides,guideUrl} from "./month-weeks.mjs";
import {trips} from "./trip-data.mjs";
import {amount} from "./holiday-comparison.mjs";
import {euros} from "./journey.mjs";

const months=[1,2,3,4,5,6];
const slots=["1","15","last"];
const ski=[[2,"last"],[3,"1"],[3,"8"]];
const directions={
  malaga:'Málagan luvut ovat lentoasemalta. Fuengirolan rannalla voi tuulla enemmän. <a href="/artikkelit/malagan-lentokentalta-fuengirolaan/">Katso C1-junan pysäkit</a>.',
  alicante:'Jos haluat kävellä sekä rannalle että vanhaankaupunkiin, <a href="/artikkelit/alicante-ilman-autoa/">katso Postiguetin lähikorttelit</a>.',
  murcia:'Murcia on sisämaassa. <a href="/kohteet/murcia/">Katso kävelyreitti katedraalilta Plaza de las Floresille</a>.',
  valencia:'Jos aiot viettää päivän rannalla ja toisen keskustassa, <a href="/kohteet/valencia/">vertaa Valencian majoitusalueita</a>.'
};
const decimal=n=>n.toFixed(1).replace(".",",");
export function weeks(data,id,slot,low,rain,mode="all"){
  const city=trips.find(t=>t.id===id);
  const dates=mode==="ski"?ski:mode==="all"?months.map(m=>[m,slot]):slots.map(s=>[Number(mode),s]);
  return dates.map(([month,slot],i)=>{
    const start=stamp(month,slot==="last"?lastStart(month):Number(slot));
    const prefs={length:7,need:4,low,high:60,rain};
    const stats=score(data[id],start,prefs);
    const sea=id==="murcia"?null:city.year[month-1][2];
    const label=mode==="ski"?"Viikko "+(8+i):mode==="all"?guides[month][0]:["Alkukuu","Kuun puoliväli","Loppukuu"][i];
    return {month,slot,label,dates:period(start,7),sea,...stats};
  });
}
export function displayWeek(w){
  return `<strong>${w.label}</strong><span>${w.dates}</span>
    <b>${w.ratio===null?"–":w.hits+"/"+w.count+" vuotta"}</b>
    <i aria-hidden="true" style="--part:${Math.round(100*(w.ratio??0))}%"></i>
    <span>${w.ratio===null?"Liian vähän havaintoja":decimal(w.average)+" pv / viikko"}</span>
    <span>${w.sea===null?"Sisämaassa":"Meri "+decimal(w.sea)+" °C"}</span>`;
}
export function mountSpring(data){
  const root=document.getElementById("kevat");
  const el=id=>document.getElementById("season-"+id);
  const quotes=new Map();
  let selected=0,list;
  const key=w=>[el("city").value,w.month,w.slot,el("adults").value,el("children").value].join("|");
  const values=w=>(quotes.get(key(w))||["",""]).map(x=>x.trim()?amount(x):null);
  const inputs=[el("flight"),el("stay")];
  const buttons=[...root.querySelectorAll("button[data-month]")];
  function prices(){
    const costs=values(list[selected]);
    let invalid=false;
    inputs.forEach((f,i)=>{
      const bad=!!f.value.trim()&&costs[i]===null;
      f.setAttribute("aria-invalid",String(bad));
      invalid||=bad;
    });
    const priced=[];
    list.forEach((w,i)=>{
      const pair=values(w);
      const sum=pair.includes(null)?null:pair[0]+pair[1];
      buttons[i].querySelector(".season-sum").textContent=sum===null?"":euros(sum);
      if(sum!==null)priced.push({w,sum});
    });
    root.dataset.compared=priced.length>=2?"yes":"no";
    const current=priced.find(x=>x.w===list[selected]);
    const cheapest=priced.sort((a,b)=>a.sum-b.sum)[0];
    let note="Lisää lentojen ja majoituksen hinnat, niin näet yhteissumman.";
    if(current){
      note="Lennot ja majoitus "+euros(current.sum)+". ";
      if(priced.length===1)note+="Valitse toinen viikko ja lisää sen hinnat.";
      else if(current.sum===cheapest.sum)note+="Edullisin syöttämistäsi vaihtoehdoista.";
      else {
        note+=euros(current.sum-cheapest.sum)+" enemmän kuin "+cheapest.w.dates;
        const diff=Math.round(current.w.average*10)-Math.round(cheapest.w.average*10);
        if(current.w.ratio!==null&&cheapest.w.ratio!==null)note+=" Säätoiveesi täyttäviä päiviä oli keskimäärin "+(diff===0?"yhtä paljon.":decimal(Math.abs(diff)/10)+(diff>0?" enemmän.":" vähemmän."));
      }
    }
    el("total").textContent=invalid?"Tarkista hinta. Anna 0–99 999,99 € ja enintään kaksi desimaalia.":note;
    el("budget").hidden=invalid;
  }
  function select(index){
    selected=index;
    const id=el("city").value,w=list[index];
    buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
    el("title").textContent=towns[id]+" · "+w.dates;
    if(el("mode").value==="ski"){
      const a=el("ski").querySelector("a");
      a.href="/artikkelit/hiihtoloma-espanjassa/#loma-"+(8+index);
      a.textContent="Viikko "+(8+index)+" · koulujen lomapäivät ja Fuengirolan allasvinkit";
    }
    el("guide").href=guideUrl(w.month);
    el("guide").textContent=guides[w.month][0]+" Espanjassa";
    el("return")?.remove();
    el("search").href="#viikko-"+id;
    el("search").textContent=id==="murcia"?"Katso majoitus ↓":"Katso lennot ja majoitus ↓";
    el("budget").href="/budjetti/?kohde="+id+"&esimerkki=saamatka#lomabudjetti";
    const pair=quotes.get(key(w));
    inputs.forEach((f,i)=>f.value=pair?.[i]??"");
    prices();
  }
  function render(index=selected){
    const mode=el("mode").value,id=el("city").value;
    el("slot").parentElement.hidden=mode!=="all";
    el("ski").hidden=mode!=="ski";
    el("advice").innerHTML=directions[id];
    list=weeks(data,id,el("slot").value,Number(el("low").value),el("rain").checked,mode);
    buttons.forEach((b,i)=>{
      b.hidden=!list[i];
      if(!b.hidden){
        b.dataset.month=list[i].month;
        b.querySelector(".season-data").innerHTML=displayWeek(list[i]);
      }else delete b.dataset.month;
    });
    select(Math.min(index,list.length-1));
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  for(const f of inputs)f.oninput=()=>{
    quotes.set(key(list[selected]),inputs.map(i=>i.value));
    prices();
  };
  root.onchange=e=>{
    if(inputs.includes(e.target))return;
    if(e.target!==el("mode"))return render();
    const w=list[selected],mode=el("mode").value;
    if(mode==="all"){
      el("slot").value=slots.includes(w.slot)?w.slot:"1";
      render(w.month-1);
    }else if(mode==="ski")render(0);
    else render(Math.max(0,slots.indexOf(w.slot)));
  };
  el("search").onclick=()=>{
    el("return")?.remove();
    const card=document.getElementById("viikko-"+el("city").value);
    if(card.hidden)document.getElementById("wk-more").click();
    const back=document.createElement("a");
    back.id="season-return";
    back.href="#season-price";
    const adults=Number(el("adults").value),kids=Number(el("children").value);
    back.textContent=list[selected].dates+" · 6 yötä · "+adults+(adults===1?" aikuinen":" aikuista")+
      (kids?" ja "+kids+(kids===1?" lapsi":" lasta"):"")+". Palaa syöttämään hinnat ↑";
    card.querySelector("h3").after(back);
  };
  window.addEventListener("hashchange",()=>{
    if(location.hash!=="#viikko-"+el("city").value)el("return")?.remove();
  });
  el("budget").onclick=()=>{
    const {month,slot}=list[selected];
    const [flight,stay]=values(list[selected]);
    const q={city:el("city").value,days:7,adults:Number(el("adults").value),children:Number(el("children").value),
      time:Date.now(),spring:{month,slot,flight,stay}};
    try{sessionStorage.setItem("eo:weather",JSON.stringify(q))}catch{}
  };
  function preset(){
    const match=location.hash.match(/^#kevat-([1-6])$/);
    const week=location.hash.match(/^#viikot-([1-6])-(alicante|malaga|murcia|valencia)-([012])$/);
    const skiWeek=location.hash.match(/^#hiihtoviikko-(8|9|10)(-alicante)?$/);
    if(!match&&!week&&!skiWeek)return;
    const m=Number((match||week)?.[1]);
    el("mode").value=week?week[1]:skiWeek?"ski":"all";
    if(week||skiWeek){
      el("city").value=week?week[2]:skiWeek[2]?"alicante":"malaga";
      el("rain").checked=false;
      el("low").value=week?guides[m][2]:18;
    }
    render(week?Number(week[3]):skiWeek?Number(skiWeek[1])-8:m-1);
    root.scrollIntoView();
  }
  render(4);
  window.addEventListener("hashchange",preset);
  el("static").hidden=true;
  el("tool").hidden=false;
  preset();
}
