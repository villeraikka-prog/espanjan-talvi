import {holiday} from "./holiday.mjs";
const root=document.querySelector(".wm");
const get=id=>document.getElementById("wm-"+id);
const num=id=>Number(get(id).value);
const euro=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const cards=[...root.querySelectorAll("details")];
const plans=new Map();
function read(id,optional=false){
  const field=get(id),s=field.value.trim().replace(",",".");
  if(optional&&!s){field.removeAttribute("aria-invalid");return null;}
  const valid=/^\d{1,5}(\.\d{1,2})?$/.test(s);
  field.setAttribute("aria-invalid",String(!valid));
  return valid?Math.round(Number(s)*100):NaN;
}
function update(){
  plans.clear();
  const limit=read("limit"),food=read("food"),other=read("other");
  const adults=num("adults"),children=num("kids"),people=adults+children;
  const nights=num("nights"),days=nights+1,month=num("month");
  const pool=get("swim").checked;
  get("pooltip").hidden=!pool;
  const offers=[];
  let visible=0;
  for(const card of cards){
    const {city,temps,bus}=card.dataset;
    const day=Number(temps.split(",")[month-1]);
    card.hidden=day<num("temp")||(get("car").checked&&Number(bus)<4);
    if(card.hidden)continue;
    visible++;
    card.querySelector(".wm-weather").textContent=day.toFixed(1).replace(".",",")+" °C · Joukkoliikenne "+bus.replace(".",",")+"/5";
    const flag=get(city+"-verified");
    flag.parentElement.hidden=!pool;
    const ready=!pool||flag.checked;
    const flight=read(city+"-flight")*people,transfer=read(city+"-ride"),swim=read(city+"-pool"),stay=read(city+"-room",true);
    const costs={flight,transfer,meal:food*people,shop:0,stay:stay??0,visit:swim,other,paid:0,car:0};
    const price=card.querySelector(".wm-price"),note=card.querySelector(".wm-total");
    const button=card.querySelector("button");
    button.disabled=true;
    if(![...Object.values(costs),limit].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=9999999)){
      price.textContent="Tarkista hinnat";
      note.textContent="Käytä euroja ja enintään kahta desimaalia. Yksi kuluerä saa olla enintään 99 999,99 € koko seurueelta.";
      continue;
    }
    const {total,person}=holiday(days,adults,children,costs);
    const spare=limit-total;
    const cap=spare+costs.stay;
    const max=cap<0?"Muut kulut ylittävät budjetin "+euro(-cap):"Majoitukseen enintään "+euro(Math.floor(cap/nights))+"/yö";
    price.textContent=stay===null?max:euro(total)+" · "+(spare<0?"yli "+euro(-spare):"jää "+euro(spare));
    if(!ready)price.textContent+=" · Tarkista allas";
    note.textContent=max+". Ruokaan kuluu "+euro(costs.meal*days)+" ("+days+" päivää). "+
      (stay===null?"Lisää majoitustarjous nähdäksesi kokonaishinnan.":"Yhteensä "+euro(total)+" eli "+euro(person)+" hengeltä.")+
      (ready?"":" Altaan lämmitys on vielä varmistamatta.");
    if(stay!==null){
      button.disabled=false;
      plans.set(city,{city,days,adults,children,budget:{costs,limit,example:true}});
      if(ready)offers.push({name:card.querySelector("strong").textContent,total});
    }
  }
  const min=Math.min(...offers.map(r=>r.total));
  const winners=offers.filter(r=>r.total===min).map(r=>r.name);
  get("status").textContent=!visible?"Yksikään kohde ei täytä näitä ehtoja. Laske lämpörajaa tai vaihda kuukautta.":
    root.querySelector('[data-winter-controls] [aria-invalid=true]')?"Tarkista yhteiset hinnat. Käytä euroja ja enintään kahta desimaalia.":
    visible+" / 6 kohdetta · "+people+(people===1?" matkustaja":" matkustajaa")+" · "+nights+(nights===1?" yö. ":" yötä. ")+
    (offers.length>=2?"Edullisin hinta ("+offers.length+" tarjousta) · "+winners.join(", ")+" "+euro(min)+(min>limit?" · ylitys "+euro(min-limit):" · jäljelle jää "+euro(limit-min)):
    "Avaa kaksi kohdetta ja lisää tarjoukset samoille öille.")+
    (pool?" Hintavertailuun pääsevät vain itse varmistamasi altaat.":"");
}
root.addEventListener("input",e=>{
  if(e.target.matches("#wm-month,#wm-nights,#wm-adults,#wm-kids")){
    for(const c of cards){
      get(c.dataset.city+"-verified").checked=false;
    }
    get("review").hidden=false;
  }
  update();
});
for(const card of cards){
  card.querySelector(".wm-edit").hidden=false;
  card.querySelector("button").addEventListener("click",()=>{
    update();
    const plan=plans.get(card.dataset.city);
    root.dataset.sent="no";
    if(!plan)return;
    try{
      sessionStorage.setItem("eo:winter",JSON.stringify({...plan,time:Date.now()}));
      root.dataset.sent="yes";
      location.assign("/budjetti/?kohde="+plan.city+"&esimerkki=talviloma#lomabudjetti");
    }catch{card.querySelector(".wm-total").textContent="Selain esti siirron. Voit kopioida hinnat käsin budjettiin.";}
  });
}
root.querySelector("[data-winter-controls]").hidden=false;
window.addEventListener("pageshow",update);
update();
