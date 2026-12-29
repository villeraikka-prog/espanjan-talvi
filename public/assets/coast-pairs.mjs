const money=cents=>(cents/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:cents%100?2:0});
export function costs(n,values){
  const [a,b]=[0,3].map(i=>values[i]*n+values[i+1]+values[i+2]);
  return {a,b,title:a===b?"Sama hinta":(a<b?"Benidorm":"Torrevieja")+" on "+money(Math.abs(a-b))+" halvempi"};
}
const duration=m=>m<60?m+" min":Math.floor(m/60)+" t"+(m%60?" "+m%60+" min":"");
export function journeys(days,minutes){
  const trips=city=>days.filter(d=>d===city).length;
  const a=trips("f"), b=trips("m");
  const diff=(a-b)*2*minutes+2*(12-34);
  return {a,b,diff,title:!diff?"Matka-aika on sama":(diff<0?"Málagassa":"Fuengirolassa")+" säästät "+duration(Math.abs(diff))};
}
if(typeof document!=="undefined"){
  const form=document.querySelector("#pair-tool");
  const inputs=[...form.querySelectorAll("input")];
  const output=form.querySelector("output");
  const show=(title,...lines)=>{
    output.replaceChildren(...[title,...lines].map((text,i)=>{
      const el=document.createElement(i?"span":"strong");
      el.textContent=text;
      return el;
    }));
  };
  function update(){
    if(form.dataset.mode==="rail"){
      const minutes=Number(form.querySelector("#minutes").value);
      const days=[...form.querySelectorAll(".pair-days select")].map(s=>s.value);
      const {a,b,title}=journeys(days,minutes);
      const line=(city,count,airport)=>city+" · "+count+(count===1?" retki":" retkeä")+" toiseen kaupunkiin, matkoihin yhteensä "+duration(2*(count*minutes+airport));
      show(title,line("Málaga",a,12),line("Fuengirola",b,34),"Mukana ovat myös molemmat kenttäjunamatkat. Päiviä ilman sovittua kohdetta ei lasketa retkiksi.");
    } else {
      const [n,...values]=inputs.map((input,i)=>{
        const s=input.value.trim().replace(",",".");
        const valid=i?/^\d{1,5}(\.\d{1,2})?$/.test(s):/^(?:[1-9]|[1-8]\d|90)$/.test(s);
        input.setAttribute("aria-invalid",String(!valid));
        return valid?Math.round(Number(s)*(i?100:1)):NaN;
      });
      if(!n||values.some(Number.isNaN))return show("Tarkista hinnat ja yöt","Anna 1–90 yötä ja jokaiseen hintakenttään 0–99 999,99 euroa.");
      const {a,b,title}=costs(n,values);
      show(title,"Benidorm "+money(a)+" · Torrevieja "+money(b),
        a===b?"Valitse mieluisampi ranta ja tarkista peruutusehdot.":"Jos esimerkiksi ruokailuun kuluu halvemmassa kohteessa "+money(Math.abs(a-b))+" enemmän, hinnat ovat tasan.");
    }
  }
  form.addEventListener("input",update);
  form.addEventListener("change",update);
  form.addEventListener("submit",e=>e.preventDefault());
  form.addEventListener("reset",()=>setTimeout(update,0));
  update();
  form.hidden=false;
}
