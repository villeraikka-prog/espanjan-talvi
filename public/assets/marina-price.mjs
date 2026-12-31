import {makePair,sendPair} from "./pair-transfer.mjs";
const el=id=>document.getElementById("jd-"+id);
const go=document.getElementById("pair-transfer");
const areas=[el("area0"),el("area1")];
const buttons=[...el("presets").querySelectorAll("button")];
const presets=[
  ["3","2","Valitse lyhyt reitti hiekalle. Tarkista myös rattaiden kanssa hankalat portaat ja tienylitykset."],
  ["2","3","Kokeile satamailtoja Jáveassa tai rantakävelyjä Marineta Cassianasta Les Rotesiin."],
  ["1","1","Aloita keskustasta. Kysy ennen varausta lämmityksestä ja siitä, sisältyykö sähkö vuokraan."],
  ["2","2","Tarkista matka viimeiseltä pysäkiltä ovelle matkalaukkujen kanssa ja ensimmäinen paluuvuoro lähtöpäivänä."]
];
function showAreas(index){
  const preset=presets[index];
  buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(index===i)));
  el("note").textContent=preset?.[2]??"Katso vielä kartalta reitti majoituksesta rannalle ja lähikauppaan.";
  areas.forEach((a,i)=>{
    if(preset)a.value=preset[i];
    const opt=a.selectedOptions[0];
    el("tip"+i).textContent=opt.dataset.tip;
    el("read"+i).hash="alue-"+a.value;
    el("read"+i).textContent="Tutustu alueeseen · "+opt.text;
  });
}
buttons.forEach((b,i)=>b.onclick=()=>showAreas(i));
areas.forEach(a=>{a.parentElement.hidden=false;a.onchange=()=>showAreas()});
function routes(){
  const show=new Set();
  for(const i of [0,1]){
    const v=el("airport"+i).value==="v", mode=el("mode"+i).value;
    show.add(v?"vlc":"alc");
    show.add(mode==="bus"?"bus":mode==="car"?(v?"car":"auto"):(i?"d":"j")+(v?"v":"a"));
  }
  for(const a of el("routes").children)a.hidden=!show.has(a.dataset.offer);
  el("route-tip").textContent=[
    show.has("dv")?"Pyydä Valencian kentältä Déniaan erillinen tarjous majoittajalta.":"",
    show.has("bus")?"Tarkista myös viimeinen yhteys majoitusalueelle.":"",
    show.has("auto")||show.has("car")?"Kirjaa vuokra-auto vain autoriville.":"",
    "Kun vaihdat reittiä, päivitä hinnat itse."
  ].filter(Boolean).join(" ");
}
const euro=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR",minimumFractionDigits:n%100?2:0});
function update(){
  routes();
  go.disabled=true;
  const totals=el("totals"),result=el("result");
  totals.replaceChildren();
  const [n,a,c]=[0,1,2].map(i=>el("n"+i));
  if([n,a,c].some(f=>!f.value||!f.validity.valid)){
    result.textContent="Valitse 1–89 yötä, 1–12 aikuista ja 0–12 lasta.";return;
  }
  let invalid=false,missing=false,partial=false;
  const rows=[0,1].map(i=>{
    const row={};
    for(const k of ["stay","flight","transfer","car"]){
      const f=el(k+i),s=f.value.trim().replace(/[ \u00a0\u202f]/g,"");
      const ok=!s||/^\d{1,5}([.,]\d{1,2})?$/.test(s);
      f.setAttribute("aria-invalid",String(!ok));
      invalid ||= !ok;
      missing ||= k==="stay"&&!s;
      partial ||= !s && (k==="flight"||k===(el("mode"+i).value==="car"?"car":"transfer"));
      row[k]=Math.round(Number(s.replace(",","."))*100);
    }
    return row;
  });
  if(invalid||missing){
    result.textContent=invalid?"Tarkista korostetut hinnat. Anna 0–99 999,99 € enintään kahden desimaalin tarkkuudella.":"Syötä molemmat majoitushinnat. Tyhjät lisäkulut lasketaan nollaksi.";return;
  }
  const travel=rows.map(r=>r.flight+r.transfer+r.car);
  const names=["Jávea","Dénia"];
  const sums=rows.map((r,i)=>{
    const sum=r.stay+travel[i],box=document.createElement("div");
    box.innerHTML=`${names[i]}<strong>${euro(sum)}</strong>${euro(Math.round(sum/(+a.value + +c.value)))} / henkilö<br>${euro(Math.round(sum/n.value))} / yö koko seurueelta`;
    totals.append(box);
    return sum;
  });
  const d=sums[0]-sums[1],t=travel[0]-travel[1];
  result.textContent=(d?`${names[Number(d>0)]} on ${euro(Math.abs(d))} edullisempi.`:"Molemmat maksavat yhtä paljon.")+
    (t?` ${t>0?"Déniassa":"Jáveassa"} säästät matkoissa ${euro(Math.abs(t))}. Sen verran voit maksaa majoituksesta enemmän ilman, että loman hinta nousee.`:"")+
    (partial?" Osa matkakuluista puuttuu. Tyhjät kentät lasketaan nollaksi.":"");
  go.disabled=false;
  return makePair(true,rows,+n.value,+a.value,+c.value,["javea-xabia","denia"]);
}
go.onclick=()=>{
  const q=update();
  if(!q)return;
  if(sendPair(q))location.assign("/budjetti/?kohde=javea-xabia&verrokki=denia&esimerkki=pari#lomavertailu");
  else el("help").textContent="Hintoja ei voitu siirtää. Salli välilehden tallennustila ja yritä uudelleen.";
};
el("calc").oninput=update;
window.addEventListener("pageshow",()=>{update();if(!buttons.some(b=>b.ariaPressed==="true"))showAreas()});
el("presets").hidden=el("calc").hidden=false;
update();
