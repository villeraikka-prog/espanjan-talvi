export function returnWalk(title, note, routes) {
  return `<section class="return-walk" aria-labelledby="retkiaika">
    <div><h2 id="retkiaika">${title}</h2><p>${note}</p>
    <div class="rw-settings" hidden>
      <label for="rw-time">Aikaa yhteensä<select id="rw-time">${[45,60,90,120,150,180,240].map(n=>`<option value="${n}"${n===120?" selected":""}>${n} min</option>`).join("")}</select></label>
      <label for="rw-speed">Kävelyvauhti<select id="rw-speed">${[3,4,5].map(n=>`<option value="${n}"${n===4?" selected":""}>${n} km/h</option>`).join("")}</select></label>
    </div>
    <p class="small-note">Matkat sisältävät paluun samaa reittiä. Kävelyaika on pyöristetty ylöspäin lähimpään viiteen minuuttiin.</p></div>
    <ul aria-live="polite" aria-atomic="true">${routes.map(([name,km,href])=>`<li data-metres="${Math.round(km*2000)}"><a href="${href}">${name}</a><span>${(km*2).toLocaleString("fi-FI")} km</span><p>Kävellen noin ${Math.ceil(Math.round(km*2000)*12/4000)*5} min (4 km/h).</p></li>`).join("")}</ul>
  </section><script type="module" src="/assets/return-walk.mjs"></script>`;
}
