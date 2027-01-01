import {setupBasket} from "./travel-basket.mjs";
import {lastStart} from "./month-weeks.mjs";
import {period,stamp} from "./week-math.mjs";
import {showPlace} from "./choice-photo.mjs";
import {setupQuotes} from "./holiday-quotes.mjs";
import {receivePair,asEuros} from "./pair-transfer.mjs";
import {setupRoom} from "./room-budget.mjs";
import { mountFares } from "./fares.mjs";
import { receiveQuote } from "./ski-quote.mjs";
import { weekExample } from "./week-examples.mjs";
import {showPrices} from "./trip-prices.mjs";
import {readJourney,writeJourney,changedJourney} from "./journey.mjs";
import { trips } from "./trip-data.mjs";
import { budgetOffers } from "./budget-offers.mjs";
import { payments, balance, amount, setupComparison } from "./holiday-comparison.mjs";
import { routes } from "./airport-routes.mjs";

export const examples={
  solo:{flight:250,stay:420,transfer:40,shop:10,meal:15,visit:25,car:0,other:0,paid:670},
  pair:{flight:450,stay:630,transfer:60,shop:15,meal:30,visit:45,car:0,other:0,paid:1080},
  family:{flight:800,stay:840,transfer:100,shop:30,meal:50,visit:100,car:0,other:0,paid:1640}
};

const longer={
  weekend:{...examples.pair,flight:400,stay:220,transfer:45,visit:40,paid:620},
  beach:{...examples.pair,stay:1170,transfer:70,visit:80,paid:1620},
  month:{...examples.pair,stay:1450,transfer:120,meal:20,visit:130,paid:1900}
};

export function holiday(days, adults, children, costs) {
  if (![days,adults,children].every(Number.isInteger) || days<1 || days>90 || adults<1 || adults>12 || children<0 || children>12) throw new RangeError();
  const {flight,stay,transfer,shop,meal,visit,car,other,paid}=costs;
  if (![flight,stay,transfer,shop,meal,visit,car,other,paid].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=9999999)) throw new RangeError();
  const food=days*(shop+meal);
  const total=flight+stay+transfer+food+visit+car+other;
  return {total,food,person:Math.round(total/(adults+children)),left:total-paid};
}

