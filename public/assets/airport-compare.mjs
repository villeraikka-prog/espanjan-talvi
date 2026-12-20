import { routes, express, cents, ready, compare } from "./airport-routes.mjs";
const el = id => document.getElementById("air-"+id);
const format = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const money = n => format.format(n/100);
const inputs = ["ticket","last","taxi","ride","car"];
const form = el("form");
const initial = new URLSearchParams(location.search).get("reitti");
const start = Object.hasOwn(routes,initial) ? initial : "alicante";
const option = () => el("place").value==="malaga" && el("mode").value==="bus" ? express : routes[el("place").value];

function calculate() {
  const [,destination,,line] = option();
  const people = Number(el("people").value);
  el("name").textContent=destination+" · "+people+(people===1?" matkustaja":" matkustajaa");
  const results=el("results");
  results.replaceChildren();
  const invalid=inputs.filter(id=>{
    const bad=el(id).value.trim()!=="" && cents(el(id).value)===null;
    el(id).setAttribute("aria-invalid",String(bad));
    return bad;
  });
  const time=ready(el("time").value,Number(el("delay").value));
  el("ready").textContent=(time ? "Arvioitu saapuminen pysäkille klo "+time+". " : "")+
    "Varaa aikaa myös lipun ostoon ja tarkista viimeinen lähtö. Laskuri ei seuraa vuoroja tai lennon viiveitä."+
    (el("bags").checked?" Varmista laukkujen kokorajat ja taksin tavaratila.":"");
  if (invalid.length) {
    results.textContent="Tarkista kenttä ”"+el(invalid[0]).parentElement.firstChild.textContent+"”. Anna 0–99 999,99 € ilman valuuttamerkkiä.";
    return;
  }
  const [ticket,last,...others]=inputs.map(id=>cents(el(id).value));
  const totals=compare(people,ticket,last,others,el("group").checked);
  const labels=[line+" ja jatkokyyti","Taksi","Ennakkokyyti","Vuokra-auto"];
  totals.forEach((value,i)=>{
    if (i && value===null) return;
    const row=document.createElement("div");
    const amount=document.createElement("strong");
    const share=document.createElement("span");
    amount.textContent=value===null ? (ticket===null?"Anna lipun hinta":"Anna jatkokyydin hinta") : money(value);
    if(value!==null) share.textContent=money(value/people)+" / henkilö";
    row.append(labels[i],amount,share);
    results.append(row);
  });
  const filled=others.filter(n=>n!==null);
  if (totals[0]!==null && filled.length) {
    const diff=Math.min(...filled)-totals[0];
    results.append(diff===0?"Edullisin muu vaihtoehto maksaa saman verran.":
      diff>0 ? "Julkisilla matka maksaa "+money(diff)+" vähemmän kuin edullisin muu vaihtoehto." :
      "Edullisin muu vaihtoehto maksaa "+money(-diff)+" vähemmän kuin matka julkisilla.");
  }
}
function loadRoute() {
  const id=el("place").value;
  const [,,slug,line,price,note,url]=option();
  el("group").checked=false;
  el("ticket").parentElement.firstChild.textContent="Lippu / henkilö (€)";
  el("mode-label").hidden=id!=="malaga";
  el("ticket").value=price===null?"":(price/100).toFixed(2).replace(".",",");
  el("note").textContent=line+" · "+note;
  el("guide").href="/artikkelit/"+slug+"/";
  el("guide").textContent="Pysäkit, liput ja paluumatka →";
  el("schedule").href=url;
  calculate();
}
function choose() {
  el("mode").value="rail";
  el("last").value="0";
  for (const id of inputs.slice(2)) el(id).value="";
  loadRoute();
}
function airport(id) {
  const port=el("port").value;
  el("place").replaceChildren(...Object.entries(routes).filter(([,r])=>r[0]===port).map(([key,r])=>new Option(r[1],key)));
  if(id) el("place").value=id;
  choose();
}
function reset() {
  el("people").value="2";
  el("delay").value="45";
  el("time").value="";
  el("bags").checked=false;
  el("port").value=routes[start][0];
  airport(start);
}
form.addEventListener("input",e=>{
  if(e.target===el("port")) airport();
  else if(e.target===el("place")) choose();
  else if(e.target===el("mode")) { el("last").value="0";loadRoute(); }
  else {
    if(e.target===el("group")) {
      el("ticket").parentElement.firstChild.textContent=el("group").checked?"Liput yhteensä (€)":"Lippu / henkilö (€)";
      el("ticket").value="";
    }
    calculate();
  }
});
el("reset").addEventListener("click",reset);
reset();
form.hidden=false;
