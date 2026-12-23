import { cents } from "./airport-routes.mjs";

export function dayTotal(units,count,discount,other,city) {
  const joint=city==="malaga" && units[2]===700 && units[3]===700;
  const pass=city==="cartagena" && units[0]===700 && units[1]===700 && units[3]===400;
  const normal=units.reduce((a,b)=>a+b,0)-(joint?400:pass?200:0);
  const tickets=normal*count+discount;
  return {tickets,total:tickets+other,joint:joint && count>0,pass:pass && count>0};
}

export function mountCosts(root) {
  const panel=document.querySelector(".day-cost");
  if(!panel) return ()=>{};
  const get=id=>document.getElementById("day-"+id);
  const rows=[...panel.querySelectorAll(".day-item")];
  const count=get("count"),discount=get("discount"),other=get("other");
  const sum=get("sum");
  const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
  const items=rows.map((row,i)=>({row,check:get("check-"+i),unit:get("unit-"+i)}));
  let selection;
  function update(){
    let error="";
    function read(input,optional=false) {
      const value=optional && !input.value.trim()?0:cents(input.value);
      input.setAttribute("aria-invalid",String(value===null));
      if(value===null) error="Tarkista korostettu hinta. Anna 0–99 999,99 ilman valuuttamerkkiä.";
      return value;
    }
    const units=items.map(({unit,check})=>{
      if(check.checked) return read(unit);
      unit.removeAttribute("aria-invalid");
      return 0;
    });
    const extra=read(discount,true),food=read(other,true);
    if(error){sum.textContent=error;return;}
    const {tickets,total,joint,pass}=dayTotal(units,Number(count.value),extra,food,panel.dataset.city);
    const amount=document.createElement("strong");
    amount.textContent="Päivä yhteensä "+money(total);
    sum.replaceChildren(amount,"Liput "+money(tickets)+" · Ruoka ja matkat "+money(food));
    if(pass) sum.append(document.createElement("br"),"Teatteri, foorumi ja väestönsuojamuseo yhteislipulla 16 € / henkilö.");
    if(joint) sum.append(document.createElement("br"),"Molemmat linnoitukset yhteislipulla 10 € / henkilö.");
    else if(Number(count.value) && panel.dataset.city==="malaga" && units[2] && units[3]) sum.append(document.createElement("br"),"Käytössä omat hinnat, ei yhteislippua.");
  }
  function select(length,theme,hours){
    selection=[length,theme,hours];
    const label=root.querySelectorAll(".outing-pick [aria-pressed=true]");
    get("route").textContent=hours ? "Satamasta kävellen · "+hours+" tuntia" : "Reitti · "+label[1].textContent+" · "+label[0].textContent;
    for(const {row,check} of items) check.checked=row.dataset.plans.split(" ").includes(String(theme)+length);
    update();
  }
  for(const {check,unit} of items) {
    check.hidden=unit.hidden=false;
    unit.addEventListener("input",()=>check.checked=true);
  }
  panel.querySelectorAll("[data-live]").forEach(box=>box.hidden=false);
  panel.addEventListener("input",update);
  get("reset").onclick=()=>{
    items.forEach(({unit})=>unit.value=unit.defaultValue);
    discount.value=other.value="";
    select(...selection);
  };
  const priceLink=document.querySelector(".ct-price");
  if (priceLink) priceLink.addEventListener("click",()=>{
    const active=document.querySelector(".ct-routes article:not([hidden])");
    const hours=Number(active.id.match(/(\d+)h$/)[1]);
    select(hours===6?1:0,hours===2?0:2,hours);
  });
  return select;
}
