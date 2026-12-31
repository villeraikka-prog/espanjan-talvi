import {amount} from "./holiday-comparison.mjs";

// All monetary inputs and results are integer cents for the whole party.
export function roomQuote({limit,other,nights,units,fees,reserve,price,nightly}){
  const valid=n=>Number.isSafeInteger(n)&&n>=0;
  if(![other,fees,reserve,nights,units].every(valid)||nights<1||nights>90||
     units<1||units>12||[limit,price].some(v=>v!==null&&!valid(v)))return null;
  const count=nights*units;
  const available=limit===null?null:limit-other-reserve-fees;
  const cap=available===null||available<0?null:Math.floor(available/count);
  const stay=price===null?null:price*(nightly?count:1)+fees;
  const total=stay===null?null:other+stay;
  const left=total===null||limit===null?null:limit-total-reserve;
  return {available,cap,stay,total,left};
}

export function setupRoom(update,money){
  const el=id=>document.getElementById("room-"+id);
  const main=id=>document.getElementById("loma-"+id);
  const fields=["units","fees","reserve","price","mode"];
  const reset=()=>{for(const key of fields)el(key).value=key==="units"?"1":key==="mode"?"night":"";};
  let next=null;
  el("apply").onclick=()=>{
    if(next===null)return;
    const field=main("stay");
    if(field.value.trim()&&amount(field.value)!==next&&!confirm("Korvataanko laskurin majoitushinta? Tarkista myös jo maksettu summa."))return;
    field.value=(next/100).toFixed(2).replace(".",",");
    field.dispatchEvent(new Event("input",{bubbles:true}));
    field.focus();
  };
  el("mode").onchange=()=>{
    el("price").value="";
    update();
    el("price").focus();
  };
  el("box").addEventListener("input",update);
  function render({limit,other,nights,missing,city}){
    next=null;
    const nightly=el("mode").value==="night";
    const units=Number(el("units").value);
    el("label").textContent=nightly?"Hinta / huone / yö (€)":"Koko majoituksen hinta (€)";
    const values={};
    for(const key of ["fees","reserve","price"]){
      const f=el(key);
      values[key]=f.value.trim()?amount(f.value):key==="price"?null:0;
      f.setAttribute("aria-invalid",String(!!f.value.trim()&&values[key]===null));
    }
    const invalid=fields.some(key=>el(key).getAttribute("aria-invalid")==="true");
    const q=invalid?null:roomQuote({limit,other,nights,units,nightly,...values});
    el("apply").hidden=true;
    el("title").textContent=!q?"Majoitus":(city?city+" · ":"")+nights+(nights===1?" yö":" yötä")+" · "+units+(units===1?" huone":" huonetta");
    const target=main("target");
    target.replaceChildren();
    target.hidden=!city||limit===null;
    main("place-title").textContent=target.hidden&&city?"Majoitus · "+city:"Majoitus";
    if(!target.hidden){
      if(!q||q.cap===null||q.cap===0){
        target.textContent=city+" · "+(!q?"Tarkista kulut ja öiden määrä ennen hakua.":"Yöhintaan ei jää rahaa. Tarkista matkabudjetti ja muut kulut.");
      }else{
        const line=(tag,text)=>{
          const item=document.createElement(tag);
          item.textContent=text;
          target.append(item);
        };
        line("span",city+" · "+(missing?"Alustava hintaraja":"Hintaraja")+" · "+nights+(nights===1?" yö":" yötä")+" · "+units+(units===1?" huone":" huonetta"));
        line("strong",money(q.cap)+(units>1?" / huone / yö":" / yö"));
        line("span","Majoitus maksuineen enintään "+money(q.available+values.fees)+".");
        const stay=amount(main("stay").value);
        if(stay!==null&&!missing){
          const margin=q.available+values.fees-stay;
          line("small",margin===0?"Laskurin majoitushinta osuu täsmälleen rajaan.":"Laskurin majoitushinta "+(margin>0?"alittaa":"ylittää")+" rajan "+money(Math.abs(margin))+".");
        }
        if(values.fees)line("small","Yöhintarajassa on huomioitu erilliset maksut ("+money(values.fees)+").");
        if(values.reserve)line("small","Varalle jää "+money(values.reserve)+".");
        if(missing)line("small","Täytä puuttuvat matkakulut tai merkitse niihin 0.");
      }
    }
    if(limit!==null&&(invalid||values.reserve||values.fees||units!==1)){
      const message=!q?"Tarkista majoitusbudjetin tiedot.":q.cap===null?"Budjetti ei riitä valituilla kuluilla.":
        (missing?"Alustava hintaraja":"Hintaraja")+" "+money(q.cap)+" / huone / yö. Majoitus lisämaksuineen enintään "+money(q.available+values.fees)+".";

      main("ceiling").textContent=message;
      main("find").hidden=!q||q.cap===null||q.cap===0;
    }
    el("cost").textContent="";
    el("note").textContent="";
    if(!q){
      el("rate").textContent="—";
      el("note").textContent=invalid?"Tarkista hinnat. Anna 0–99 999,99 euroa.":nights===0?"Yöhinnan laskemiseen tarvitaan vähintään yksi yö.":"Tarkista matkan kulut ja yöpymisten määrä yllä.";
      return;
    }
    el("rate").textContent=limit===null?"Aseta matkabudjetti":q.cap===null?"Budjetti ei riitä":money(q.cap)+" / huone / yö";
    const notes=[];
    if(missing)notes.push("Alustava arvio. Täytä puuttuvat matkakulut tai merkitse niihin 0.");
    if(limit===null)notes.push("Lisää budjetti yllä, niin näet huoneen enimmäishinnan.");
    else if(q.available<0)notes.push("Muut kulut, lisämaksut ja vararaha ylittävät budjetin "+money(-q.available)+" jo ennen huonehintaa.");
    else notes.push("Huoneisiin jää "+money(q.available)+" lisämaksujen ja vararahan jälkeen.");
    if(q.stay!==null){
      el("cost").textContent="Majoitus "+money(q.stay)+" · koko matka "+money(q.total);
      if(q.left!==null)notes.push(q.left<0?"Hinta ylittää rajan "+money(-q.left)+".":q.left===0?"Hinta osuu täsmälleen rajaan.":"Hintarajaan jää "+money(q.left)+".");
      if(q.stay<=9999999){
        next=q.stay;
        el("apply").hidden=false;
        el("apply").textContent="Siirrä "+money(q.stay)+" laskuriin";
      }else notes.push("Laskuriin voi siirtää enintään 99 999,99 €.");
    }
    el("note").textContent=notes.join(" ");
  }
  return {render,reset,changeCity:()=>{el("price").value="";}};
}
