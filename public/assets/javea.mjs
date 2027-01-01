const form=document.querySelector("#ja-form");
const price=cents=>(cents/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
function cents(input) {
  const value=input.value.trim().replace(",",".");
  return /^\d{1,5}(\.\d{1,2})?$/.test(value) ? Math.round(Number(value)*100) : null;
}
function update() {
  const [people,person,end,ride]=form.querySelectorAll("select,input");
  const out=form.querySelector("output");
  const inputs=[person,end,ride];
  for (const field of inputs) {
    const invalid=!(field===ride && !field.value.trim()) && cents(field)===null;
    field.setAttribute("aria-invalid",String(invalid));
  }
  if(form.querySelector('[aria-invalid="true"]')) {
    out.value="Tarkista summa. Käytä enintään viittä numeroa ennen pilkkua ja kahta sen jälkeen, esimerkiksi 29,50.";
    return;
  }
  const total=Number(people.value)*cents(person)+cents(end);
  const delta=cents(ride)-total;
  out.value="Liput ja jatkokyyti yhteensä "+price(total)+". "+(!ride.value.trim()
    ? "Vertaa summaa yksityiskyydin tarjoukseen."
    : !delta ? "Molemmat maksavat yhtä paljon."
    : delta<0 ? "Yksityiskyyti on "+price(-delta)+" halvempi." : "Yksityiskyyti maksaa "+price(delta)+" enemmän.");
}
form.addEventListener("input",update);
form.addEventListener("submit",event=>event.preventDefault());
form.addEventListener("reset",()=>setTimeout(update,0));
form.hidden=false;
update();

const jr=id=>document.getElementById("jr-"+id);
const codes=["alc","vlc"];
const storageKey="espanjaopas.javea.v1";
function quote(code){
  const values=["flight","outCost","backCost"].map(id=>{
    const field=jr(code+"-"+id);
    const n=cents(field);
    field.setAttribute("aria-invalid",String(n===null && !!field.value.trim()));
    return n;
  });
  const [flight,out,back]=values;
  if(values.includes(null)||out+back>9999999)return null;
  return {flight,transfer:out+back,adults:+jr("adults").value,children:+jr("kids").value};
}
function compare(){
  const totals=codes.map(code=>{
    const card=jr(code),q=quote(code);
    const cost=q?q.flight+q.transfer:null;
    card.querySelector(".jr-total").textContent=q?"Lennot ja kyydit "+price(cost):
      card.querySelector('[aria-invalid=true]')?"Tarkista hinnat. Käytä enintään kahta desimaalia.":
      [...card.querySelectorAll("input")].every(e=>e.value.trim())?"Kenttämatkat voivat maksaa enintään 99 999,99 €.":"Täytä kaikki kolme hintaa.";
    card.querySelector(".jr-send").hidden=!q;
    return cost;
  });
  const result=jr("result");
  result.hidden=totals.includes(null);
  const diff=totals[0]-totals[1];
  result.textContent=result.hidden?"":diff===0?"Molemmat reitit maksavat yhtä paljon.":(diff>0?"Valencian":"Alicanten")+" kautta säästät "+price(Math.abs(diff))+" koko seurueelta.";
}
jr("controls").hidden=false;
document.getElementById("javea-menopaluu").addEventListener("input",e=>{
  jr("note").textContent="";
  if(e.target.closest(".jr-leg")&&e.target.tagName==="SELECT")e.target.closest(".jr-leg").querySelector("input").value="";
  if(e.target.matches("#jr-adults,#jr-kids"))jr("note").textContent="Tarkista hinnat uudelle matkustajamäärälle.";
  compare();
});
jr("copy").onclick=()=>{
  const n=+document.getElementById("ja-n").value;
  const unit=cents(document.getElementById("ja-price")),extra=cents(document.getElementById("ja-end"));
  const cost=n*unit+extra;
  if(unit===null||extra===null||cost>9999999||n!==+jr("adults").value + +jr("kids").value){
    jr("note").textContent="Tarkista hinnat ja valitse molempiin laskelmiin sama määrä matkustajia.";
    return;
  }
  jr("alc-out").selectedIndex=0;
  jr("alc-outCost").value=(cost/100).toFixed(2).replace(".",",");
  jr("note").textContent="Alicanten menokyyti "+price(cost)+". Tarkista paluuhinta erikseen.";
  compare();
};
for(const code of codes){
  const card=jr(code);
  card.querySelector("[data-fields]").hidden=false;
  card.querySelector(".jr-send").addEventListener("click",event=>{
    const q=quote(code);
    try{
      if(!q||event.ctrlKey||event.metaKey||event.shiftKey)throw Error();
      sessionStorage.setItem(storageKey,JSON.stringify({...q,time:Date.now()}));
    }catch{
      event.preventDefault();
      card.querySelector(".jr-total").textContent="Avaa budjetti samassa välilehdessä. Jos selain estää siirron, kopioi summat käsin.";
    }
  });
}
window.addEventListener("pageshow",compare);
compare();

const beach=document.querySelector("#rantamatkat form");
if(beach){
  const {near,far,days,rides}=beach.elements;
  const output=beach.querySelector("output");
  function recalculate(){
    const fields=[near,far,days,rides];
    const amounts=fields.map(field=>{
      const raw=field.value.trim();
      const value=field===days ? (/^[1-9]\d{0,2}$/.test(raw)?Number(raw):null) : cents(field);
      field.setAttribute("aria-invalid",String(!!raw && value===null));
      return value;
    });
    const [sand,other,count,ride]=amounts;
    if(beach.querySelector('[aria-invalid=true]')){
      output.value="Anna päivien määräksi 1–999 ja hinnoiksi 0–99 999,99 €.";
      return;
    }
    if(sand===null||other===null||count===null){
      output.value="Anna molemmat majoitushinnat ja rantapäivien määrä.";
      return;
    }
    const premium=sand-other;
    if(ride===null){
      output.value=premium>0?"Rannan vieressä maksat majoituksesta "+price(premium)+" enemmän. Se on noin "+price(premium/count)+" rantapäivää kohti. Lisää kyytien hinta.":"Majoitus rannalla maksaa enintään saman verran. Lisää kyytien hinta.";
      return;
    }
    const total=other+count*ride;
    const diff=total-sand;
    output.value=(!diff?"Vaihtoehdot maksavat yhtä paljon.":(diff>0?"Rannan vieressä":"Kauempana")+" säästät "+price(Math.abs(diff))+".")+" Rannan vieressä "+price(sand)+", kauempana kyyteineen "+price(total)+" (kyydit "+price(count*ride)+").";
  }
  beach.hidden=false;
  beach.addEventListener("input",recalculate);
  beach.addEventListener("reset",()=>setTimeout(recalculate,0));
  beach.addEventListener("submit",event=>event.preventDefault());
  window.addEventListener("pageshow",recalculate);
  recalculate();
}
