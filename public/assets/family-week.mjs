import { amount } from "./holiday-comparison.mjs";
import { passQuote, sumQuote, extras } from "./ski-quote.mjs";
const weeks=[...document.querySelectorAll(".ski-weeks button")];
const status=document.getElementById("ski-selection");
const message=document.getElementById("ski-message");
const copied=document.getElementById("ski-copied");
const copy=document.getElementById("ski-copy");
const stayDates=document.getElementById("ski-stay-dates");
const weather=document.getElementById("ski-weather");
const travel=["22.–28.2.","1.–7.3.","8.–14.3."];
let selected;
const drafts=new Map();
function choose(i) {
  if(selected!==undefined && selected!==i){
    drafts.set(selected,offers.map(o=>o.inputs.map(f=>f.value)));
    const values=drafts.get(i);
    offers.forEach((o,j)=>o.inputs.forEach((f,k)=>f.value=values?.[j][k]??f.defaultValue));
    updatePrices();
  }
  selected=i;
  const box=weeks[i].parentElement;
  weeks.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
  document.querySelectorAll(".ski-climate [data-month]").forEach(row=>row.classList.toggle("selected",row.dataset.month===(i?"3":"2")));
  document.querySelectorAll("[data-snow]").forEach(row=>row.toggleAttribute("data-current",Number(row.dataset.snow)===8+i));
  weather.href="/lomaviikon-saa/#hiihtoviikko-"+(8+i);
  weather.textContent="Viikko "+(8+i)+" · vertaa säätä ja hintoja Málagassa";
  stayDates.hidden=false;
  stayDates.querySelector("span").textContent="Viikko "+(8+i)+" · "+travel[i]+"2027 · 6 yötä. Syötä päivät varauspalveluun itse. Laskuri säilyttää kunkin viikon omat hinnat, kunnes lataat sivun uudelleen.";
  status.textContent="Viikonloput mukaan lukien lomaa on "+box.dataset.range+"2027. Hotelliviestissä ja hintavertailussa käytämme kuuden yön matkaa "+travel[i]+"2027.";
  status.hidden=false;
  message.querySelector("span").textContent="del "+box.dataset.spanish+" de 2027";
  copied.textContent="";
}
weeks.forEach((b,i)=>{
  b.hidden=false;
  b.addEventListener("click",()=>{
    choose(i);
    history.replaceState(history.state,"","#loma-"+(8+i));
  });
});

if(navigator.clipboard?.writeText){
  copy.hidden=false;
  copy.addEventListener("click",async()=>{
    try {
      await navigator.clipboard.writeText(message.textContent);
      copied.textContent="Viesti kopioitu.";
    } catch {
      copied.textContent="Valitse viesti ja kopioi se käsin.";
    }
  });
}

// Keep the familiar February estimate as the starting point. Only explicit clicks
// transfer a validated quote to the budget, without overwriting a saved trip.
const comparison=document.getElementById("ski-quotes");
const compare=document.getElementById("ski-compare");
const alt=document.getElementById("ski-alt");
const error=document.getElementById("ski-error");
const difference=document.getElementById("ski-difference");
const money=new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const offers=[...comparison.querySelectorAll("fieldset")].map(panel=>({
  panel, inputs:[...panel.querySelectorAll("input")],
  subtotal:panel.querySelector("[data-subtotal]"), total:panel.querySelector("[data-total]"),
  link:panel.querySelector("a")
}));

function updatePrices() {
  error.textContent="";
  for(const item of offers) {
    item.quote=Object.fromEntries(item.inputs.map(input=>{
      const value=amount(input.value);
      input.setAttribute("aria-invalid",String(value===null && !!input.value.trim()));
      if(!item.panel.hidden && value===null && input.value.trim()) error.textContent="Anna hinta väliltä 0–99 999,99 ilman euromerkkiä.";
      return [input.dataset.fare,value];
    }));
    item.sum=sumQuote(item.quote);
    item.link.hidden=item.sum===null;
    item.subtotal.textContent=item.sum===null?"–":money.format(item.sum/100);
    item.total.textContent=item.sum===null?"–":money.format(item.sum/100+extras);
  }
  const [a,b]=offers;
  const delta=a.sum-b.sum;
  difference.textContent=a.sum===null||(!alt.hidden&&b.sum===null)?"Täytä kaikki kolme hintaa, myös maksuton uinti (0 €).":
    alt.hidden?"":
    delta===0?"Vaihtoehdot maksavat yhtä paljon. Vertaa vielä lasten uintivuoroja ja kävelymatkoja.":
    "Vaihtoehto "+(delta<0?"A":"B")+" säästää koko perheeltä "+money.format(Math.abs(delta)/100)+" viikossa.";
}
compare.addEventListener("click",()=>{
  alt.hidden=!alt.hidden;
  compare.setAttribute("aria-expanded",String(!alt.hidden));
  compare.textContent=alt.hidden?"Lisää toinen majoitus":"Piilota toinen majoitus";
  updatePrices();
  if(!alt.hidden) offers[1].inputs[0].focus();
});
comparison.addEventListener("input",updatePrices);
for(const item of offers) {
  item.link.addEventListener("click",event=>{
    updatePrices();
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!passQuote(item.quote)){
      event.preventDefault();
      error.textContent="Siirto vaatii saman välilehden ja selaimen väliaikaisen tallennustilan. Voit myös avata alkuperäisen esimerkin ja kopioida hinnat käsin.";
    }
  });
}
window.addEventListener("pageshow",updatePrices);
updatePrices();
comparison.hidden=false;
function followWeek(){
  const match=location.hash.match(/^#loma-(8|9|10)$/);
  if(match)choose(Number(match[1])-8);
  else if(selected===undefined)choose(0);
}
followWeek();
window.addEventListener("hashchange",followWeek);
