const guides = {
  "los-alcazares": {
    heading: "Los Alcázares kävellen – neljä rantaa vai lyhyt iltakävely?",
    source: "https://turismo.losalcazares.es/paseo-maritimo/",
    label: "Kaupungin rantakatuopas",
    routes: [
      [4200, "Manzanaresista Los Narejosiin", 'Kävele pohjoiseen El Espejon ja Las Palmerasin kautta. Jos haluat lyhentää kävelyä, käänny jo <a href="https://turismo.losalcazares.es/puntos-de-interes/playa-del-espejo/">Plaza del Espejolla</a> kalastajapatsaan kohdalla.', "#rannat-kartalla", "Katso rannat kartalta"],
      [2060, "Río Nalónilta Los Narejosin rannalle", 'Lähde ravintolakadulta ennen illallista. Jos käyt rannalla useasti päivässä, etsi majoitusta lähempää <a href="#alue-2">Los Narejosin rantaa</a>.', "#alue-3", "Tutustu Río Nalóniin"]
    ]
  },
  "san-pedro-del-pinatar": {
    heading: "Lo Pagán kävellen – rannalle vai molemmille myllyille?",
    source: "https://www.turismoregiondemurcia.es/es/ruta/ruta-entre-molinos-salineros-1561/",
    label: "Murcian matkailutoimiston myllyreitti",
    routes: [
      [3000, "La Punticasta Quintínin myllylle", 'Seuraa Villananitosin rantaa <a href="#mutakylvyt">mutakylvyille</a>. Käänny ensimmäiseltä myllyltä takaisin, jos haluat ehtiä myös rannalle.', "#rantakavely", "Katso rantareitti"],
      [5400, "Quintínistä La Calceteralle", 'Aloita Quintínin myllyltä. Suola-altaiden ja laguunin välissä kulkeva tie muuttuu puolivälissä hiekkatieksi. Jos lähdetkin La Punticasta, edestakainen matka pitenee noin 8,5 kilometriin.', "#myllyt", "Katso myllyjen sijainti"]
    ]
  }
};

export function lagoonWalks(id) {
  const guide = guides[id];
  if (!guide) return "";
  return `<section class="lagoon-walks" aria-labelledby="rantaretki">
    <h2 id="rantaretki">${guide.heading}</h2>
    <p>Molemmilla reiteillä palaat samaa tietä. Varaa erikseen aikaa lähtöpaikalle siirtymiseen.</p>
    <div class="walk-options" hidden>
      <label for="walk-time">Aikaa retkelle</label>
      <label for="walk-speed">Kävelyvauhti</label>
      <select id="walk-time">${[45,60,90,120,180].map(t=>`<option value="${t}"${t===90?' selected':''}>${t} min</option>`).join("")}</select>
      <select id="walk-speed">${[3,4,5].map(v=>`<option value="${v}"${v===4?' selected':''}>${v} km/h</option>`).join("")}</select>
    </div>
    <div class="walk-routes">${guide.routes.map(([m,title,copy,href,label])=>`<article data-walk="${m}">
      <h3>${title}</h3>
      <strong>${(m/1000).toFixed(1).replace(".",",")} km edestakaisin</strong>
      <p class="walk-result" aria-live="polite">Kävellen noin ${Math.ceil(m*60/4000/5)*5} min (4 km/h).</p>
      <p>${copy}</p><a href="${href}">${label} →</a>
    </article>`).join("")}</div>
    <p class="small-note">Kävelyaika on pyöristetty ylöspäin viiden minuutin tarkkuudella. <a href="${guide.source}">${guide.label} ↗</a></p>
    <a class="choice-link" href="#hotellihaku">Mistä etsiä hotellia? →</a>
  </section><script type="module" src="/assets/lagoon-walks.mjs"></script>`;
}
