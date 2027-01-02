import { days } from "./outing-data.mjs";
import { trips } from "../public/assets/trip-data.mjs";

// Editorial pairs. Weather values come from the same series as the destination pages.
const choices = {
  1: [
    ["alicante","cadiz","Alicantessa saat hieman lämpimämmät päivät, Cádizissa leudommat yöt. Jos lähdet ulos jo aamuvarhain, katso myös yön alinta lämpötilaa."],
    ["fuengirola","alicante","Kummassakin meri on talvikylmä. Jos haluat uida joka päivä, kysy majoittajalta altaan lämpötila ja talviaukiolo ennen varausta."],
    ["valencia","malaga","Valenciassa sadepäivän voi viettää akvaariossa. Málagassa museokäyntiä on helppo lyhentää, jos aurinko tulee esiin."],
  ],
  2: [
    ["murcia","fuengirola","Sisämaan Murciassa voit viettää lämpimän iltapäivän vanhankaupungin aukioilla. Fuengirolassa voit kävellä rantaa pitkin ja palata junalla."],
    ["fuengirola","valencia","Hiihtolomalla merivesi on viileää molemmissa. Varmista, pääsevätkö lapset hotellin lämmitettyyn altaaseen ja millä kellonajoilla."],
    ["fuengirola","valencia","Fuengirolassa yhdistä Bioparc ja leikkitauko rannalla. Valenciassa varaa akvaariolle oma päivä ja jätä tiedemuseo seuraavaan aamuun."],
  ],
  3: [
    ["murcia","malaga","Murcian keskimääräinen päivän ylin ylittää 20 astetta. Málagassa pääset lähelle samaa lämpöä meren äärellä."],
    ["alicante","malaga","Kevätaurinko lämmittää rantaa ennen merivettä. Jos haluat uida pitkään, katso myös <a href=\"/artikkelit/espanja-kesakuussa/\">kesäkuun rantakohteet</a>."],
    ["valencia","alicante","Valenciassa voi pyöräillä Turian puistossa. Alicantessa yhdistä lyhyt kävely satamassa ja evästauko Postiguetin rannalla."],
  ],
  4: [
    ["almeria","cadiz","Almeríassa päivät ovat lämpimämpiä. Cádizissa iltakävelylle voi silti lähteä leudommassa säässä."],
    ["cadiz","alicante","Cádizin edustalla meri on hieman lämpimämpää. Jos 18 astetta on oma rajasi, katso saman rannan lukemat myös toukokuulta."],
    ["malaga","fuengirola","Málagassa vuorottele museoita ja puistoja. Fuengirolassa voit palata rannalta päiväunille, kun valitset majapaikan läheltä rantakatua."],
  ],
  5: [
    ["murcia","valencia","Murciassa päivät ovat jo kesäisiä. Jos vietät päivän mieluummin kävellen kuin varjossa istuen, valitse viileämpi Valencia."],
    ["torrevieja","fuengirola","Torrevieja on näistä kahdesta hieman lämpimämpi uimapaikka. Jos toivot yli 20-asteista merivettä, siirrä matka kesäkuulle."],
    ["alicante","benidorm","Alicantessa voit vaihtaa rannalta vanhaankaupunkiin kesken päivän. Benidormissa valitse majoitus samalta rannalta, jolla aiotte viettää eniten aikaa."],
  ],
  6: [
    ["cadiz","murcia","Cádiz sopii pitkään kävelypäivään. Murciassa ajoita torikierros aamuun ja jätä iltapäiväksi aikaa pitkälle lounaalle."],
    ["alicante","malaga","Päivälämpö on lähes sama. Alicanten edustalla merivesi on kuitenkin keskimäärin kaksi astetta lämpimämpää."],
    ["torrevieja","valencia","Torreviejassa valitse kävelymatkan päässä oleva ranta, jotta pääsette helposti sisälle keskipäiväksi. Valenciassa voit viettää rantapäivien välissä päivän akvaariossa."],
  ],
  9: [
    ["almeria","cadiz","Almeríassa päivät ovat lämpimämpiä ja sadetta kertyy yleensä vähemmän. Cádiz sopii sinulle, jos haluat kävellä myös iltapäivällä."],
    ["alicante","fuengirola","Alicantessa meri on vielä lähes 25-asteista. Jos matkustat syyskuun lopulla, vilkaise myös lokakuun lukemia."],
    ["valencia","torrevieja","Valenciassa akvaario sopii sadepäivään. Torreviejassa vaihda yksi rantapäivä kävelyyn La Matan luontopoluilla."],
  ],
};
const headings = ["Lämpöä päivään", "Uimaan mereen", "Lasten kanssa", "Ilman autoa", "Pienellä budjetilla"];
const fmt = value => String(value).replace(".", ",");
import {monthPicks,criteria,priorities} from "../public/assets/month-picks.mjs";
import {monthNames} from "../public/assets/weather-match.mjs";

