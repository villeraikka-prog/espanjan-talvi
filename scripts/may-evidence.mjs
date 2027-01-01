import {paired, stamp, towns} from "../public/assets/week-math.mjs";

export function mayEvidence(obs, guide=false) {
  const rows=Object.entries(towns).map(([id,name])=>{
    const weeks=paired([1,25].map(d=>({data:obs[id],time:stamp(5,d)})),
      {length:7,need:4,low:25,high:60,rain:false});
    if(!weeks) throw Error("Incomplete May sample for "+id);
    const cells=weeks.map(({count,hits})=>`<td><b>${hits}/${count}</b><span aria-hidden="true" style="--share:${Math.round(100*hits/count)}%"></span></td>`);
    return `<tr><th scope="row">${name}</th>${cells.join("")}</tr>`;
  });
  const path=guide?"":"/artikkelit/espanja-toukokuussa/";
  return `<article class="may-evidence">
    <p>Jos toivot lämpimiä päiviä Alicantessa, valitse toukokuun loppu. Viimeisellä viikolla lämpötila nousi 25 asteeseen ainakin neljänä päivänä <strong>18 vuonna 24:stä</strong>. Ensimmäisellä viikolla näin kävi vain kolmena vuonna.</p>
    <table><caption>Vähintään 25 °C neljänä tai useampana päivänä · osuus vuosista</caption>
    <thead><tr><th scope="col">Sääasema</th><th scope="col">1.–7.5.</th><th scope="col">25.–31.5.</th></tr></thead>
    <tbody>${rows.join("")}</tbody></table>
    <p>Murcia on sisämaassa. Málagan lukemat ovat lentoasemalta. Rannalla merituuli voi viilentää ilmaa, ja <a href="${path}#rantavalinta">uimavesi lämpenee ilmaa hitaammin</a>.</p>
    <details><summary>Miten vuodet valittiin?</summary>
    <p>Kultakin asemalta otimme mukaan vain vuodet, joilta on päivän ylin lämpötila kaikilta 14 päivältä. Alicantesta puuttuu yksi loppukuun viikko. Kun valitset laskurissa pelkän kuun ensimmäisen viikon, mukaan tulee yksi lämmin viikko lisää (4/25). Sadetta ei rajattu pois.</p>
    <p><a href="/lomaviikon-saa/#menetelma">NOAA GHCN-D · 2002–2026 ja laskutapa</a>. Taulukko kuvaa menneitä toukokuita. Laskurin valinnat eivät muuta sitä.</p>
    <div><a href="/lomaviikon-saa/#kuu-5-alku">Sää 1.–7.5.</a> <a href="/lomaviikon-saa/#kuu-5-loppu">Sää 25.–31.5.</a></div></details>
    ${guide?`<h3>Vertaa säätä ja hintaa Alicantessa</h3>
    <nav aria-label="Valitse lomaviikko Alicantessa">${[1,15,25].map((d,i)=>`<a href="/lomaviikon-saa/#viikot-5-alicante-${i}">${d}.–${d+6}.5.</a>`).join("")}</nav>
    <p><a href="#viikon-hinta">Laske Torreviejan viikon hinta</a> · <a href="/lomaviikon-saa/#kevat-5">Vertaa toukokuuta muihin kuukausiin</a></p>`:
    '<p><a href="/artikkelit/espanja-toukokuussa/#rantakausi">Torreviejan sää toukokuussa</a> · <a href="/artikkelit/espanja-kesakuussa/">Kesäkuun uimakelit</a></p>'}
  </article>`;
}
