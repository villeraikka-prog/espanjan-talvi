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
    result.textContent="Täytä kaikki kentät. Käytä vähintään nollaa ja merkitse vuorokaudet kokonaislukuina.";
    return;
  }
  const value=k=>form.elements.namedItem(k).valueAsNumber;
  const cents=k=>Math.round(value(k)*100);
  const names=["Almería","Almerimar"];
  const total=[];
  result.replaceChildren();
  for(let i=0;i<2;i++){
    const days=value("days"+i);
    const auto=days?days*cents("rate"+i)+cents("extra"+i):0;
    const travel=cents("ride"+i)+auto;
    total[i]=cents("common")+cents("stay"+i)+travel;
    const row=document.createElement("p");
    row.textContent=names[i]+" "+euro(total[i])+" · Liikkuminen "+euro(travel)+", josta auto "+euro(auto);
    result.append(row);
  }
  const diff=total[0]-total[1];
  const title=document.createElement("strong");
  title.textContent=diff?names[diff>0?1:0]+" on "+euro(Math.abs(diff))+" edullisempi":"Molemmat maksavat yhtä paljon";
  result.prepend(title);
}
form.addEventListener("input",update);
form.addEventListener("reset",()=>setTimeout(update,0));
form.addEventListener("submit",e=>e.preventDefault());
update();
