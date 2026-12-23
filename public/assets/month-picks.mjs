import {trips} from "./trip-data.mjs";
import {format} from "./weather-match.mjs";

export const priorities = [
  ["day","Lämmin päivä"],["night","Leuto yö"],["sea","Lämmin meri"],
  ["rain","Vähän sadetta"],["walk","Ilman autoa"],["kids","Lasten kanssa"]
];

export function monthPicks(month,mode,family) {
  const index=["day","night","sea","rain"].indexOf(mode);
  const familyTrip=mode==="kids";
  const places=familyTrip?family.map(id=>trips.find(t=>t.id===id)):
    trips.filter(t=>mode!=="sea"||!["murcia","huelva"].includes(t.id));
  const results=places.map(t=>{
    const [day,night,sea,rain]=t.year[month-1];
    const mobility=(t.scores.walkability+t.scores["public-transport"])/2;
    const value=index>=0?[day,night,sea,rain][index]:mobility;
    const unit=mode==="rain"?" mm":mode==="walk"?" / 5":" °C";
    const metric=familyTrip?"Päivällä "+format(day)+" °C":format(value)+unit;
    const info=mode==="walk"?"Kävely "+format(t.scores.walkability)+" · joukkoliikenne "+format(t.scores["public-transport"]):
      familyTrip?"Yöllä "+format(night)+" °C":mode==="sea"?"Päivällä "+format(day)+" °C":
      mode==="rain"?t.station.split(" / ")[0]+" · sääasema":mode==="day"?"Yöllä "+format(night)+" °C":"Päivällä "+format(day)+" °C";
    const station=["day","night"].includes(mode)?" · sääasema "+t.station.split(" / ")[0]:"";
    return {id:t.id,name:t.name,value,metric,info:info+station};
  });
  if(familyTrip)return results;
  results.sort((a,b)=>(mode==="rain"?a.value-b.value:b.value-a.value)||a.name.localeCompare(b.name,"fi"));
  return results;
}

export const criteria={
  day:"Päivän ylimmän lämpötilan kuukausikeskiarvo.",
  night:"Yön alimman lämpötilan keskiarvo. Illalla voi olla lämpimämpää.",
  sea:"Meriveden keskilämpötila 22 rannikkokohteessa. Rantaveden lämpö voi poiketa arviosta.",
  rain:"Kuukauden keskimääräinen sademäärä. Pieni kertymä ei kerro sadepäivien määrää.",
  walk:"Käveltävyyden ja joukkoliikenteen arvosanojen keskiarvo. Arvio on sama ympäri vuoden.",
  kids:"Kaksi toimituksen valintaa tämän kuun perhelomalle. Avaa Lasten kanssa -vinkki, kun haluat vertailla retkiä."
};

export function mountPicks(box){
  const month=Number(box.dataset.pickMonth);
  const family=box.dataset.family.split(",");
  const buttons=[...box.querySelectorAll("button[data-pick]")];
  const list=box.querySelector("ol");
  const more=box.querySelector("[data-more]");
  const pair=box.querySelector("[data-compare]");
  let mode=buttons.find(b=>b.getAttribute("aria-pressed")==="true").dataset.pick;
  let expanded=false;
  function show(){
    const items=monthPicks(month,mode,family);
    const visible=expanded?items:items.slice(0,3);
    const tied=!expanded&&items.length>3&&items[2].value===items[3].value;
    for(const button of buttons)button.setAttribute("aria-pressed",String(mode===button.dataset.pick));
    box.querySelector("[data-rule]").textContent=criteria[mode]+(tied?" Lisää kohteita on tasoissa.":"");
    list.replaceChildren(...visible.map(item=>{
      const li=document.createElement("li");
      const a=document.createElement("a");
      a.href="/kohteet/"+item.id+"/?kuukausi="+month;
      a.textContent=item.name;
      const b=document.createElement("b");
      b.textContent=item.metric;
      const detail=document.createElement("small");
      detail.textContent=item.info;
      li.append(a,b,detail);
      return li;
    }));
    more.hidden=items.length<=3;
    more.setAttribute("aria-expanded",String(expanded));
    more.textContent=expanded?"Näytä kolme":"Näytä kaikki ("+items.length+")";
    pair.href="/?kuukausi="+month+"&kohteet="+items.slice(0,2).map(t=>t.id).join(",")+"#comparison-results";
    pair.textContent="Vertaa kahta ensimmäistä →";
    box.querySelector("[data-status]").textContent=priorities.find(([id])=>id===mode)[1]+". "+visible.map(item=>item.name+" "+item.metric).join(", ");
  }
  for(const button of buttons)button.onclick=()=>{mode=button.dataset.pick;expanded=false;show()};
  more.onclick=()=>{expanded=!expanded;show();if(!expanded)box.scrollIntoView({block:"start"})};
  box.querySelector("[data-choices]").hidden=false;
  show();
}
