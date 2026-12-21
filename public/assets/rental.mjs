export function money(value){
  const s=value.trim();
  if(!/^\d{1,5}([,.]\d{1,2})?$/.test(s)) return null;
  return Math.round(Number(s.replace(",","."))*100);
}

export function offer(values){
  const [rent,extra,fuel,park,desk,hold,risk]=values.map(money);
  const known=[rent,extra,fuel,park].every(n=>n!==null);
  const invalid=rent!==null && extra!==null && desk!==null && desk>rent+extra;
  return {cost:known?rent+extra+fuel+park:null,
    pickup:invalid||desk===null||hold===null?null:desk+hold,
    risk,invalid,week:[rent,fuel,park,extra]};
}

if(typeof document!=="undefined"){
  const el=id=>document.getElementById("hire-"+id);
  const fmt=n=>n===null?"–":(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:n%100?2:0});
  const inputs=[...el("tool").querySelectorAll("input")];
  const keys=["A","B"];
  function read(k){return offer(inputs.filter(i=>i.dataset.offer===k).map(i=>i.value))}
  function update(){
    const issues=[];
    for(const i of inputs){
      const bad=i.value.trim()!==""&&money(i.value)===null;
      i.setAttribute("aria-invalid",String(bad));
      if(bad)issues.push("Anna summa väliltä 0–99 999,99 € ilman välilyöntejä.");
    }
    const [a,b]=keys.map(k=>{
      const o=read(k);
      if(o.invalid){
        el(k+4).setAttribute("aria-invalid","true");
        issues.push("Tarjous "+k+" – noudossa maksettava osuus ylittää vuokran ja lisäpalvelujen summan.");
      }
      for(const field of ["cost","pickup","risk"])el(field+k).textContent=fmt(o[field]);
      el("use"+k).disabled=o.cost===null||o.invalid;
      return o;
    });
    el("error").textContent=[...new Set(issues)].join(" ");
    const delta=a.cost-b.cost;
    el("diff").textContent=a.cost===null||b.cost===null?"Täytä molempien tarjousten neljä ensimmäistä riviä hintavertailua varten.":delta===0?"Matka maksaa molemmilla yhtä paljon.":(delta<0?"A":"B")+" on "+fmt(Math.abs(delta))+" edullisempi.";
    el("state").textContent=inputs.every(i=>i.value===i.defaultValue)?"Kuvitteellinen esimerkki":"Omat luvut · tarkista myös jäljelle jääneet esimerkkihinnat";
  }
  el("tool").addEventListener("input",update);
  for(const action of ["clear","restore"])el(action).onclick=()=>{
    inputs.forEach(i=>i.value=action==="clear"?"":i.defaultValue);
    update();
    inputs[0].focus();
  };
  for(const k of keys)el("use"+k).onclick=()=>{
    const o=read(k);
    if(o.cost===null||o.invalid)return;
    try{
      sessionStorage.setItem("eo-rental",JSON.stringify({k,values:o.week,at:Date.now()}));
      location.assign("/espanja-ilman-autoa/?kohde="+el("city").value+"&vertailu=auto#autottomuustesti");
    }catch{el("error").textContent="Selain esti siirron. Voit kopioida kulut itse viikon testiin."}
  };
  update();
  el("tool").hidden=false;
}
