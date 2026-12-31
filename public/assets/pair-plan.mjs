import {pairActions} from "./pair-actions.mjs";
export function createPlan(){
  const root=document.getElementById("matkasuunnitelma");
  if(!root)return ()=>{};
  const buttons=[...root.querySelectorAll("button[aria-controls]")];
  const cards=buttons.map(b=>document.getElementById(b.getAttribute("aria-controls")));
  const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
  function select(index){
    cards.forEach((card,i)=>{
      card.hidden=i!==index;
      buttons[i].setAttribute("aria-pressed",String(index===i));
    });
  }
  buttons.forEach((b,i)=>b.addEventListener("click",()=>select(i)));
  root.querySelector(".plan-pick").hidden=false;
  root.querySelectorAll(".plan-edit").forEach(a=>a.hidden=false);
  select(0);
  const actions=pairActions(root,money);
  return ({totals,context="",area,tip,extra=[],pair=null}={})=>{
    actions(pair,totals,context);
    cards.forEach((card,i)=>{
      const label=card.querySelector("h3 span");
      const intro=card.querySelector("h3 + p");
      if(!i && area){label.textContent=area;intro.textContent=tip;}
      const status=card.querySelector("[role=status]");
      let line="Täytä laskurin hinnat, niin näet koko seurueen kulut ja hintaeron.";
      if(totals){
        const diff=totals[i]-totals[1-i];
        line=money(totals[i])+" koko seurueelta. "+(diff===0?"Kumpikin matka maksaa saman verran.":diff>0?
          "Tämä vaihtoehto maksaa "+money(diff)+" enemmän.":
          "Säästät "+money(-diff)+".");
      }
      const threshold=card.querySelector(".pair-threshold");
      threshold.hidden=!pair||!totals;
      threshold.replaceChildren();
      if(pair&&totals){
        const maxStay=pair.costs[i].stay+totals[1-i]-totals[i];
        if(maxStay<0)threshold.textContent="Muut kulut ylittävät toisen matkan hinnan jo ilman majoitusta.";
        else{
          const figure=document.createElement("strong"),note=document.createElement("small");
          figure.textContent=money(Math.floor(maxStay/pair.nights))+" / yö";
          note.textContent="Enintään "+money(maxStay)+" koko ajalta lisämaksuineen. Tällä summalla matkat maksavat yhtä paljon, jos muut kulut eivät muutu.";
          threshold.append("Majoituksen hintaraja koko seurueelle",figure,note);
        }
      }
      status.textContent=[context,line,extra[i]].filter(Boolean).join(" ");
    });
  };
}
