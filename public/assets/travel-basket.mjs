import {amount} from "./holiday-comparison.mjs";

const cases=[
  ["maaliskuussa",6,2,0,0,230,19,0],
  ["huhtikuussa",6,2,0,1,250,20,45],
  ["helmikuussa",6,2,2,1,250,16,108],
  ["tammikuussa",29,2,0,0,225,"17,50",120]
];
const places=[["alicante","Alicante",940],["fuengirola","Fuengirola",540],["torrevieja","Torrevieja",1400]];

export function setupBasket(apply,money){
  const el=k=>document.getElementById("kori-"+k);
  const panel=document.getElementById("matkakori");
  const open=()=>{if(location.hash==="#matkakori")panel.open=true;};
  open();
  window.addEventListener("hashchange",open);
  el("static").hidden=true;
  let customLimit=false;
  el("limit").oninput=()=>{customLimit=true;};
  el("case").onchange=()=>{
    const [, ...values]=cases[el("case").selectedIndex];
    ["nights","adults","children","type","flight","food","extra"].forEach((key,i)=>{
      if(key==="type")el(key).selectedIndex=values[i];
      else el(key).value=values[i];
    });
    if(!customLimit)el("limit").value=[1500,1500,2800,3000][el("case").selectedIndex];
    el("malaga").value=el("flight").value;
    el("mode").selectedIndex=0;
    el("car").value="";
    render();
  };
  function render(){
    const drive=el("mode").selectedIndex===1;
    const hotel=el("type").selectedIndex===1;
    el("car").parentElement.hidden=!drive;
    const month=cases[el("case").selectedIndex][0];
    const guide=document.createElement("a");
    guide.href="/artikkelit/espanja-"+month+"/";
    guide.textContent="Espanja "+month;
    el("tip").replaceChildren(guide," · ",hotel?"Tarkista, kuuluuko aamiainen hintaan.":"Varaa rahaa myös loppusiivoukseen.",drive?" Sisällytä auton hintaan polttoaine ja pysäköinti. Auto korvaa kenttäkyydit.":"");
    const result=el("results"),sum=el("sum");
    result.replaceChildren();
    let valid=true;
    function parse(key,min,max){
      const field=el(key);
      const value=max?(/^\d{1,2}$/.test(field.value.trim())?Number(field.value):null):amount(field.value);
      const ok=value!==null&&(!max||value>=min&&value<=max);
      field.setAttribute("aria-invalid",String(!ok));
      valid&&=ok;
      return value;
    }
    const nights=parse("nights",1,89),adults=parse("adults",1,12),children=parse("children",0,12);
    const limit=parse("limit"),extra=parse("extra"),car=drive?parse("car"):0;
    const people=adults+children,days=nights+1;
    const alc=parse("flight")*people,agp=parse("malaga")*people,food=parse("food")*people;
    if(!valid||Math.max(alc,agp)>9999999||food>9999999){
      sum.textContent=valid?"Lentojen tai päivän ruoan yhteishinta ylittää 99 999,99 euroa.":"Täytä korostetut kentät. Merkitse 0, jos kulua ei ole.";
      return;
    }
    const fixed=days*food+extra+car;
    sum.textContent=days+" päivää · Ruoka "+money(food*days)+(drive?", auto "+money(car):"")+" ja lisäkulut "+money(extra)+".";
    for(const [city,name,fare] of places){
      const transfer=drive?0:people*fare;
      const flight=city==="fuengirola"?agp:alc;
      const left=limit-fixed-transfer-flight;
      const row=document.createElement("div");
      const title=document.createElement("strong"),cost=document.createElement("span"),rate=document.createElement("b");
      title.textContent=name;
      cost.textContent="Lennot "+money(flight)+(drive?"":" · "+(city==="torrevieja"?"Bussi (arvio) ":city==="alicante"?"Bussi ":"Juna ")+money(transfer)+" meno–paluu");
      rate.textContent=left>0?"Enintään "+money(Math.floor(left/nights))+" / yö":left<0?"Puuttuu "+money(-left):"Majoitukseen jää 0 €";
      const note=document.createElement("span");
      note.textContent=left>0?(hotel?"Huoneisiin":"Huoneistoon")+" yhteensä "+money(left):"Jo ennen majoitusta";
      row.append(title,cost,rate,note);
      if(left>=nights){
        const button=document.createElement("button");
        button.type="button";
        button.textContent="Vertaa majoitusta";
        button.setAttribute("aria-label","Vertaa majoitusta · "+name);
        button.onclick=()=>apply({city,days,adults,children,limit,flight,transfer,shop:hotel?0:food,meal:hotel?food:0,car,other:extra});
        row.append(button);
      }
      result.append(row);
    }
  }
  el("app").addEventListener("input",render);
  const monthIndex=["3","4","2","1"].indexOf(new URLSearchParams(location.search).get("kori"));
  if(monthIndex>=0){
    el("case").selectedIndex=monthIndex;
    el("case").onchange();
  }
  el("app").hidden=false;
  render();
}
