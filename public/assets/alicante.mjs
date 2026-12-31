// The same links also work as anchors when scripting is disabled.
const atlas = document.querySelector(".alc-atlas");
const links = [...atlas.querySelectorAll("nav a")];
const areas = [...atlas.querySelectorAll("article")];
const byHash = hash => links.findIndex(link => link.hash === hash);
function select(index, focus = false) {
  areas.forEach((area, i) => {
    area.hidden = index !== i;
    if (i===index) links[i].setAttribute("aria-current","true");
    else links[i].removeAttribute("aria-current");
  });
  const hint=document.getElementById("alc-hint");
  if(hint)hint.textContent=[
    "Etsi kartalta Luceros, Puerta del Mar tai Avenida de Niza.",
    "Keskusta · Etsi Lucerosin aukio ratikkaretkiä varten tai raatihuone, jos haluat vanhaankaupunkiin.",
    "Postiguet · Etsi Puerta del Mar ja tarkista kävelyreitti hotellin ovelta rantaan.",
    "Playa de San Juan · Etsi Avenida de Niza ja tarkista matka lähimmälle ratikkapysäkille."
  ][index];
  if (focus) links[index].focus({preventScroll:true});
}
function fromLocation() {
  const index = byHash(location.hash);
  if (index >= 0) {
    select(Math.max(0,index));
    atlas.scrollIntoView({block:"start",behavior:"instant"});
  }
}
select(Math.max(0, byHash(location.hash)));
atlas.addEventListener("click", event => {
  const link=event.target.closest("a");
  if (!link || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const index=byHash(link.hash);
  if (index < 0) return;
  event.preventDefault();
  select(index,true);
  history.replaceState(history.state,"",link.hash);
  if (atlas.getBoundingClientRect().top < 0) atlas.scrollIntoView({block:"start",behavior:"instant"});
});
window.addEventListener("hashchange",fromLocation);
if (byHash(location.hash)>0) fromLocation();

import {amount} from "./holiday-comparison.mjs";
import {euros} from "./journey.mjs";
const get=id=>document.getElementById("alc-"+id);
const bill=document.getElementById("aluehinta");
// Keep the entered prices available while checking both booking sites.
for(const a of document.querySelectorAll("#aluehaut a[rel~=sponsored]")){
  a.target="_blank";
  a.relList.add("noopener");
  a.querySelector("u").append(" ↗");
  a.setAttribute("aria-label",a.textContent.replace("↗","")+", avautuu uuteen välilehteen");
}
const inputs=[...get("quote").querySelectorAll("fieldset input")];
let example=false;
function calculate(){
  const raw=get("nights").value.trim();
  const nights=Number(raw);
  const ok=/^[0-9]{1,3}$/.test(raw)&&nights>=1&&nights<=365;
  get("nights").setAttribute("aria-invalid",String(!ok));
  const values=inputs.map((input,i)=>{
    const value=input.value.trim();
    const price=value?amount(value):i%3===0?undefined:0;
    input.setAttribute("aria-invalid",String(price===null));
    return price;
  });
  const result=get("answer");
  if(!ok||values.includes(null)||values.includes(undefined)){
    result.textContent=!ok?"Anna öiden määrä väliltä 1–365.":values.includes(null)?"Tarkista hinnat. Anna 0–99 999,99 € ilman valuuttamerkkiä.":"Anna molempien majoitusten yöhinnat.";
    return;
  }
  const [a,feesA,rideA,b,feesB,rideB]=values;
  const totals=[a*nights+feesA+rideA,b*nights+feesB+rideB];
  const diff=Math.abs(totals[1]-totals[0]);
  const names=["A","B"].map(key=>key+" · "+get(key+"-area").selectedOptions[0].text);
  const winner=Number(totals[1]<totals[0]);
  result.replaceChildren();
  function line(tag,copy){
    const e=document.createElement(tag);
    e.textContent=copy;
    result.append(e);
  }
  if(example)line("small","Mukana on esimerkkihintoja.");
  names.forEach((name,i)=>line("span",name+" "+euros(totals[i])));
  line("strong",diff?names[winner]+" on "+euros(diff)+" halvempi.":"Molemmat maksavat yhtä paljon.");
  const extras=feesA+rideA-feesB-rideB;
  if(extras){
    const limit=Math.floor(Math.abs(extras)/nights);
    line("span",names[Number(extras>0)]+" säästää lisämaksuissa ja kyydeissä "+euros(Math.abs(extras))+". Huone saa maksaa enintään "+euros(limit)+" enemmän yöltä, jotta kokonaiskulut eivät ylitä toista tarjousta.");
  }
  if(diff&&nights>1)line("span","Ero yöltä on "+(diff/nights<0.5?"alle sentin":euros(Math.round(diff/nights)))+".");
  if((a-b)*(totals[0]-totals[1])<0)line("span","Lisämaksut ja kyydit kääntävät hintajärjestyksen.");
}
get("quote").addEventListener("input",calculate);
get("quote").addEventListener("change",calculate);
for(const key of ["example","reset"])get(key).onclick=()=>{
  if(inputs.some(f=>f.value.trim())&&!confirm("Korvataanko vertailuun kirjoittamasi hinnat?"))return;
  example=key==="example";
  get("nights").value="5";
  get("A-area").value="1";
  get("B-area").value="2";
  inputs.forEach((f,i)=>f.value=example?[90,0,60,102,0,20][i]:"");
  calculate();
};
get("quote").hidden=false;
calculate();
window.addEventListener("pageshow",calculate);
function openBill(){
  if(location.hash==="#aluehinta"){
    bill.open=true;
    bill.scrollIntoView({block:"start",behavior:"instant"});
  }
}
document.querySelectorAll('a[href="#aluehinta"]:not(#alc-duration)').forEach(a=>a.addEventListener("click",()=>bill.open=true));
window.addEventListener("hashchange",openBill);
openBill();

const plans=get("length");
const duration=get("duration");
const advice={
  3:"Valitse Postiguet, jos haluat ehtiä uimaan myös lähtöaamuna. Puerta del Marin tuntumasta pääset kävellen vanhaankaupunkiin ja C6-bussilla kentälle.",
  5:"Keskustasta pääset sekä San Juaniin että Villajoyosaan ilman vaihtoa. Jos yövyt San Juanissa, tarkista myös yhteys L1-linjalle ennen retkeä.",
  7:get("base").textContent
};
let lengthDays=7;
function showDays(n){
  lengthDays=n;
  for(const b of plans.children)b.setAttribute("aria-pressed",String(Number(b.dataset.length)===n));
  const rows=document.querySelectorAll(".alc-week li");
  rows.forEach((row,i)=>row.hidden=i>=n-1&&i<rows.length-1);
  get("base").textContent=advice[n];
  duration.textContent="Vertaa majoituksia · "+(n-1)+" yötä";
}
for(const button of plans.children)button.onclick=()=>showDays(Number(button.dataset.length));
plans.hidden=false;
showDays(7);
duration.addEventListener("click",event=>{
  const nights=get("nights");
  if(nights.value!==String(lengthDays-1)){
    if((inputs.some(f=>f.value.trim())||nights.value!=="5")&&!confirm("Vaihda vertailuun "+(lengthDays-1)+" yötä? Hinnat säilyvät. Tarkista kyydit ja lisämaksut uudelle kestolle.")){event.preventDefault();return;}
    nights.value=String(lengthDays-1);
    calculate();
  }
  bill.open=true;
});
