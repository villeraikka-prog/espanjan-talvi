import { winterStay } from "./winter-stay.mjs";
import { trips } from "./trip-data.mjs";
import { travelNotes } from "./travel-notes.mjs";
import { routes } from "./airport-routes.mjs";

export const towns = trips.toSorted((a,b)=>a.name.localeCompare(b.name,"fi"));
export const defaults = ["alicante","fuengirola"];
export const months = "Tammikuu Helmikuu Maaliskuu Huhtikuu Toukokuu Kesäkuu Heinäkuu Elokuu Syyskuu Lokakuu Marraskuu Joulukuu".split(" ");
const money = cents => (cents/100).toLocaleString("fi-FI",{maximumFractionDigits:2})+" €";
const format = n => n.toFixed(1).replace(".",",")+" °C";
const airportNames = {ALC:"Alicante",VLC:"Valencia",RMU:"Murcia",AGP:"Málaga",LEI:"Almería",XRY:"Jerez",SVQ:"Sevilla"};

export function estimate(town, start, count, size, [rent,local,transfer]) {
  const period = Array.from({length:count},(_,i)=>town.year[(start-1+i)%12]);
  const average = key => period.reduce((sum,row)=>sum+row[key],0)/count;
  const monthly = rent ?? Math.round(100*town.rent*size);
  return {town, custom:rent !== null, day:average(0), night:average(1), monthly, rent:monthly*count,
    total:(monthly+local)*count+transfer};
}

export function results(pair, start, count, size, airports) {
  const [a,b]=pair;
  const difference=Math.abs(a.total-b.total);
  const cheaper=a.total<b.total?a:b;
  const end=months[(start+count-2)%12].toLowerCase();
  const period=count>1?months[start-1].slice(0,-3)+"–"+end:months[start-1];
  const row=(name,value)=>`<tr><th scope="row">${name}</th>${pair.map(p=>`<td>${value(p)}</td>`).join("")}</tr>`;
  const same=a.town.station===b.town.station;
  const comparison=difference ? `${cheaper.town.name} tulee näillä luvuilla ${money(difference)} halvemmaksi.` : "Kulut ovat näillä luvuilla yhtä suuret.";
  const own=pair.filter(p=>p.custom);
  const basis=own.length===2 ? "Omat vuokrat" : own.length ? "Oma vuokra · "+own[0].town.name : "Vuokraindeksi · "+size+" m²";
  const reversed=(a.rent-b.rent)*(a.total-b.total)<0;
  const cheaperRent=a.rent<b.rent?a:b;
  const gap=Math.abs(a.rent-b.rent);
  const tip=reversed ? "Liikkumiskulut muuttavat järjestyksen. Pelkän vuokran perusteella edullisempi olisi "+cheaperRent.town.name+"."
    : gap && a.total===a.rent && b.total===b.rent ? "Vuokrasäästö kuluu kokonaan, jos liikkuminen maksaa siellä "+money(gap/count)+" enemmän kuukaudessa." : "";
  return `<p class="ws-summary">${period} · ${basis}<strong>${comparison}</strong>
    ${tip || (difference && count>1 ? "Eroa on keskimäärin "+money(Math.round(difference/count))+" kuukaudessa." : "")}</p>
    <table><caption>Kahden talvikohteen vertailu · ${count} kk</caption>
    <thead><tr><th scope="col">Kohde</th>${pair.map(({town})=>`<th scope="col">${town.name}</th>`).join("")}</tr></thead>
    <tbody>${row("Päivän ylin",p=>format(p.day))}${row("Yön alin",p=>format(p.night))}
    ${row("Vuokra / kk",p=>money(p.monthly)+(p.custom?"<small>Oma hinta</small>":"<small>"+size+" m²</small>"))}${count===1?"":row("Vuokra / "+count+" kk",p=>money(p.rent))}
    ${row("Liikkuminen",p=>money(p.total-p.rent))}
    ${row("Vuokra ja matkat",p=>money(p.total))}</tbody></table>
    <div class="ws-go">
      <div><h3>Mitä koko talvi maksaisi?</h3>
      <p>Lisää molempiin vaihtoehtoihin ruoka, lennot ja Suomessa jatkuvat laskut. ${own.length===2?"Mukaan tulevat omat vuokrasi.":"Jos et antanut omaa vuokraa, käytämme ensin indeksin mukaista arviota."}</p></div>
      <a data-next="talvibudjetti" id="ws-continue" href="/budjetti/#talvikulut" hidden>Siirrä luvut laskuriin →</a>
      <noscript><a href="/budjetti/#talven-hinta">Katso talven hintaesimerkki</a></noscript>
    </div>
    <p class="ws-note">${same?"Molemmilla kohteilla on sama sääasema. ":""}Lämpötilat ovat valittujen kuukausien keskiarvoja. Kunkin kuukauden paino on sama. Sääaseman lukemat voivat poiketa rannan säästä.</p>
    <div class="ws-cards">${pair.map(({town:d})=>{
      const route=routes[d.id];
      const notes=travelNotes[d.id];
      const base="/kohteet/"+d.id+"/";
      const names=airports[d.id].map(code=>airportNames[code]+" ("+code+")").join(" tai ");
      return `<article>
        <h3><a href="${base}">${d.name}</a></h3>
        <p>${d.good}</p><p><strong>Arki ilman autoa</strong> · ${notes.day}</p>
        <p><strong>Huomioi ennen varausta</strong> · ${d.drawback}</p>
        <p><strong>Lentoasema</strong> · ${names}${route?` · <a href="/artikkelit/${route[2]}/">${route[3]} kentältä</a>`:""}</p>
        <a href="${base}#liikkuminen">Liikkuminen ja palvelut</a>${notes.map?` · <a href="${notes.map}">Pysäkit kartalla</a>`:""}
        ${winterStay(d.id)}
        <p class="ws-note">Sääasema ${d.station} (${d.period}) · <a href="${base}#${d.id}-sources-title">Lähteet</a></p>
      </article>`;
    }).join("")}</div>`;
}
