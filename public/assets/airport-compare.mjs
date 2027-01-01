import { routes, express, cents, journeyPrices, transferMargin } from "./airport-routes.mjs";
import { refreshClock } from "./airport-clock.mjs";
const el = id => document.getElementById("air-"+id);
const format = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const money = n => format.format(n/100);
const inputs = ["ticket","last","taxi","ride","car"];
const form = el("form");
const initial = new URLSearchParams(location.search).get("reitti");
const start = Object.hasOwn(routes,initial) ? initial : "alicante";
const option = () => el("place").value==="malaga" && el("mode").value==="bus" ? express : routes[el("place").value];
const stopTips = {
  torrevieja:"Laske mukaan kyyti Torreviejan linja-autoasemalta esimerkiksi La Mataan.",
  benidorm:"Tarkista, onko lipussasi Avenida de Europa vai linja-autoasema.",
  calp:"Laske vaihdossa tarvittavat liput yhteen. Lisää kyyti Calpen asemalta rannalle vain kerran.",
  marbella:"Varaa rahaa myös matkaan Marbellan linja-autoasemalta hotellille.",
  fuengirola:"Tarkista, onko lähin asema Carvajal, Torreblanca, Los Boliches vai Fuengirola.",
  malaga:"Valitse pysäkki hotellin tai jatkoyhteyden mukaan.",
  alicante:"Jos jatkat ratikalla, lisää koko seurueen ratikkaliput."
};
const backInputs=inputs.map(id=>"back-"+id);
const prices=ids=>ids.map(id=>cents(el(id).value));
function calculate() {
  const [,destination,,line] = option();
  const people=Number(el("people").value);
  const trip=el("trip").value;
  const separate=trip==="different";
  el("return").hidden=!separate;
  if(!separate)for(const id of backInputs)el(id).removeAttribute("aria-invalid");
  el("direction").textContent=trip==="one"?"Yksi suunta":separate?"Meno ja paluu":"Meno ja paluu · sama hinta";
  el("people").dispatchEvent(new Event("party-sync"));
  el("name").textContent=destination+" · "+people+(people===1?" matkustaja":" matkustajaa");
  const results=el("results");
  const send=el("week");
  send.replaceChildren();
  results.replaceChildren();
  const invalid=[...inputs,...(separate?backInputs:[])].filter(id=>{
    const bad=el(id).value.trim()!=="" && cents(el(id).value)===null;
    el(id).setAttribute("aria-invalid",String(bad));
    return bad;
  });
  const offer=form.querySelector(".air-offers [data-ride]:not([hidden]) p");
  if(offer)offer.textContent="Anna määränpääksi majoituksesi osoite. Tarkista koko seurueen hinta ja lisää se kohtaan ”Ennakkokyyti”.";
  if(invalid.length) {
    results.textContent="Tarkista kenttä ”"+el(invalid[0]).parentElement.firstChild.textContent+"”. Anna 0–99 999,99 € ilman valuuttamerkkiä.";
    return;
  }
  const {outbound,inbound,totals}=journeyPrices(people,prices(inputs),prices(backInputs),trip,el("group").checked);
  const names=[line+" ja jatkokyyti","Taksi","Ennakkokyyti","Vuokra-auto"];
  const note=text=>{const p=document.createElement("p");p.textContent=text;results.append(p)};
  totals.forEach((value,i)=>{
    if(i && outbound[i]===null && inbound?.[i]==null) return;
    const row=document.createElement("div");
    const amount=document.createElement("strong");
    const share=document.createElement("span");
    if(value===null) {
      const prefix=outbound[i]===null?"Meno":"Paluu";
      const field=outbound[i]===null?"ticket":"back-ticket";
      amount.textContent=prefix+(i?" · lisää hinta":cents(el(field).value)===null?" · lisää lipun hinta":" · lisää jatkokyydin hinta");
    } else {
      amount.textContent=money(value);
      share.textContent=(inbound?money(outbound[i])+" + "+money(inbound[i])+" · ":"")+money(value/people)+" / henkilö";
    }
    row.append(names[i],amount,share);
    results.append(row);
  });
  const complete=totals.map((v,i)=>[v,i]).filter(([v])=>v!==null).sort((a,b)=>a[0]-b[0]);
  const margin=transferMargin(el("time").value,Number(el("delay").value),el("depart").value,el("next").checked);
  const missed=margin!==null && margin<=0;
  if(offer){
    if(missed) offer.textContent="Jos myöhempää yhteyttä ei ole, tarkista noutoaika ja hintaan sisältyvä odotusaika lennon viivästyessä.";
    else if(el("seat").checked||el("bags").checked||people>4) offer.textContent="Varmista paikat koko seurueelle ja tila matkatavaroille. Laske myös lastenistuimet ja mahdollinen toinen auto mukaan tarjoukseen.";
    else if(outbound[0]!=null && outbound[0]>0 && outbound[2]==null) offer.textContent="Matka perille julkisilla ja mahdollisella jatkokyydillä maksaa "+money(outbound[0])+" yhteen suuntaan. Vertaa summaa koko auton hintaan.";
  }
  if(missed) note("Et ehdi valitsemaasi vuoroon näillä ajoilla. Tarkista myöhemmän yhteyden hinta tai vertaa suoria kyytejä.");
  if(inbound && el("place").value!=="marbella"){
    for(const [total,index] of complete){
      if(index===3||(index===0&&missed))continue;
      const button=document.createElement("button");
      button.type="button";
      button.className="wk-import";
      button.textContent="Siirrä viikkotestiin · "+names[index]+" "+money(total)+" ↑";
      button.onclick=()=>document.dispatchEvent(new CustomEvent("week:import",{detail:{id:el("place").value,count:people,total}}));
      send.append(button);
    }
  }
  if(!missed && complete.length>1) {
    const [[a,i],[b,j]]=complete;
    note(a===b?"Edullisimmat vaihtoehdot ovat samanhintaisia.":names[i]+" on "+money(b-a)+" edullisempi kuin seuraava vaihtoehto ("+names[j]+").");
  }
  if(!missed && separate && outbound.some(v=>v!==null) && inbound.some(v=>v!==null)) {
    const best=leg=>leg.indexOf(Math.min(...leg.filter(v=>v!==null)));
    const a=best(outbound),b=best(inbound);
    if(a!==b && a!==3 && b!==3 && (!complete.length||outbound[a]+inbound[b]<complete[0][0]))
      note("Yhdistelmä syötetyillä hinnoilla · meno ("+names[a]+") ja paluu ("+names[b]+") yhteensä "+money(outbound[a]+inbound[b])+". Tarkista, voiko matkat ostaa erikseen.");
  }
  if(el("bags").checked) note("Tarkista laukkujen ja rattaiden kokorajat sekä auton tavaratila. Lisää mahdolliset maksut hintoihin.");
  if(el("seat").checked) note("Ilmoita lasten koot ja istuinten määrä kyytipalvelulle. Varmista saatavuus ja hinta myös paluulle.");
  if(people>4) note("Varmista paikat koko seurueelle. Tavallinen henkilöauto ei välttämättä riitä.");
}
function loadRoute() {
  const id=el("place").value;
  const port=document.querySelector(`.arr-options input[value="${routes[id][0]}"]`);
  if(port) port.checked=true;
  const [,,slug,line,price,note,url]=option();
  el("group").checked=false;
  el("ticket").parentElement.firstChild.textContent="Lippu / henkilö (€)";
  el("back-ticket").parentElement.firstChild.textContent="Paluulippu / henkilö (€)";
  el("mode-label").hidden=id!=="malaga";
  el("ticket").value=price===null?"":(price/100).toFixed(2).replace(".",",");
  el("note").textContent=line+" · "+note;
  el("stop").textContent=stopTips[id]+" Jos kävelet, pidä jatkokyydin hintana 0 €.";
  el("guide").href="/artikkelit/"+slug+"/";
  el("guide").textContent="Pysäkit, liput ja paluumatka →";
  el("schedule").href=url;
  for(const card of form.querySelectorAll("[data-ride]")) card.hidden=card.dataset.ride!==id;
  for(const key of ["taxi","ride","car",...backInputs,"depart","later","runtime","walk"]) el(key).value="";
  el("last").value=el("back-last").value="0";
  el("next").checked=el("tomorrow").checked=false;
  refreshClock();
  calculate();
}
function airport(id) {
  const port=el("port").value;
  el("place").replaceChildren(...Object.entries(routes).filter(([,r])=>r[0]===port).map(([key,r])=>new Option(r[1],key)));
  if(id) el("place").value=id;
  el("mode").value="rail";
  loadRoute();
}
function reset() {
  el("people").value="2";
  el("delay").value="45";
  el("time").value="";
  el("trip").value="one";
  el("bags").checked=el("seat").checked=false;
  el("port").value=routes[start][0];
  airport(start);
}
function clearPartyPrices(){
  for(const key of ["taxi","ride","car","back-taxi","back-ride","back-car"])el(key).value="";
  for(const key of ["last","back-last"])if(el(key).value!=="0")el(key).value="";
  if(el("group").checked)el("ticket").value=el("back-ticket").value="";
}
form.addEventListener("input",e=>{
  if(e.target===el("people"))clearPartyPrices();

  if(e.target===el("port")) return airport();
  if(e.target===el("place")) el("mode").value="rail";
  if(e.target===el("place")||e.target===el("mode")) return loadRoute();
  if(e.target===el("group")) {
    el("ticket").parentElement.firstChild.textContent=el("group").checked?"Liput yhteensä (€)":"Lippu / henkilö (€)";
    el("back-ticket").parentElement.firstChild.textContent=el("group").checked?"Paluuliput yhteensä (€)":"Paluulippu / henkilö (€)";
    el("ticket").value=el("back-ticket").value="";
  }
  calculate();
});
el("reset").addEventListener("click",reset);
document.addEventListener("week:airport",({detail:{id,people}})=>{
  if(!Object.hasOwn(routes,id))return;
  if(Number(el("people").value)!==people)clearPartyPrices();
  el("people").value=people;
  if(el("trip").value==="one")el("trip").value="same";
  if(el("place").value!==id){
    el("port").value=routes[id][0];
    airport(id);
  }else calculate();
});
reset();
form.hidden=false;
