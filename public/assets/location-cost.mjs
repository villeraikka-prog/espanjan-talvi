import {amount} from "./holiday-comparison.mjs";

const form=document.querySelector(".lc form");
const result=form.querySelector(".lc-result");
const euro=value=>(value/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const value=name=>form.elements.namedItem(name).value.trim();
function show(title,...lines){
  const heading=document.createElement("strong");
  heading.textContent=title;
  result.replaceChildren(heading,...lines.map(text=>{
    const p=document.createElement("p");
    p.textContent=text;
    return p;
  }));
}
function update(){
  const hotels=form.querySelector(".lc-hotels");
  const current=[value("areaA"),value("areaB")].join("|");
  if(hotels&&hotels.dataset.current!==current){
    hotels.dataset.current=current;
    const panels={"Los Boliches":"boliches",Keskusta:"centro",Torreblanca:"torreblanca",Carvajal:"carvajal"};
    hotels.replaceChildren();
    for(const name of new Set([value("areaA"),value("areaB")])){
      const a=document.createElement("a");
      a.href="#fue-"+panels[name];
      a.textContent=name+" · hotellihaku ja kävelymatkat ↑";
      a.addEventListener("click",()=>{
        document.querySelector('.fue nav a[href="'+a.hash+'"]').click();
        requestAnimationFrame(()=>{
        document.querySelector(a.hash).scrollIntoView({block:"center",behavior:"instant"});
        });
      });
      hotels.append(a);
    }
  }
  const nights=Number(value("nights"));
  let error;
  for(const field of form.querySelectorAll("input")){
    const key=field.name;
    let hint="";
    if(key==="nights"){
      if(!/^\d{1,3}$/.test(value(key))||nights<1||nights>365)hint="Anna yöpymisten määrä väliltä 1–365.";
    }else if(key.startsWith("count")){
      if(!/^\d{1,3}$/.test(value(key)))hint="Anna kokonaisluku väliltä 0–999.";
      else if(!Number(value(key))&&amount(value("fare"+key.at(-1)))>0)hint="Lisää matkojen määrä tai merkitse meno–paluun hinnaksi 0.";
    }else if(!(key.startsWith("price")&&!value(key))&&amount(value(key))===null)hint="Anna hinta väliltä 0–99 999,99 € ilman valuuttamerkkiä.";
    field.setAttribute("aria-invalid",String(!!hint));
    if(hint&&!error)error=[(field.closest("fieldset")?.querySelector("legend").textContent||"Matka")+" · "+field.labels[0].textContent,hint];
  }
  if(error)return show(...error);
  const options=["A","B"].map(id=>{
    const ride=Number(value("count"+id))*amount(value("fare"+id))+amount(value("extra"+id));
    const stay=amount(value("price"+id));
    return {name:id+" · "+value("area"+id),ride,total:stay===null?null:stay+ride};
  });
  const [a,b]=options;
  const gap=Math.abs(a.ride-b.ride);
  const costly=a.ride>b.ride?a:b;
  const threshold=gap?costly.name+" · matkoihin kuluu "+euro(gap)+" enemmän. Jotta säästäisit, majoituksen pitää olla yli "+euro(gap)+" halvempi koko ajalta. Yöhinnassa tarvittava alennus on vähintään "+euro(Math.floor(gap/nights)+1)+".":"Matkakulut ovat samat. Voit vertailla suoraan majoitushintoja.";
  const full=a.total!==null&&b.total!==null;
  const title=!full?"Vertaa matkakuluja":a.total===b.total?"Kokonaishinta on sama":(a.total<b.total?a:b).name+" on "+euro(Math.abs(a.total-b.total))+" edullisempi";
  show(title,...options.map(o=>o.name+" · kyydit "+euro(o.ride)+(o.total===null?"":", majoituksineen "+euro(o.total))),threshold,...(full?[]:["Lisää molemmat majoitushinnat, niin näet hintaeron."]));
}
form.addEventListener("submit",e=>e.preventDefault());
form.addEventListener("input",update);
form.querySelector("button").addEventListener("click",()=>{form.reset();update();});
window.addEventListener("pageshow",update);
document.querySelectorAll("[data-lc-area]").forEach(link=>link.addEventListener("click",()=>{
  const area=form.elements.areaA;
  if(area.value!==link.dataset.lcArea){
    if([...form.querySelectorAll("input[name$=A]")].some(f=>f.value!==f.defaultValue))return;
    if(form.elements.areaB.value===link.dataset.lcArea){
      if([...form.querySelectorAll("input[name$=B]")].some(f=>f.value!==f.defaultValue))return;
      form.elements.areaB.value=area.value;
    }
    area.value=link.dataset.lcArea;
  }
  update();
}));
update();
form.hidden=false;
