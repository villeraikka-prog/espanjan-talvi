import {trips} from "./trip-data.mjs";
import {towns,score,period} from "./week-math.mjs";

const tips={
  alicante:["Postiguetilta kävelet vanhaankaupunkiin. San Juanin rannalle pääset ratikalla.","Postiguet sopii lyhyelle rantapysähdykselle, San Juan pitkälle rantapäivälle."],
  malaga:["Valitse Soho tai vanhakaupunki. Centro Alamedasta pääset junalla lentokentälle.","La Malaguetalta pääset sataman kautta vanhaankaupunkiin."],
  valencia:["Valitse ranta tai keskusta sen mukaan, kummassa vietät enemmän aikaa. Niiden välillä tarvitset usein paikallisliikennettä.","Malvarrosan ranta ja vanhakaupunki ovat eri puolilla kaupunkia."],
  murcia:["Yövy katedraalin lähellä, niin pääset kävellen kauppahalliin ja joenrantaan.","Murcia on sisämaassa. Varaa rannalle erillinen retkipäivä."]
};
const day=86400000;
export function shortlist(data,ids,time,prefs,water,delay){
  const list=[];
  for(const id of ids){
    if(water && id==="murcia")continue;
    for(const start of delay?[time,time+delay*day]:[time]){
      const stats=score(data[id],start,prefs);
      if(stats.ratio===null)continue;
      const place=trips.find(t=>t.id===id);
      const months=[...new Set(Array.from({length:prefs.length},(_,i)=>new Date(start+i*day).getUTCMonth()))];
      const sea=id==="murcia"?[]:months.map(m=>place.year[m][2]);
      list.push({id,start,...stats,sea,ok:!water||sea.every(n=>n>=water)});
    }
  }
  return list.sort((a,b)=>Number(b.ok)-Number(a.ok)||b.ratio-a.ratio||b.average-a.average||a.start-b.start);
}

export function plan(data,ids,time,prefs){
  const get=id=>document.getElementById("plan-"+id);
  const number=id=>Number(get(id).value);
  const water=number("sea"),delay=number("delay");
  const all=shortlist(data,ids,time,prefs,water,delay);
  const picks=all.filter((x,i)=>all.findIndex(y=>y.id===x.id)===i).slice(0,3);
  const adults=number("adults"),children=number("children");
  get("summary").textContent=!picks.length?"Valitse myös rannikkokohde tai poista meriveden lämpöraja. Tarkista, että havaintoja on riittävästi.":
    (water&&!picks[0].ok?"Meri jää kaikissa vaihtoehdoissa alle toiveesi ainakin osan matkasta. ":"")+
    (delay?"Kunkin kohteen suositeltu lähtöpäivä näkyy ensin. ":"")+
    "Matkalla "+(adults===1?"1 aikuinen":adults+" aikuista")+(children?" ja "+children+(children===1?" lapsi":" lasta"):"")+" · "+prefs.length+" päivää.";
  get("cards").innerHTML=picks.map(({id,start,sea,ok,hits,count})=>{
    const alt=all.find(x=>x.id===id&&x.start!==start);
    const temp=sea.map(n=>n.toFixed(1).replace(".",",")+" °C").join(" → ");
    return `<article><h4>${towns[id]}</h4><strong>${period(start,prefs.length)}</strong>
      <p>Päiväsää vastasi toivetta <b>${hits}/${count}</b> vuonna.</p>
      ${alt?`<p class="plan-alt">${period(alt.start,prefs.length)} · ${alt.hits}/${alt.count} vuonna</p>`:""}
      <p>${sea.length?"Meri keskimäärin "+temp+(ok?"":" · alle toiveesi"):"Sisämaassa"}</p>
      <p>${tips[id][get("walk").checked?0:1]}</p>
      ${delay||ids.length>1?`<button type="button" data-pick-trip="${id}" data-date="${start}" aria-label="Vertaa hintoja · ${towns[id]}">Vertaa hintoja</button>`:""}
      <a href="#viikko-${id}">Tarkista matkan hinnat</a>
      <a data-plan-budget="${id}" href="/budjetti/?kohde=${id}&amp;esimerkki=saamatka#lomabudjetti">Laske koko matkan kulut</a></article>`;
  }).join("");
  get("cards").onclick=e=>{
    const link=e.target.closest("[data-plan-budget]");
    if(link)try{
      sessionStorage.setItem("eo:weather",JSON.stringify({city:link.dataset.planBudget,adults,children,days:prefs.length,time:Date.now()}));
    }catch{}
  };
}
