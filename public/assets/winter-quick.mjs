// The fast estimate and full form share the same cents-based calculations.
import { winterCost } from "./winter-cost.mjs";
const id = key => document.getElementById("wq-" + key);
const euro = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:0});
const money = n=>euro.format(n/100);
export function quickPlan(months, people, rent, fixed, saved) {
  const values = {
    rent, utilities:9000, internet:2000, food:18000*people,
    transport:4000*people, "monthly-other":4000*people,
    travel:20000*people, insurance:5000*people*months, "oneoff-other":6000,
    "home-fixed":fixed, "home-saved":saved
  };
  const {utilities,internet,food,transport,travel,insurance}=values;
  const monthly=rent+utilities+internet+food+transport+values["monthly-other"];
  const once=travel+insurance+values["oneoff-other"];
  return {values, cost:winterCost({months,people,monthly,once,rate:0,deposit:0,fixed,saved})};
}

export function mountQuick(apply) {
  const box=document.getElementById("winter-quick");
  const demo=document.getElementById("winter-demo");
  const receipt=document.querySelector(".winter-receipt");
  const fields=["rent","fixed","saved"].map(id);
  function refresh(){
    const amounts=fields.map(field=>{
      const raw=field.value.trim();
      const cents=Math.round(Number(raw.replace(",","."))*100);
      const valid=/^\d+(?:[.,]\d{1,2})?$/.test(raw) && cents<=1_000_000_000;
      field.setAttribute("aria-invalid",String(!valid));
      return valid ? cents : null;
    });
    const invalid=amounts.includes(null);
    receipt.hidden=demo.disabled=invalid;
    id("error").textContent=invalid ? "Anna kaikki kolme summaa. Käytä enintään kahta desimaalia ja 0–10 000 000 euroa ilman välilyöntejä. Merkitse 0, jos kulua tai säästöä ei ole." : "";
    if(invalid)return;
    const people=Number(id("people").value), months=Number(id("months").value);
    const plan=quickPlan(months,people,...amounts);
    const {cost}=plan;
    id("title").textContent=(people===1?"Yksin":"Kahdestaan")+" · "+months+(months===1?" kuukausi":" kuukautta");
    for(const key of ["trip","home","total","normal","extra"])id(key).textContent=money(Math.abs(cost[key]));
    id("label").textContent=cost.extra<0?"Säästö talvessa":cost.extra>0?"Talven lisähinta":"Sama hinta";
    const scale=Math.max(cost.total,cost.normal,1);
    id("away").style.width=(100*cost.total/scale)+"%";
    id("here").style.width=(100*cost.normal/scale)+"%";
    id("note").textContent=(people===2 && cost.extra!==0 ?
      (cost.extra>0?"Lisähinta":"Säästö")+" on "+money(Math.abs(cost.perPerson))+" henkeä kohti. " : "")+
      "Esimerkissä ei ole puskuria eikä vakuutta.";
    return plan;
  }
  demo.onclick=()=>{ const plan=refresh(); if(plan)apply(plan); };
  box.addEventListener("input",refresh);
  window.addEventListener("pageshow",refresh);
  box.hidden=demo.hidden=false;
  refresh();
}
