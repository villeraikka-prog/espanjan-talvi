const alt={fuengirola:"Fuengirolan rantakatu",malaga:"Málagan satama auringonlaskussa",alicante:"Alicanten rannikko linnalta nähtynä",torrevieja:"Torreviejan uimaranta",murcia:"Murcian katedraali",almeria:"Almerían kaupunki ja satama"};
import {trips} from "../public/assets/trip-data.mjs";
import {hotelSearch} from "../public/assets/hotel-search.mjs";
import {staySearch} from "../public/assets/stay-search.mjs";
import {winterLinks} from "./winter-links.mjs";

const choices=[
 ["fuengirola","Los Bolichesissa juna ja ranta ovat lähellä toisiaan. Tarkista hotellilta lasten uintivuorot.", "agp","fue"],
 ["malaga","Keskustasta pääset kävellen museoihin. Sadepäiväksi sopii Centre Pompidou satamassa.","agp","mal"],
 ["alicante","Postiguetin rannalta voit jatkaa kävellen vanhaankaupunkiin tai raitiovaunulla retkelle.","alc"],
 ["torrevieja","Valitse Playa del Cura, jos haluat kauppaan ja rantakadulle kävellen. Varaa aikaa kenttäbussille.","alc","tor"],
 ["murcia","Katedraalin lähikorttelit sopivat kaupunkilomaan. Rannalle tarvitset erillisen retken.","alc","mur"],
 ["almeria","Aseman ja keskustan välistä pääset bussiretkille. Aamukävelylle meren ääreen sopii El Zapillo.","lei"]
];
const extras={fue:["Tiqets","Bioparcin liput"],mal:["Tiqets","Centre Pompidoun liput"],tor:["Kiwitaxi","Alicanten kentältä Torreviejaan"],mur:["Kiwitaxi","Alicanten kentältä Murciaan"]};
const airports={agp:"Málagaan",alc:"Alicanteen",lei:"Almeríaan"};
const field=(key,label,value="",hint="")=>`<label for="wm-${key}">${label}<input id="wm-${key}" inputmode="decimal" value="${value}" placeholder="${hint}" maxlength="9" autocomplete="off"></label>`;
const list=(key,label,min,max,current)=>`<label for="wm-${key}">${label}<select id="wm-${key}">${Array.from({length:max-min+1},(_,i)=>`<option${i+min===current?" selected":""}>${i+min}</option>`).join("")}</select></label>`;
export function winterChoice(m){
 const flights=new Set();
 const cards=choices.map(([id,text,airport,extra])=>{
   const t=trips.find(x=>x.id===id);
   const ref="eo_wm"+m+"_"+id;
   const stay=staySearch(id,ref+"_stay");
   const hotel=hotelSearch(id,ref);
   const link=(href,brand,label)=>`<a href="${href.replaceAll("&","&amp;")}" target="_blank" rel="sponsored noopener noreferrer"><small>Mainoslinkki · ${brand}</small>${label} ↗</a>`;
   const air=flights.has(airport)?"":link(winterLinks[m+"_"+airport],"Kiwi.com","Helsingistä "+airports[airport]);
   flights.add(airport);
   const values=t.year.slice(0,3).map(row=>row[0]);
   return `<details data-city="${id}" data-temps="${values.join(",")}" data-bus="${t.scores["public-transport"]}">
   <summary><img src="${t.photo}" loading="lazy" alt="${alt[id]}" width="100" height="74"><span><strong>${t.name}</strong><span class="wm-weather">${values[m-1].toFixed(1).replace(".",",")} °C</span><span class="wm-price"></span></span></summary>
   <div class="wm-body"><p>${text}</p>
   <a href="/kohteet/${id}/">Avaa kohdeopas ja kartta</a>
   <div class="wm-edit" hidden><div class="wm-grid">
   ${field(id+"-flight","Lennot meno–paluu €/hlö",200)}
   ${field(id+"-ride","Kaikki kyydit yhteensä €",60)}
   ${field(id+"-room","Majoitus yhteensä&nbsp;€","","Oma tarjous")}
   ${field(id+"-pool","Uinti koko ajalta €",0)}
   </div><label for="wm-${id}-verified" class="wm-check" hidden><input type="checkbox" id="wm-${id}-verified">Varmistin altaan lämmityksen ja käyttöajat</label>
   <p class="wm-total" role="status"></p><a class="wm-back" href="#wm-status">Takaisin hintavertailuun</a>
   <button type="button" data-winter-send disabled>Jatka lomabudjettiin</button></div>
   <h3>${t.name} · Tarkista hinnat</h3>
   <p>Valitse päivät ja matkustajat palvelussa. Voimme saada varauksesta palkkion.${id==="malaga"?" Interhomen haku kattaa keskustan.":""}</p>
   <div class="wm-links">${link(hotel.href,"Expedia",hotel.label)}${stay?link(stay.href,"Interhome",stay.label):""}${air}${extra?link(winterLinks[m+"_"+extra],...extras[extra]):""}</div></div></details>`;
 }).join("");
 return `<section class="guide-block wm" id="talvilomavertailu" data-month="${m}">
 <h2>Mihin Espanjassa kannattaa matkustaa ${["","tammikuussa","helmikuussa","maaliskuussa"][m]}?</h2>
 <p>Vertaa talviloman hintaa ja säätä kuudessa kohteessa tammi–maaliskuussa. Avaa kohde, niin näet majoitusvinkit ja hintahaut. Lämpötila on päivän ylimmän lämpötilan pitkän ajan keskiarvo.</p>
 <div data-winter-controls hidden>
 <div class="wm-grid"><label for="wm-month">Matkakuukausi<select id="wm-month">${["Tammikuu","Helmikuu","Maaliskuu"].map((name,i)=>`<option value="${i+1}"${i+1===m?" selected":""}>${name}</option>`).join("")}</select></label>
 <label for="wm-temp">Päivän ylin vähintään<select id="wm-temp"><option value="0">Ei rajaa</option>${[17,18,19,20,21].map(n=>`<option value="${n}">${n} °C</option>`).join("")}</select></label>
 ${list("nights","Öitä",1,28,6)}${list("adults","Aikuisia",1,12,2)}${list("kids","Lapsia",0,12,0)}
 ${field("limit","Matkabudjetti €",1500)}${field("food","Ruoka €/hlö/päivä",25)}${field("other","Retket ja muut menot €",60)}</div>
 <label for="wm-car" class="wm-check"><input type="checkbox" id="wm-car">Haluan liikkua ilman autoa</label>
 <label for="wm-swim" class="wm-check"><input type="checkbox" id="wm-swim">Haluan lämmitetyn altaan</label>
 <p id="wm-pooltip" hidden>Varmista hotellilta altaan lämpötila, ikärajat ja aukiolo lomasi aikana. <a href="/artikkelit/hiihtoloma-espanjassa/">Katso perheen allasopas</a>.</p>
 <p>Esimerkkilaskelmassa lennot maksavat 200&nbsp;€ hengeltä ja kyydit 60&nbsp;€ seurueelta kaikissa kohteissa. Vaihda ne tarjouksiisi. Laske majoitukseen pakolliset lisämaksut ja uintiin vain erikseen perittävät maksut.</p>
 <p id="wm-review" hidden>Tarkista hinnat uudelle matkalle. Syöttämäsi tarjoukset säilyivät, ja altaan tiedot täytyy varmistaa uudelleen.</p><p id="wm-status" tabindex="-1" role="status"></p></div>
 <div class="wm-cards">${cards}</div>
 <p id="wm-method">Autottomaan lomaan näytämme kohteet, joiden joukkoliikenne saa oppaassa vähintään 4/5. Rajaus on suositus. <a href="/espanja-ilman-autoa/">Testaa viikon reitit</a> tai tarkista <a href="/artikkelit/milloin-espanjaan/#lampotiedot">säätietojen lähteet</a>.</p>
 </section>`;
}
