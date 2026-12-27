// Both examples assume the first month's expenses and all one-off costs fall due at the start.
// The deposit is returned in full. Prepayment changes timing, never net cost.
export function payments(plan, rent, prepaid){
  if(!Number.isSafeInteger(rent)||rent<0||rent>plan.monthly)throw new RangeError("Invalid rent");
  const paid=prepaid?rent*(plan.months-1):0;
  const start=plan.upfront+paid;
  const later=plan.monthly+plan.home/plan.months-(prepaid?rent:0);
  return {start,later,paid};
}

export function paymentTable(plans, rents, labels, home, money){
  const block=document.createElement("section");
  block.className="winter-pay";
  block.innerHTML='<h3>Paljonko rahaa tarvitsen alkuun?</h3>'+
    '<p>Ensimmäisen kuukauden menot, kertakulut ja palautettava vakuus. '+(home?"Mukana ovat myös Suomen laskut.":"Suomen laskut puuttuvat.")+' Puskuri on erikseen.</p>';
  const grid=document.createElement("div");
  grid.className="pay-grid";
  for(const [i,p] of plans.entries()){
    const item=document.createElement("div");
    const now=payments(p,rents[i],false), all=payments(p,rents[i],true);
    const heading=document.createElement("h4");
    heading.textContent=labels[i]+" · "+p.months+" kk";
    item.append(heading);
    const list=document.createElement("dl");
    const row=(name,total)=>{
      const line=document.createElement("div");
      const label=document.createElement("dt");
      const value=document.createElement("dd");
      label.textContent=name;value.textContent=money(total);
      line.append(label,value);list.append(line);
    };
    row(p.months>1?"Alussa, jos maksat vuokran kuukausittain":"Ensimmäinen kuukausi",now.start);
    if(p.months>1){
      row("Sen jälkeen kuukaudessa",now.later);
      if(all.paid){
        row("Alussa, jos maksat kaikki vuokrat kerralla",all.start);
        row("Sen jälkeen kuukaudessa",all.later);
      }
    }
    item.append(list);
    const tip=document.createElement("p");
    tip.textContent=all.paid?"Koko vuokran ennakkomaksu sitoo alussa "+money(all.paid)+" enemmän. Matkan hinta pysyy samana.":
      "Tarkista vuokran ja vakuuden maksupäivät tarjouksesta.";
    item.append(tip);
    grid.append(item);
  }
  block.append(grid);
  return block;
}
