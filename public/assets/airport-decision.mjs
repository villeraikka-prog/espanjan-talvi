import {showDoor} from "./door-price.mjs";
import {renderRound} from "./airport-round.mjs";
import {margins} from "./airport-backup.mjs";
import {flightMargin} from "./flight-margin.mjs";

const euro=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const get=id=>document.getElementById(id);
const value=id=>get(id).value;
const checked=id=>get(id).checked;

// The price calculator owns the fare data. Never retain a previous price while editing.
let selection;
export function decision(input){
  if(!get("kyytivalinta"))return;
  showDoor(input);
  selection=input;
  refresh();
}
function refresh(){
  if(!selection)return;
  const {area,people,rail,price,direct,kind}=selection;
  const mode=rail?"C1-juna":"L40-bussi";
  const time=value("air-time"),depart=value("air-depart");
  const delay=Number(value("air-delay"));
  const plan=margins(time,delay,depart,checked("air-next"),value("air-later"),checked("air-tomorrow"));
  const gap=plan?.rows[0].first;
  const backup=plan?.rows[0].second;
  const tight=gap!=null&&gap<15;
  const directWins=price!=null&&direct!=null&&direct<price;
  let title=gap==null?"Tarkista vielä lähtöaika":
    tight&&directWins?"Suora kyyti on edullisempi ja vaihto tiukka":
    tight&&backup>=15?"Valitse myöhempi vuoro":
    tight?(gap<=0?"Etsi myöhempi vuoro":"Varaa enemmän vaihtoaikaa"):
    price==null?"Täydennä matkan hinta":
    directWins?(kind==="Oma tarjous"?"Tarjottu kyyti":kind==="Kenttätaksin arvio"?"Kenttätaksi":kind==="Ennakkokyydin arvio"?"Ennakkokyyti":kind)+" on edullisempi":
    direct===price?"Hinta on sama molemmilla tavoilla":
    direct==null?mode+" sopii aikatauluusi":mode+" on edullisempi";
  const lines=[];
  if(!plan)lines.push(!time||!depart?"Anna laskeutumisaika ja tarkista oman päivän vuoro.":"Tarkista, lähteekö vuoro seuraavan vuorokauden puolella.");
  else if(tight){
    lines.push((gap<=0?"Ensimmäiseen vuoroon ei jää vaihtoaikaa.":"Vaihtoon jää vain "+gap+" min.")+
      (backup>=15?" Varavuoroon jää "+backup+" min. Tarkista myös sen hinta.":" Jos myöhempää lähtöä ei ole, pyydä tarjous suorasta kyydistä."));
  }else{
    lines.push("Aikaa jää arviolta "+gap+" min, kun kentällä kuluu "+delay+" min."+
      (gap<45?" Jos lento myöhästyy puoli tuntia, tämä yhteys on epävarma.":""));
  }
  if(price==null)lines.push("Tarkista liput ja matka asemalta ovelle. Jos kävelet, merkitse jatkomatkan hinnaksi 0 €.");
  else if(direct==null)lines.push(mode+" ja jatkomatka yhteensä "+euro(price)+". Vertaa summaa koko seurueen kyytitarjoukseen.");
  else lines.push(mode+" jatkomatkoineen "+euro(price)+" · "+kind.toLowerCase()+" "+euro(direct)+".");
  if(!rail&&!get("fare-time").disabled&&time){
    const hour=(Number(time.slice(0,2))*60+Number(time.slice(3))+delay)%1440;
    if((hour<420||hour>=1260)!==(value("fare-time")==="night")){
      if(kind==="Kenttätaksin arvio"&&directWins)title="Tarkista taksin lähtöaika";
      lines.push("Arvioitu lähtö osuu eri taksaan. Tarkista laskurin päivä- tai yötaksa.");
    }
  }
  const bags=Number(document.querySelector("[data-bags]").value);
  const seats=Number(document.querySelector("[data-seats]").value);
  const pram=document.querySelector("[data-pram]").checked;
  if(bags||seats||pram){
    lines.push([bags||pram?"Varaa aikaa matkatavaroille ja tarkista auton tavaratila.":"",seats?"Vahvista lastenistuimet ja niiden hinta ennen varausta.":""].filter(Boolean).join(" "));
  }
  const back=flightMargin(value("flight-time"),value("flight-lead"),value("flight-arrival"),checked("flight-previous"));
  renderRound(selection,gap,back);
  if(back)lines.push("Paluu · terminaalissa viimeistään "+back.deadline+". "+(back.gap==null?"Tarkista ensimmäisen vuoron saapumisaika.":back.checkDay?"Tarkista saapumispäivä.":back.gap<=0?"Valitse aikaisempi lähtö tai sovi nouto etukäteen.":"Varaa "+back.gap+" minuutista aikaa myös kävelyyn lähtöaulaan."));
  const panel=get("kyytivalinta");
  const primary=panel.querySelector(".choice-actions a");
  primary.href=plan&&price==null?(rail?"#kyytihinta":"#fare-inputs"):"#ehdinko";
  primary.textContent=plan&&price==null?"Täydennä hinnat":"Tarkista vaihtoaika";
  panel.hidden=false;
  document.querySelector(".flight-choice")?.removeAttribute("hidden");
  get("choice-area").textContent=area+" · "+people+" hlö";
  get("choice-title").textContent=title;
  get("choice-text").replaceChildren(...lines.map(text=>{const p=document.createElement("p");p.textContent=text;return p;}));
  panel.dataset.tight=String(tight);
}
if(typeof document!=="undefined"){
  document.addEventListener("input",e=>{
    if(e.target.closest(".air-clock, .mile-request, #paluulento, #rt-box input"))refresh();
  });
  window.addEventListener("pageshow",refresh);
}
