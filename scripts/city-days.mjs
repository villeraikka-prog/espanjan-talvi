function walk(city, stops) {
  const points = stops.map(place => place + ", " + city + ", España");
  const params = new URLSearchParams({
    api: "1", origin: points[0], destination: points.at(-1),
    waypoints: points.slice(1, -1).join("|"), travelmode: "walking",
  });
  return "https://www.google.com/maps/dir/?" + params.toString().replaceAll("&", "&amp;");
}

const pin = place => "https://www.google.com/maps/search/?api=1&amp;query=" + encodeURIComponent(place + ", Torrevieja, España");

export const cityDays = {
  malaga: {
    links: '<a class="profile-link" href="#linnoitukset">Alcazaba ja Gibralfaro</a>',
    html: `<section class="destination-profile-section city-days" id="linnoitukset">
      <p class="eyebrow">Málagan nähtävyydet</p>
      <h2>Alcazaba vai Gibralfaron linna?</h2>
      <div class="city-pair">
        <article><span>Vanhakaupunki · 7 €</span><h3>Alcazaba</h3>
          <p>Jos ehdit vain yhteen kohteeseen ja haluat nähdä palatsin sisäpihoja ja puutarhoja, valitse Alcazaba. Sisäänkäynti on roomalaisen teatterin vieressä osoitteessa Calle Alcazabilla 2.</p>
          <a href="${walk("Málaga", ["Mercado Central de Atarazanas", "Catedral de Málaga", "Teatro Romano de Málaga", "Calle Alcazabilla 2"])}">Kauppahallilta katedraalin kautta Alcazabaan ↗</a>
        </article>
        <article><span>Kukkulan laella · 7 €</span><h3>Castillo de Gibralfaro</h3>
          <p>Linnan muureilta näet sataman ja kaupungin kattojen yli merelle. Kävely ylös kestää noin 20 minuuttia (Paseo de Don Juan Temboury). Jos mäki tuntuu raskaalta, nouse keskustasta bussilla 35 ja kävele alas.</p>
          <a href="https://alcazabaygibralfaro.malaga.eu/es/donde-estamos/">Kaupungin saapumisohjeet ↗</a>
        </article>
      </div>
      <details><summary>Molemmat samalla lipulla · 10 €</summary>
        <p>Kahdelta aikuiselta yhteisliput maksavat 20 € ja erilliset liput 28 €. Sunnuntaisin klo 14 alkaen kumpaankin pääsee maksutta.</p>
        <p>Kohteilla on omat sisäänkäynnit. Jos aloitat linnasta, kävele alas Alcazaballe ajoissa. Viimeinen sisäänpääsy on tuntia ennen sulkemista eli marras–maaliskuussa klo 17 ja huhti–lokakuussa klo 19.</p>
        <p>Aikuisten normaalihinnat tarkistettu 16.12.2026. <a href="https://alcazabaygibralfaro.malaga.eu/es/visitas/horarios-y-tarifas">Tarkista hinnat ja poikkeusajat kaupungin sivuilta</a>.</p>
      </details>
      <details><summary>Päiväretki junalla ja kävellen</summary>
        <p>Jää C1-junasta <a href="/artikkelit/aurinkorannikko-ilman-autoa/#kartta-malaga-centro-alameda">Centro-Alamedan asemalla</a>. Kävele Atarazanasin kauppahallilta katedraalille ja jatka roomalaiselle teatterille. Jos aikaa on vain pari tuntia, päätä kävely tähän ja jätä linnakierros toiseen kertaan.</p>
        <p>Jos sinulla on koko päivä, käy Alcazabassa ennen lounasta. Valitse iltapäiväksi joko nousu Gibralfarolle tai tasaisempi kävely sataman kautta rannalle.</p>
        <p><a href="${walk("Málaga", ["Calle Alcazabilla 2", "Muelle Uno", "Playa de la Malagueta"])}">Kävelyreitti Muelle Unon kautta rannalle ↗</a> · <a href="/elinkustannukset/#ruokakori">Málagan ruokakauppahintoja</a></p>
      </details>
    </section>`,
  },
  torrevieja: {
    links: '<a class="profile-link" href="#suolajarvi">Suolajärvi ja La Mata</a>',
    html: `<section class="destination-profile-section city-days" id="suolajarvi">
      <p class="eyebrow">Torreviejan nähtävyydet</p>
      <h2>Vaaleanpunainen suolajärvi vai La Matan laguuni?</h2>
      <div class="city-pair">
        <article><span>Laguna de Torrevieja · noin 1 h</span><h3>Suolajärvi pienoisjunalla</h3>
          <p>Vaaleanpunaisen järven rannalla tuotetaan suolaa. Pienoisjuna lähtee suolatehtaan portilta (Calle Portalicos) ja palaa samaan paikkaan. Matkaan sisältyy pysähdys järvellä.</p>
          <p>Järvessä ei saa uida eikä suolaa saa kerätä. Pysy <a href="https://turismo.torrevieja.es/es/que-hacer/las-salinas">sallituilla reiteillä</a>.</p>
          <a href="${pin("Salinas de Torrevieja, Calle Portalicos")}">Pienoisjunan lähtöpaikka kartalla ↗</a>
        </article>
        <article><span>Laguna de La Mata · kävellen</span><h3>Luontopolut ja linnut</h3>
          <p>Jos haluat kulkea omaan tahtiin ja pysähtyä tarkkailemaan lintuja, suuntaa pohjoiselle laguunille. Lähde merkityille poluille luontokeskukselta (Antigua Casa Forestal, N-332, km 64,5).</p>
          <p><a href="/artikkelit/costa-blanca/#kartta-torrevieja-la-mata">La Matan uimaranta</a> on meren puolella. Valitse kartasta luontokeskus, kun olet menossa laguunille.</p>
          <a href="${pin("Centro de Interpretación del Parque Natural de las Lagunas de La Mata y Torrevieja")}">Luontokeskus kartalla ↗</a>
        </article>
      </div>
      <details><summary>Suolajärven liput ja perhehinta</summary>
        <p>Pienoisjunan peruslippu maksaa aikuiselta 10 € ja 2–12-vuotiaalta 9 €. Kahdelle aikuiselle ja kahdelle lapselle perhelippu maksaa 32,50 € ja erilliset liput 38 €. Perhelipun saa vain paikan päältä.</p>
        <p>Hinnat tarkistettu 16.12.2026. Verkkokauppa voi periä käsittelymaksun. <a href="https://www.visitasalinasdetorrevieja.com/es/tren-turistico/">Tarkista päivän lähdöt ja hinnat</a> tai katso <a href="https://turismo.torrevieja.es/es/poi/parque-natural-de-las-lagunas-de-la-mata-torrevieja">luonnonpuiston vierailuohjeet</a>.</p>
      </details>
      <details><summary>Keskustasta kävellen Playa del Curalle</summary>
        <p>Jos haluat pysyä keskustassa, lähde Plaza de la Constituciónilta kohti merta. Käänny Hombre del Mar -patsaalla vasemmalle ja seuraa Paseo Juan Aparicion rantakatua Playa del Curalle. Paluumatkalla voit poiketa keskustan meri- ja suolamuseossa.</p>
        <p><a href="${walk("Torrevieja", ["Plaza de la Constitución", "Monumento al Hombre del Mar", "Paseo Juan Aparicio", "Playa del Cura"])}">Avaa rantakävely Google Mapsissa ↗</a> · <a href="/artikkelit/torrevieja-majoitusalueet/">Vertaa majoitusta rantojen lähellä</a></p>
      </details>
    </section>`,
  },
};
