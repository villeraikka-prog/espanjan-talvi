// Mirror the detailed calculator. All amounts come from its validated cent values.
const get=id=>document.getElementById("door-"+id);
const money=new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const fmt=n=>money.format(n/100);
let ready=false;
export function showDoor({rail,people,tickets,price,area,direct,kind}){
  const tool=get("tool");
  if(!tool)return;
  const field=id=>document.getElementById((rail?"ride-":"fare-")+id);
  const links=[...document.querySelectorAll(rail?"#c1-asemat nav a":"#maaranpaa nav a")];
  const selected=links.findIndex(a=>a.getAttribute("aria-current")==="true");
  if(selected<0)return;
  if(!ready){
    ready=true;
    get("area").replaceChildren(...links.map((a,i)=>new Option(a.textContent.trim(),i)));
    get("people").replaceChildren(...[...field("people").options].map(o=>new Option(o.text,o.value)));
    get("area").onchange=()=>links[get("area").selectedIndex].click();
    const update=(name,value)=>{
      field(name).value=value;
      field(name).dispatchEvent(new Event("input",{bubbles:true}));
    };
    get("people").onchange=()=>update("people",get("people").value);
    get("cost").oninput=()=>update("onward",get("cost").value);
    get("walk").onclick=()=>update("onward","0");
    get("fallback").hidden=true;
    tool.hidden=false;
  }
  get("area").value=selected;
  get("people").value=people;
  const cost=field("onward").value;
  if(get("cost").value!==cost)get("cost").value=cost;
  const pattern=rail?/^\d{1,5}([,.]\d{1,2})?$/:/^\d{1,4}([,.]\d{1,2})?$/;
  const bad=!!cost.trim()&&!pattern.test(cost.trim());
  get("cost").setAttribute("aria-invalid",String(bad));
  const mode=rail?"Junalla":"Bussilla";
  get("total").textContent=price==null?(tickets==null?"Tarkista lippujen hinta":bad?"Tarkista jatkomatkan hinta":cost.trim()?"Tarkista kyytitarjous":"Pelkkä lippuhinta "+fmt(tickets)):mode+" perille "+fmt(price);
  const group=field("group").checked;
  const fare=tickets==null?"":group?"Liput yhteensä "+fmt(tickets):people+" × "+fmt(tickets/people);
  get("math").textContent=tickets==null?"Anna lippujen hinta alempana.":bad?"Käytä enintään kahta desimaalia.":price==null?fare+" · "+(cost.trim()?"Tarkista hinnat alempana.":"Lisää jatkomatka tai valitse kävely."):fare+(price===tickets?" + jatkomatka 0 €":" + jatkomatka "+fmt(price-tickets));
  get("unit").textContent=price!=null&&people>1?fmt(Math.round(price/people))+" / hlö":"";
  const diff=get("diff");
  diff.hidden=price==null||direct==null;
  if(!diff.hidden){
    const delta=direct-price;
    diff.textContent=kind+" "+fmt(direct)+(delta===0?" · sama hinta.":" · "+fmt(Math.abs(delta))+(delta>0?" enemmän.":" vähemmän."));
  }
  const tip=get("tip");
  const article=document.getElementById(links[selected].hash.slice(1));
  const route=article.querySelector(rail?"p a":"p.route-source a");
  const first=article.querySelector("strong");
  tip.replaceChildren(rail?area+" · ":first.textContent+" · ");
  if(route)tip.append(route.cloneNode(true));
  else tip.append("Tarkista kävelymatka kartalta.");
  tip.append(rail?" · Tarkista vyöhykehinta Renfeltä.":" · L40-lipun esimerkkihinta on 7 €.");
}
