// The generated route cards and links are also readable without script.
const map=document.getElementById("javea-kartta");
if(map){
  const all=selector=>[...map.querySelectorAll(selector)];
  const modes=all("[data-jm-mode]");
  const layers=all("[data-jm-layer]");
  const pins=all("[data-jm-pin]");
  const lines=all("[data-jm-line]");
  const cards=all("[data-jm-panel]");
  const select=map.querySelector("#jm-stop");
  const find=id=>cards.find(el=>el.id===id);
  let region=find("alue-3");
  let stop=find(region.dataset.pair);
  const target=id=>id==="kenttapysakit"?stop:id==="javea-kartta"?region:find(id);
  const status=document.createElement("span");
  status.setAttribute("role","status");
  status.className="jm-status";
  map.append(status);
  function show(card,write=false){
    const mode=card.dataset.jmPanel;
    if(mode==="areas"){
      region=card;
      stop=find(card.dataset.pair);
    }else stop=card;
    select.value=stop.id;
    for(const b of modes)b.setAttribute("aria-pressed",String(b.dataset.jmMode===mode));
    for(const group of layers)group.hidden=group.dataset.jmLayer!==mode;
    for(const pin of pins){
      if(pin.dataset.jmPin===card.id)pin.setAttribute("aria-current","location");
      else pin.removeAttribute("aria-current");
    }
    for(const g of lines)g.classList.toggle("jm-active",g.dataset.jmLine===card.id);
    for(const item of cards)item.hidden=item!==card;
    map.querySelector(".jm-places").hidden=mode!=="areas";
    map.querySelector(".jm-stops").hidden=mode!=="stops";
    for(const a of document.querySelectorAll('.jx-options a[href^="#alue-"]')){
      if(a.hash==="#"+region.id)a.setAttribute("aria-current","location");
      else a.removeAttribute("aria-current");
    }
    const advice=document.getElementById("jx-advice");
    if(advice){
      advice.hidden=false;
      advice.textContent=mode==="stops" ? card.querySelector("h3").textContent+" · Tarkista, pääsetkö pysäkiltä perille kävellen myös matkalaukkujen kanssa." : {
        "javea-bussiasema":"Bussiasema · Sant Bertomeun kirkolle on noin puoli kilometriä. Tarkista erikseen, missä lentokenttäkyytisi pysähtyy.",
        "alue-1":"Vanhakaupunki · Tarkista paluumatka rannalta. Kirkolle päin kävellessä viimeinen osuus on ylämäkeä.",
        "alue-2":"Satama · Etsi kartalta Duanes de la Mar ja La Gravan ranta. Arenalin hiekkaranta on noin 2,3 km:n päässä La Gravasta.",
        "alue-3":"Arenal · Etsi kartalta Platja de l’Arenal. Jos haluat hiekkarannalle, pelkkä maininta merinäköalasta ei kerro kävelymatkaa."
      }[region.id];
    }
    status.textContent=card.querySelector("h3").textContent+". "+card.querySelector("p").textContent;
    if(write)history.replaceState(history.state,"","#"+card.id);
  }
  function locate(){
    const direct=target(location.hash.slice(1));
    if(!direct)return;
    show(direct);
    map.scrollIntoView({block:"start",behavior:"instant"});
  }
  map.querySelector(".jm-modes").hidden=false;
  select.parentElement.hidden=false;
  show(target(location.hash.slice(1))||region);
  map.classList.add("jm-on");
  for(const b of modes)b.addEventListener("click",()=>show(b.dataset.jmMode==="areas"?region:stop,true));
  select.addEventListener("change",()=>show(find(select.value),true));
  document.addEventListener("click",event=>{
    if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    const link=event.target.closest('a[href^="#"]');
    if(!link)return;
    const card=target(link.hash.slice(1));
    if(!card)return;
    event.preventDefault();
    if(link.dataset.jmPin){
      show(card,true);
    }else{
      if(location.hash!==link.hash)history.pushState(history.state,"",link.hash);
      show(card);
      map.scrollIntoView({block:"start",behavior:"instant"});
      pins.find(a=>a.dataset.jmPin===card.id).focus({preventScroll:true});
    }
  });
  window.addEventListener("hashchange",locate);
  if(target(location.hash.slice(1)))requestAnimationFrame(locate);
}
