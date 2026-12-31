const city = document.querySelector("#mw-place");
if (city && !city.closest("[hidden]")) {
  for (const link of document.querySelectorAll("[data-may-city]")) {
    link.href = "#mw-place";
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      city.value = link.dataset.mayCity;
      city.dispatchEvent(new Event("change", { bubbles:true }));
      city.focus({preventScroll:true});
    });
  }
}

import {compare,modes,degrees} from "./shore-choice.mjs";
const field=id=>document.getElementById("shore-"+id);
function renderShore(){
  const mode=field("mode").value, id=field("city").value;
  const name=field("city").selectedOptions[0].text;
  const flex=field("flex").checked;
  const {months,choice}=compare(id,mode,flex);
  field("rule").textContent=modes[mode][3];
  for(const row of document.querySelectorAll("[data-shore]")){
    row.classList.toggle("shore-current",row.dataset.shore===id);
    compare(row.dataset.shore,mode,flex).months.forEach((v,i)=>{
      const cell=row.children[i+1];
      cell.classList.toggle("shore-ok",v.ok);
      cell.title=v.ok?"Lämpörajat täyttyvät":"Alle lämpörajan";
    });
  }
  const month=choice?.m??5;
  const pool=mode==="pool"||(!choice&&mode==="swim");
  const temp=mode==="swim"?"sea":"day";
  const label=temp==="sea"?"Merivesi":"Päivän ylin lämpötila";
  field("result").textContent=name+" · "+(choice?(month===5?"toukokuu riittää":"valitse kesäkuu"):flex?"kumpikaan kuukausi ei yllä lämpörajaan":"toukokuun keskiarvo jää alle lämpörajan");
  field("note").textContent=label+" on toukokuussa keskimäärin "+degrees(months[0][temp]).replace("°"," °C")+" ja kesäkuussa "+degrees(months[1][temp]).replace("°"," °C")+". "+
    (pool?"Kysy hotellilta, mihin asti allasta lämmitetään ja sisältyykö käyttö hintaan.":!choice?"Jos et voi siirtää lomaa, tarkista ennuste ennen varausta.":mode==="sun"?"Tarkista myös tuuli ja pilvisyys ennen rantapäivää.":"");
  field("family").textContent=pool?"Varmista lasten ikärajat, uintivuorot ja mahdolliset lisämaksut.":"Katso kartalta kävelymatka rannalle. Jos palaatte päiväunille, matka tulee kuljettua neljästi päivässä.";
  field("family").hidden=!field("kids").checked;
  const guide=field("guide"), offer=field("offer");
  offer.href="/budjetti/?kohde="+id+"#matkahaut";
  offer.textContent=name+" · tarkista majoitushinnat →";
  guide.href=pool?"#lammitetty-allas":!choice?"/lomaviikon-saa/":month===6?"/artikkelit/espanja-kesakuussa/#rantapaiva":id==="torrevieja"?"#lomaviikko":"/kohteet/"+id+"/#majoitusalueet";
  guide.textContent=pool?"Laske altaan lisähinta":!choice?"Vertaile lomaviikkojen säätä":month===6?"Katso kesäkuun rantapäivä":id==="torrevieja"?"Viikko Torreviejassa":"Tutki majoitusalueita";
}
if(field("controls")){
  field("controls").addEventListener("change",renderShore);
  window.addEventListener("pageshow",renderShore);
  renderShore();
  field("controls").hidden=document.querySelector(".shore-card").hidden=false;
}
