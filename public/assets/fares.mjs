import {amount,payments} from "./holiday-comparison.mjs";
import {cityName,euros} from "./journey.mjs";
import {budgetOffers} from "./budget-offers.mjs";

const fields={
  flight:"Meno-paluu", stay:"Majoitus", bags:"Laukut", clean:"Siivous",
  airport:"Kenttäkyydit", local:"Muu liikenne", flex:"Peruutuslisä", other:"Muut lisät",
  paid:"Jo maksettu", due:"Vielä ennen lähtöä",hours:"Lentoaika vaihtoineen (h)"
};
const keys=Object.keys(fields);
const columns=["A","B"];
const sample=[
  {city:"fuengirola",flight:"320",stay:"630",bags:"80",airport:"20",local:"30"},
  {city:"torrevieja",flight:"240",stay:"490",bags:"100",clean:"75",airport:"150",local:"45"}
];
const storeKey="eo:tarjoukset:1";

export function quote(data){
  const n={};
  for(const key of keys){
    const value=(data[key]??"").trim();
    n[key]=value?amount(value):0;
    if(n[key]===null||key==="hours"&&value&&(n[key]<=0||n[key]>99900))return {error:key};
  }
  if(!data.flight?.trim()||!data.stay?.trim())return {missing:true};
  const flight=n.flight+n.bags,stay=n.stay+n.clean,transfer=n.airport+n.local,other=n.flex+n.other;
  const total=flight+stay+transfer+other;
  const schedule=payments(total,n.paid,flight,stay+n.flex,data.due?.trim()?n.due:null);
  if(!schedule)return {error:n.paid>total?"paid":"due"};
  const costs={flight,stay,transfer,other,paid:n.paid,before:schedule.due};
  return {total,hours:n.hours,base:n.flight+n.stay,room:n.stay,flex:n.flex,flight,transfer,costs,
    fits:Object.values(costs).every(v=>v<=9999999),...schedule};
}

