import {reconcile} from "./reconcile.mjs";
import {evidence} from "./spring-report.mjs";
import {winterReport} from "./winter-report.mjs";
// Private tool. Inputs are local exports for one reporting period. Never serve them from public/.
import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {pairMetrics} from "./pair-metrics.mjs";
import {summary} from "./network-summary.mjs";
import {events} from "./click-pages.mjs";
import {campaignHours,reviewDays,quality, resolver, cleared, partnerRows} from "./channel-quality.mjs";
const [from,to,...files]=process.argv.slice(2);
assert.ok([from,to].every(v=>/^\d{4}-\d\d-\d\d$/.test(v)) && from<=to && files.length>=3,
  "Usage: node scripts/channel-report.mjs FROM TO gsc.json d1.json travelpayouts.json [partners.json] [campaigns.json]");
const [search,[clicks,detail,visible],tp,others=[],controls=[]]=files.map(file=>JSON.parse(readFileSync(file,"utf8").replace(/^\uFEFF/,"")));
const winter=winterReport(from,to,detail,visible,tp);
const signals=summary(from,to,tp,events,detail,visible,controls);
const rows=new Map();
const page=p=>{
  if(!rows.has(p))rows.set(p,{path:p,views:0,clicks:0,position:null,own:0,seen:0,network:0,paid:0,pending:0,notes:[]});
  return rows.get(p);
};
const inRange=r=>r.day>=from&&r.day<=to;
const stageSum=stage=>detail.filter(r=>inRange(r)&&r.partner==="internal"&&r.placement==="stage-"+stage)
  .reduce((n,r)=>n+Number(r.hits),0);
