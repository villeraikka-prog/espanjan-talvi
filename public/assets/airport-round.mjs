import {cents} from "./airport-routes.mjs";
import {euros} from "./journey.mjs";

const plus=(a,b)=>a==null||b==null?null:a+b;
export function combinations(out,back,car,gap,returnGap){
  const pairs=[[0,0],[0,1],[1,0],[1,1]];
  const rows=pairs.map(([a,b],i)=>({
    i,total:plus(out[a],back[b]),
    blocked:(!a&&gap!=null&&gap<=0)||(!b&&returnGap!=null&&returnGap<=0)
  }));
  if(car!=null)rows.push({i:4,total:car,blocked:false});
  return rows;
}
const el=id=>document.getElementById("rt-"+id);
let previous;
export function renderRound({rail,area,people,price,direct,kind,tickets},gap,back){
  const root=el("box");
  if(!root)return;
  const context=area+" · "+people+" hlö";
  if(previous&&previous!==context){
    delete el("pick").dataset.manual;
    for(const id of ["tickets","first","direct","car"])el(id).value="";
    el("same").checked=true;
  }
  if(el("kids").options.length!==Number(people)){
    el("kids").replaceChildren(...Array.from({length:Number(people)},(_,i)=>new Option(i,i)));
    el("kids").parentElement.hidden=Number(people)===1;
  }
  if(!rail && el("extra")){
    const buttons=[...el("local-prices").querySelectorAll("button")];
    const field=el("first"),extra=el("extra");
    if(previous!==context){
      delete field.dataset.local;
      extra.checked=false;
    }
    const localPrice=b=>Number(b.dataset.local)*(extra.checked?110:100);
    const apply=b=>{
      field.dataset.local=b.dataset.local;
      field.value=(localPrice(b)/100).toFixed(2).replace(".",",");
      field.dispatchEvent(new Event("input",{bubbles:true}));
    };
    field.oninput=e=>{if(e.isTrusted)delete field.dataset.local;};
    extra.onchange=()=>{
      const active=buttons.find(b=>b.dataset.local===field.dataset.local);
      if(active)apply(active);
    };
    for(const b of buttons){
      b.textContent=b.dataset.label+" · "+euros(localPrice(b));
      b.onclick=()=>apply(b);
    }
  }
  previous=context;
  root.hidden=false;
  const mode=rail?"Juna":"Bussi";
  const names=[mode+" molempiin suuntiin",mode+" + suora kyyti","Suora kyyti + "+mode.toLowerCase(),"Kaksi suoraa kyytiä","Vuokra-auto"];
  const fmt=n=>n==null?"–":euros(n);
  el("area").textContent=context;
  el("out").textContent=mode+" ja jatkomatka "+fmt(price)+". "+(kind||"Suora kyyti")+" "+fmt(direct)+".";
  const luggage=[["bags","Isoja laukkuja"],["seats","Lastenistuimia"]].map(([key,title])=>{
    const n=Number(document.querySelector("[data-"+key+"]").value);
    return n?title+" "+n:"";
  });
  if(document.querySelector("[data-pram]").checked)luggage.push("Rattaat mukana");
  el("gear").textContent=luggage.filter(Boolean).join(" · ");
  el("gear").hidden=!el("gear").textContent;
  const same=el("same").checked;
  el("copy").textContent="Paluuliput maksavat saman kuin menoliput ("+fmt(tickets)+")";
  el("other").hidden=same;
  function read(key){
    const field=el(key);
    const n=cents(field.value);
    const invalid=!!field.value.trim()&&(n===null||(!n&&key!=="first"));
    field.setAttribute("aria-invalid",String(invalid));
    return invalid?null:n;
  }
  const ticket=same?tickets:read("tickets");
  const onward=read("first"),ride=read("direct"),car=read("car");
  const returnGap=back?.checkDay?null:back?.gap;
  const note=n=>n==null?"tarkista ajat":n<=0?"aikaa ei jää":n<15?"vain "+n+" min varaa":n+" min varaa";
  el("time").textContent="Menovuoro · "+note(gap)+". Paluuvuoro · "+(back?.checkDay?"tarkista saapumispäivä":note(returnGap))+".";
  const rows=combinations([price,direct],[plus(ticket,onward),ride],car,gap,returnGap);
  const choices=rows.filter(r=>!r.blocked&&r.total!=null).sort((a,b)=>a.total-b.total);
  const best=choices[0];
  const tight=[gap,returnGap].some(n=>n>0&&n<15);
  const incomplete=gap==null||returnGap==null;
  const invalid=["first","direct","car",...(same?[]:["tickets"])].some(k=>el(k).getAttribute("aria-invalid")==="true");
  el("head").textContent=best?"Edullisin laskettu hinta "+fmt(best.total):"Meno ja paluu";
  const notes=[];
  if(invalid)notes.push("Korjaa merkitty hinta. Käytä enintään kahta desimaalia. Vain matka asemalle voi maksaa 0 €.");
  if(best)notes.push(names[best.i]+" · "+fmt(Math.round(best.total/Number(people)))+" / hlö.");
  if(rows.some(r=>r.blocked))notes.push("Valittu vuoro ei jätä aikaa vaihtoon. Se on jätetty hintavertailun ulkopuolelle.");
  if(tight)notes.push("Alle 15 minuutin vara on tiukka. Tarkista myös kävelyaika.");
  if(incomplete)notes.push("Aikataulu on vielä tarkistamatta.");
  if(!best&&!invalid)notes.push("Täydennä puuttuvat hinnat tai tarkista vuorot.");
  el("info").textContent=notes.join(" ");
  el("list").replaceChildren(...rows.map(r=>{
    const line=document.createElement("div");
    const amount=document.createElement("strong");
    amount.textContent=r.blocked?"Ei ehdi":fmt(r.total);
    line.append(names[r.i],amount);
    return line;
  }));
  const pick=el("pick"),was=pick.value;
  const transferable=choices.filter(r=>r.total<=9999999);
  pick.replaceChildren(...transferable.map(r=>new Option(names[r.i]+" · "+fmt(r.total),r.i)));
  if(pick.dataset.manual&&transferable.some(r=>String(r.i)===was))pick.value=was;
  else delete pick.dataset.manual;
  pick.onchange=()=>pick.dataset.manual="yes";
  el("send").hidden=!best||invalid;
  if(invalid)el("head").textContent="Tarkista hinnat";
  if(best&&best.total>9999999){
    el("send").hidden=true;
    el("info").textContent+=" Summa ylittää budjettilaskurin enimmäishinnan.";
  }
  el("budget").onclick=()=>{
    const selected=choices.find(r=>r.i===Number(pick.value));
    if(!selected)return;
    try{sessionStorage.setItem("eo:airport",JSON.stringify({
      city:rail?"fuengirola":"torrevieja",people:Number(people),children:Number(el("kids").value),car:selected.i===4,total:selected.total,time:Date.now()
    }))}catch{}
  };
}
