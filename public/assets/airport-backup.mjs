import {transferMargin} from "./airport-routes.mjs";

export function margins(landing,walk,departure,tomorrow,alternative,following){
  const first=transferMargin(landing,walk,departure,tomorrow);
  if(first===null||(!tomorrow&&departure<landing))return null;
  const second=transferMargin(landing,walk,alternative,following);
  const invalid=second!==null&&second<=first;
  const rows=[0,30,60].map(delay=>({
    delay,first:first-delay,second:second===null||invalid?null:second-delay
  }));
  return {invalid,rows};
}

export function updateBackup(field){
  const root=field("backup");
  if(!root)return;
  const data=margins(field("time").value,Number(field("delay").value),field("depart").value,field("next").checked,field("later").value,field("tomorrow").checked);
  const table=field("cases");
  const hint=field("hint");
  table.hidden=!data;
  field("later").setAttribute("aria-invalid",String(!!data?.invalid));
  if(!data){
    hint.textContent="Anna ensin laskeutumisaika ja ensimmäisen vuoron lähtöaika. Tarkista myös lähtöpäivä.";
    return;
  }
  const clock=(id,day)=>field(id).value.replace(":",".")+(field(day).checked?" (+1)":"");
  const fallback=data.rows[0].second!==null;
  field("target").textContent=clock("depart","next");
  field("other").textContent=fallback?clock("later","tomorrow"):"Varavuoro";
  const label=n=>n===null?"–":n<0?"Myöhässä":n===0?"0 min":n<60?n+" min":Math.floor(n/60)+" h"+(n%60?" "+n%60+" min":"");
  data.rows.forEach(({first,second},i)=>{
    [first,second].forEach((value,k)=>{
      const cell=table.tBodies[0].rows[i].cells[k+1];
      cell.textContent=label(value);
      cell.dataset.state=value===null?"empty":value<=0?"miss":value<15?"tight":"open";
    });
  });
  hint.textContent=data.invalid?"Varavuoron pitää lähteä ensimmäisen vuoron jälkeen. Tarkista kellonaika ja päivä.":
    !fallback?"Lisää myöhempi lähtö, jos haluat verrata kahta vuoroa.":
    data.rows[0].second<=0?"Et ehdi arviosi mukaan kumpaankaan vuoroon. Tarkista myöhempi lähtö tai suora kyyti.":
    data.rows[1].second<15?data.rows[1].second<=0?"Jos lento myöhästyy puoli tuntia, et ehdi varavuoroon.":"Jos lento myöhästyy puoli tuntia, varavuoroon jää alle 15 minuuttia.":
    "Jos lento myöhästyy puoli tuntia, varavuoroon jää arviolta "+label(data.rows[1].second)+".";
}
