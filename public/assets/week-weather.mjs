import {mountSpring} from "./spring-break.mjs";
import {plan} from "./week-plan.mjs";
import {autumnSlots,guides,guideUrl,lastStart} from "./month-weeks.mjs";
import {amount} from "./holiday-comparison.mjs";
import {euros} from "./journey.mjs";
import {paired,towns,stamp,score,findDates,period} from "./week-math.mjs";
const $=id=>document.getElementById("wk-"+id);
const value=id=>Number($(id).value);
const percent=s=>s.ratio===null?"–":Math.round(s.ratio*100)+" %";
const decimal=n=>n.toFixed(1).replace(".",",");
const checks=[...$("cities").querySelectorAll("input")];
function options(id,n,current){
  $(id).replaceChildren(...Array.from({length:n},(_,i)=>new Option(i+1,i+1)));
  $(id).value=Math.min(n,current);
}
function days(){
  options("day",new Date(Date.UTC(2027,value("month"),0)).getUTCDate(),value("day")||1);
}
function render(data){
  const length=value("length"), need=value("need"), low=value("low"), high=value("high");
  const rain=$("rain").checked, time=stamp(value("month"),value("day"));
  const prefs={length,need,low,high,rain};
  const ids=checks.filter(c=>c.checked).map(c=>c.value);
  const error=!ids.length?"Valitse vähintään yksi kohde.":high<low?"Yläraja ei voi olla alarajaa pienempi.":"";
  $("error").textContent=error;
  $("results").hidden=!!error;
  document.getElementById("matkasuunnittelija").hidden=!!error;
  if(!error)plan(data,ids,time,prefs);
  document.getElementById("viikot").hidden=!!error;
  $("dates").hidden=!!error;

  $("compare").hidden=!!error;
  if(error){
    $("dates").textContent="";
    chosen.clear();
    showCards(true);
    for(const card of cards)card.querySelector(".week-offer-context")?.remove();
  }
  if(error){
    $("status").textContent="";
    return;
  }
  compare(data,time,prefs,ids);
  const rows=ids.map(id=>({id,...score(data[id],time,prefs)})).sort((a,b)=>(b.ratio??-1)-(a.ratio??-1));
  $("title").textContent=period(time,length)+" · "+(high===60?"vähintään "+low:low+"–"+high)+" °C";
  const m=value("month");
  $("guide").hidden=!guides[m];
  $("guide").innerHTML=guides[m]?`<a href="${guideUrl(m)}">${guides[m][0]} · sää, merivesi ja matkavinkit</a>`:"";
  $("goal").textContent="Kuinka monena vuonna "+length+" päivän jaksoon osui vähintään "+need+(need===1?" sopiva päivä":" sopivaa päivää")+(rain?" ja sadetta kertyi näinä päivinä alle millimetri päivässä":"")+"?";
  $("bars").innerHTML=rows.map(s=>`<li><div><a href="#viikko-${s.id}">${towns[s.id]}</a><strong>${percent(s)}</strong></div>
    <div class="wk-track" aria-hidden="true"><i style="width:${100*(s.ratio??0)}%"></i></div>
    <span>${s.ratio===null?"Alle 15 täyttä havaintovuotta":s.hits+"/"+s.count+" vuotta · keskimäärin "+decimal(s.average)+" sopivaa päivää"}</span></li>`).join("");
  if(!ids.includes($("place").value))$("place").value=rows[0].id;
  for(const option of $("place").options)option.disabled=!ids.includes(option.value);
  const id=$("place").value;
  const picks=findDates(data[id],time,value("range"),prefs);
  $("best").innerHTML=picks.map(s=>`<button type="button" data-time="${s.time}"><span>${period(s.time,length)}</span><strong>${percent(s)}</strong><small>${s.hits}/${s.count} vuotta</small></button>`).join("")||"Liian vähän havaintoja.";
  $("status").textContent=$("title").textContent+". "+rows.map(s=>towns[s.id]+" "+percent(s)).join(", ")+".";
}
let shift=7, demo=false, current;
// Prices are local to the selected city and dates, even for two trips to the same city.
const quotedFor=new Map();
const tripKey=t=>[t.id,t.time,value("length")].join("/");
const review=document.createElement("button");
review.type="button";
review.id="wk-review";
review.textContent="Hinnat sopivat uusiin valintoihin";
review.hidden=true;
$("verdict").after(review);
review.onclick=()=>{
  for(const t of current.trips){
    for(let i=0;i<4;i++){
      const field=$(t.key+"-"+i);
      if(field.value.trim())quotedFor.set(field,tripKey(t));
    }
  }
  prices();
  $("verdict").tabIndex=-1;
  $("verdict").focus();
};
function second(time){
  const date=new Date(time+shift*86400000);
  $("b-month").value=date.getUTCMonth()+1;
  options("b-day",new Date(Date.UTC(2027,value("b-month"),0)).getUTCDate(),date.getUTCDate());
}
// Keep guide links available without JavaScript and honour direct links from the chart.
const cards=[...$("cards").children];
let chosen=new Set();
function showCards(all){
  $("more").hidden=!chosen.size;
  $("more").setAttribute("aria-expanded",String(all));
  $("more").textContent=all?"Näytä vain vertailun kohteet":"Näytä kaikki kohteet";
  for(const card of cards) card.hidden=!all&&!chosen.has(card.id);
}
$("more").addEventListener("click",()=>showCards($("more").getAttribute("aria-expanded")!=="true"));
window.addEventListener("hashchange",()=>{
  const target=cards.find(card=>"#"+card.id===location.hash);
  if(target?.hidden){
    showCards(true);
    target.scrollIntoView();
  }
});
function compare(data,time,prefs,ids){
  if(shift!==null)second(time);
  for(const key of ["a","b"]){
    const select=$(key+"-city");
    for(const option of select.options)option.disabled=!ids.includes(option.value);
    if(!ids.includes(select.value))select.value=ids[0];
  }
  const trips=["a","b"].map((key,i)=>{
    const id=$(key+"-city").value;
    const start=i?stamp(value("b-month"),value("b-day")):time;
    const link=$(key+"-search");
    link.href="#viikko-"+id;
    link.textContent=towns[id]+" · tarkista hinnat ↓";
    return {key,id,time:start,data:data[id],label:period(start,prefs.length)};
  });
  const next=new Set(trips.map(t=>"viikko-"+t.id));
  if(!chosen.size || chosen.size!==next.size || [...next].some(id=>!chosen.has(id))){
    const direct=!chosen.size && cards.some(c=>"#"+c.id===location.hash&&!next.has(c.id));
    chosen=next;
    showCards(direct);
  }
  const result=paired(trips,prefs);
  $("rule").textContent=prefs.length+" päivää · tavoite vähintään "+prefs.need+(prefs.need===1?" päivä":" päivää")+" · päivän ylin "+(prefs.high===60?"vähintään "+prefs.low:prefs.low+"–"+prefs.high)+" °C"+(prefs.rain?" · sadetta alle 1 mm päivässä":"");
  trips.forEach(({key,label},i)=>{
    const s=result?.[i];
    $(key+"-weather").textContent=label+(s?" · keskimäärin "+decimal(s.days/s.count)+" sopivaa päivää. Tavoite täyttyi "+s.hits+"/"+s.count+" vuonna.":" · alle 15 yhteistä havaintovuotta.");
  });
  $("dates").textContent=trips.map(t=>towns[t.id]+" "+t.label).join(" / ")+" · "+prefs.length+" päivää. Tarkista yöpymisten määrä erikseen.";
  current={trips,result};
  prices();
}
function prices(){
  const {trips,result}=current;
  let invalid=false;
  const outdated=new Set();
  for(const t of trips){
    for(let i=0;i<4;i++){
      const field=$(t.key+"-"+i);
      if(field.value.trim() && quotedFor.has(field) && quotedFor.get(field)!==tripKey(t))outdated.add(t.key);
    }
  }
  const totals=trips.map(({key})=>{
    const costs=[0,1,2,3].map(j=>{
      const f=$(key+"-"+j);
      const n=f.value.trim()?amount(f.value):j<2?undefined:0;
      f.setAttribute("aria-invalid",String(n===null));
      if(n===null)invalid=true;
      return n;
    });
    const sum=costs.every(Number.isInteger)?costs.reduce((x,y)=>x+y):null;
    $(key+"-total").textContent=outdated.has(key)?"Tarkista aiemmat hinnat":sum===null?"Yhteensä –":"Yhteensä "+euros(sum);
    return sum;
  });
  // Show both sets of dates if the traveller compares two weeks in the same city.
  for(const card of cards){
    let context=card.querySelector(".week-offer-context");
    const relevant=trips.filter(t=>card.id==="viikko-"+t.id);
    if(!relevant.length){context?.remove();continue;}
    if(!context){
      context=document.createElement("div");
      context.className="week-offer-context";
      card.querySelector("h3").after(context);
    }
    context.replaceChildren();
    for(const t of relevant){
      const link=document.createElement("a");
      const stay=$(t.key+"-1");
      const price=stay.value.trim()?amount(stay.value):null;
      link.href="#"+stay.id;
      const title=t.key==="a"?"Matka 1":"Matka 2";
      link.textContent=title+" · "+t.label+" · "+(outdated.has(t.key)?"Tarkista majoitushinta":price===null?"Lisää majoituksen hinta":(demo?"Esimerkkimajoitus ":"Majoitus ")+euros(price)+" · Muokkaa")+" ↑";
      context.append(link);
    }
  }
  const out=$("verdict");
  review.hidden=!outdated.size||invalid;
  out.dataset.complete=String(!totals.includes(null)&&!demo&&!outdated.size);
  if(!review.hidden){
    const who=outdated.size===2?"Molemmat matkat":outdated.has("a")?"Ensimmäinen matka":"Toinen matka";
    out.textContent=who+" · Kohde tai matkapäivät muuttuivat. Päivitä aiemmat hinnat tai vahvista, että ne ovat edelleen voimassa.";
    return;
  }
  const note=demo?"Mukana on esimerkkihintoja. ":"";
  if(totals.includes(null)){
    out.textContent=note+(invalid?"Tarkista hinnat. Käytä 0–99 999,99 € ja enintään kahta desimaalia.":"Anna molempien matkojen lento- ja majoitushinnat.");
    return;
  }
  const [a,b]=totals,extra=Math.abs(a-b);
  const name=i=>i?"Toinen matka":"Ensimmäinen matka";
  const better=Number(b<a);
  let answer=extra?name(better)+" on "+euros(extra)+" halvempi. ":"Matkat maksavat yhtä paljon. ";
  if(!result)answer+="Sään vertailuun ei ole tarpeeksi yhteisiä havaintovuosia.";
  else{
    const n=result[0].count,diff=result[1].days-result[0].days;
    const more=Number(diff>0);
    // Subtract the same rounded daily averages displayed on the cards.
    const delta=Math.abs(Number((result[1].days/n).toFixed(1))-Number((result[0].days/n).toFixed(1)));
    if(!diff)answer+="Sopivia päiviä oli keskimäärin yhtä monta.";
    else if(delta===0)answer+="Sopivia päiviä oli keskimäärin lähes yhtä monta.";
    else{
      answer+=name(more)+" tarjosi keskimäärin "+decimal(delta)+" sopivaa päivää enemmän.";
      if(extra&&more!==better&&Math.abs(diff)>=n)answer+=" Lisähinta on noin "+euros(Math.round(extra*n/Math.abs(diff)))+" ylimääräistä säätoiveisiin sopivaa päivää kohti.";
    }
  }
  out.replaceChildren();
  trips.forEach((t,i)=>{
    const line=document.createElement("div");
    line.textContent=towns[t.id]+" "+t.label+" · "+euros(totals[i])+(result?" · "+decimal(result[i].days/result[i].count)+" pv":"");
    out.append(line);
  });
  out.append(note+answer);
}
async function boot(){
  const response=await fetch("/assets/week-observations.json");
  if(!response.ok)throw Error();
  const data=await response.json();
  for(const k of ["same","later"])$(k).onclick=()=>{
    shift=k==="same"?0:7;
    render(data);
  };
  $("compare").addEventListener("change",e=>{
    if(e.target.tagName!=="SELECT")return;
    if(e.target===$("b-month"))options("b-day",new Date(Date.UTC(2027,value("b-month"),0)).getUTCDate(),value("b-day"));
    if(e.target===$("b-month")||e.target===$("b-day"))shift=null;
    render(data);
  });
  $("compare").addEventListener("input",e=>{
    if(e.target.tagName!=="INPUT")return;
    const t=current.trips.find(t=>e.target.id.startsWith("wk-"+t.key+"-"));
    if(t)quotedFor.set(e.target,tripKey(t));
    prices();
  });
  const fields=[...$("compare").querySelectorAll("input")];
  for(const key of ["example","reset"])$(key).onclick=()=>{
    if(fields.some(f=>f.value.trim())&&!confirm("Korvataanko molempien matkojen hinnat?"))return;
    quotedFor.clear();
    demo=key==="example";
    fields.forEach((f,i)=>f.value=demo?[380,490,60,120,460,560,60,120][i]:"");
    prices();
  };
  document.getElementById("plan-cards").addEventListener("click",event=>{
    const button=event.target.closest("[data-pick-trip]");
    if(!button)return;
    if(fields.some(f=>f.value.trim())&&!confirm("Tyhjennetäänkö aiemmat hinnat uutta vertailua varten?"))return;
    fields.forEach(f=>f.value="");
    quotedFor.clear();
    demo=false;
    const date=new Date(Number(button.dataset.date));
    const city=button.dataset.pickTrip;
    const original=stamp(value("month"),value("day"));
    const same=Number(button.dataset.date)===original;
    $("a-city").value=city;
    const delay=Number(document.getElementById("plan-delay").value);
    $("b-city").value=delay?city:checks.find(c=>c.checked&&c.value!==city)?.value||city;
    shift=null;
    const other=new Date(original+(same?delay:0)*86400000);
    $("b-month").value=other.getUTCMonth()+1;
    options("b-day",new Date(Date.UTC(2027,value("b-month"),0)).getUTCDate(),other.getUTCDate());
    $("month").value=date.getUTCMonth()+1;
    days();
    $("day").value=date.getUTCDate();
    render(data);
    $("a-city").focus({preventScroll:true});
    document.getElementById("viikon-hinta").scrollIntoView();
  });
  function preset(){
    const match=location.hash.match(/^#kuu-(\d{1,2})(?:-(alku|loppu|\d{1,2}-\d\d(?:-sade)?))?$/);
    const m=Number(match?.[1]);
    if(!(m>=1&&m<=12))return;
    const slot=autumnSlots[m]?.includes(match[2])?match[2].split("-"):null;
    if(!slot && match[2]?.includes("-"))return;
    $("month").value=m;
    days();
    $("day").value=slot?slot[0]:match[2]==="alku"?1:lastStart(m);
    $("length").value=7;
    options("need",7,4);
    $("low").value=slot?slot[1]:(guides[m]?.[2]??25);
    $("high").value=60;
    $("rain").checked=slot?.[2]==="sade";
    for(const c of checks)c.checked=true;
    render(data);
  }
  days();
  preset();
  window.addEventListener("hashchange",preset);
  for(const id of ["first","last"])$(id).addEventListener("click",()=>{
    $("day").value=id==="first"?1:Math.max(1,lastStart(value("month"))+7-value("length"));
    render(data);
    $("title").focus();
  });
  $("tool").addEventListener("change",e=>{
    if(e.target===$("month"))days();
    if(e.target===$("length"))options("need",value("length"),Math.ceil(value("length")/2));
    render(data);
  });
  $("best").addEventListener("click",e=>{
    const button=e.target.closest("button");
    if(!button)return;
    const date=new Date(Number(button.dataset.time));
    $("month").value=date.getUTCMonth()+1;
    days();
    $("day").value=date.getUTCDate();
    render(data);
    $("title").focus();
  });
  render(data);
  $("tool").hidden=false;
  $("loading").hidden=true;
  mountSpring(data);
  cards.find(card=>"#"+card.id===location.hash)?.scrollIntoView();
  if(location.hash==="#kevat")document.getElementById("kevat").scrollIntoView();
  if(location.hash==="#matkasuunnittelija")document.getElementById("matkasuunnittelija").scrollIntoView();
  if(location.hash==="#viikon-hinta")document.getElementById("viikon-hinta").scrollIntoView();
}
boot().catch(()=>{$("loading").textContent="Havaintoja ei saatu ladattua. Kokeile päivittää sivu tai katso esimerkit alta."});
