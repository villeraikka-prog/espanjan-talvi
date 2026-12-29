const tool=document.querySelector("[data-fit]");
if(tool) {
  const goals=[...tool.querySelectorAll("input")];
  const cards=[...tool.querySelectorAll("[data-fit-score]")];
  const results=tool.querySelector(".fit-results");
  const status=tool.querySelector('[role="status"]');
  function update(){
    const choices=goals.filter(g=>g.checked).map(g=>g.value);
    results.hidden=!choices.length;
    if(!choices.length) return;
    const ranked=cards.map(card=>({
      card,score:choices.reduce((sum,key)=>sum+Number(card.dataset.fitScore[key]),0)
    })).sort((a,b)=>b.score-a.score);
    // Keep all joint first choices. Map order breaks ties for the alternative.
    const shown=ranked.filter((item,index)=>index<2 || item.score===ranked[0].score);
    for(const entry of ranked){
      entry.card.hidden=!shown.includes(entry);
      entry.card.parentElement.append(entry.card);
    }
    const names=shown.map(x=>x.card.querySelector("strong").textContent);
    status.textContent=ranked[0].score===ranked[1].score
      ? "Yhtä sopivia · "+names.join(" ja ")
      : "Sopivin alue · "+names[0];
  }
  tool.addEventListener("change",update);
  tool.querySelector("button").addEventListener("click",()=>{
    goals.forEach(g=>g.checked=false);
    update();
    goals[0].focus();
  });
  tool.hidden=false;
  update();
  window.addEventListener("pageshow",update);
}