export const seasonDescriptions={
  1:"Alicantessa päivälämpötila nousee tammikuussa keskimäärin 17 asteeseen. Vertaa Málagaa ja Etelä-Teneriffaa sekä tammikuun alku- ja loppupuolen säätä.",
  2:"Milloin Fuengirolassa on lämmintä? Katso helmikuun lämpötilat, sade ja merivesi. Vertaa hiihtolomaviikkoja 8–10 ja laske perheloman hinta.",
  3:"Missä Espanjassa on maaliskuussa 20 astetta? Vertaa alkukuuta ja loppukuuta, katso meriveden lämpötila ja laske loman hinta kuudessa kohteessa.",
  4:"Huhtikuussa Málagan seudulla on päivisin noin 21 °C, meressä 16 °C. Vertaa kevään uintikelejä ja laske, mitä viikko Fuengirolassa maksaisi kahdelle.",
  5:"Alicantessa on ollut vähintään 25 °C keskimäärin viitenä päivänä toukokuun viimeisellä viikolla. Vertaa Torreviejan, Málagan ja Valencian säätä ja merivettä.",
  6:"Alicanten edustalla meri on kesäkuussa keskimäärin 21,8 °C ja Málagan edustalla 19,8 °C. Vertaa rantoja ja laske viikon hinta Benidormissa.",
  9:"Syyskuussa päivän ylin on sekä Alicantessa että Málagassa noin 28 °C. Meri on Alicantessa noin 25 °C ja Málagassa 22 °C. Vertaa myös sateita ja öitä."
};
function pickPanel(month){
  const family=choices[month][2].slice(0,2);
  const mode=month>=4?"sea":"day";
  const places=monthPicks(month,mode,family).slice(0,3);
  const href="/?kuukausi="+month+"&amp;kohteet="+places.slice(0,2).map(t=>t.id).join(",")+"#comparison-results";
  return `<div class="season-pick" id="kohdetoive" data-pick-month="${month}" data-family="${family.join(",")}">
    <h3>Mihin Manner-Espanjassa ${monthNames[month-1].toLowerCase()}ssa?</h3>
    <div data-choices hidden role="group" aria-label="Mikä on lomallasi tärkeintä?">${priorities.map(([key,label])=>`<button type="button" aria-pressed="${key===mode}" data-pick="${key}">${label}</button>`).join("")}</div>
    <p data-rule>${criteria[mode]}</p>
    <ol id="pick-results" role="list">${places.map(item=>`<li><a href="/kohteet/${item.id}/?kuukausi=${month}">${item.name}</a><b>${item.metric}</b><small>${item.info}</small></li>`).join("")}</ol>
    <span role="status" data-status></span>
    <div class="pick-actions"><button type="button" data-more hidden aria-controls="pick-results">Näytä kaikki</button><a data-compare href="${href}">Vertaa kahta ensimmäistä →</a></div>
    <p>Keskiarvot perustuvat pitkän ajan mittauksiin. Usean kohteen tiedot voivat tulla samalta sääasemalta. Tasatilanteessa kohteet näkyvät aakkosjärjestyksessä. <a href="/artikkelit/milloin-espanjaan/#saakalenteri?kk=${month}">Vertaa kaikkia kuukausia</a>.</p>
  </div>`;
}
export function wishes(month) {
  const winter = month < 4;
  const pairs = [...choices[month],
    month === 2 || month === 4 || month === 9
      ? ["fuengirola","malaga","Málagassa vanhankaupungin nähtävyyksille pääsee kävellen. Fuengirolassa etsi majoitus C1-junan aseman ja rannan välistä."]
      : ["alicante","valencia","Alicantessa ranta on keskustan vieressä. Valenciassa valitse majapaikka sen mukaan, teetkö useammin matkan rannalle vai vanhaankaupunkiin."],
    winter
      ? ["almeria","fuengirola","Pyydä kuukauden tarjous, jossa lämmitys, sähkö ja loppusiivous on eritelty. Lisää lentokenttämatkat molempiin suuntiin ennen kuin vertaat hintoja."]
      : ["alicante","torrevieja","Vertaa samojen öiden kokonaishintaa. Lisää Torreviejan tarjoukseen matkat lentoasemalta ja takaisin. Alicantessa keskustamajoitus voi säästää päivittäiset rantakyydit."],
  ];
  return `<section class="trip-wishes" aria-labelledby="wish-title" id="lomatoive">
    <div>${monthAnswer(month)}
    <p><a href="/elinkustannukset/#paivabudjetti">Mitä lomapäivä maksaa?</a></p></div>
    ${pickPanel(month)}<div class="season-advice"><h3>Vinkit kahden kohteen valintaan</h3>${pairs.map(([a,b,copy],i)=>{
      const action = i===4 ? (month<=4 ? `<a href="/budjetti/?kori=${month}#matkakori">Vertaa majoitusbudjetteja →</a>` : '<a href="/budjetti/#lomabudjetti">Laske matkan hinta →</a>') : i===3 ? `<a href="/espanja-ilman-autoa/?kohde=${a}#autottomuustesti">Laske viikon liikkumiskulut · ${trips.find(d=>d.id===a).name} →</a>` : `<a href="/?kuukausi=${month}&amp;kohteet=${a},${b}#comparison-results">Vertaa näitä kohteita →</a>`;
      return `<details name="lomatoive"><summary>${headings[i]}</summary>
        <div class="wish-content">${[a,b].map(id=>{
          const place = trips.find(t=>t.id===id);
          const [high,low,sea] = place.year[month-1];
          const family = i===2 && days[id];
          return `<div><a href="/kohteet/${id}/?kuukausi=${month}${family?"#retki-1":""}">${place.name}${family?" lasten kanssa":""}</a><span>Päivä ${fmt(high)} °C · ${i===1?"meri "+fmt(sea):"yö "+fmt(low)} °C</span></div>`;
        }).join("")}<p>${copy}</p>${action}</div></details>`;
    }).join("")}</div></section>`;
}

