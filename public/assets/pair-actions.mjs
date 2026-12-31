import {fits,sendPair} from "./pair-transfer.mjs";

export function pairActions(root,money){
  const byId=id=>root.querySelector("#pair-"+id);
  const names=[...root.querySelectorAll(".plan-pick button")].map(b=>b.textContent);
  const lei=names[0]==="Almería";
  const send=byId("transfer"),copy=byId("copy"),save=byId("download");
  const hint=byId("hint"),status=byId("notice"),summary=byId("text");
  let current=null;
  byId("actions").hidden=false;
  send.onclick=()=>{
    if(!sendPair(current)){
      status.textContent="Siirto ei onnistunut. Kopioi luvut ja avaa budjettilaskuri alla olevasta linkistä.";
      summary.hidden=false;
      return;
    }
    const [a,b]=current.cities;
    location.assign("/budjetti/?kohde="+a+"&verrokki="+b+"&esimerkki=pari#lomavertailu");
  };
  copy.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(summary.value);
      status.textContent="Vertailu kopioitu. Voit liittää sen viestiin.";
    }catch{
      summary.hidden=false;
      summary.focus();
      summary.select();
      status.textContent="Kopioi valittu teksti.";
    }
  };
  save.onclick=()=>{
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([summary.value],{type:"text/plain;charset=utf-8"}));
    a.download="Espanjaopas-"+current.cities.join("-")+".txt";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };
  return (pair,totals,context)=>{
    current=pair;
    status.textContent="";
    summary.value="";
    summary.hidden=true;
    send.disabled=!fits(pair);
    copy.disabled=save.disabled=!pair;
    if(!pair){
      hint.textContent="Täytä kummankin kohteen hinnat. Merkitse 0, jos kulu sisältyy hintaan tai sitä ei ole.";
      return;
    }
    const party=pair.adults+(pair.adults===1?" aikuinen":" aikuista")+(pair.children?" ja "+pair.children+(pair.children===1?" lapsi":" lasta"):"");
    const duration=pair.nights+(pair.nights===1?" yö":" yötä");
    hint.textContent=send.disabled?"Voit tallentaa vertailun. Budjettiin mahtuu enintään 89 yötä ja 99 999,99 € kuluriviä kohti.":
      duration+" · "+party+". Budjettilaskurissa matkapäiviä on yksi enemmän kuin öitä. "+(lei?"Yhteiset kulut siirtyvät muihin kuluihin.":"Ruoka ja retket siirtyvät muihin kuluihin. Majoituksessa ovat mukana lisämaksut.");
    const lines=[names.join(" vai ")+"?",context.trim(),lei?duration+" · "+party:party];
    pair.costs.forEach((c,i)=>{
      lines.push("",names[i]+" · "+money(totals[i]),"Majoitus "+money(c.stay),
        (lei?"Autovuokra ja auton kulut "+money(c.car):"Lennot "+money(c.flight)),
        "Kyydit ja muu liikkuminen "+money(c.transfer),
        (lei?"Yhteiset kulut ":"Ruoka, retket ja muut menot ")+money(c.other));
    });
    lines.push("","Hintaero "+money(Math.abs(totals[0]-totals[1])),"https://espanjaopas.fi"+location.pathname);
    summary.value=lines.join("\n");
  };
}
