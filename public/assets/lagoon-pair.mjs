import {amount} from "./holiday-comparison.mjs";
import {makePair,sendPair} from "./pair-transfer.mjs";
import {euros} from "./journey.mjs";
const names=["Torrevieja","Los Alcázares"];
const duration=n=>n<60?n+" min":Math.floor(n/60)+" h"+(n%60?" "+n%60+" min":"");
export function compare(costs,minutes,days,visits){
  const totals=costs.map(c=>c.stay+c.transfer);
  const times=minutes.map(n=>n*2*days*visits);
  const near=Number(times[1]<times[0]);
  const saved=Math.abs(times[0]-times[1]);
  const extra=totals[near]-totals[1-near];
  const rate=saved&&extra>0?Math.round(extra*60/saved):null;
  return {totals,times,near,saved,extra,rate};
}
function mount(tool){
  const el=id=>document.getElementById("shore-"+id);
  const send=document.getElementById("pair-transfer");
  const out=el("result");
  function update(){
    let error="";
    function get(id,price=false){
      const f=el(id),s=f.value.trim();
      const n=price?amount(s):/^\d{1,3}$/.test(s)?Number(s):null;
      const invalid=n===null||(!price&&(n<Number(f.min)||n>Number(f.max||180)));
      f.setAttribute("aria-invalid",String(invalid));
      if(invalid&&!error)error=price?"Anna hinta väliltä 0–99 999,99 € enintään kahden desimaalin tarkkuudella.":"Anna kokonaisluku väliltä "+(f.min||0)+"–"+(f.max||180)+".";
      return n;
    }
    const [nights,days,visits,adults,children]=[0,1,2,3,4].map(i=>get("n"+i));
    const costs=[0,1].map(i=>({stay:get("0-"+i,true),transfer:get("1-"+i,true)}));
    const walk=[0,1].map(i=>get("2-"+i));
    if(!error&&days>nights+1){
      error="Rantapäiviä voi olla enintään "+(nights+1)+". Tarkista myös öiden määrä.";
      el("n1").setAttribute("aria-invalid","true");
    }
    send.disabled=!!error;
    out.replaceChildren();
    if(error){out.textContent=error;return}
    const {totals,times,near,saved,extra,rate}=compare(costs,walk,days,visits);
    function line(tag,txt){const node=document.createElement(tag);node.textContent=txt;out.append(node)}
    line("strong",totals[0]===totals[1]?"Sama hinta":names[Number(totals[1]<totals[0])]+" on "+euros(Math.abs(extra))+" halvempi");
    names.forEach((name,i)=>line("span",name+" · "+euros(totals[i])+" · kävelyä "+duration(times[i])));
    line("span",saved?(near?"Los Alcázaresissa":"Torreviejassa")+" säästät "+duration(saved)+" kävelyä."+(rate!==null?" Lisähinta säästettyä tuntia kohti on "+euros(rate)+".":""):"Rantamatkoihin kuluu yhtä paljon aikaa.");
    return makePair(true,costs,nights,adults,children,["torrevieja","los-alcazares"]);
  }
  tool.oninput=update;
  tool.onsubmit=e=>e.preventDefault();
  tool.onreset=()=>setTimeout(update,0);
  send.onclick=()=>{
    const q=update();
    if(!q)return;
    if(sendPair(q))location.assign("/budjetti/?kohde=torrevieja&verrokki=los-alcazares&esimerkki=pari#lomavertailu");
    else el("note").textContent="Selain esti siirron. Salli välilehden tallennustila ja yritä uudelleen.";
  };
  tool.hidden=false;
  window.addEventListener("pageshow",update);
  update();
}
if(typeof document!=="undefined")mount(document.querySelector(".shore-tool"));