// Count each station once. Sea cells can be shared and inland towns are excluded.
const questions = {
  1:["Missä tammikuun päivät ovat lämpimimmät?",null,"#lomaviikko","Viikko Málagassa ilman autoa"],
  2:["Missä Espanjassa on lämpimintä helmikuussa?",null,"#lomaviikko","Viikon ohjelma Fuengirolassa"],
  3:["Missä maaliskuussa on jo 20 astetta?",null,"#maaliskuun-lampotilat","Alku- vai loppukuu?"],
  4:["Missä merivesi on lämpimintä huhtikuussa?","Cádizin edustalla meri on vertailun lämpimin. Jos uit mieluiten vähintään 20-asteisessa vedessä, tarkista, milloin raja ylittyy omassa kohteessasi.","#matka-aika","Valitse oma uintilämpötilasi"],
  5:["Missä toukokuussa tarkenee rannalla?",null,"#lomaviikko","Viikko Torreviejassa"],
  6:["Missä kesäkuussa on lämmin uimavesi?","Alicanten edustalla meriveden keskiarvo ylittää 20 astetta. Málagassa päivät ovat lähes yhtä lämpimiä, mutta merivesi on viileämpää.","#matka-aika","Vertaa rantaloman ajankohtia"],
  9:["Missä meri on vielä lämmin syyskuussa?","Costa Blancalla merivesi on lämmintä vielä syyskuussa. Jos matkasi osuu kuun vaihteeseen, katso myös lokakuun keskiarvot.","#matka-aika","Syyskuu vai lokakuu?"]
};
export function extremes(month) {
  const stations=new Map();
  for(const place of trips)stations.set(place.station,place.year[month-1][0]);
  const air=Math.max(...stations.values());
  const warm=[...stations].filter(([,n])=>n===air).map(([name])=>name.split(" / ")[0]);
  const coast=trips.filter(t=>!["murcia","huelva"].includes(t.id));
  const sea=Math.max(...coast.map(t=>t.year[month-1][2]));
  const beaches=coast.filter(t=>t.year[month-1][2]===sea);
  return {air,warm,sea,beaches,count:stations.size,coastCount:coast.length};
}
const holidays = {
  1: [
    ["malaga",0,"Kiipeä Gibralfarolle iltapäivän lämmössä. Ota satamakävelylle takki mukaan, jos jäät iltaan asti."],
    ["alicante",2,"Postiguetin rannalla voi istua auringossa. Pitkään uintiin vesi on monelle kylmää."],
    ["valencia",0,"Aloita Turian puiston leikkipaikoilta ja pidä akvaario varalla sadepäiväksi."]
  ],
  2: [
    ["murcia",0,"Katedraalin aukiolla voi syödä lounaan ulkona. Jos haluat myös rannalle, majoitu mieluummin rannikolle."],
    ["alicante",2,"Kävele Postiguetin rantaa ja poikkea lämmittelemään vanhankaupungin kahvilaan."],
    ["fuengirola",0,"Los Bolichesissa pääset junalta hiekkarannalle. Tarkista hotellilta, saavatko lapset käyttää lämmitettyä allasta."]
  ],
  3: [
    ["murcia",0,"Kävele Seguran vartta päivällä. Aamulla takki tulee tarpeeseen."],
    ["alicante",2,"Kävele San Juanin hiekalla ja palaa ratikalla, jos tuuli yltyy."],
    ["valencia",0,"Käy Turian puistossa tai tiedemuseossa. Fallas-juhlien kovat äänet voivat säikäyttää pieniä lapsia."]
  ],
  5: [
    ["malaga",0,"Käy Alcazabassa aamulla ja vietä iltapäivä Malaguetan rannalla."],
    ["torrevieja",2,"La Matassa riittää rantaa kävelyyn, vaikka meri tuntuisi liian viileältä uimiseen."],
    ["alicante",0,"Postiguetilta pääsee helposti keskustaan lounaalle ja päiväunille. Kysy, onko hotellin allas jo auki."]
  ]
};
function monthChoices(month){
  const items=holidays[month];
  if(!items) return "";
  return `<ul class="month-choices">${items.map(([id,metric,copy],i)=>{
    const place=trips.find(t=>t.id===id);
    const value=fmt(place.year[month-1][metric]);
    return `<li><a href="/kohteet/${id}/?kuukausi=${month}">${["Kaupunkiloma","Rantaloma","Lasten kanssa"][i]} · ${place.name}</a> <span>${metric===2?"Meri":"Päivän ylin"} ${value} °C</span><p>${copy}</p></li>`;
  }).join("")}</ul>`;
}
function canaries(month){
  if(month!==1&&month!==2) return "";
  const jan=month===1;
  const source="https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=";
  return `<div class="sun-pair" id="talvisaa">
    <h3>Málaga vai Etelä-Teneriffa?</h3>
    <p>${jan?"Suurin ero tuntuu aamulla. Teneriffan etelärannikolla yön alin jää vain pari astetta Málagan päivän ylimmästä.":"Jos vietät hiihtoloman ulkona, Teneriffan etelässä saat keskimäärin neljä astetta lämpimämmät päivät. Málagassa sadetta tulee useampana päivänä."}</p>
    <table aria-label="Lentoasemien pitkän ajan keskiarvot">
    <thead><tr><th scope="col">${jan?"Tammikuu":"Helmikuu"}</th><th scope="col">Málaga</th><th scope="col">Teneriffa<br>etelä</th></tr></thead>
    <tbody><tr><th scope="row">Päivän ylin</th><td>${jan?"16,8":"17,7"} °C</td><td>${jan?"21,7":"22,0"} °C</td></tr>
    <tr><th scope="row">Yön alin</th><td>${jan?"7,4":"8,2"} °C</td><td>${jan?"15,2":"15,0"} °C</td></tr>
    <tr><th scope="row">Sadepäiviä</th><td>${jan?"5,8":"4,8"}</td><td>${jan?"1,8":"2,2"}</td></tr></tbody></table>
    <p class="sun-source">AEMET 1981–2010 · <a href="${source}6155A">Málaga</a> ja <a href="${source}C429I">Teneriffa Sur</a>. Lentoasemien keskiarvot. Sadepäivänä sataa vähintään 1 mm. Yön kylmin hetki voi olla vasta aamulla.</p>
    <p>${jan?'Málagassa varaa takki illaksi satamaan. Jos haluat uida päivittäin, varmista hotellilta altaan lämpötila ja tammikuun aukiolo ennen varausta.':'Fuengirolassa meri on noin 15-asteinen. Tarkista <a href="/artikkelit/hiihtoloma-espanjassa/#allas">hotellien lämmitetyt altaat ja lasten uintivuorot</a> ennen kuin maksat huoneesta lisää.'}</p>
    <a href="#talviviikko">Laske viikon hinta kahdelle tai perheelle →</a>
  </div>`;
}
function monthAnswer(month) {
  const {air,warm,sea,beaches,count,coastCount}=extremes(month);
  const [heading,advice,url,cta]=questions[month];
  const row=(title,value,where)=>`<div><dt>${title}</dt><dd><strong>${fmt(value)} °C</strong> ${where}</dd></div>`;
  return `<div class="season-answer"><h2 id="wish-title">${heading}</h2>
    <p class="season-scope">Manner-Espanja · vertailun korkeimmat keskiarvot</p>
    <dl>${row("Päivän ylin",air,warm.join(" ja "))}${row("Merivesi",sea,beaches.map(d=>d.name).join(", "))}</dl>
    ${holidays[month]?`${canaries(month)}${monthChoices(month)}
    <div class="season-shortcuts"><a href="${url}">${cta} →</a><a href="#viikon-hinta">Viikon hinta →</a></div>`:month===4 || month===6 ? `<p>${advice}</p><div class="season-shortcuts"><a href="${url}">${cta} →</a><a href="#viikon-hinta">Viikon hinta →</a></div>` : `<p>${advice} <a href="${url}">${cta} →</a></p>`}
    <details class="season-basis"><summary>Miten luvut on valittu?</summary>
    <p>Vertasimme ${count} sääaseman mittauksia ja ${coastCount} rannikkokohteen meriveden lämpötiloja. Ilman lämpötila on päivän ylimpien lukemien keskiarvo. Yksi asema voi edustaa useita kohteita. Murcian asema on sisämaassa.</p>
    <p>Luvut kuvaavat avomeren lämpötilaa. Mar Menorin laguunissa vesi voi olla eri lämpöistä. ${month<=2?"Kohdevalitsin kattaa vain Manner-Espanjan. Teneriffan ja Málagan lämpötilat ovat AEMETin kaudelta 1981–2010. Tarkistettu 28.12.2026.":"Kanariansaaret ja Baleaarit jäävät vertailun ulkopuolelle."} Oman lomaviikon sää voi poiketa keskiarvosta.</p>
    <a href="/artikkelit/milloin-espanjaan/#saakalenteri?kohde=kaikki&amp;kk=${month}">Vuosikalenteri</a> · <a href="/artikkelit/milloin-espanjaan/#lampotiedot">Lähteet ja vertailun rajat</a></details></div>`;
}
