// Use integer cents throughout. Compare the price for the whole party, never a per-person fare.
const format = new Intl.NumberFormat("fi-FI",{style:"currency",currency:"EUR"});
const money = n=>format.format(n/100);
export function limitText(tickets,direct,kind) {
  if(!Number.isSafeInteger(tickets)||!Number.isSafeInteger(direct)) return "";
  const left=direct-tickets;
  const intro=kind+" "+money(direct)+". ";
  if(left<0) return intro+"Pelkästään liput maksavat "+money(-left)+" enemmän kuin suora kyyti.";
  if(left===0) return intro+"Liput maksavat saman verran. Jokainen maksullinen jatkomatka tekee suorasta kyydistä halvemman.";
  return intro+"Jos jatkokyyti maksaa koko seurueelta "+money(left)+", hinnat ovat tasan. Sen yli suora kyyti on halvempi.";
}

export function luggageMessage(root,passengers) {
  if(!root) return;
  const bags=root.querySelector("[data-bags]").value;
  const seats=root.querySelector("[data-seats]").value;
  const stroller=root.querySelector("[data-pram]").checked;
  const phrase=(n,s,p)=>n==="0"?"":n+" "+(n==="1"?s:p);
  const items=[phrase(bags,"maleta grande","maletas grandes"),stroller?"un carrito de bebé":""].filter(Boolean).join(" y ");
  const party=passengers===1?"El traslado es para una persona.":"Somos "+passengers+" personas.";
  root.querySelector("[data-request]").textContent="Hola. "+party+" Necesito un traslado desde el aeropuerto de "+root.dataset.airport+" hasta [dirección] el [fecha] a las [hora]. "+
    (items?"Llevamos "+items+". ":"")+
    (seats!=="0"?"Necesitamos "+phrase(seats,"silla infantil","sillas infantiles")+" (altura y peso: [datos]). ":"")+
    "¿Hay espacio para todos y cuál es el precio total con los suplementos incluidos? ¿Cuánto tiempo espera el conductor si se retrasa el vuelo? Gracias.";
  root.querySelector("[data-copied]").textContent="";
}
export function setupBags(id) {
  const panel=document.querySelector("[data-airport]");
  if(!panel)return;
  const people=document.getElementById(id+"-people");
  const seats=panel.querySelector("[data-seats]");
  const update=()=>{
    for(const option of seats.options)option.disabled=Number(option.value)>Number(people.value);
    if(Number(seats.value)>Number(people.value))seats.value="0";
    luggageMessage(panel,Number(people.value));
  };
  panel.addEventListener("input",update);
  people.addEventListener("input",update);
  document.getElementById(id+"-reset")?.addEventListener("click",()=>queueMicrotask(update));
  window.addEventListener("pageshow",update);
  if(navigator.clipboard?.writeText){
    const button=panel.querySelector("button");
    button.hidden=false;
    button.addEventListener("click",async()=>{
      try{
        await navigator.clipboard.writeText(panel.querySelector("[data-request]").textContent);
        panel.querySelector("[data-copied]").textContent="Kopioitu.";
      }catch{
        panel.querySelector("[data-copied]").textContent="Valitse viesti ja kopioi se käsin.";
      }
    });
  }
  update();
  panel.hidden=false;
}
