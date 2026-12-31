import {makePair,sendPair} from "./pair-transfer.mjs";
import {amount} from "./holiday-comparison.mjs";
const el=k=>document.getElementById("fb-"+k);
const go=document.getElementById("pair-transfer");
const tool=document.getElementById("pair-tool");
const euro=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:n%100?2:0});
function update(){
  go.disabled=true;
  const note=el("note"),totals=el("totals");
  totals.replaceChildren();
  let bad=false;
  const [a,c]=[0,1].map(i=>{
    const f=el("p"+i),err=!f.value||!f.validity.valid;
    f.setAttribute("aria-invalid",String(err));
    bad ||= err;
    return Number(f.value);
  });
  const peopleError=bad;
  const rows=[0,1].map(i=>{
    const row={};
    for(const k of ["flight","stay","transfer","meal","other"]){
      const f=el(k+i);
      row[k]=amount(f.value);
      bad ||= row[k]===null;
      f.setAttribute("aria-invalid",String(row[k]===null));
    }
    return row;
  });
  if(bad){
    note.textContent=peopleError?"Valitse 1–12 aikuista ja 0–12 lasta.":"Täytä hinnat välillä 0–99 999,99 €. Merkitse 0, jos kulu sisältyy hintaan.";return;
  }
  const sums=rows.map(({flight,stay,transfer,meal,other},i)=>{
    const total=flight+stay+transfer+7*meal+other;
    const div=document.createElement("div");
    div.innerHTML=`${i?"Benidorm":"Fuengirola"}<strong>${euro(total)}</strong>${euro(Math.round(total/(a+c)))} / henkilö`;
    totals.append(div);
    return total;
  });
  const diff=sums[0]-sums[1],food=7*(rows[0].meal-rows[1].meal);
  note.textContent=(diff?`${diff>0?"Benidorm":"Fuengirola"} on ${euro(Math.abs(diff))} edullisempi.`:"Matkat maksavat yhtä paljon.")+
    (food?` Erikseen maksettavaan ruokaan kuluu ${food>0?"Benidormissa":"Fuengirolassa"} viikossa ${euro(Math.abs(food))} vähemmän.`:"");
  go.disabled=false;
  return makePair(true,rows,6,a,c,["fuengirola","benidorm"]);
}
tool.oninput=update;
el("reset").onclick=()=>{
  if(!confirm("Korvataanko omat hinnat ja matkustajamäärät esimerkillä?"))return;
  for(const f of tool.querySelectorAll("input"))f.value=f.defaultValue;
  update();
};
go.onclick=()=>{
  const q=update();
  if(!q)return;
  if(sendPair(q))location.assign("/budjetti/?kohde=fuengirola&verrokki=benidorm&esimerkki=pari#lomavertailu");
  else el("help").textContent="Selain esti siirron. Salli välilehden tallennustila ja yritä uudelleen.";
};
tool.hidden=false;
window.addEventListener("pageshow",update);
update();