export function mountFares(select,apply){
  const el=id=>document.getElementById("fare-"+id);
  const box=document.getElementById("tarjousvertailu");
  const controls=[{},{}];
  let demo=false, bundle=false;
  const guide=document.getElementById("pakettimatka");
  const instructions=el("instructions").textContent;
  const drafts=new Map();
  const packageSample=[
    {city:"fuengirola",flight:"0",stay:"1280"},
    {city:"fuengirola",flight:"420",stay:"720",bags:"100",airport:"80"}
  ];
  function node(parent,tag,text){
    const child=document.createElement(tag);
    if(text!=null)child.textContent=text;
    parent.append(child);
    return child;
  }
  for(const [key,label] of Object.entries({city:"Kohde",...fields})){
    const row=node(el(key==="hours"?"hours":key==="city"?"cities":["paid","due"].includes(key)?"payments":"prices"),"div");
    row.className="fare-row";
    node(row,"span",label);
    columns.forEach((letter,i)=>{
      const wrap=node(row,"label");
      if(key==="city")node(wrap,"strong","Tarjous "+letter);
      const field=node(wrap,key==="city"?"select":"input");
      field.id="fare-"+letter+"-"+key;
      field.setAttribute("aria-label","Tarjous "+letter+", "+label+(key==="city"||key==="hours"?"":" (€)"));
      field.autocomplete="off";
      if(key==="city"){
        for(const option of select.options)field.add(new Option(option.textContent,option.value));
        field.value=i?document.getElementById("loma-alt").value:select.value;
        field.addEventListener("change",()=>{if(bundle)controls[1].city.value=field.value;search();render()});
      }else{
        field.inputMode="decimal";
        field.placeholder=key==="hours"?"h":key==="due"?"Arvio":["flight","stay"].includes(key)?"€":"0";
        field.addEventListener("input",render);
      }
      controls[i][key]=field;
    });
  }
  function search(){
    const links=el("links");
    links.replaceChildren();
    for(const id of new Set(controls.map(c=>c.city.value).filter(Boolean))){
      const group=node(links,"div");
      node(group,"strong",cityName(id));
      const guide=node(group,"a","Vertaa majoitusalueita ↗");
      guide.href="/kohteet/"+id+"/#majoitusalueet";
      for(const {href,label,partner} of budgetOffers(id,"tarjous")){
        const a=node(group,"a","Mainoslinkki · "+partner+" · "+label+" ↗");
        a.href=href;
        a.rel="sponsored noopener noreferrer";
      }
      for(const a of group.querySelectorAll("a")){
        a.target="_blank";
        if(!a.rel)a.rel="noopener";
      }
    }
    el("search").hidden=!links.childElementCount;
  }
  const read=()=>controls.map(c=>Object.fromEntries(Object.entries(c).map(([k,f])=>[k,f.value.trim()])));
  const dirty=()=>read().some((d,i)=>keys.some(k=>!(bundle&&!i&&k==="flight")&&d[k]));
  const replace=()=>!dirty()||confirm("Korvataanko vertailuun kirjoittamasi hinnat?");
  const message=text=>el("message").textContent=text;
  function fill(data,isDemo=false){
    demo=isDemo;
    controls.forEach((c,i)=>{
      for(const [k,f] of Object.entries(c))f.value=data[i][k]??"";
    });
    search();
    render();
  }
  function mode(next){
    const changed=next!==bundle;
    if(changed)drafts.set(bundle,{data:read(),demo});
    bundle=next;
    guide.hidden=!bundle;
    el("general").hidden=bundle;
    el("normal").setAttribute("aria-pressed",String(!bundle));
    el("package").setAttribute("aria-pressed",String(bundle));
    el("instructions").textContent=bundle
      ?"Anna koko seurueen hinnat euroina samalta ajalta. Kirjoita A-sarakkeeseen paketin kokonaishinta ja B-sarakkeeseen lennot ja majoitus erikseen. Lisää vain puuttuvat kulut. Merkitse esimerkiksi erikseen ostettavat aamiaiset muihin lisiin. Tyhjä lisäkulu on 0 €."
      :instructions;
    const [a,b]=controls;
    el("caption").hidden=!bundle;
    b.city.parentNode.hidden=bundle;
    a.city.parentNode.parentNode.firstChild.hidden=bundle;
    a.city.parentNode.querySelector("strong").textContent=bundle?"Yhteinen kohde":"Tarjous A";
    a.city.setAttribute("aria-label",bundle?"Yhteinen kohde":"Tarjous A, Kohde");
    a.flight.parentNode.hidden=bundle;
    a.flight.parentNode.parentNode.firstChild.textContent=bundle?"Lennot (B)":"Meno-paluu";
    a.stay.parentNode.parentNode.firstChild.textContent=bundle?"Paketti / majoitus":"Majoitus";
    for(const [i,c] of controls.entries()){
      for(const [k,label] of Object.entries(fields)){
        const title=bundle&&!i&&k==="stay"?"Koko paketti":label;
        c[k].setAttribute("aria-label",(bundle?(i?"B, omatoimimatka":"A, pakettimatka"):"Tarjous "+columns[i])+", "+title+(k==="hours"?"":" (€)"));
      }
    }
    el("search").querySelector("h3").textContent=bundle?"Etsi majoitus omatoimimatkalle":"Tarkista majoitushinnat";
    if(changed){
      const draft=drafts.get(bundle);
      fill(draft?.data??[{city:a.city.value,flight:"0"},{city:a.city.value}],draft?.demo);
    }
  }
  function render(){
    message("");
    const data=read(),results=data.map(quote);
    const out=el("result"),actions=el("actions");
    out.replaceChildren();
    actions.replaceChildren();
    el("note").hidden=true;
    if(demo)node(out,"small","Mukana on esimerkkihintoja. Tarkista summat ennen varausta.");
    const name=i=>bundle?(i?"B · Omatoimimatka":"A · Pakettimatka"):columns[i]+(data[i].city?" · "+cityName(data[i].city):"");
    for(const [i,r] of results.entries()){
      for(const k of keys)controls[i][k].setAttribute("aria-invalid",String(r.error===k));
      const line=node(out,"div");
      line.className="fare-sum";
      node(line,"span",name(i));
      node(line,"strong",r.total==null?"—":euros(r.total));
      if(r.error){
        if(["paid","due"].includes(r.error))el("pay").open=true;
        if(r.error==="hours"){
          el("time").open=true;
          node(out,"p","Tarkista tarjouksen "+columns[i]+" lentoaika. Anna 0,01–999 tuntia.");
          continue;
        }
        node(out,"p","Tarkista "+columns[i]+" · "+fields[r.error]+". "+(["paid","due"].includes(r.error)?"Maksut eivät saa ylittää matkan hintaa. ":"")+"Anna 0–99 999,99 € ilman valuuttamerkkiä.");
      }
    }
    if(results.some(r=>r.total==null)){
      if(results.some(r=>r.missing))node(out,"p",bundle?"Anna paketin hinta sekä erikseen varattavien lentojen ja majoituksen hinnat.":"Täytä molempien tarjousten lennot ja majoitus. Anna 0, jos kulu sisältyy toiseen hintaan.");
      return;
    }
    const [a,b]=results;
    const diff=Math.abs(a.total-b.total);
    const low=a.total<=b.total?0:1,high=1-low;
    node(out,"strong",diff?(bundle?(low?"Omatoimimatka":"Pakettimatka"):"Tarjous "+columns[low])+" on "+euros(diff)+" halvempi.":"Tarjoukset maksavat yhtä paljon.").className="fare-win";
    if(bundle){
      const cap=a.total-(b.total-b.room);
      node(out,"p","Lisäkulut yhteensä · paketti "+euros(a.total-a.base)+", omatoimimatka "+euros(b.total-b.base)+".");
      node(out,"p",cap<0?"Omatoimimatka maksaisi ilman majoitustakin "+euros(-cap)+" enemmän kuin paketti.":cap===0?"Ilmaisella majoituksella hinnat olisivat tasan.":"Omatoimimatka tulee halvemmaksi, jos majoitus maksaa alle "+euros(cap)+" koko ajalta ja muut kulut pysyvät samoina.").className="fare-limit";
    }else if(a.base!==b.base){
      const cheap=a.base<b.base?0:1;
      node(out,"p","Pelkillä lento- ja majoitushinnoilla "+columns[cheap]+" on "+euros(Math.abs(a.base-b.base))+" halvempi. "+(cheap!==low&&diff?"Lisäkulut kääntävät järjestyksen.":""));
    }
    if(diff&&!bundle){
      const limit=results[high].room-diff;
      node(out,"p",limit>=0?"Hinnat ovat tasan, jos tarjouksen "+columns[high]+" majoitus maksaa "+euros(limit)+" ennen erillistä siivousmaksua.":"Pelkkä majoituksen hinnan lasku ei riitä tasoittamaan eroa.");
    }
    if(!bundle&&a.transfer!==b.transfer)node(out,"p","Kuljetuksissa "+columns[a.transfer<b.transfer?0:1]+" säästää "+euros(Math.abs(a.transfer-b.transfer))+". Saman verran voi lisätä majoitukseen, jos muut kulut ovat samat.");
    if(a.hours && b.hours && a.hours!==b.hours){
      const faster=a.hours<b.hours?0:1;
      const extra=results[faster].total-results[1-faster].total;
      const saved=Math.abs(a.hours-b.hours);
      const duration=(saved/100).toLocaleString("fi-FI");
      node(out,"p","Tarjous "+columns[faster]+" säästää "+duration+" h lentomatkoissa. "+
        (extra>0?"Koko matkan lisähinta on "+euros(Math.round(extra*100/saved))+" säästettyä tuntia kohti.":extra<0?"Se on myös kokonaisuutena halvempi.":"Saat lyhyemmän matka-ajan samalla hinnalla."));
    }else if(a.hours||b.hours){
      node(out,"p",a.hours===b.hours?"Lentomatkat kestävät yhtä kauan.":"Lisää myös toisen tarjouksen lentoaika, jos haluat verrata matka-aikoja.");
    }
    if(a.flex||b.flex)node(out,"p","Ilman peruutuslisiä A maksaa "+euros(a.total-a.flex)+" ja B "+euros(b.total-b.flex)+". Tarkista, mihin asti varauksen saa perua.");
    node(out,"b","Vielä maksettavaa");
    for(const [i,r] of results.entries()){
      node(out,"p",columns[i]+" · Ennen lähtöä "+euros(r.due)+(!data[i].due?" (arvio)":"")+", matkalla "+euros(r.local)+".");
      if(!data[i].city)continue;
      if(!r.fits){node(actions,"small",columns[i]+" ylittää lomabudjetin kenttärajan.");continue;}
      const button=node(actions,"button","Siirrä "+(bundle?(i?"omatoimimatka":"pakettimatka"):"tarjous "+columns[i])+" lomabudjettiin");
      button.type="button";
      button.onclick=()=>apply(data[i].city,r.costs,demo,bundle&&i===0);
      el("note").hidden=false;
    }
    if(!actions.childElementCount)node(actions,"small","Valitse kohde, jos haluat siirtää hinnat lomabudjettiin.");
  }
  el("demo").onclick=()=>{if(replace())fill(bundle?packageSample:sample,true)};
  el("clear").onclick=()=>{if(replace())fill(bundle?[{flight:"0"},{}]:[{},{}])};
  el("save").onclick=()=>{
    const data=read();
    if(data.some(d=>quote(d).error||quote(d).missing))return message("Täytä molemmat tarjoukset ja tarkista hinnat ennen tallennusta.");
    try{
      if(localStorage.getItem(storeKey)&&!confirm("Korvataanko aiemmin tallennettu tarjousvertailu?"))return;
      localStorage.setItem(storeKey,JSON.stringify({data,demo,bundle}));
      message("Tarjousvertailu tallennettu tähän selaimeen.");
    }catch{message("Selain esti tallennuksen.")}
  };
  el("load").onclick=()=>{
    try{
      const saved=localStorage.getItem(storeKey);
      if(!saved)return message("Tässä selaimessa ei ole tallennettua tarjousvertailua.");
      const record=JSON.parse(saved);
      if(!Array.isArray(record.data)||record.data.length!==2||record.data.some(d=>
        typeof d.city!=="string"||(d.city&&!cityName(d.city))||keys.some(k=>typeof d[k]!=="string")||quote(d).total==null
      ))throw Error();
      if(replace()){
        if(record.bundle===true&&(record.data[0].flight!=="0"||record.data[0].city!==record.data[1].city))throw Error();
        choose(record.bundle===true);
        fill(record.data,record.demo===true);
        message("Tallennettu vertailu avattu.");
      }
    }catch{message("Vertailua ei voitu avata. Nykyiset hinnat säilyvät.")}
  };
  el("delete").onclick=()=>{
    try{
      if(!localStorage.getItem(storeKey))return message("Tallennettua vertailua ei ole.");
      if(confirm("Poistetaanko tallennettu tarjousvertailu tästä selaimesta?")){
        localStorage.removeItem(storeKey);
        message("Tallenne poistettu. Näkyvät kentät voit tyhjentää erikseen.");
      }
    }catch{message("Selain esti tallenteen poistamisen.")}
  };
  search();
  render();
  el("app").hidden=false;
  const bar=box.querySelector(".fare-switch");
  bar.hidden=false;
  function show(next){
    box.open=true;
    mode(next);
    box.scrollIntoView({block:"start"});
  }
  function choose(next){
    mode(next);
    history.replaceState(null,"",next?"#pakettimatka":"#tarjousvertailu");
  }
  el("package").onclick=()=>choose(true);
  el("normal").onclick=()=>choose(false);
  const reveal=()=>{
    if(["#pakettimatka","#tarjousvertailu"].includes(location.hash))show(location.hash==="#pakettimatka");
  };
  document.querySelectorAll('a[href="#tarjousvertailu"],a[href="#pakettimatka"]').forEach(a=>a.addEventListener("click",e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const next=a.hash==="#pakettimatka";
    if(location.hash!==a.hash)history.pushState(null,"",a.hash);
    show(next);
    el(next?"package":"normal").focus({preventScroll:true});
  }));
  window.addEventListener("hashchange",reveal);
  mode(false);
  reveal();
}
