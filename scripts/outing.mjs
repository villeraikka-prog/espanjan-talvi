import { dayCosts, extraRoutes } from "./day-cost.mjs";
import { days } from "./outing-data.mjs";
import { ticketOffers } from "./outing-tickets.mjs";
import { shortWalk } from "./alicante-day.mjs";
import { stationWalk } from "./station-walk.mjs";

function directions(stops, city) {
  const points = stops.map(s=>s[1]).filter(Boolean).map(s=>s+", "+city+", España");
  const search = points.length === 1;
  const query = search ? {api:1, query:points[0]} :
    {api:1,origin:points[0],destination:points.at(-1),travelmode:"walking"};
  if (points.length>2) query.waypoints = points.slice(1,-1).join("|");
  const href = "https://www.google.com/maps/"+(search?"search":"dir")+"/?"+new URLSearchParams(query);
  return `<a class="outing-map" href="${href.replaceAll("&","&amp;")}">${search?"Avaa puiston sijainti":"Avaa kävelyreitti"} Google Mapsissa ↗</a>`;
}

function result(d,id,plan,i) {
  const [label,title,cost,a,b,c,tip] = plan;
  const briefTitle = {
    alicante:["Canalejasin puistosta Santa Marían aukiolle","Satamasta Postiguetin rannalle"],
    malaga:["Roomalaiselta teatterilta puistoon","Puistosta sataman värikuutiolle"],
    fuengirola:["Satamasta jokisuun kävelysillalle","Los Bolichesin asemalta rannalle","Aamupäivä Bioparcissa"]
  }[id]?.[i];
  const short = briefTitle ? [briefTitle,cost,tip] : i===3 ? {
    alicante:["Kaksi taidemuseota keskustassa","Maksuton käynti",tip],
    malaga:["Teatterilta Alcazaban pihoille","Alcazaban pääsylippu",tip],
    cartagena:["Satamasta ARQUAan","ARQUAn pääsylippu",tip]
  }[id] : i===2 && {
    malaga: ["Picasso-museo ja kahvitauko", "Museolippu", "Jos kokoelma kiinnostaa, jätä enemmän aikaa museolle. Varaa lippu nimenomaan Museo Picasso Málagaan.", "#tekemista", "Katso Picasso-museon lippuvaihtoehdot"],
    cartagena: ["Roomalainen teatteri ja vanhakaupunki", "Teatterimuseon lippu", "Palaa aukiolta Calle Mayoria pitkin satamaan. Tarkista ennen lähtöä, milloin teatterin museo sulkeutuu.", "#cartagena-3h", "Katso teatterin lippu ja paluureitti"]
  }[id];
  const variant = (brief,full) => short ? `<span data-length="0" hidden>${brief}</span><span data-length="1">${full}</span>` : full;
  const ticket = i===2 ? ticketOffers[id] : "";
  return `<article class="outing-plan" id="retki-${i}" aria-labelledby="retki-title-${i}">
    <p class="eyebrow">${label} · ${variant(short?.[1],cost)}</p>
    <h3 id="retki-title-${i}">${variant(short?.[0],title)}</h3>
    <ol>${[a,b,c].map(([name,,copy],index)=>`<li><strong>${name}</strong>${index===2?`<span class="outing-extra"> · ${d.hours[1]} tunnin retki</span>`:""}<p>${copy}</p></li>`).join("")}</ol>
    <div class="outing-foot"><p>${variant(short?.[2],tip)}</p>
      <div data-walk="0" hidden>${directions([a,b],d.city)}${stationWalk(id,d,i,[a,b])}</div>
      <div data-walk="1">${directions([a,b,c],d.city)}${stationWalk(id,d,i,[a,b,c])}</div>
    </div>
    ${id==="fuengirola" && i===2?'<a class="outing-more" href="#bioparc-liput">Bioparcin liput ja ikärajat ↓</a>':""}${extraRoutes[id]?'<a class="outing-more" href="#reittilaskuri">Laske tämän reitin hinta ↓</a>':""}${short?.[3] ? `<div data-length="0" hidden><a class="outing-more" href="${short[3]}">${short[4]} ↓</a></div><div data-length="1">${ticket}</div>` : ticket}
  </article>`;
}

function controls(label,choices) {
  return `<div class="outing-pick" role="group" aria-label="${label}">${choices.map((text,i)=>`<button type="button" aria-pressed="${i===0}">${text}</button>`).join("")}</div>`;
}

export function outing(id) {
  const d=days[id];
  if (!d) return "";
  return `<section class="outing" id="paivaohjelma" aria-labelledby="outing-title">
    <div class="outing-intro"${id==="alicante"?' id="alicante-paivassa"':""}>
      <p class="eyebrow">Suunnittele päiväsi</p>
      <h2 id="outing-title">${d.heading}</h2>
      <p>${d.intro}</p>
      <div class="outing-controls" hidden>
        <strong>Paljonko aikaa sinulla on?</strong>
        ${controls("Retken kesto",d.hours.map(n=>n+" tuntia"))}
        <strong>Mikä kiinnostaa?</strong>
        ${controls("Päivän ohjelma",d.plans.map(p=>p[0]))}
      </div>
      <a class="outing-more" href="${d.more[0]}">${d.more[1]} ↓</a>${id==="alicante"?shortWalk:""}
    </div>
    <div class="outing-body">
      <span class="outing-status" role="status"></span>
      ${d.plans.map((p,i)=>result(d,id,p,i)).join("")}
    </div>
    <p class="outing-note">Ajat ovat arvioita taukoineen. Varaa lisäksi aikaa matkoihin lähtöpaikalle ja takaisin. Tarkista reitti ja aukiolo ennen lähtöä. <a href="${d.source[0]}">${d.source[1]}</a>.</p>
  </section>${dayCosts(id)}`;
}
