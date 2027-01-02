const $=s=>document.querySelector(s);
const data=JSON.parse($("#hi-data").textContent);
const month=$("#hi-month"),nights=$("#hi-nights"),list=$("#hi-list"),form=$("#tarjoukset form");
const groups=[...form.querySelectorAll("fieldset")];
const money=c=>(c/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const rate=id=>data[id][2][month.value];
function price(input){
  const raw=input.value.trim().replace(",",".");
  const valid=/^\d{1,6}(\.\d{1,2})?$/.test(raw);
  input.setAttribute("aria-invalid",String(!!raw&&!valid));
  return valid?Math.round(Number(raw)*100):raw?NaN:null;
}
function compare(){
  const quotes=groups.map(group=>{
    const {city,stay,travel}=group.elements;
    const id=city.value;
    const average=rate(id)===null?null:rate(id)*nights.value;
    const cost=price(stay)??average,extra=price(travel);
    const valid=Number.isFinite(cost)&&Number.isFinite(extra);
    const total=valid?cost+extra:null;
    group.querySelector(".hi-stat").textContent=average===null?"Tilastohinta puuttuu. Anna oma hinta.":"Huone tilastohinnalla "+money(average);
    stay.placeholder=average===null?"Anna tarjous":"Käytä tilastohintaa";
    group.querySelector("strong").textContent=valid?"Yhteensä "+money(total):Number.isFinite(cost)?"Majoitus "+money(cost):"Tarkista majoitushinta";
    const links=group.querySelector(".hi-links");
    if(links.firstElementChild?.dataset.hotel!==id){
      links.replaceChildren($("#hi-offers").content.querySelector('[data-hotel="'+id+'"]').cloneNode(true));
    }
    return {id,cost,extra,total};
  });
  const [a,b]=quotes;
  const diff=b.total-a.total;
  const gap=b.cost-a.cost;
  $("#hi-result").value=form.querySelector('[aria-invalid=true]')?"Tarkista hinnat. Käytä enintään kuutta numeroa ja kahta desimaalia.":
    quotes.some(q=>q.cost===null)?"Lisää puuttuva majoitushinta.":
    quotes.some(q=>q.total===null)?(!gap?"Majoitukset maksavat yhtä paljon.":"Majoitusten hintaero on "+money(Math.abs(gap))+".")+" Lisää molempien matkojen lennot ja kyydit.":
    (!diff?"Matkat maksavat yhtä paljon.":data[diff>0?a.id:b.id][0]+" on "+money(Math.abs(diff))+" edullisempi.")+" Mukana ovat majoitus, lennot ja kenttäkyydit.";
}
function clear(group){
  for(const field of group.querySelectorAll("input"))field.value="";
}
function render(){
  const sorted=[...list.children].sort((a,b)=>(rate(a.dataset.id)??Infinity)-(rate(b.dataset.id)??Infinity));
  const top=rate(sorted[0].dataset.id);
  const max=Math.max(...sorted.map(row=>rate(row.dataset.id)));
  for(const row of sorted){
    const c=rate(row.dataset.id);
    row.hidden=c===null;
    row.querySelector("span").textContent=c===null?"":money(c);
    row.querySelector("strong").textContent=c===null?"":money(c*nights.value);
    row.style.setProperty("--w",100*c/max+"%");
    list.append(row);
  }
  $("#hi-missing").hidden=rate("torrevieja")!==null;
  const duration=nights.value+(nights.value==="1"?" yö":" yötä");
  $("#hi-period").textContent=duration;
  $("#hi-current").textContent=month.selectedOptions[0].textContent+" · "+duration+" · Muuta valintaa ↑";
  $("#hi-jump").hidden=false;
  $("#hi-best").textContent=month.selectedOptions[0].textContent+" · "+data[sorted[0].dataset.id][0]+" · "+money(top*nights.value)+" / "+duration;
  compare();
}
for(const group of groups){
  group.elements.city.addEventListener("change",()=>{clear(group);render()});
  group.elements.city.addEventListener("change",preventDuplicates);
}
function preventDuplicates(){
  groups.forEach((g,i)=>{
    for(const option of g.elements.city.options)option.disabled=option.value===groups[1-i].elements.city.value;
  });
}
form.addEventListener("submit",e=>e.preventDefault());
form.addEventListener("input",e=>{if(e.target.tagName==="INPUT")compare()});
for(const el of [month,nights])el.addEventListener("change",()=>{clear(form);render()});
$("#hi-reset").onclick=()=>{clear(form);compare()};
$(".hi-controls").hidden=false;
$("#tarjoukset").hidden=false;
window.addEventListener("pageshow",()=>{preventDuplicates();render()});
const incoming = new URLSearchParams(location.search);
const m = Number(incoming.get("kuukausi"));
if (Number.isInteger(m) && m>=1 && m<=12) month.value=String(m-1);
const count = incoming.get("yot");
if ([...nights.options].some(o=>o.value===count)) nights.value=count;
const pair = incoming.get("kohteet")?.split(",") || [];
if (pair.length===2 && pair[0]!==pair[1] && pair.every(id=>Object.hasOwn(data,id))) {
  groups.forEach((g,i)=>g.elements.city.value=pair[i]);
}
preventDuplicates();
render();
