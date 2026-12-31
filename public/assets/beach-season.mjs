// Match the one-decimal values shown in the sea search, including exact ties.
export function season(year,water,air){
  return year.map(([sea,day])=>sea<water?0:day<air?1:2);
}
export function periods(flags,months){
  const ranges=[];
  flags.forEach((v,i)=>{
    if(v!==2)return;
    const last=ranges.at(-1);
    if(last&&last[1]===i-1)last[1]=i;
    else ranges.push([i,i]);
  });
  return ranges.map(([a,b])=>a===b?months[a]:months[a].slice(0,-3)+"–"+months[b].toLowerCase()).join(", ");
}
export function timeline(flags){
  return flags.map((v,i)=>`<span class="rc-${v}">${i+1}</span>`).join("");
}

if(typeof document!=="undefined"){
  const root=document.getElementById("rantakausi");
  const {months,data}=JSON.parse(document.getElementById("sea-data").textContent);
  const el=id=>document.getElementById("rc-"+id);
  const cards=[...root.querySelectorAll("details[data-coast]")];
  const initial=cards.filter(c=>!c.hidden);
  function render(){
    const water=Number(el("water").value),air=Number(el("air").value);
    const group=el("area").value;
    el("only").hidden=!air;
    let count=0,total=0;
    for(const card of cards){
      const row=data.find(t=>t.id===card.dataset.coast);
      const visible=group==="all"||(!group?initial.includes(card):row.regionId===group);
      card.hidden=!visible;
      if(!visible){card.open=false;continue;}
      total++;
      const flags=season(row.year,water,air);
      const range=periods(flags,months);
      if(range)count++;
      card.querySelector(".rc-line").innerHTML=timeline(flags);
      card.querySelector(".rc-period").textContent=range||"Ei osumia";
      card.querySelectorAll(".rc-year li").forEach((li,i)=>{
        li.className="rc-"+flags[i];
        li.querySelector("small").textContent=["Meri alle rajan","Vain meri","Sopii"][flags[i]];
      });
    }
    el("result").textContent=count?"Sopivia kohteita "+count+"/"+total+". Avaa kohde nähdäksesi lämpötilat.":
      "Yksikään valituista kohteista ei yllä toiveisiisi. Kokeile alempaa lämpörajaa tai vaihda aluetta.";
  }
  el("controls").addEventListener("change",render);
  el("controls").hidden=false;
  render();
  if(location.hash==="#rantakausi")root.scrollIntoView();
}
