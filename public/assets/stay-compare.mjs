export const samples = [
  ["Yksin", [76,0,0,0,0,0], [60,6,4,70,10,150]],
  ["Kahdestaan", [110,0,0,0,0,0], [88,10,0,80,16,200]],
  ["Lapsiperhe", [180,0,0,0,0,0], [120,20,10,95,25,300]]
];
export const money = cents => (cents/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:cents%100?2:0});
export function compare(h,a,n){
  const breakDown=([rent,food,ride,fee,extra,deposit])=>{
    const daily=rent+food+ride, fixed=fee+extra;
    return {daily,fixed,total:daily*n+fixed,deposit};
  };
  const hotel=breakDown(h), flat=breakDown(a);
  const gap=hotel.daily-flat.daily, start=hotel.fixed-flat.fixed;
  let tip;
  if (!gap) tip=start===0?"Hinnat ovat samat matkan pituudesta riippumatta.":"Yökohtaiset kulut ovat samat. Hintaero syntyy kertamaksuista.";
  else {
    const first=Math.max(1,Math.floor(-start/gap)+1);
    const name=gap>0?"Loma-asunto":"Hotelli";
    tip=first>90?"Halvempi vaihtoehto ei vaihdu 90 yön aikana.":first===1?name+" on halvempi jo yhdelle yölle.":name+" tulee halvemmaksi, kun viivyt vähintään "+first+" yötä.";
  }
  const diff=hotel.total-flat.total;
  return {hotel,flat,tip,headline:diff===0?"Sama hinta":(diff>0?"Loma-asunto":"Hotelli")+" on "+money(Math.abs(diff))+" halvempi"};
}
const cents=arr=>arr.map(x=>Math.round(x*100));
export const example=(i,n)=>compare(...samples[i].slice(1).map(cents),n);
if(typeof document!=="undefined"){
  const form=document.querySelector("#stay-form");
  const fields=[...form.querySelectorAll("input")];
  const result=form.querySelector("output");
  const buttons=[...form.querySelectorAll("button")];
  function update(){
    const values=fields.map((f,i)=>{
      const s=f.value.trim().replace(",",".");
      const ok=i ? /^(?:\d{1,5}(?:\.\d{1,2})?)$/.test(s)||(!f.required&&!s) : /^(?:[1-9]|[1-8]\d|90)$/.test(s);
      f.setAttribute("aria-invalid",String(!ok));
      return ok?Number(s):NaN;
    });
    const [n,...costs]=values;
    if(values.some(Number.isNaN)){
      result.textContent="Anna 1–90 yötä ja molemmat yöhinnat. Käytä euroissa enintään viittä numeroa ja kahta desimaalia.";
      return;
    }
    const {hotel,flat,headline,tip}=compare(cents(costs.slice(0,6)),cents(costs.slice(6)),n);
    const line=(name,v)=>`<span><b>${name}</b> ${money(v.total)}<small>${n} × ${money(v.daily)} + ${money(v.fixed)}<br>Vakuus erikseen ${money(v.deposit)}</small></span>`;
    result.innerHTML=`<strong>${headline}</strong><span class="stay-pair">${line("Hotelli",hotel)}${line("Loma-asunto",flat)}</span>${tip}`;
  }
  form.addEventListener("input",e=>{
    if(e.target!==fields[0]) buttons.forEach(b=>b.setAttribute("aria-pressed","false"));
    update();
  });
  buttons.forEach((b,i)=>b.addEventListener("click",()=>{
    samples[i].slice(1).flat().forEach((v,j)=>fields[j+1].value=v);
    buttons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
    update();
  }));
  form.addEventListener("submit",e=>e.preventDefault());
  update();
  form.hidden=false;
}