const firstOpen=stageSum("outbound"), seenOpen=stageSum("open-seen"), unconfirmedOpen=stageSum("open-unseen");
const audit=quality(from,to,detail,visible,tp,events);
const hours=campaignHours(from,to,tp,detail,visible,events);
const review=reviewDays(audit,Boolean(visible));
for(const [p,views,clicks,position] of search)Object.assign(page(p),{views,clicks,position});
for(const r of clicks.filter(inRange)) page(r.page).own+=Number(r.hits);
const placements=new Map();
function entry(path,partner,id) {
  const key=[path,partner,id].join("|");
  if(!placements.has(key))placements.set(key,{path,partner,id,section:events[key]?.[1]||"",opens:0,seen:0,redirects:0});
  return placements.get(key);
}
for(const r of detail.filter(inRange)) if(r.partner!=="internal"){
  const row=entry(r.page,r.partner,r.placement);
  row.opens+=Number(r.hits);
  row.section=r.section || row.section;
}
for (const r of (visible||[]).filter(inRange)) {
  page(r.page).seen+=Number(r.hits);
  entry(r.page,r.partner,r.placement).seen+=Number(r.hits);
}
const resolve=resolver(events);
for(const r of tp){
  if(r.date<from||r.date>to||!cleared(r))continue;
  if (r.traffic_source!=null && Number(r.traffic_source)!==617588) throw Error("Tarkista Travelpayouts-projekti");
  const match=resolve(r.sub_id);
  const item=page(match?match[0]:"Kohdistamatta");
  if(r.type==="redirect"){
    item.network++;
    if(match)entry(...match).redirects++;
  }
  item.pending+=Math.round(100*Number(r.processing_profit_eur||0));
  item.paid+=Math.round(100*Number(r.paid_profit_eur||0));
  if(match && !events[match.join("|")]) item.notes.push("Aiempi linkki · "+r.sub_id);
  if(!match || r.type!=="redirect")item.notes.push("TP · "+r.campaign_name_en+" · "+r.sub_id+" · "+r.type);
}
const outside=partnerRows(others.filter(inRange),events);
const auditLog=reconcile(from,to,[clicks,detail,visible],tp,events,outside);
const matchedRows=auditLog.list.filter(r=>r.opens||r.seen||r.quick||r.matched);
const networkCount=field=>auditLog.list.reduce((n,r)=>n+(r[field]||0),0);
for(const r of outside){
  const item=page(r.page||"Kohdistamatta");
  item.network+=Number(r.openings);
  if(r.page && ["Expedia","Interhome"].includes(r.partner)) {
    const slot=entry(r.page,r.partner,r.placement);
    slot.external=(slot.external||0)+r.openings;
  }
  item.paid+=Math.round(100*Number(r.paidEUR));
  item.notes.push(r.partner+" · "+r.placement+" × "+r.openings);
}
// These navigation events are not paid clicks. Do not join visitors between steps.
const familyPaths=[];
for(const [key] of Object.entries(events)) {
  const [path,partner,slot]=key.split("|");
  if(partner!=="internal"||!slot.startsWith("ski-")) continue;
  const target={"ski-pools":"Hotellien uima-altaat","ski-ride":"Kenttämatkan hinta","ski-budget-A":"Lomabudjetti A","ski-budget-B":"Lomabudjetti B"}[slot];
  const count=detail.filter(r=>inRange(r)&&r.page===path&&r.partner===partner&&r.placement===slot)
    .reduce((n,r)=>n+Number(r.hits),0);
  familyPaths.push({path,target,count});
}
const budgetMoves=detail.filter(r=>inRange(r)&&r.partner==="internal"&&/^javea-budget-(alc|vlc)$/.test(r.placement)).reduce((n,r)=>n+Number(r.hits),0);
const hasViews=visible && to>="2026-12-26";
for (const r of placements.values()){
  const counts=["näytöt "+(hasViews?r.seen:"—"),"omat avaukset "+(to>="2026-12-21"?r.opens:"—")];
  if(r.external!=null) counts.push((r.partner==="Expedia"?"CJ ":"TradeTracker ")+r.external);
  if(r.redirects || r.id.startsWith("eo_")) counts.push("TP "+r.redirects);
  page(r.path).notes.push(r.partner+" · "+r.section+" ("+r.id+") · "+counts.join(" / "));
}
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const money=n=>(n/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
const items=[...rows.values()].sort((a,b)=>b.own-a.own||b.clicks-a.clicks||b.views-a.views||b.network-a.network);
const sum=k=>items.reduce((a,r)=>a+r[k],0);
const own=n=>to<"2026-12-20"?"—":n;
const totalDay=key=>audit.days.reduce((n,d)=>n+d[key],0);
// Include active links with no events. Historical reports cannot reconstruct past inventories.
const inventory=Object.keys(events).map(key=>key.split("|")).filter(([,partner])=>partner!=="internal");
const missing=inventory.filter(([path,partner,id])=>!placements.get([path,partner,id].join("|"))?.seen);
const daily=new Map();
for(const r of detail.filter(inRange)){
  if(r.partner==="internal")continue;
  const k=[r.day,r.page,r.partner,r.placement].join("|");
  daily.set(k,(daily.get(k)||0)+Number(r.hits));
}
const matches=new Map();
for(const r of tp){
  if(r.date<from||r.date>to||r.type!=="redirect"||!cleared(r))continue;
  const slot=resolve(r.sub_id);
  if(!slot)continue;
  const key=[r.date,...slot].join("|");
  matches.set(key,1+(matches.get(key)||0));
}
const comparable=[...new Set([...daily.keys(),...matches.keys()])].filter(k=>k.slice(0,10)>="2026-12-21"&&tp.some(r=>resolve(r.sub_id)?.[1]===k.split("|")[2]));
const readable=iso=>iso.split("-").reverse().join(".");
const cards=[
  ["Linkkinäytöt",hasViews?sum("seen"):"—","Yksi sekunti näkyvissä"],
  ["Omat avaukset",own(sum("own")),"Kaikki kumppanit"],
  ["TP-ohjaukset",totalDay("redirects"),"Verkoston botit pois"],
  ["Käsittelyssä",tp.some(r=>"processing_profit_eur" in r)?money(sum("pending")):"—","Travelpayouts"],
  ["Maksettu",tp.some(r=>"paid_profit_eur" in r)||others.length?money(sum("paid")):"—","Mukana olevat verkostot"]
];
function peak(day){
  if(!day.hours.size)return "—";
  const [hour,n]=[...day.hours].sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0];
  return n+" klo "+String(hour).padStart(2,"0");
}
console.log(`<!doctype html><html lang="fi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Espanjaopas · Sisäinen raportti</title>
<style>body{max-width:1180px;margin:4vw auto;padding:1rem;background:#faf8f2;color:#123e3c;font:16px/1.5 system-ui}h1{font:2rem Georgia}section{overflow:auto}table{width:100%;border-collapse:collapse;background:white}td,th{padding:.75rem;text-align:right;border-bottom:1px solid #cdd}td:first-child,th:first-child{text-align:left}th{background:#123e3c;color:white}a{color:#085957}summary{cursor:pointer}details{font-size:.87rem}input{font:inherit;padding:.45rem;margin-bottom:1rem}th{white-space:nowrap}section{max-height:68vh}thead{position:sticky;top:0}tr.flag{background:#ffefd9}h2{font:1.55rem Georgia;margin-top:1.6em}p{max-width:85ch}header{color:#fff;background:#123e3c;border-radius:16px;padding:1rem 1.4rem}header h1,header p{margin:.25rem 0}.cards{margin-top:1rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:.6rem}.cards>div{background:white;padding:.9rem;border:1px solid #c9dbd4;border-radius:12px}.cards strong{display:block;font-size:1.55rem;color:#873819}.cards small{display:block}input{max-width:100%;box-sizing:border-box}section{border-radius:8px}td{min-width:5rem}td:first-child{min-width:12rem;overflow-wrap:anywhere}body{max-width:1270px}@media(max-width:600px){body{padding:.75rem}h1{font-size:1.65rem}.cards{grid-template-columns:1fr 1fr}.cards>div{padding:.7rem;overflow-wrap:anywhere}.cards strong{font-size:1.25rem}} </style>
<header><p>ESPANJAOPAS · SISÄINEN RAPORTTI</p><h1>Google ja kumppanit</h1><p>${readable(from)} – ${readable(to)} · Viimeinen päivä voi olla kesken.</p></header>
${to>="2027-01-01"?`<h2>Toukokuun rantavalitsin</h2><p>${["shorechoice","shoresearch"].map((stage,i)=>["Toiveita muutettu","Majoitushakuun siirrytty"][i]+" "+detail.filter(r=>inRange(r)&&r.page==="/artikkelit/espanja-toukokuussa/"&&r.partner==="internal"&&r.placement==="stage-"+stage).reduce((n,r)=>n+Number(r.hits),0)).join(" · ")}. Kumpikin vaihe kirjataan korkeintaan kerran sivulatausta kohti. Majoitushaku avaa oman laskurin. Se ei ole kumppaniklikkaus.</p>`:""}
<h2>Kampanjoiden vilkkaimmat tunnit</h2>
<p>Verkoston ilmoittama tunti. Tarkistusraja on vähintään viisi ohjausta kolmesta eri linkistä saman kampanjan sisällä ilman yhtään vastaavaa oman sivun avausta samana päivänä. Kohdistamattomat ohjaukset estävät liputuksen. Ajat voivat erota aikavyöhykkeen vuoksi. Säilytämme kaikki ohjaukset raportissa.</p>
<section><table><thead><tr><th>Päivä ja tunti</th><th>Kampanja</th><th>Ohjauksia</th><th>Tunnisteita</th><th>Ilman avausta¹</th><th>Ilman näyttöä¹</th><th>Kohdistamatta</th><th>Tarkistus</th></tr></thead><tbody>
${hours.filter((g,i)=>g.review||i<12).map(g=>`<tr class="${g.review?"flag":""}"><td>${readable(g.date)} klo ${g.hour}</td><td>${esc(g.campaign)}</td><td>${g.total}</td><td>${g.links}</td><td>${g.date>="2026-12-21"?g.noOpen:"—"}</td><td>${visible&&g.date>=audit.start?g.noView:"—"}</td><td>${g.unmapped}</td><td>${g.review?"Tarkista":"—"}</td></tr>`).join("")}</tbody></table></section>
<p>¹ Saman päivän ja linkin perusteella. Aineistosta ei tunnisteta yksittäistä vierailijaa. Mukana vain ohjaukset, joilla on kellonaika ja verkoston bottilippu 0. Tunnittamatta jäi ${totalDay("redirects")-hours.reduce((n,g)=>n+g.total,0)} ohjausta.</p>
<h2>Majoituslinkkien avaukset ja tulot</h2>
<section><table><thead><tr><th>Kumppani</th><th>Linkkinäytöt</th><th>Omat avaukset</th><th>Verkoston avaukset</th><th>Maksettu</th></tr></thead><tbody>
${["Expedia","Interhome"].map(name=>{
  const count=rows=>rows.filter(r=>inRange(r)&&r.partner===name).reduce((n,r)=>n+Number(r.hits),0);
  const partner=outside.filter(r=>r.partner===name);
  return `<tr><td>${name}</td><td>${hasViews?count(visible):"—"}</td><td>${to<"2026-12-21"?"—":count(detail)}</td><td>${partner.length?partner.reduce((n,r)=>n+r.openings,0):"Ei raporttirivejä"}</td><td>${partner.length?money(partner.reduce((n,r)=>n+Math.round(r.paidEUR*100),0)):"—"}</td></tr>`;
}).join("")}</tbody></table></section>
<p>Vain tuodut CJ:n ja TradeTrackerin rivit. Avaukset ja maksut voivat koskea eri varauksia. Oman sivun linkkinäytöt alkaen 26.12.2026 ja linkkikohtaiset avaukset alkaen 21.12.2026.</p>
${review.length?`<h2>Tarkista poikkeavat päivät</h2>
<p>Vähintään 10 ohjausta vähintään viideltä linkiltä. Alle 10 %:lle löytyy mahdollinen vastine omista avauksista samana päivänä. Tämä on tarkistusraja. Luvut ovat mukana raportissa, eikä niistä voi päätellä kävijöiden määrää.</p>
<ul>${review.map(d=>`<li>${readable(d.date)} · ${d.total} ohjausta, ${d.links} linkkitunnistetta. ${d.overlap?"Enintään "+d.overlap+" vastaavaa avausta.":"Ei vastaavia avauksia omassa mittauksessa."} Ilman näyttöä ja avausta ${d.silent} kohdistettua ohjausta.${d.peak?" Vilkkaimpana tuntina "+d.peak+" ohjausta.":""}</li>`).join("")}</ul>`:""}
${to>="2026-12-31"?`<h2>Majoitusbudjetti</h2><p>${["room-quote","room-search"].map((stage,i)=>["Tarjousta kokeiltu","Majoitushakuun siirrytty"][i]+" "+detail.filter(r=>inRange(r)&&r.page==="/budjetti/"&&r.partner==="internal"&&r.placement==="stage-"+stage).reduce((n,r)=>n+Number(r.hits),0)).join(" · ")}. Sisäiset vaiheet 31.12.2026 alkaen, kerran sivulatausta kohti.</p>`:""}
${to<"2026-12-31"?"<p>Talvilomavertailu ei vielä ollut käytössä tällä jaksolla.</p>":`<h2>Talviloman vertailu</h2>
<p>Mittaus alkoi 31.12.2026 illalla. Kuukausi tarkoittaa opasta. Vaihe lasketaan kerran sivun latausta kohti. Linkkinäytöt lasketaan sijoitteluittain ja avaukset painalluksittain. Rivit eivät kuvaa yksittäisiä käyttäjiä tai peräkkäisiä tapahtumia.</p>
<div style="overflow:auto"><table><thead><tr>${["Opas","Nähty","Toiveet","Kohde","Hinta","Budjettiin","Mainokseen","Linkkinäytöt","Avaukset"].map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${winter.rows.map(c=>`<tr>${c.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
`}
<h2>Tarkista Travelpayoutsin vilkkaat tunnit</h2>
<p>Verkoston kellonaika. Vähintään 10 ohjausta ja 5 tunnistetta, alle 10 % täsmää päivä- ja linkkitasolla. Mukana vain verkoston ei-boteiksi merkitsemät rivit. Aikavyöhyke ja mittauksen esto voivat selittää eroja. Lukuja ei vähennetä raporteista.</p>
<ul>${winter.alerts.map(x=>`<li>${esc(x)}</li>`).join("")||"<li>Ei osumia tai tuntitiedot puuttuvat.</li>"}</ul>
${to>="2026-12-31"?evidence(outside,from,to,detail,visible,tp):""}
<h2>Matkasuunnittelija</h2><p>${["preferences","plan","prices","budget","compared"].map((stage,i)=>["Säätoiveita muokattu","Kohde valittu vertailuun","Hintahakuun","Budjettiin","Hintoja verrattu"][i]+" "+(to<"2026-12-31"&&["plan","budget"].includes(stage)?"–":detail.filter(r=>inRange(r)&&r.page==="/lomaviikon-saa/"&&r.partner==="internal"&&r.placement==="stage-"+stage).reduce((n,r)=>n+Number(r.hits),0))).join(" · ")}. Vaiheet lasketaan kerran sivulatausta kohti. Kohdevalinnan ja budjettiin siirtymisen mittaus alkoi 31.12.2026.</p>
<div class="cards">${cards.map(([name,value,source])=>`<div>${name}<strong>${value}</strong><small>${source}</small></div>`).join("")}</div>
<h2>Näkikö lukija avaamansa linkin?</h2>
<h2>Linkkipaikat ja verkostojen täsmäytys</h2>
<p>D1:n päivä-, sivu- ja kumppanisummien eroja on ${auditLog.errors.length}. Ensimmäisiä avauksia yli kokonaismäärän on ${auditLog.violations.length} rivillä.</p>
<p>Saman linkin ja raportointipäivän perusteella enintään ${networkCount("matched")} verkostoavausta vastaa omaa avausta. Ilman vastaavaa avausta jäi ${networkCount("unconfirmed")}. Aikavyöhyke, mittauksen esto tai automaattinen tarkistus voi vaikuttaa. Luvut eivät osoita myyntiä.</p>
<p>${["Expedia","Interhome"].map(name=>name+" · "+(outside.some(r=>r.partner===name)?"linkkirivejä mukana":"linkkikohtainen verkostoraportti puuttuu")).join(" / ")}. Viiva tarkoittaa, ettei kyseiselle päivälle löytynyt vertailuriviä.</p>
<section tabindex="0"><table><thead><tr><th>Päivä ja linkki</th><th>D1-avaukset</th><th>Ensimmäiset näkymän jälkeen</th><th>Ensimmäiset ilman vahvistettua näkymää</th><th>Verkosto</th><th>Yhteisiä enintään</th></tr></thead>
<tbody>${matchedRows.map(r=>`<tr><td>${esc(r.day)} · ${esc(r.page)}<br>${esc(r.partner)} · ${esc(r.slot)}</td><td>${r.opens}</td><td>${r.seen+r.quick?r.seen:"—"}</td><td>${r.seen+r.quick?r.quick:"—"}</td><td>${r.network??"—"}</td><td>${r.matched??"—"}</td></tr>`).join("")}</tbody></table></section>
<p>Linkkipaikan ensimmäinen avaus lasketaan kerran sivulatausta kohti. Uusi erittely alkoi tammikuussa 2027. Vanhoista avauksista tietoa ei ole. Näyttö edellyttää, että vähintään puolet linkistä näkyi sekunnin ajan.</p>
<p>Ensimmäisiä avauksia sivulatauksilla: ${firstOpen}. Sama linkkipaikka oli näkynyt vähintään sekunnin: ${seenOpen}. Ilman vahvistettua näyttöä: ${unconfirmedOpen}. Tieto puuttuu: ${firstOpen-seenOpen-unconfirmedOpen}.</p>
<p>Näkyvyys mitataan selaimessa ennen ensimmäistä avausta. Vähintään puolet linkistä on oltava näkyvissä yhtäjaksoisesti. Nopea avaus voi jäädä ilman näyttöä. Luokitus ei kerro, päätyikö lukija kumppanille. Ensimmäinen täysi päivä 2.1.2027 UTC.</p>
<p>Mukana Travelpayouts (TP) ${others.length?"ja "+esc([...new Set(others.map(r=>r.partner))].join(", ")):"ilman muiden verkostojen myyntitietoja"}. TP merkitsi ${totalDay("bots")} ohjausta boteiksi. Luokitus puuttui ${totalDay("unknown")} ohjaukselta. Molemmat ryhmät on jätetty ohjausluvun ulkopuolelle.</p>
<h2>Näkyvätkö samat linkit molemmissa mittauksissa?</h2>
<p>${to<"2026-12-21"?"Linkkikohtainen erittely ei ollut vielä käytössä.":`Samana päivänä molemmissa lähteissä näkyi <strong>${audit.sharedSlots}</strong> linkin ja päivän yhdistelmää. Sivuston omasta mittauksesta puuttui vastaava avaus <strong>${totalDay("onlyNetwork")}</strong> ohjaukselta.`} Yksilöimättä jäi ${totalDay("unmapped")} ohjausta, joiden tunniste puuttui tai ei vastannut täsmälleen yhtä nykyistä linkkiä.</p>
<p>Rinnakkaiset luvut eivät kuvaa samoja ihmisiä. Vertailu alkaa 21.12.2026 ja edellyttää samaa päivää, sivua, kumppania ja linkkitunnistetta. Ohjauksia voi syntyä ilman sivuston mittaamaa avausta esimerkiksi linkin automaattisesta tarkistuksesta. Myös selaimen tietosuoja-asetukset ja raportointipäivien rajat vaikuttavat.</p>
<p>GSC:n sivukohtaiset luvut perustuvat Googlen raportointipäiviin. D1:n omat avaukset alkavat 20.12.2026 UTC ja sijoitteluerittely 21.12.2026. Linkkinäytöt alkavat 26.12.2026 kesken päivän. Näyttö vaatii sekunnin, avaus voi tapahtua nopeammin. Toistuvat avaukset lasketaan erikseen. Viiva tarkoittaa, ettei tietoa ole. Verkostojen avausten ajankohta ja suodatus voivat poiketa omasta mittauksesta. Älä laske niitä yhteen. Avauksia ei voi yhdistää yksittäisiin Google-käynteihin.</p>
<h2>Kuinka moni ohjaus voi vastata omaa avausta?</h2>
<p>Samalle päivälle ja linkille osuvista tapahtumista voidaan yhdistää enintään <strong>${totalDay("overlap")}</strong> ohjausta sivuston avauksiin 21.12.2026 alkaen. Jos yhdellä avauksella on viisi verkoston ohjausta, laskemme tähän vain yhden. Tämä on yläraja, ei vahvistettu kävijämäärä.</p>
${visible&&audit.start<=to?`<p>Alkaen ${readable(audit.start)} kohdistetuista TP-ohjauksista <strong>${totalDay("noSignal")}</strong> jäi ilman saman päivän avausta ja näyttöä. Lisäksi ${totalDay("viewOnly")} ohjausta osui linkkeihin, joille havaittiin vain näyttö. Ero voi liittyä esimerkiksi linkkien automaattisiin tarkistuksiin, mittauksen estoihin tai aikavyöhykkeisiin.</p>`:""}
<h2>Mitä verkostot vahvistavat?</h2>
<p>Travelpayoutsin ohjaukset saman päivän ja linkin mukaan 27.12.2026 alkaen. Sama tunniste voi esiintyä monta kertaa. Luvut eivät yksilöi matkailijoita tai todista varausta.</p>
<section tabindex="0"><table><thead><tr><th>Oma avaus</th><th>Vain näyttö</th><th>Ei kumpaakaan</th><th>Ei vertailukelpoinen¹</th><th>Botit¹</th></tr></thead>
<tbody><tr>${Object.values(signals).map(n=>`<td>${n}</td>`).join("")}</tr></tbody></table></section>
<p>¹ Koko raporttijakso. Puuttuva tunniste, epäselvä bottiluokitus tai puuttuva näyttöjakso estää vertailun.</p>
<h3>Kampanjoiden omat raportit</h3>
<p>Koko sivuston luvut ovat erillisiä tarkistuslukuja. Niitä ei lisätä sivukohtaisiin ohjauksiin. Viiva tarkoittaa puuttuvaa tietoa.</p>
<section tabindex="0"><table><thead><tr><th>Kumppani</th><th>Klikkaukset</th><th>Uniikit klikkaukset</th><th>Myynnit</th></tr></thead><tbody>
${["Interhome","Expedia","Campcation","Peruutetut Lennot"].map(name=>{
  const r=controls.find(c=>c.partner===name);
  return `<tr><td>${name}</td><td>${r?.clicks??"—"}</td><td>${r?.unique??"—"}</td><td>${r?.sales??"—"}</td></tr>`;
}).join("")}</tbody></table></section>
${pairMetrics(from,to,detail,outside,visible)}
<h2>Majoitusalueiden vertailu</h2>
<p>Viiden kohdesivun Google-luvut ja niiden Expedia- ja Interhome-linkit. Näytöt kattavat myös muut saman sivun majoituslinkit. Sivuilla voi käydä muualtakin kuin Googlesta. Valitsimen käyttöönottoa 29.12. edeltävät luvut ovat vertailupohja.</p>
<section tabindex="0"><table><thead><tr><th>Kohde</th><th>Google-näytöt</th><th>Google-klikit</th><th>Linkkinäytöt</th><th>Omat avaukset</th><th>Verkoston avaukset</th><th>Maksettu</th></tr></thead><tbody>
${Object.entries({"javea-xabia":"Jávea",fuengirola:"Fuengirola",alicante:"Alicante",almeria:"Almería",almerimar:"Almerimar"}).map(([id,name])=>{
  const path="/kohteet/"+id+"/";
  const stay=r=>r.page===path && ["Expedia","Interhome"].includes(r.partner) && inRange(r);
  const ownHits=rows=>rows.filter(stay).reduce((s,r)=>s+Number(r.hits),0);
  const site=rows.get(path);
  const imported=outside.filter(stay);
  return `<tr><td><a href="https://espanjaopas.fi${path}#majoitusalueet">${name}</a></td><td>${site?.views||"—"}</td><td>${site?.views?site.clicks:"—"}</td><td>${hasViews?ownHits(visible):"—"}</td><td>${own(ownHits(detail))}</td><td>${imported.length?imported.reduce((n,r)=>n+r.openings,0):"—"}</td><td>${imported.length?money(imported.reduce((n,r)=>n+Math.round(r.paidEUR*100),0)):"—"}</td></tr>`;
}).join("")}</tbody></table></section>
<h2>Majoitushaut</h2>
<p>CJ:n Expedia ja TradeTrackerin Interhome näkyvät erikseen. Viiva tarkoittaa puuttuvaa verkostoraporttia tai puuttuvaa riviä. Summa kattaa vain tuodut rivit.</p>
<section tabindex="0"><table><thead><tr><th>Kumppani</th><th>Näytöt</th><th>Omat avaukset</th><th>Verkoston avaukset</th><th>Maksettu</th></tr></thead><tbody>
${["Expedia","Interhome"].map(name=>{
  const added=outside.filter(r=>r.partner===name);
  const ownTotal=source=>source.filter(r=>inRange(r)&&r.partner===name).reduce((sum,r)=>sum+Number(r.hits),0);
  return `<tr><td>${name}</td><td>${hasViews?ownTotal(visible):"—"}</td><td>${own(ownTotal(clicks))}</td><td>${added.length?added.reduce((n,r)=>n+r.openings,0):"—"}</td><td>${added.length?money(added.reduce((n,r)=>n+Math.round(100*r.paidEUR),0)):"—"}</td></tr>`;
}).join("")}</tbody></table></section>
<h2>Päiväkohtainen tarkistus</h2>
<p>Taulukossa näkyvät päivät, joilta aineistossa on tapahtumia. Oranssilla merkityiltä päiviltä löytyy vähintään yksi verkoston ohjaus ilman vastaavaa omaa avausta. Päivän ja linkin osuma ei yksilöi kävijää. Syy eroon ei selviä näistä luvuista.</p>
<p>Oranssilla rivillä on vähintään yksi kohdistettu TP-ohjaus ilman vastaavaa omaa avausta. Vilkkain tunti kertoo verkoston ilmoittaman tunnin ja ohjausmäärän, jos tuntitieto on saatavilla. Tyhjät päivät on jätetty pois.</p>
<section tabindex="0" aria-label="Päivittäiset mittaukset"><table><thead><tr><th>Päivä</th><th>Näytöt</th><th>Omat avaukset</th><th>TP-ohjaukset</th><th>Sama linkki ja päivä</th><th>Ohjauksia yli omien avausten samalla linkillä</th><th>Vain TP</th><th>Vain näyttö sivustolla</th><th>Ilman näyttöä ja avausta</th><th>Ei kohdistusta</th><th>TP-tunnisteita</th><th>Vilkkain tunti</th><th>TP-botit</th></tr></thead>
<tbody>${audit.days.map(d=>`<tr class="${d.onlyNetwork?"flag":""}"><td>${esc(d.date)}</td><td>${visible&&d.date>="2026-12-26"?d.views:"—"}</td><td>${d.date>="2026-12-21"?d.opens:"—"}</td><td>${d.redirects}</td><td>${d.date>="2026-12-21"?d.shared:"—"}</td><td>${d.date>="2026-12-21"?d.shared-d.overlap:"—"}</td><td>${d.date>="2026-12-21"?d.onlyNetwork:"—"}</td><td>${visible&&d.date>=audit.start?d.viewOnly:"—"}</td><td>${visible&&d.date>=audit.start?d.noSignal:"—"}</td><td>${d.unmapped}</td><td>${d.ids.size}</td><td>${peak(d)}</td><td>${d.bots}</td></tr>`).join("")}</tbody></table></section>
${audit.start<=to&&visible?`<h2>Linkit ajalta ${audit.start} – ${to}</h2>
<p>Avauksia sataa näyttöä kohti lasketaan vasta 27.12.2026 alkaen. Mukana ovat myös nopeat ja toistuvat avaukset. Luku voi ylittää sadan, eikä se kerro yksittäisten kävijöiden osuutta. Jos näyttöjä ei ole, suhdetta ei lasketa. TP-sarakkeiden viiva tarkoittaa, ettei tunnisteelle ole kohdistettu verkoston tapahtumia.</p>
<section tabindex="0"><table class="searchable"><thead><tr><th>Sivu ja kumppani</th><th>Linkkinäytöt</th><th>Omat avaukset</th><th>Avauksia / 100 näyttöä</th><th>TP-ohjaukset</th><th>TP käsittelyssä</th><th>TP maksettu</th></tr></thead>
<tbody>${audit.links.map(l=>`<tr><td>${esc(l.page)}<br>${esc(l.partner)} · ${esc(l.id)}</td><td>${l.views}</td><td>${l.opens}</td><td>${l.per100===null?"—":l.per100.toLocaleString("fi-FI",{maximumFractionDigits:1})}</td><td>${l.redirects||"—"}</td><td>${l.pending?money(l.pending):"—"}</td><td>${l.paid?money(l.paid):"—"}</td></tr>`).join("")}</tbody></table></section>`:""}
${to>="2026-12-27"?`<h2>Fuengirolan hiihtoloma</h2>
<p>Sivuston sisäiset siirtymät 27.12.2026 illasta alkaen. Mainoslinkkien avaukset ja näytöt on laskettu erikseen. Samalta lukijalta voi tulla useita siirtymiä.</p>
<section tabindex="0"><table class="searchable"><thead><tr><th>Lähtösivu</th><th>Mihin</th><th>Siirtymät</th></tr></thead>
<tbody>${familyPaths.map(r=>`<tr><td>${esc(r.path)}</td><td>${esc(r.target)}</td><td>${r.count}</td></tr>`).join("")}</tbody></table></section>`:""}
<h2>Mittauksen tarkistus</h2>
${to>="2026-12-29"?`<p>Maaliskuun vertailusta lomabudjettiin 29.12.2026 alkaen · ${["alicante","malaga"].map(id=>(id==="alicante"?"Alicante":"Málaga")+" "+detail.filter(r=>inRange(r)&&r.partner==="internal"&&r.placement==="maaliskuu-"+id).reduce((n,r)=>n+Number(r.hits),0)).join(" · ")}. Siirtymiä ei lasketa mainoslinkkien avauksiin.</p>`:""}
<p>Talviloman laskurista lomabudjettiin 28.12.2026 alkaen (sisäiset siirtymät)</p>
<ul>${["tammi","helmi"].map(m=>`<li>${m==="tammi"?"Tammikuu":"Helmikuu"} · ${[0,1].map(i=>(i?"perhe ":"kaksi aikuista ")+detail.filter(r=>inRange(r)&&r.page==="/artikkelit/espanja-"+m+"kuussa/"&&r.partner==="internal"&&r.placement==="talviviikko-"+i).reduce((n,r)=>n+Number(r.hits),0)).join(" · ")}</li>`).join("")}</ul>
<p>Jávean kenttävertailusta lomabudjettiin kirjattiin ${budgetMoves} siirtymää. Mittaus alkoi 28.12.2026. Näitä ei lasketa mainoslinkkien avauksiin.</p>
<details><summary>Oman laskurin ja Travelpayoutsin erot päivän ja linkin mukaan</summary>
<p>Mukana ovat ajanjakson aikana verkostossa tunnistetut kumppanit. Sama päivä ja tunniste eivät yksilöi kävijää. Aikavyöhyke, estot, linkin kopiointi tai automaattinen liikenne voivat vaikuttaa eroihin.</p>
<section tabindex="0"><table><thead><tr><th>Päivä ja sijoittelu</th><th>Omat avaukset</th><th>TP-ohjaukset</th></tr></thead><tbody>${comparable.sort().map(k=>`<tr class="${daily.get(k)!==matches.get(k)?"flag":""}"><td>${esc(k.split("|").join(" · "))}</td><td>${daily.get(k)||0}</td><td>${matches.get(k)||0}</td></tr>`).join("")}</tbody></table></section></details>
${hasViews?`<details><summary>Kumppanilinkkien mittaustunnisteet ilman kirjattua näyttöä (${missing.length}/${inventory.length})</summary><p>Otos alkaa aikaisintaan 26.12.2026. Budjetin vaihtuvilla tarjouksilla on myös yhteisiä mittaustunnisteita. Listalla voi olla myös jakson jälkeen lisättyjä linkkejä. Tarkista sivun liikenne ennen kuin muutat sijoittelua.</p>
<ul>${missing.map(([p,b,id])=>`<li>${esc(p)} · ${esc(b)} · ${esc(id)}</li>`).join("")}</ul></details>`:""}
<h2>Sivut ja Google-haut</h2>
<label>Suodata sivuja ja linkkejä <input type="search" oninput="for(const row of document.querySelectorAll('.searchable tbody tr'))row.hidden=!row.textContent.toLowerCase().includes(this.value.toLowerCase())"></label>
<section tabindex="0"><table class="searchable"><thead><tr><th>Sivu ja sijoittelut</th><th>Näytöt</th><th>Klikit</th><th>CTR</th><th>Sija</th><th>Linkkinäytöt</th><th>Omat avaukset</th><th>Verkosto-ohjaukset</th><th>Maksettu</th></tr></thead><tbody>${items.map(r=>`<tr><td>${/^\/[a-z0-9/-]*$/.test(r.path)?'<a href="https://espanjaopas.fi'+esc(r.path)+'">'+esc(r.path)+'</a>':esc(r.path)}${r.notes.length?'<details><summary>Näytä erittely</summary>'+r.notes.map(esc).join('<br>')+'</details>':''}</td><td>${r.views||"—"}</td><td>${r.views?r.clicks:"—"}</td><td>${r.views?(100*r.clicks/r.views).toFixed(1).replace(".",",")+" %":"—"}</td><td>${r.position??"—"}</td><td>${hasViews?r.seen:"—"}</td><td>${own(r.own)}</td><td>${r.network || "—"}</td><td>${r.paid ? money(r.paid) : "—"}</td></tr>`).join("")}</tbody></table></section></html>`);
