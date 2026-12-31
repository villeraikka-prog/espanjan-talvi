import {asEuros} from "./pair-transfer.mjs";
import { cents } from "./airport-routes.mjs";
import { cityName, euros } from "./journey.mjs";

const fields = {
  flight:"Lennot", stay:"Majoitus", transfer:"Kyydit", visit:"Retket ja liput",
  car:"Vuokra-auto", other:"Muut kulut", shop:"Kauppa / pv", meal:"Ulkona syöminen / pv"
};

// Accept the Finnish thousands separator, including nonbreaking spaces pasted from the summary.
export function amount(raw){
  const value=raw.trim();
  return cents(/^\d{1,2}[ \u00a0\u202f]\d{3}([.,]\d{1,2})?$/.test(value)?value.replace(/\s/,""):value);
}

export function payments(total, paid, flight, stay, before=null) {
  const due=before??Math.max(0,flight+stay-paid);
  if(paid>total || due>total-paid) return null;
  return {due,local:total-paid-due};
}

export function balance(total, limit, incomplete) {
  if(limit==null) return "";
  const rest=limit-total;
  if(rest<0)return "Yli budjetin "+euros(-rest);
  if(incomplete)return "Budjetti tarkentuu, kun täytät kaikki kulut.";
  return rest===0?"Tasan budjetissa":"Budjetista jää "+euros(rest);
}

export function setupComparison(el, holiday, refresh) {
  const first=el("city"), second=el("alt");
  const box=document.getElementById("lomavertailu");
  const keys=Object.keys(fields);
  let other={paid:"",before:"",sample:false,verified:false};
  const rows=keys.map(key=>{
    const row=el("rows").insertRow();
    const label=document.createElement("th");
    label.scope="row";
    label.textContent=fields[key];
    row.append(label);
    const original=row.insertCell();
    const input=document.createElement("input");
    input.inputMode="decimal";
    input.autocomplete="off";
    input.placeholder="€";
    input.id="compare-"+key;
    input.setAttribute("aria-label",fields[key]+", toinen kohde (€)");
    row.insertCell().append(input);
    return {key,original,input};
  });
  const hasOther=()=>rows.some(({input})=>input.value.trim())||other.paid||other.before;
  const clear=()=>{
    for(const {input} of rows) input.value="";
    other={paid:"",before:"",sample:false,verified:false};
  };
  let previous=second.value;
  box.addEventListener("input",e=>{
    if(e.target!==second){
      other.verified=false;
      refresh();
    }
  });
  second.addEventListener("change",()=>{
    if(hasOther() && !confirm("Tyhjennetäänkö toisen kohteen hinnat ja maksutiedot?")){
      second.value=previous;
      refresh();
      return;
    }
    clear();
    previous=second.value;
    refresh();
  });
  el("copy").onclick=()=>{
    if(hasOther() && !confirm("Korvataanko toisen kohteen hinnat? Jo maksettu summa ja maksuaikataulu nollataan."))return;
    clear();
    for(const {key,input} of rows)input.value=el(key).value;
    other.sample=true;
    refresh();
  };
  function swap(showOffers=false){
    const active={paid:el("paid").value,before:el("before").value,
      sample:!el("sample").hidden,verified:el("verified").checked};
    for(const {key,input} of rows)[el(key).value,input.value]=[input.value,el(key).value];
    [first.value,second.value]=[second.value,first.value];
    previous=second.value;
    el("paid").value=other.paid;
    el("before").value=other.before;
    el("sample").hidden=!other.sample;
    el("verified").checked=other.verified;
    other=active;
    el("plan-note").textContent="Kohteet vaihdettu. Tarkista maksutiedot ennen tallennusta.";
    first.dispatchEvent(new Event("change"));
    const target=showOffers?el("majoitushaku"):first;
    target.focus({preventScroll:true});
    (showOffers?target:el("app")).scrollIntoView({block:"start"});
  }
  el("swap").onclick=()=>swap();
  const searches=document.createElement("div");
  searches.className="loma-tools";
  const stayLink=document.createElement("a"),swapLink=document.createElement("button");
  stayLink.href="#loma-majoitushaku";
  swapLink.type="button";
  swapLink.onclick=()=>swap(true);
  searches.append(stayLink,swapLink);
  el("assumption").after(searches);
  const display=()=>{
    if(location.hash==="#lomavertailu"){
      box.open=true;
      box.scrollIntoView({block:"start"});
    }
  };
  box.hidden=false;
  window.addEventListener("hashchange",display);
  for(const link of document.querySelectorAll('a[href="#lomavertailu"]')){
    link.addEventListener("click",()=>box.open=true);
  }
  display();

  function render({days,adults,children,limit,costs,valid}){
    const same=first.value && first.value===second.value;
    const hint=el("compare-hint");
    hint.textContent=!first.value?"Valitse ensin lomakohde laskurista.":same?"Valitse kaksi eri kohdetta.":
      !second.value?"":!valid?"Tarkista ensimmäisen kohteen luvut.":days+" pv · "+(adults+children)+" hlö · "+(limit==null?"Budjettia ei ole asetettu":"Yhteinen budjetti "+euros(limit));
    el("sheet").hidden=!first.value||!second.value||!!same;
    if(el("sheet").hidden)return;
    const a=cityName(first.value), b=cityName(second.value);
    stayLink.textContent=a+" · Katso majoitukset";
    swapLink.textContent="Vaihda kohteiden paikat ja katso majoitukset · "+b;
    el("first").textContent=a;
    el("second").textContent=b;
    el("swap").textContent="Siirrä laskuriin · "+b;
    const right={paid:0};
    for(const {key,input,original} of rows){
      original.textContent=costs[key]==null?"—":euros(costs[key]);
      right[key]=amount(input.value);
      input.setAttribute("aria-invalid",String(!!input.value.trim()&&right[key]===null));
    }
    const show=(name,id,values)=>{
      const missing=keys.some(k=>values[k]===null);
      const total=valid?holiday(days,adults,children,Object.fromEntries(Object.entries(values).map(([k,v])=>[k,v??0]))).total:null;
      const sum=total===null?"—":euros(total)+(missing?" (kesken)":"");
      el(id+"-sum").textContent=name+" · "+sum+(limit!=null && total!==null && !missing?"\n"+balance(total,limit,false):"");
      return missing?null:total;
    };
    const x=show(a,"first",costs), y=show(b,"second",right);
    el("difference").textContent=!valid?"Tarkista laskurin tiedot.":
      rows.some(r=>r.input.getAttribute("aria-invalid")==="true")?"Tarkista toisen kohteen hinnat. Käytä enintään kahta desimaalia.":
      x===null||y===null?"Täytä molempien kohteiden kulut. Merkitse 0, jos kuluja ei ole.":
      x===y?"Matkat maksavat yhtä paljon.":(x<y?a:b)+" on "+euros(Math.abs(x-y))+" edullisempi.";
    el("assumption").textContent=other.sample||!el("sample").hidden?
      "Mukana on esimerkkihintoja tai kopioituja summia. Tarkista molempien matkojen hinnat.":"Vertailussa käytetään koko matkan hintaa riippumatta siitä, mitä olet jo maksanut.";
  }
  function importCosts(costs){
    clear();
    for(const {key,input} of rows)input.value=asEuros(costs[key]);
    other.sample=true;
  }
  return {render,importCosts,invalidate(){other.verified=false},reset(){clear();second.value=previous="";},hasOther};
}
