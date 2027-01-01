import {budgetOffers} from "../public/assets/budget-offers.mjs";
import {readFileSync,writeFileSync} from "node:fs";
import assert from "node:assert/strict";
import {extraLinks} from "./extra-links.mjs";
import {links} from "./partner-urls.mjs";
import {trips} from "../public/assets/trip-data.mjs";
import {winterStay} from "../public/assets/winter-stay.mjs";
import {defaults as winterDefaults} from "../public/assets/winter-pair.mjs";
import {cityOffers} from "../public/assets/directory-choices.mjs";
const read = file=>readFileSync(new URL("../"+file,import.meta.url),"utf8").replaceAll("\r","");
const pages = {"/budjetti/":["Interhome","Expedia"]};
const events = {};
const categories = {
  "Interhome":"loma-asunto", "Expedia":"hotelli", "Tiqets":"nähtävyys", "WeGoTrip":"äänikierros",
  "Kiwitaxi":"kenttäkyyti", "Radical Storage":"laukkusäilytys", "EconomyBookings":"auto",
  "Auto Europe":"auto", "Campcation":"leirintä", "Peruutetut Lennot":"lentokorvaus",
  "BikesBooking":"pyörä tai skootteri", "Kiwi.com":"lento"
};
function register(page,partner,slot,section,category=categories[partner]) {
  const key = [page,partner,slot].join("|");
  assert.ok(category && section && /^[a-zA-Z0-9._-]+$/.test(slot) && !events[key] && Buffer.byteLength(key)<=160,key);
  events[key]=[category,section];
}
for (const name of pages["/budjetti/"]) register("/budjetti/",name,"budjetti","majoitushaku");
for (const name of pages["/budjetti/"]) register("/budjetti/",name,"lomamajoitus","Lomamatkan majoitus");
for (const name of pages["/budjetti/"]) register("/budjetti/",name,"tarjous","Matkatarjousten vertailu");
const campaigns = {
  Kiwitaxi:["1","kiwitaxi.com"], Tiqets:["89","www.tiqets.com"],
  "Kiwi.com":["111","www.kiwi.com"], BikesBooking:["57","bikesbooking.com"],
  EconomyBookings:["10","www.economybookings.com"], "Radical Storage":["209","radicalstorage.com"],
  "Auto Europe":["143","www.autoeurope.eu"], WeGoTrip:["150","wegotrip.com"]
};
const budgetRefs=new Map();
for(const placement of ["budjetti","lomamajoitus","tarjous"]) {
  for(const {id} of trips) {
    for(const {partner,href} of budgetOffers(id,placement)) {
      const ref=new URL(href).searchParams.get(partner==="Expedia"?"sid":"r");
      assert.ok(ref && !budgetRefs.has(ref),ref);
      budgetRefs.set(ref,{placement,partner,href});
    }
  }
}
const variants=[];
const tt=new Set();
const rows = [];
const subs = new Set();
const cj = new Set();
for (const [,page] of read("public/sitemap.xml").matchAll(/<loc>https:\/\/espanjaopas\.fi([^<]+)<\/loc>/g)) {
  // Pair searches are built on demand. Check each option with the same rules as static offers.
  const html = read("public"+page+"index.html") + (page==="/kohteet/"
    ? "<h3>Kahden lomakohteen majoitus</h3>"+trips.map(t=>cityOffers(t.id)).join("") : "");
  const extra=page==="/talvehtiminen-espanjassa/" ? trips.filter(t=>!winterDefaults.includes(t.id)).map(t=>"<h3>"+t.name+"</h3>"+winterStay(t.id)).join("") : "";
  const budget=page==="/budjetti/" ? [...budgetRefs.values()].map(({href,partner})=>
    '<a href="'+href+'" rel="sponsored">Mainoslinkki · '+partner+'</a>').join("") : "";
  const placements=html+extra+budget;
  const stage=(name,label)=>register(page,"internal","stage-"+name,label,"vaihe");
  if(html.includes('id="hi-list"')){
    stage("preferences","Hintavertailun valinta");
    stage("calculator","Omat hinnat");
  }
  if(html.includes('id="loppuhinta"')){
    stage("endbudget","Loppuvertailusta lomabudjettiin");
    stage("endsearch","Loppuvertailusta hintahakuun");
  }
  if(page==="/artikkelit/espanja-toukokuussa/"){
    stage("shorechoice","Rantatoiveita muutettu");
    stage("shoresearch","Rantavertailusta majoitushakuun");
  }
  if(page==="/budjetti/"){
    stage("room-quote","Majoitustarjousta kokeiltu");
    stage("room-search","Hintarajasta majoitushakuun");
  }
  if(html.includes('id="talvilomavertailu"')){
    for(const [key,label] of Object.entries({
      winter:"Talvivertailu näkyvissä", wishes:"Talvitoiveet muutettu",
      quote:"Talviloman hintaa muokattu", destination:"Kohteen tiedot avattu",
      winterad:"Talvivertailun mainoslinkki avattu", winterbudget:"Talvibudjetti siirretty"
    }))stage(key,label);
  }
  if(html.includes('id="rt-box"')){
    stage("round","Meno ja paluu laskettu");
    stage("roundsearch","Paluukyydin hakuun");
    stage("roundbudget","Kenttämatkat budjettiin");
  }
  if(page==="/lomaviikon-saa/"){
    stage("visit","Säävertailu näkyvissä");
    stage("season","Kevätviikko valittu");
    stage("seasonquote","Kevätmatkan hinta syötetty");
    stage("seasoncompare","Kaksi kevätviikkoa hinnoiteltu");
    stage("seasonsearch","Kevätvertailusta varaushakuihin");
    stage("seasonbudget","Kevätvertailusta budjettiin");
    stage("plan","Kohde valittu vertailuun");
    stage("budget","Suunnitelmasta budjettiin");
    stage("preferences","Säätoiveita muokattu");
    stage("calculator","Hintoja syötetty");
    stage("compared","Kaksi hintaa laskettu");
    stage("prices","Siirtymä hintahakuihin");
  }
  if(html.includes('class="fb-tool"')||html.includes('class="shore-tool"')){
    stage("visit","Vertailusivu näkyvissä");
    stage("pair-budget","Budjettisiirtoa painettu");
  }
  if(html.includes('id="mm-prices"')){
    stage("preferences","Mar Menorin alue valittu");
    stage("calculator","Majoitushintaa muokattu");
  }
  if(html.includes('id="majoitushinta"')){
    stage("visit","Vertailusivu näkyvissä");
    stage("preferences","Majoitusalue vaihdettu");
    stage("calculator","Laskuria muokattu");
    stage("plan","Matkatoive valittu");
    stage("pair-budget","Budjettisiirtoa painettu");
  }
  if(html.includes('id="matkasuunnitelma"')){
    stage("visit","Vertailusivu näkyvissä");
    stage("preferences","Matkatoiveita muokattu");
    stage("calculator","Laskuria muokattu");
    stage("plan","Kohde valittu");
    stage("save","Lisäys suosikkeihin");
    stage("pair-budget","Budjettisiirtoa painettu");
  }
  if(html.includes('id="aluevertailu"') && html.includes('class="fit-goals"')){
    stage("area","Alue valittu");
    stage("preferences","Aluetoive valittu");
    stage("prices","Siirtymä majoitushakuihin");
  }
  if(/id="(?:ja-form|pair-tool|stay-form|loma-app|air-backup|air-time)"/.test(html))stage("calculator","Laskuria muokattu");
  for(const [tag] of placements.matchAll(/<a\b[^>]+>/gi)){
    if(/https:\/\/(?:tp\.media|tc\.tradetracker\.net|addrevenue\.io|www\.(?:jdoqocy|dpbolvw|tkqlhce|kqzyfj|anrdoezrs)\.(?:com|net))\//i.test(tag))
      assert.match(tag,/\brel="(?:[^"]*\s)?sponsored(?:\s[^"]*)?"/,page);
  }
  for (const [,key] of html.matchAll(/<a data-next="([^"]+)"/g)) {
    if(/^maaliskuu-(alicante|malaga)$/.test(key)) register(page,"internal",key,"Maaliskuun viikko","lomabudjetti");
    else if(/^talviviikko-[01]$/.test(key)) register(page,"internal",key,"Talviloman viikon hinta","lomabudjetti");
    else if(/^javea-budget-(alc|vlc)$/.test(key)) register(page,"internal",key,"Jávean kenttävertailu","lomabudjetti");
    else if(key==="talvibudjetti") register(page,"internal",key,"Talvikohteiden vertailu","talvibudjetti");
    else if(key==="ski-pools") register(page,"internal",key,"Fuengirolan hotellit","allasvertailu");
    else if(key==="ski-ride") register(page,"internal",key,"Fuengirolan majoitus","kuljetus");
    else if(/^ski-budget-[AB]$/.test(key)) register(page,"internal",key,"Fuengirolan majoitus","lomabudjetti");
    else register(page,"internal",key,"lomaviikko", {kentta:"kuljetus",alue:"majoitus",retki:"matkavinkki",kohde:"nähtävyys",dyynit:"päiväretki"}[key]);
  }
  for (const match of placements.matchAll(/<a\b([^>]*rel="(?:[^"]*\s)?sponsored(?:\s[^"]*)?"[^>]*)>([\s\S]*?)<\/a>/g)) {
    const [,attrs,content] = match;
    const href = attrs.match(/href="([^"]+)"/)[1].replaceAll("&amp;","&");
    const partner = content.match(/Interhome|Expedia|Tiqets|Kiwitaxi|Radical Storage|EconomyBookings|Campcation|Peruutetut Lennot|Auto Europe|BikesBooking|WeGoTrip|Kiwi\.com/)?.[0];
    assert.ok(partner && href.startsWith("https://"),page);
    const u = new URL(href), q = u.searchParams;
    if (u.hostname==="tp.media") {
      const sub = q.get("sub_id");
      assert.ok(sub && !subs.has(sub),sub);
      assert.equal(q.get("trs"),"617588");
      subs.add(sub);
    }
    if (partner==="Expedia") {
      assert.ok(q.get("sid") && !cj.has(q.get("sid")),page);
      cj.add(q.get("sid"));
    }
    const names = pages[page] ??= [];
    if (!names.includes(partner)) names.push(partner);
    const target = q.get("u") || q.get("url") || "";
    const dest = target.startsWith("/search/") ? "https://www.interhome.fi"+target : target;
    if (dest) assert.match(dest,/^https:\/\//);
    assert.ok(content.includes("Mainoslinkki") || (attrs.includes('aria-describedby="comparison-stays-disclosure"') && html.includes('id="comparison-stays-disclosure">Mainoslinkki</span>')), "Missing disclosure: "+page);
    if (partner==="Expedia") {
      const hotel = new URL(dest);
      assert.ok(["www.jdoqocy.com","www.dpbolvw.net","www.tkqlhce.com","www.kqzyfj.com","www.anrdoezrs.net"].includes(u.hostname),u.hostname);
      assert.equal(u.pathname,"/click-101957555-16953863");
      assert.equal(hotel.origin+hotel.pathname,"https://www.expedia.fi/Hotel-Search");
      assert.ok(hotel.searchParams.get("destination")?.trim());
      assert.match(hotel.searchParams.get("regionId"),/^\d+$/);
    } else if (partner==="Interhome") {
      assert.equal(u.hostname,"tc.tradetracker.net");
      assert.deepEqual(["c","m","a"].map(k=>q.get(k)),["9825","12","526550"]);
      assert.ok(q.get("r") && !tt.has(q.get("r")),page);
      tt.add(q.get("r"));
      assert.match(dest,/^https:\/\/www\.interhome\.fi\/search\/[a-z0-9]+$/i);
    } else if (partner==="Peruutetut Lennot" || partner==="Campcation") {
      assert.equal(u.origin+u.pathname,"https://addrevenue.io/t");
      assert.deepEqual(["c","m","a"].map(k=>q.get(k)),["3473446","FI",partner==="Campcation"?"986005":"984862"]);
    } else {
      assert.equal(u.origin+u.pathname,"https://tp.media/r");
      assert.equal(q.get("marker"),"770258");
      assert.deepEqual([q.get("campaign_id"),new URL(dest).hostname],campaigns[partner],page);
      assert.ok(q.get("p") && dest);
      if (partner==="Kiwitaxi") assert.match(dest,/^https:\/\/kiwitaxi\.com\/(en|es)\/spain\/[a-z-]+$/);
      if (partner==="EconomyBookings") assert.match(dest,/^https:\/\/www\.economybookings\.com\/car-rental\/europe\/spain-mainland(\/[a-z-]+|\/alicante\/alc|\/valencia\/vlc|\/almeria\/lei|\/malaga\/agp)?$/);
    }
    const slot = q.get("sub_id") || q.get("sid") || q.get("r") || "link";
    if(match.index>=html.length+extra.length){
      const {placement}=budgetRefs.get(slot);
      const section=events[[page,partner,placement].join("|")][1];
      variants.push({page,partner,dest,slot,section,placement,category:categories[partner]});
      continue;
    }
    const headings = placements.slice(0,match.index).matchAll(/<h[123]\b[^>]*>([\s\S]*?)<\/h[123]>/g);
    const section = [...headings].at(-1)?.[1].replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
    register(page,partner,slot,section);
    rows.push({page,partner,dest,slot,section,category:categories[partner]});
  }
}
for(const page of Object.keys(pages)){
  if(!events[page+"|internal|stage-visit"]) register(page,"internal","stage-visit","Sivu näkyvissä","vaihe");
}
for (const key of Object.keys({...links,...extraLinks})) assert.ok(subs.has(key),key);
const out = "// Generated by scripts/check-partners.mjs --write\nexport default "+JSON.stringify(pages,null,2)+";\nexport const events = {\n"+
  Object.entries(events).map(([key,meta])=>"  "+JSON.stringify(key)+": "+JSON.stringify(meta)).join(",\n")+"\n};\n";
if (process.argv.includes("--write")) writeFileSync(new URL("./click-pages.mjs",import.meta.url),out);
else assert.equal(read("scripts/click-pages.mjs"),out,"Rebuild click allowlist");
assert.equal(variants.length,budgetRefs.size);
if (process.argv.includes("--inventory")) console.log(JSON.stringify([...rows,...variants]));
else if (process.argv.includes("--json")) console.log(JSON.stringify(rows));
else console.log(rows.length+" sponsored links, "+Object.keys(pages).length+" pages, plus "+variants.length+" calculator variants");
