import { trips } from "./trip-data.mjs";
import { cents } from "./airport-routes.mjs";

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
function choose() {
  const selected=new Set([...choice.querySelectorAll(":checked")].map(el=>el.value));
  const [f,t]=towns.map(d=>d.year[Number(month.value)-1]);
  const votes=[0,0], reasons=[];
  const add=(side,text)=>{
    if(side!==null) votes[side]++;
    reasons.push(text);
  };
  if(selected.has("walk")||selected.has("trips")) add(0,"Fuengirolasta pääset C1-junalla Málagaan ja Benalmádenaan. Torreviejassa kävely riittää Playa del Curan lähellä, mutta La Matan retkeä varten kannattaa katsoa bussin paluuvuoro.");
  if(selected.has("airport")) add(null,"Los Bolichesissa juna vie suoraan Málagan kentälle. Torreviejan linja-autoasemalta pääset bussilla Alicanten kentälle. Tarkista alta, kumpi vuoro sopii lentoaikaasi.");
  if(selected.has("rent")) add(1,"Torreviejan vuokrapyynnöt ovat neliötä kohti alemmat. Vertaa omia tarjouksiasi alla olevalla laskurilla.");
  if(selected.has("kids")) add(null,"Fuengirolassa voit kävellä keskustasta Bioparciin. Torreviejassa Playa del Curan lähellä pääset rannalta helposti takaisin päiväunille.");
  if(selected.has("local")) add(null,"Los Bolichesissa toimii suomalainen seurakunta ja Torreviejassa Suomi-Seura. Löydät molempien yhteystiedot kohdasta Arki perillä.");
  for(const [key,i,label] of [["mild",0,"Päivän ylin lämpötila"],["sea",2,"Meriveden lämpötila"]]) {
    if(!selected.has(key)) continue;
    const side=Math.abs(Math.round(f[i]*10)-Math.round(t[i]*10))<10?null:Number(t[i]>f[i]);
    add(side,label+" keskimäärin · Fuengirola "+temp(f[i])+", Torrevieja "+temp(t[i])+". "+
      (side===null?"Ero jää alle asteen.":cities[side]+" on lämpimämpi."));
  }
  const title=!selected.size?"Valitse toiveet, niin näet, kumpi kohde sopii sinulle.":votes[0]===votes[1]?"Molemmat sopivat eri syistä":cities[Number(votes[1]>votes[0])]+" sopii toiveisiisi paremmin";
  show(choice,title,reasons);
  choice.querySelector("button").disabled=!selected.size;
}
const fields=[...bill.querySelectorAll("input")];
function sum() {
  const totals=[0,0];
  let invalid=false, count=0, mismatch=false;
  fields.forEach((field,i)=>{
    const raw=field.value.trim();
    const value=cents(raw);
    const bad=!!raw && value===null;
    field.setAttribute("aria-invalid",String(bad));
    invalid ||= bad;
    if(raw) count++;
    if(i%2 && !!raw!==!!fields[i-1].value.trim()) mismatch=true;
    totals[i%2]+=value??0;
  });
  const diff=Math.abs(totals[0]-totals[1]);
  const lines=cities.map((city,i)=>city+" · "+money(totals[i]));
  if(invalid) return show(bill,"Tarkista korostettu hinta. Anna 0–99 999,99 ilman valuuttamerkkiä.",[]);
  if(!count) return show(bill,"Lisää hinnat, niin näet erotuksen.",[]);
  if(mismatch) return show(bill,"Täytä sama kulurivi kummallekin kohteelle.",lines);
  const title=diff?cities[Number(totals[1]<totals[0])]+" on "+money(diff)+" edullisempi.":"Hinnat ovat samat.";
  show(bill,(count<fields.length?"Täytetyt rivit · ":"")+title,lines);
}
choice.addEventListener("change",choose);
month.addEventListener("change",choose);
document.addEventListener("travel:restore",()=>queueMicrotask(choose));
choice.querySelector("button").onclick=()=>{
  choice.querySelectorAll("input").forEach(el=>el.checked=false);
  choose();
  choice.querySelector("input").focus();
};
bill.addEventListener("input",sum);
bill.querySelector("button").onclick=()=>{
  fields.forEach(el=>el.value="");
  sum();
  fields[0].focus();
};
choose();
sum();
choice.hidden=bill.hidden=false;
