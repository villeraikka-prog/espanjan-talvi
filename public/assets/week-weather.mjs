import {autumnSlots,guides,guideUrl,lastStart} from "./month-weeks.mjs";
import {towns,stamp,score,findDates,period} from "./week-math.mjs";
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
  document.getElementById("viikot").hidden=!!error;
  $("dates").hidden=!!error;
  $("dates").textContent="Vertailun ajankohta "+period(time,length)+" · "+length+" päivää. Tarkista erikseen yöpymisten määrä.";
  if(error){
    $("status").textContent="";
    return;
  }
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
async function boot(){
  const response=await fetch("/assets/week-observations.json");
  if(!response.ok)throw Error();
  const data=await response.json();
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
}
boot().catch(()=>{$("loading").textContent="Havaintoja ei saatu ladattua. Kokeile päivittää sivu tai katso esimerkit alta."});