if (typeof document!=="undefined" && document.getElementById("lomabudjetti")) {
  const root=document.getElementById("lomabudjetti");
  const el=id=>document.getElementById("loma-"+id);
  const inputs=Object.keys(examples.pair).map(el);
  const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
  const room=setupRoom(update,money);
  const city=el("city");
  const dest=new URLSearchParams(location.search).get("kohde")||readJourney()?.city;
  const alternate=el("alt");
  for(const d of [...trips].sort((a,b)=>a.name.localeCompare(b.name,"fi"))){
    city.add(new Option(d.name,d.id,false,d.id===dest));
    alternate.add(new Option(d.name,d.id));
  }
  const tripOrigin=Number(readJourney()?.origin);
  const flights={
    malaga:["malaga","fuengirola"],
    alicante:["alicante","torrevieja","benidorm","orihuela-costa","guardamar-del-segura","denia","javea-xabia","calp","los-alcazares","san-pedro-del-pinatar","la-manga-del-mar-menor"],
    valencia:["valencia","javea-xabia"],
    almeria:["almeria","roquetas-de-mar","almerimar"]
  };
  const searches=document.getElementById("matkahaut");
  function offers(){
    const id=city.value;
    const links=el("offers");
    links.replaceChildren();
    showPrices(el("prices"),id,false);
    const place=trips.find(d=>d.id===id);
    const name=place?.name;
    showPlace(el("place"),place);
    const roomSearch=document.getElementById("room-search");
    roomSearch.href=name?"#loma-majoitushaku":"#loma-city";
    roomSearch.textContent=name?name+" · Katso majoitusvaihtoehdot ↓":"Valitse lomakohde majoitushakua varten ↑";
    el("offer-title").textContent=name?name+" · Tarkista matkan hinnat":"Tarkista hinnat omille päivillesi";
    el("offer-hint").textContent=name?"Valitse palvelussa päivät ja matkustajat. Syötä lopullinen hinta laskuriin. Mainoslinkit avautuvat uuteen välilehteen. Voimme saada varauksesta palkkion.":"Valitse ensin lomakohde laskurista.";
    el("searches").hidden=!name;
    for(const a of searches.querySelectorAll("a[data-place]")){
      const key=a.dataset.place;
      a.hidden=a.closest("#loma-flights")?tripOrigin>1||!flights[key].includes(id):key!==id;
    }
    el("flights").hidden=!el("flights").querySelector("a:not([hidden])");
    el("get-flight").hidden=!name||el("flights").hidden;
    el("get-stay").hidden=!name;
    el("get-stay").textContent=name?name+" · Vertaa majoitusta ↓":"Hae majoitusta ↓";
    if(!name)return;
    const airport=el("route");
    const route=Object.hasOwn(routes,id);
    airport.href=route?"/espanja-ilman-autoa/?reitti="+id+"#kuljetusvertailu":"/espanja-ilman-autoa/?kohde="+id+"#autottomuustesti";
    airport.textContent=route?"Laske kenttämatkat meno–paluu ↗":"Laske viikon liikkumiskulut ↗";
    if(id==="javea-xabia"){
      airport.href="/kohteet/javea-xabia/#javea-menopaluu";
      airport.textContent="Vertaa Alicanten ja Valencian kenttämatkoja ↗";
    }
    el("guide").href="/kohteet/"+id+"/"+(["malaga","alicante","cartagena"].includes(id)?"#paivaohjelma":"");
    el("guide").textContent=name+" · Nähtävyydet ja retket ↗";
    el("visit-hint").textContent=id==="alicante"?"Linnaan pääsee maksutta. Opastus ja hissi ovat erillisiä kuluja.":"Tarkista aukiolo ja lasten alennukset ennen ostoa.";
    function link(url,text,partner){
      const a=document.createElement("a");
      a.href=url;
      if(partner){
        const label=document.createElement("strong"),brand=document.createElement("small");
        label.textContent=text+" ↗";
        brand.textContent="Mainoslinkki · "+partner;
        a.append(label,brand);
      }else a.textContent=text+" ↗";
      a.target="_blank";
      a.rel=partner?"sponsored noopener noreferrer":"noopener";
      links.append(a);
    }
    link("/kohteet/"+id+"/#majoitusalueet","Vertaa majoitusalueita");
    for(const {partner,href,label} of budgetOffers(id,"lomamajoitus")) {
      link(href,label,partner);
    }
  }
  searches.hidden=false;
  const otherCity=new URLSearchParams(location.search).get("verrokki");
  if (city.value && city.value!==otherCity && trips.some(t=>t.id===otherCity)) alternate.value=otherCity;
  const comparison=setupComparison(el,holiday,update);
  const optional=field=>amount(field.value);
  const costsFromFields=()=>Object.fromEntries(inputs.map(f=>[f.id.slice(5),optional(f)]));
  const quoteLinks=[...searches.querySelectorAll("[data-quote]")];
  let valid=false,examplePaid=false;
  const snapshot=setupQuotes(el,holiday,money,q=>{
    if((inputs.some(f=>f.value.trim())||comparison.hasOther()||el("limit").value||el("before").value)&&
      !confirm("Korvataanko laskurin ja päivävertailun luvut? Tallennetut tarjoukset säilyvät."))return;
    fill("reset");
    city.value=q.city;
    loadPlan({...q,budget:q});
    el("nights").value=q.nights;
    el("verified").checked=q.verified;
    examplePaid=q.examplePaid===true;
    el("label").value=q.name;
    el("feedback").textContent="";
    status.textContent="Avattu tarjous · "+q.name+". Muutokset eivät vaikuta tallennettuun tarjoukseen.";
    offers();update();city.focus({preventScroll:true});el("app").scrollIntoView();
  });
  function showCeiling(limit,nights,other,missing){
    const show=limit!==null && other!==null;
    el("cap").hidden=!show;
    const available=limit-other;
    el("find").hidden=!show||available<=0||nights===0;
    if(!show)return;
    const price=available<0?"Muut kulut ylittävät budjetin "+money(-available)+"."
      :"Enintään "+money(available)+" yhteensä"+(nights>0?" · "+money(Math.floor(available/nights))+" / yö ("+nights+" "+(nights===1?"yö":"yötä")+")":"");
    const note=missing?" Alustava arvio. Täytä vielä muut kulut tai merkitse niihin 0.":"";
    el("ceiling").textContent=price+note;
    const name=city.selectedOptions[0]?.textContent;

    el("find").href=city.value?"#loma-majoitushaku":"#loma-city";
    el("find").textContent=city.value?name+" · Katso majoitusvaihtoehdot ↓":"Valitse kohde loma-majoitushakua varten ↑";
  }
  el("prepay").onclick=()=>{
    const sum=optional(el("flight"))+optional(el("stay"));
    el("paid").value=(sum/100).toFixed(2).replace(".",",");
    el("before").value="";
    el("paid").dispatchEvent(new Event("input",{bubbles:true}));
  };
  function update(){
    const own=el("days").value==="own";
    el("custom").parentElement.hidden=!own;
    const days=Number(own?el("custom").value:el("days").value);
    const bad=own && (!/^\d{1,2}$/.test(el("custom").value)||days<1||days>90);
    el("custom").setAttribute("aria-invalid",String(bad));
    let message=bad?"Anna kestoksi 1–90 kokonaista päivää.":"";
    const raw=costsFromFields();
    el("prepay").disabled=raw.flight===null||raw.stay===null||raw.flight+raw.stay>9999999;
    const field=el("nights");
    field.placeholder=bad?"":String(days-1);
    const nights=field.value.trim()||field.placeholder;
    const invalidNights=!/^\d{1,2}$/.test(nights)||Number(nights)>90;
    field.setAttribute("aria-invalid",String(invalidNights));
    if(!message&&invalidNights)message="Anna majoituksen kestoksi 0–90 yötä.";
    let other=null;
    for(const a of quoteLinks){
      const value=raw[a.dataset.quote];
      a.textContent=value==null?"Lisää hinta laskuriin ↑":"Laskurissa "+money(value)+" · Muokkaa ↑";
    }
    for(const field of [...inputs,el("limit"),el("before")]){
      const invalid=!!field.value.trim() && optional(field)===null;
      field.setAttribute("aria-invalid",String(invalid));
      if(invalid && !message) message="Tarkista kenttä ”"+field.labels[0].textContent.trim()+"”. Anna 0–99 999,99 ilman valuuttamerkkiä.";
    }
    const adults=Number(el("adults").value),children=Number(el("children").value);
    const limit=optional(el("limit"));
    const partial=inputs.some(f=>!f.value.trim()&&f!==el("paid"));
    const costs=Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,v??0]));
    const started=inputs.some(f=>f!==el("paid")&&f.value.trim());
    el("numbers").hidden=!!message||!started;
    if(!message){
      const result=holiday(days,adults,children,costs);
      other=result.total-costs.stay;
      const schedule=payments(result.total,costs.paid,costs.flight,costs.stay,optional(el("before")));
      el("summary").textContent=(city.value?city.selectedOptions[0].textContent+" · ":"")+days+" pv · "+(adults+children)+" hlö";
      for(const key of ["total","food","person","left"]) el(key).textContent=result[key]<0?"—":money(result[key]);
      el("done").textContent=money(costs.paid);
      el("due").textContent=schedule?money(schedule.due):"—";
      el("local").textContent=schedule?money(schedule.local):"—";
      el("daily").textContent=schedule?(partial?"Täytettyjen kulujen perusteella käyttörahaa":"Käyttörahaa")+" päivässä "+money(Math.round(schedule.local/days))+
        (adults+children>1?" eli "+money(Math.round(schedule.local/(days*(adults+children))))+" henkeä kohti.":"."):"";
      el("balance").hidden=limit===null;
      el("balance").textContent=balance(result.total,limit,partial);
      el("balance").classList.toggle("over",limit!==null && result.total>limit);
      if(!schedule){
        el(result.left<0?"paid":"before").setAttribute("aria-invalid","true");
        message=result.left<0?"Jo maksettu summa ylittää kulut. Lisää myös etukäteen maksamasi hinnat kuluihin.":"Ennen lähtöä maksettava summa ylittää jäljellä olevat kulut.";
      }
    }
    valid=!message;
    // Keep the search anchored to the same party and stay as the quote.
    const reference=el("quote-reference");
    reference.hidden=!valid||!city.value||Number(nights)<1;
    const dayTrip=!invalidNights&&Number(nights)===0;
    el("get-stay").hidden=!city.value||dayTrip;
    el("majoitushaku").hidden=dayTrip;
    document.getElementById("room-search").hidden=dayTrip;
    if(!reference.hidden){
      const n=Number(nights),party=adults+children;
      const stay=raw.stay;
      reference.textContent=party+(party===1?" matkustaja":" matkustajaa")+" · "+n+(n===1?" yö":" yötä")+
        (stay>0?" · Laskurissa "+money(stay)+" eli "+money(Math.round(stay/n))+" yöltä koko seurueelle.":" · Hae koko seurueen hinta kaikkine maksuineen.");
    }
    const missing=Object.entries(raw).some(([k,v])=>k!=="paid"&&k!=="stay"&&v===null);
    showCeiling(limit,Number(nights),valid?other:null,missing);
    room.render({limit,other:valid?other:null,nights:Number(nights),missing,city:city.value?city.selectedOptions[0].textContent:""});
    el("quick").textContent=!valid?"Tarkista luvut":!started?"Lisää kulut":(partial?"Tähän asti ":"Yhteensä ")+el("total").textContent;
    el("notice").textContent=message||(!started?"Aloita lentojen tai majoituksen hinnasta. Summa päivittyy, kun lisäät kuluja.":partial?"Summa sisältää täyttämäsi kulut. Merkitse 0, jos kulua ei ole.":"");
    el("sample").textContent=examplePaid?"Esimerkissä lennot ja majoitus on maksettu. Niiden hinnat päivittävät maksettua summaa, kunnes muutat sitä itse.":"Tarkista myös jo maksettu summa. Mukana voi olla esimerkkihintoja.";
    snapshot(valid?{examplePaid,days,nights:Number(nights),adults,children,city:city.value,costs:raw,limit,before:optional(el("before")),example:!el("sample").hidden}:null);
    comparison.render({days,adults,children,limit,costs:raw,valid});
  }
  function fill(type){
    room.reset();
    status.textContent="";
    el("verified").checked=false;
    const empty=type==="reset";
    const days={weekend:3,beach:14,month:30}[type]??7;
    el("days").value=days===30?"own":String(days);
    el("custom").value=days===30?"30":"";
    examplePaid=!empty;
    el("feedback").textContent=el("label").value="";
    el("nights").value="";
    el("adults").value=type==="solo"?"1":"2";
    el("children").value=type==="family"?"2":"0";
    el("before").value="";
    for(const field of inputs)field.value=empty?"":(longer[type]??examples[type])[field.id.slice(5)];
    el("sample").hidden=empty;
    importedWeek=false;
    comparison.reset();
    if(empty)el("limit").value="";
    update();
  }
  el("app").addEventListener("input",e=>{
    if(e.target===el("label"))return;
    el("feedback").textContent="";
    if(e.target===el("paid"))examplePaid=false;
    if(examplePaid && [el("stay"),el("flight")].includes(e.target)){
      const paid=optional(el("stay"))+optional(el("flight"));
      el("paid").value=paid<=9999999?asEuros(paid):"";
    }
    update();
  });
  city.addEventListener("change",()=>{if(status.querySelector("a"))status.textContent="";room.changeCity();importedWeek=false;offers();update()});
  root.querySelectorAll("[data-holiday]").forEach(b=>b.onclick=()=>{
    if((inputs.some(f=>f.value.trim())||comparison.hasOther()||el("before").value||(b.dataset.holiday==="reset"&&el("limit").value)) && !confirm("Korvataanko laskurin ja mahdollisen vertailukohteen luvut?"))return;
    fill(b.dataset.holiday);
    city.focus({preventScroll:true});
    el("app").scrollIntoView({block:"start"});
  });
  offers();
  const plan=readJourney();
  let importedWeek=false;
  const status=el("plan-note");
  function loadPlan(j){
    const same=city.value===j.city;
    el("adults").value=j.adults;
    el("children").value=j.children;
    el("days").value=[3,7,10,14].includes(j.days)?String(j.days):"own";
    el("custom").value=j.days;
    if(!same||!j.budget)return;
    importedWeek=!!j.week;
    for(const field of inputs){
      const n=j.budget.costs[field.id.slice(5)];
      field.value=n==null?"":(n/100).toFixed(2).replace(".",",");
    }
    for(const key of ["limit","before"]){
      const amount=j.budget[key];
      if(Number.isSafeInteger(amount)&&amount>=0&&amount<=9999999)el(key).value=(amount/100).toFixed(2).replace(".",",");
    }
    el("sample").hidden=!j.budget.example;
    status.textContent=j.week?"Viikkotestistä tuotu "+(j.week.mode==="foot"?"autoton viikko. Kenttämatkat, paikallisliput, retkimatkat ja taksit ovat jo liikkumiskuluissa.":"vuokra-auto kaikkine kuluineen. Kenttämatkoihin on merkitty 0 €. ")+(j.week.estimate?" Mukana voi olla esimerkkihintoja.":""):"Oma matka · Tarkista aiemmin tallennetut hinnat.";
  }
  el("save-plan").onclick=()=>{
    update();
    if(!city.value||!valid||!inputs.some(f=>f.id!=="loma-paid"&&f.value.trim())){
      el("plan-saved").textContent="Valitse kohde, täytä kulut ja tarkista mahdolliset virheet.";return;
    }
    const j=readJourney();
    const next=changedJourney(j,city.value,+el("adults").value,+el("children").value,Number(el("days").value==="own"?el("custom").value:el("days").value));
    const costs=costsFromFields();
    if(!importedWeek||el("verified").checked||!el("sample").hidden)next.week=null;
    next.budget={costs,limit:optional(el("limit")),before:optional(el("before")),partial:inputs.some(f=>!f.value.trim()&&f.id!=="loma-paid"),example:!el("verified").checked&&(!el("sample").hidden||!!next.week?.estimate)};
    if(writeJourney(next))location.assign("/minne-espanjaan/#oma-matka");
    else el("plan-saved").textContent="Selain esti tallennuksen.";
  };
  el("app").addEventListener("input",e=>{
    if(e.target===el("label"))return;
    const changed=["loma-city","loma-adults","loma-children","loma-days","loma-custom"].includes(e.target.id);
    if(changed||["loma-transfer","loma-car"].includes(e.target.id))importedWeek=false;
    if(changed && inputs.some(f=>f.value.trim()))status.textContent="Tarkista hinnat koko seurueelle. Vain ruokakulut muuttuvat matkan keston mukaan.";
    if(e.target!==el("verified") && e.target!==el("limit"))el("verified").checked=false;
    if(["loma-days","loma-custom","loma-adults","loma-children"].includes(e.target.id))comparison.invalidate();
  });
  const params=new URLSearchParams(location.search);
  const preset=params.get("esimerkki");
  const ski=preset==="hiihtoloma"&&params.get("kohde")==="fuengirola";
  const quote=ski?receiveQuote():null;
  const week=quote||weekExample(params.get("kohde"),ski?"viikko-2-2":preset);
  if(preset==="kenttamatkat"&&["torrevieja","fuengirola"].includes(city.value)){
    let q;
    try{
      q=JSON.parse(sessionStorage.getItem("eo:airport"));
      sessionStorage.removeItem("eo:airport");
    }catch{}
    if(q?.city===city.value&&Number.isInteger(q.people)&&q.people>0&&q.people<=12&&Number.isInteger(q.children)&&q.children>=0&&q.children<q.people&&
       Number.isInteger(q.total)&&q.total>0&&q.total<=9999999&&typeof q.car==="boolean"&&
       Number.isInteger(q.time)&&Date.now()>=q.time&&Date.now()-q.time<600000){
      el("adults").value=q.people-q.children;
      el("children").value=q.children;
      el(q.car?"car":"transfer").value=asEuros(q.total);
      status.textContent=(q.car?"Vuokra-auton hinta":"Kahden kenttämatkan hinta")+" siirtyi laskuriin ("+q.people+" hlö). Tarkista matkustajien määrä ja lisää muut kulut.";
    }else status.textContent="Siirto ei onnistunut. Lisää kenttämatkojen hinta käsin.";
  }else if(preset==="pari"){
    const q=receivePair(city.value,alternate.value);
    const note=document.createElement("p");
    note.className="stay-target";
    el("compare-hint").after(note);
    if(q){
      loadPlan({city:city.value,adults:q.adults,children:q.children,days:q.nights+1});
      el("nights").value=q.nights;
      for(const field of inputs){
        field.value=asEuros(q.costs[0][field.id.slice(5)]??0);
      }
      comparison.importCosts(q.costs[1]);
      el("sample").hidden=false;
      if(q.finalBill===true)el("sample").hidden=true;
      note.textContent=q.finalBill===true?"Molemmat loppuhinnat siirrettiin. Kyydit sisältävät paikallismatkat, ruoka on ravintolakuluissa päivää kohti ja retket muissa kuluissa. Tarkista hinnat ja lisää jo maksetut summat.":q.cities[1]==="los-alcazares"?"Rantavertailusta siirrettiin majoitus ja kenttäkyydit. Tarkista esimerkkihinnat ja lisää lennot, ruoka ja retket.":q.cities[1]==="benidorm"?"Seitsemän päivän ja kuuden yön vertailu. Ruoka on ravintolakuluissa, retket muissa kuluissa. Tarkista esimerkkihinnat ennen varausta.":q.cities[0]==="javea-xabia"?"Majoitus, lennot, kyydit ja auto siirtyivät vertailusta. Tarkista tyhjiksi jättämäsi kulut ja lisää ruoka ja retket.":"Vertailusta tuodut hinnat voivat olla esimerkkejä. "+(q.cities[0]==="almeria"?
        "Yhteiset menot, kuten lennot ja ruoka, ovat kohdassa Muut kulut.":
        "Majoitus sisältää lisämaksut. Kyydeissä ovat mukana paikallismatkat. Ruoka ja retket ovat kohdassa Muut kulut.")+
        " Vähennä sieltä erikseen kirjaamasi menot. Tarkista myös matkapäivät ja maksut.";
    }else note.textContent="Hintoja ei saatu siirrettyä. Avaa vertailu uudelleen alkuperäisestä oppaasta tai lisää hinnat käsin.";
    status.textContent=note.textContent;
    root.addEventListener("click",e=>{if(e.target.closest("[data-holiday]"))note.remove();});
  }else if(week){
    el("days").value=String(week.days);
    el("adults").value=String(week.adults);
    el("children").value=String(week.children);
    for(const field of inputs)field.value=week.costs[field.id.slice(5)];
    el("verified").checked=false;
    el("sample").hidden=false;
    const caption=!ski?week.name:quote?"Fuengirolan hiihtoloma. Majoitus, kenttämatkat ja uintimaksut (muut kulut) siirrettiin. Muut luvut ovat esimerkkejä":"Hintoja ei saatu siirrettyä. Näet Fuengirolan alkuperäisen esimerkin";
    status.textContent=caption+" · 6 yötä. Vaihda hinnat omiin tarjouksiisi. Aiempi matkasuunnitelma säilyy, kunnes tallennat uuden.";
  }else if(preset==="perhe"){
    if(!inputs.some(f=>f.value.trim()))fill("family");
  }else if((preset==="talviviikko"&&["malaga","fuengirola"].includes(city.value))||
           (preset==="maaliskuu"&&["alicante","malaga"].includes(city.value))){
    const march=preset==="maaliskuu";
    const storageKey=march?"eo:march":"eo:winter-week";
    let q;
    try{
      q=JSON.parse(sessionStorage.getItem(storageKey));
      sessionStorage.removeItem(storageKey);
    }catch{}
    const keys=["flight","stay","meal","transfer","visit"];
    if(q&&q.city===city.value&&(march?[0]:[0,2]).includes(q.children)&&Number.isInteger(q.time)&&Date.now()>=q.time&&Date.now()-q.time<600000&&keys.every(k=>Number.isInteger(q[k])&&q[k]>=0&&q[k]<=9999999)){
      el("days").value="7";
      el("adults").value="2";
      el("children").value=q.children;
      for(const field of inputs){
        const key=field.id.slice(5);
        field.value=keys.includes(key)?(q[key]/100).toFixed(2).replace(".",","):"0";
      }
      el("sample").hidden=false;
      status.textContent=(march?"Maaliskuun":"Talviloman")+" viikon hinnat siirrettiin. Kaikki ruokakulut ovat ravintolarivillä. Tarkista esimerkkihinnat ennen tallentamista.";
    }else status.textContent="Hintoja ei saatu siirrettyä. Avaa viikkovertailu uudelleen tai täytä hinnat käsin.";
  }else if(preset==="javea"&&city.value==="javea-xabia"){
    let data;
    try{
      const key="espanjaopas.javea.v1";
      data=JSON.parse(sessionStorage.getItem(key));
      sessionStorage.removeItem(key);
    }catch{}
    const ok=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max;
    if(data&&ok(Date.now()-data.time,600000)&&ok(data.adults,12)&&data.adults>0&&ok(data.children,12)&&ok(data.flight,9999999)&&ok(data.transfer,9999999)){
      el("adults").value=data.adults;
      el("children").value=data.children;
      for(const field of inputs){
        const n=data[field.id.slice(5)];
        field.value=n==null?"":(n/100).toFixed(2).replace(".",",");
      }
      el("sample").hidden=true;
      status.textContent="Jávean meno–paluulennot ja molemmat kenttämatkat on siirretty. Täytä vielä majoitus ja muut kulut. Aiempi suunnitelma säilyy, kunnes tallennat uuden.";
    }else status.textContent="Hintoja ei saatu siirrettyä. Avaa vertailu uudelleen tai täytä hinnat käsin.";
  }else if(preset==="talviloma"&&city.value){
    let q;
    try{
      q=JSON.parse(sessionStorage.getItem("eo:winter"));
      sessionStorage.removeItem("eo:winter");
    }catch{}
    const ok=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
    if(q?.city===city.value&&ok(q.time,Date.now()-600000,Date.now())&&ok(q.days,2,29)&&
      ok(q.adults,1,12)&&ok(q.children,0,12)&&ok(q.budget?.limit,0,9999999)&&
      inputs.every(f=>ok(q.budget.costs?.[f.id.slice(5)],0,9999999))){
      loadPlan({...q,budget:{...q.budget,example:true}});
      el("nights").value=q.days-1;
      status.textContent="Talviloman hinnat siirrettiin. Ruoka on ravintolakuluissa, uinti pääsylipuissa ja retket muissa kuluissa. Tarkista esimerkkihinnat ennen tallennusta.";
    }else status.textContent="Talviloman laskelma puuttuu tai on vanhentunut. Siirrä hinnat uudelleen kuukausioppaasta.";
  }else if(preset==="saamatka"&&city.value){
    let q;
    try{
      q=JSON.parse(sessionStorage.getItem("eo:weather"));
      sessionStorage.removeItem("eo:weather");
    }catch{}
    if(q?.city===city.value&&[q.days,q.adults,q.children,q.time].every(Number.isInteger)&&
       q.days>=2&&q.days<=21&&q.adults>=1&&q.adults<=12&&q.children>=0&&q.children<=12&&
       Date.now()>=q.time&&Date.now()-q.time<600000){
      loadPlan({city:q.city,days:q.days,adults:q.adults,children:q.children});
      status.textContent="Matkan kesto ja matkustajat siirrettiin säävertailusta. Tarkista yöt ja lisää omat hinnat.";
      const s=q.spring;
      if(s&&q.days===7&&[1,2,3,4,5,6].includes(s.month)&&(["1","15","last"].includes(s.slot)||(s.month===3&&s.slot==="8"))&&
         [s.flight,s.stay].every(x=>x===null||(Number.isInteger(x)&&x>=0&&x<=9999999))){
        const start=stamp(s.month,s.slot==="last"?lastStart(s.month):Number(s.slot));
        el("nights").value="6";
        for(const key of ["flight","stay"])el(key).value=s[key]===null?"":(s[key]/100).toFixed(2).replace(".",",");
        status.textContent="Lomaviikko "+period(start,7)+" · 7 päivää ja 6 yötä. Tarkista hinnat ja lisää puuttuvat kulut.";
      }
    }else status.textContent="Tarkista matkan kesto ja matkustajat. Tietoja ei saatu säävertailusta.";
  }else if(plan&&preset!=="tyhja")loadPlan(plan);

  update();
  el("app").hidden=false;
  document.getElementById("room-box").hidden=false;
  setupBasket(({city:id,days,adults,children,limit,...costs})=>{
    if((inputs.some(f=>f.value.trim())||comparison.hasOther()||el("limit").value||el("before").value||el("label").value||["fees","reserve","price"].some(k=>document.getElementById("room-"+k).value))&&
      !confirm("Korvataanko laskurin ja vertailukohteen luvut? Tallennetut tarjoukset säilyvät."))return;
    fill("reset");
    city.value=id;
    el("days").value="own";
    el("custom").value=days;
    el("adults").value=adults;
    el("children").value=children;
    for(const [key,value] of Object.entries({...costs,limit,visit:0,paid:0}))el(key).value=asEuros(value);
    el("sample").hidden=false;
    city.dispatchEvent(new Event("change"));
    status.textContent="Majoitushinta puuttuu vielä. Ruoka on merkitty kokonaan "+(costs.shop?"kauppaostoksiin":"ravintolakuluihin")+". Lisäkulut ovat kohdassa Muut kulut.";
    const box=el("majoitushaku");
    box.focus({preventScroll:true});
    box.scrollIntoView({block:"start"});
  },money);
  el("examples").hidden=false;
  for(const button of document.querySelectorAll("[data-basket]")){
    button.hidden=false;
    button.addEventListener("click",()=>{
      if((inputs.some(f=>f.value.trim())||el("before").value||el("limit").value||el("label").value||comparison.hasOther()||city.value||el("nights").value||el("days").value!=="7"||el("adults").value!=="2"||el("children").value!=="0") &&
         !confirm("Korvataanko laskurin matkatiedot, hinnat, maksut, budjettiraja ja päiväbudjettien vertailu Alicanten esimerkillä? Tallennetut tarjoukset säilyvät."))return;
      // Amounts in cents for the party, food per day as in the main form.
      const [days,children,flight,stay,shop,meal,transfer,visit]=button.dataset.basket.split(",").map(Number);
      fill("reset");
      el("children").value=String(children);
      if(days===30){
        el("days").value="own";
        el("custom").value="30";
      }
      for(const [key,value] of Object.entries({flight,stay,shop,meal,transfer,visit,paid:0,car:0,other:0}))
        el(key).value=(value/100).toFixed(2).replace(".",",");
      city.value="alicante";
      city.dispatchEvent(new Event("change"));
      const search=document.createElement("a");
      search.href="#matkahaut";
      search.textContent="Tarkista hinnat omille päivillesi ↓";
      status.replaceChildren("Alicanten esimerkki. Ruokakulut on jaettu tasan matkapäiville. Merkitse jo maksetut kulut erikseen. ",search);
      city.focus({preventScroll:true});
      el("app").scrollIntoView({block:"start"});
    });
  }
  mountFares(city,(id,costs,demo,bundle)=>{
    if((inputs.some(f=>f.value.trim())||el("before").value||comparison.hasOther()) &&
       !confirm("Korvataanko lomabudjetin kulut, maksut ja päiväbudjettien vertailu? Matkan kesto, matkustajat ja budjettiraja säilyvät."))return;
    examplePaid=false;
    comparison.reset();
    for(const field of inputs)field.value="";
    for(const [key,value] of Object.entries(costs))el(key).value=(value/100).toFixed(2).replace(".",",");
    el("verified").checked=false;
    el("sample").hidden=!demo;
    city.value=id;
    city.dispatchEvent(new Event("change"));
    status.textContent=bundle?"Paketti on majoituksen kohdalla ja erikseen ostetut laukut lentokuluissa. Tarkista kesto ja matkustajat. Lisää vain paketin ulkopuoliset kulut.":"Tarjous siirretty. Lennot sisältävät laukut, majoitus siivouksen ja muut kulut peruutuslisän. Tarkista kesto ja matkustajat. Lisää vain puuttuvat kulut.";
    city.focus({preventScroll:true});
    el("app").scrollIntoView({block:"start"});
  });
  if(["#lomakori","#majoitusraja","#lomabudjetti","#matkahaut","#lomavertailu","#lomatulos"].includes(location.hash))document.getElementById(location.hash.slice(1)).scrollIntoView();
}
