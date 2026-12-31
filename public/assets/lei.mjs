import {makePair} from "./pair-transfer.mjs";
import {createPlan} from "./pair-plan.mjs";
const renderPlan=createPlan();
let edited=false;
const pick=document.querySelector("#lei-pick");
const form=document.querySelector("#lei-form");
pick.hidden=form.hidden=false;
pick.addEventListener("change",()=>{
  const answers=[...pick.querySelectorAll("input:checked")];
  const port=answers.filter(el=>el.value==="1").length;
  const why=answers.map(el=>el.value==="1");
  pick.querySelector("[role=status]").textContent=answers.length<3
    ? "Vastattu "+answers.length+"/3. Valitse vielä loput toiveet."
    : port>=2 ? "Almerimar · "+(why[0]?"Satamasta pääset kävellen kahdelle rannalle. ":"Venesatama sopii rauhallisiin iltoihin. ")+(!why[1]?"Bussiretkillä varaudu vaihtoon El Ejidossa.":"Kokeile laskurissa autoa vain retkipäiviksi.")
    : "Almería · "+(!why[1]?"Aseman läheltä pääset helposti bussiretkille. ":"Vanhankaupungin illallisen jälkeen voit kävellä kotiin. ")+(why[0]?"Valitse El Zapillo, jos haluat aamulla rannalle.":"Katso ensin keskustan majoitukset.");
});
const result=form.querySelector("[role=status]");
const euro=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:n%100?2:0});
function update(){
  for(const i of [0,1]){
    const none=form.elements.namedItem("days"+i).valueAsNumber===0;
    for(const key of ["rate","extra"])form.elements.namedItem(key+i).disabled=none;
  }
  if(!form.checkValidity()){
    renderPlan({context:"Tarkista laskurin luvut."});
    result.textContent="Täytä kaikki kentät. Käytä vähintään nollaa ja merkitse vuorokaudet kokonaislukuina.";
    return;
  }
  const value=k=>form.elements.namedItem(k).valueAsNumber;
  const cents=k=>Math.round(value(k)*100);
  const names=["Almería","Almerimar"];
  const total=[],costs=[];
  result.replaceChildren();
  for(let i=0;i<2;i++){
    const days=value("days"+i);
    const auto=days?days*cents("rate"+i)+cents("extra"+i):0;
    const travel=cents("ride"+i)+auto;
    costs.push({stay:cents("stay"+i),car:auto,transfer:cents("ride"+i),other:cents("common")});
    total[i]=cents("common")+cents("stay"+i)+travel;
    const row=document.createElement("p");
    row.textContent=names[i]+" "+euro(total[i])+" · Liikkuminen "+euro(travel)+", josta auto "+euro(auto);
    result.append(row);
  }
  const beach=pick.querySelector('input[name="lei0"]:checked')?.value==="1";
  const pair=makePair(true,costs,document.getElementById("lei-nights").valueAsNumber,
    Number(document.getElementById("lei-party-0").value),Number(document.getElementById("lei-party-1").value));
  renderPlan({pair,totals:total,context:edited?"Laskurin hinnoilla ·":"Viikon esimerkki ·",
    area:beach?"El Zapillo":"Keskusta",
    tip:beach?"El Zapillosta pääset aamulla suoraan rantakadulle. Tarkista paluuyhteys keskustasta illalla.":"Vanhankaupungin lähellä pääset illalliselle kävellen. Jos teet bussiretkiä, vertaa myös aseman lähihotelleja.",
    extra:total.map((_,i)=>value("days"+i)>0?"Tarkista auton palautusaika ja hotellin pysäköintimaksu.":"Laskelmassa ei ole vuokra-autoa.")});
  const diff=total[0]-total[1];
  const title=document.createElement("strong");
  title.textContent=diff?names[diff>0?1:0]+" on "+euro(Math.abs(diff))+" edullisempi":"Molemmat maksavat yhtä paljon";
  result.prepend(title);
}
pick.addEventListener("change",update);
form.addEventListener("input",()=>{edited=true;update();});
form.addEventListener("reset",()=>setTimeout(()=>{edited=false;update();},0));
form.addEventListener("submit",e=>e.preventDefault());
update();
