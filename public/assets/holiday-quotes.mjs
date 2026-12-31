const key="eo:holiday-quotes:v1";
const fields=["flight","stay","transfer","shop","meal","visit","car","other","paid"];
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const price=v=>v===null||integer(v,0,9999999);
const node=(tag,text)=>{
  const n=document.createElement(tag);n.textContent=text;return n;
};

export function setupQuotes(el,holiday,money,load){
  const area=document.getElementById("omat-tarjoukset"),list=el("library"),feedback=el("feedback");
  const valid=q=>q && typeof q.name==="string" && q.name.length<=48 &&
    [...el("city").options].some(o=>o.value===q.city)&&
    integer(q.days,1,90)&&integer(q.nights,0,90)&&integer(q.adults,1,12)&&integer(q.children,0,12)&&
    price(q.limit)&&price(q.before)&&q.costs&&fields.every(k=>price(q.costs[k]))&&
    q.costs.flight!==null&&q.costs.stay!==null&&typeof q.example==="boolean"&&typeof q.verified==="boolean";
  const read=()=>{
    const data=JSON.parse(localStorage.getItem(key)??"[]");
    if(!Array.isArray(data)||data.length>6||!data.every(valid))throw Error("Invalid quotes");
    return data;
  };
  const sum=q=>holiday(q.days,q.adults,q.children,Object.fromEntries(fields.map(k=>[k,q.costs[k]??0])));
  const group=q=>[q.days,q.nights,q.adults,q.children].join("/");
  const partial=q=>fields.some(k=>k!=="paid"&&q.costs[k]===null);
  const write=rows=>rows.length?localStorage.setItem(key,JSON.stringify(rows)):localStorage.removeItem(key);
  let current=null;
  function refresh(){
    let rows;
    try{rows=read()}catch{feedback.textContent="Tarjouksia ei voitu lukea. Tarkista selaimen tallennusasetukset.";return}
    list.replaceChildren();
    el("saved-link").hidden=area.hidden=el("open").hidden=!rows.length;
    rows.forEach((q,i)=>{
      const result=sum(q),card=document.createElement("article");
      const peers=rows.filter(r=>group(r)===group(q)&&!partial(r));
      const diff=result.total-Math.min(...peers.map(r=>sum(r).total));
      const place=[...el("city").options].find(o=>o.value===q.city);
      const note=partial(q)?"Osa kuluista puuttuu":peers.length<2?"Ei vastaavaa matkaa":diff?"Ero edullisimpaan +"+money(diff):"Edullisin samanpituisista matkoista";
      const flags=[q.example&&!q.verified?"Mukana esimerkkihintoja":"",note].filter(Boolean);
      card.append(node("h4",q.name),node("p",`${q.city?place.text+" · ":""}${q.days} pv / ${q.nights} ${q.nights===1?"yö":"yötä"} · ${q.adults} ${q.adults===1?"aikuinen":"aikuista"}${q.children?" + "+q.children+(q.children===1?" lapsi":" lasta"):""}`),
        node("strong",money(result.total)),node("p",money(result.person)+" / henkilö"),
        node("p",`Lennot ${money(q.costs.flight)} · Majoitus ${money(q.costs.stay)} · Muut kulut ${money(result.total-q.costs.flight-q.costs.stay)}`),
        node("small",flags.join(" · ")));
      const actions=document.createElement("div");
      for(const label of ["Avaa laskurissa","Poista"]){
        const b=node("button",label);b.type="button";b.setAttribute("aria-label",label+" · "+q.name);
        b.onclick=()=>{
          if(label==="Avaa laskurissa"){load(q);return}
          if(!confirm("Poistetaanko tarjous ”"+q.name+"”?"))return;
          try{
            const latest=read();
            if(JSON.stringify(latest[i])===JSON.stringify(q)){latest.splice(i,1);write(latest)}
            refresh();
            (area.hidden?el("examples").querySelector("button"):document.getElementById("trips-heading")).focus();
          }catch{b.textContent="Poisto epäonnistui"}
        };
        actions.append(b);
      }
      card.append(actions);list.append(card);
    });
  }
  el("keep").onclick=()=>{
    const name=el("label").value.trim();
    if(!name){feedback.textContent="Anna tarjoukselle nimi.";el("label").focus();return}
    const q={...current,name,verified:el("verified").checked};
    if(!valid(q)){feedback.textContent="Tarkista laskelma. Syötä lennot ja majoitus tai merkitse 0, jos kulu sisältyy pakettiin.";return}
    try{
      const rows=read();
      if(rows.length>=6){feedback.textContent="Kuusi tarjousta on jo tallessa. Poista yksi ennen uuden lisäämistä.";return}
      rows.push(q);write(rows);refresh();
      feedback.textContent="Tallennettu tähän selaimeen · "+name;
      el("label").value="";el("store").open=false;
    }catch{feedback.textContent="Tallennus ei onnistunut. Tarkista selaimen tallennusasetukset."}
  };
  window.addEventListener("storage",e=>{if(!e.key||e.key===key)refresh()});
  refresh();
  return q=>{
    current=q;
    const box=el("breakdown");
    box.replaceChildren();
    if(!q){box.textContent=el("notice").textContent;return}
    const r=sum(q);
    const rest=r.total-(q.costs.flight??0)-(q.costs.stay??0);
    box.append(node("span",partial(q)?"Täytetyt kulut":"Koko matka"),node("strong",money(r.total)),
      node("p",money(r.person)+" / henkilö · Muut kulut lentojen ja majoituksen lisäksi "+money(rest)));
  };
}
