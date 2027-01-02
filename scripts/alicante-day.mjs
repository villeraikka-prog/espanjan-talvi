// The directions end at street level. A walking router may otherwise send
// visitors up the hill instead of to the lift entrance.
const stops = [
  ["Explanada", "Explanada de España"],
  ["Raatihuone", "Plaza del Ayuntamiento"],
  ["Santa María", "Plaza de Santa María"],
  ["Postiguet", "Playa del Postiguet"],
];
function directions(indices) {
  const places = indices.map(i => stops[i][1] + ", Alicante, España");
  const params = new URLSearchParams({
    api: "1", origin: places[0], destination: places.at(-1),
    waypoints: places.slice(1,-1).join("|"), travelmode: "walking",
  });
  return "https://www.google.com/maps/dir/?" + params.toString().replaceAll("&","&amp;");
}

export const shortWalk = `<details class="alc-short">
  <summary>2 tuntia · Rantakatu ja vanhakaupunki</summary>
  <p>Seuraa Explanadan mosaiikkikatua Casa Carbonellille. Käänny raatihuoneen aukiolle ja palaa Puerta del Marin kautta Postiguetin rannalle. Kahvitauolle jää aikaa, kun jätät linnan seuraavaan kertaan.</p>
  <a class="alc-map" href="${directions([0,1,3])}">Avaa kahden tunnin reitti Google Mapsissa ↗</a>
</details>`;

export const alicanteDay = {
  links: '<a href="#linnanhissi">Linnan hissiajat</a><a href="#tekemista">3, 5 tai 7 päivää</a><a href="#alicante-retket">Retket ilman autoa</a><a href="#saapuminen">Lentokentältä</a>',
  html: `<section class="destination-profile-section alc-day" aria-labelledby="alc-title">
    <h2 id="alc-title">Santa Bárbaran linna ja retket Alicantesta</h2>
    <h3 id="santa-barbara">Miten linnaan pääsee?</h3>
    <p>Linnaan on vapaa pääsy. Varaa näköalapaikoille ja näyttelyihin tunti tai kaksi. Jos nouset hissillä vasta päivän viimeisellä vuorolla, sinulle jää ylhäällä vain 20 minuuttia ennen viimeistä paluuhissiä.</p>
    <dl>
      <div><dt>Hissillä rannalta</dt><dd>Sisäänkäynti on Postiguetin rantaa vastapäätä Avenida Juan Bautista Laforalla. Hissin normaalihinta on 2,70 €. <a href="#paivan-hinta">Laske hissin ja museokäyntien hinta seurueelle</a>.</dd></div>
      <div><dt>Jalan puiston kautta</dt><dd>Jos haluat katsella kaupunkia jo matkalla ylös, nouse vanhastakaupungista La Eretan puiston kautta. Reitillä on jyrkkiä kohtia. Varaa nousuun lisäaikaa.</dd></div>
      <div><dt>Pikkubussilla</dt><dd>Puerta del Marin pysäkki sopii satamasta tulevalle. Jos kuljet pyörätuolilla tai lastenrattaiden kanssa, varmista kyytiin pääsy ja linnan sisäiset reitit etukäteen.</dd></div>
    </dl>
    <div class="alc-lift" id="linnanhissi">
      <h3>Santa Bárbaran linnan hissin aikataulu</h3>
      <p>Ensimmäinen hissi lähtee klo 10. Varaa aikaa myös jonottamiseen.</p>
      <table aria-label="Hissin viimeiset vuorot paikallista aikaa">
        <thead><tr><th scope="col">Ajankohta</th><th scope="col">Viimeinen nousu</th><th scope="col">Viimeinen lasku</th></tr></thead>
        <tbody>
          <tr><th scope="row">15.11.–27.2.</th><td>17.20</td><td>17.40</td></tr>
          <tr><th scope="row">28.2.–16.6.</th><td>19.20</td><td>19.40</td></tr>
          <tr><th scope="row">17.6.–4.9.</th><td>22.20</td><td>22.40</td></tr>
          <tr><th scope="row">5.9.–14.11.</th><td>19.20</td><td>19.40</td></tr>
        </tbody>
      </table>
      <p><strong>Esimerkiksi tammikuussa</strong> kannattaa olla ylhäällä viimeistään klo 16.40, jos haluat tunnin aikaa linnassa. Tarkista <a href="https://alicanteturismo.com/en/santa-barbara-castle/">kaupungin ilmoittamat poikkeukset ja hissiliput</a> lähtöpäivänä.</p>
    </div>
    <p class="small-note">Hissiajat tarkistettu 2.1.2027 · <a href="https://alicanteturismo.com/wp-content/uploads/2025/04/Rutas-a-pie-por-Alicante-2025.pdf">Kaupungin kävelykartta (PDF)</a> · <a href="https://alicanteturismo.com/castillo-de-santa-barbara/">Hissin liput ja pikkubussin pysäkit</a> · <a href="https://castillodesantabarbara.com/preguntas-frecuentes/">Linnan vierailuohjeet</a></p>
    <h3>Alicante lasten kanssa tai sateella</h3>
    <p><strong>Lasten kanssa</strong> päivä kannattaa aloittaa Postiguetilta. Jos hiekalta on vaikea lähteä, jättäkää linna seuraavaan aamuun. <a href="#retki-1">Sataman ja puiston kierroksella</a> voitte lyhentää matkaa jo rannalta.</p>
    <p><strong>Sadepäivänä</strong> kävele ensin Santa Marían aukiolle MACAan. Jos sade jatkuu, vaihda vanhankaupungin kierros MUBAGin taidekokoelmaan. Molempiin pääsee maksutta. <a href="#retki-3">Katso museoiden reitti</a> ja <a href="#paivan-hinta">vertaa MARQin ja linnahissin hintoja</a>.</p>
    <h3 id="alicante-retket">Päiväretket Alicantesta ratikalla ja bussilla</h3>
    <p><strong>Rannalle.</strong> Lucerosilta pääset San Juaniin L4-ratikalla ja sataman Porta del Marista L5:llä. Katso <a href="#majoitus-3">San Juanin rantakartta</a> ennen kuin valitset pysäkin.</p>
    <p><strong>Naapurikaupunkiin.</strong> Lucerosilta L3 vie El Campelloon ja L1 <a href="/kohteet/benidorm/">Benidormiin</a>. Varaa aikaa myös kävelyyn asemalta rantaan. <a href="/artikkelit/alicante-ilman-autoa/">Katso pysäkit ja yhteydet Alicantessa</a>.</p>
    <p><strong>Pohjoiseen.</strong> Jos haluat nähdä <a href="/kohteet/calp/">Calpin</a> tai <a href="/kohteet/denia/">Dénian</a>, vaihda Benidormissa L1:ltä L9:lle. Vertaa Déniaan myös <a href="https://www.alsa.es/ruta/alicante-denia">Alsan bussivuoroja</a>. Jos aiot käydä lisäksi <a href="/kohteet/javea-xabia/">Jáveassa</a>, harkitse yöpymistä pohjoisessa. L9 ei kulje Jáveaan. <a href="/artikkelit/javea-vai-denia/">Jávea vai Dénia tukikohdaksi?</a></p>
    <p><strong>Etelään.</strong> <a href="/kohteet/torrevieja/">Torreviejaan</a> pääset Alicanten kaupungista <a href="https://costazul.net/lineas-interurbanas/">Costa Azulin L02-bussilla</a>. L40 lähtee lentoasemalta. Valitse paluuhaussa määränpääksi Alicante, jos yövyt kaupungissa.</p>
    <p class="small-note">Tarkistettu 1.1.2027 · <a href="https://alicanteturismo.com/playas/playa-de-san-juan/">San Juanin rantapalvelut</a> · <a href="https://www.tramalacant.es/wp-content/uploadsTram/2026/05/Plano-zonal-tarifario-TRAM-dAlacant.pdf">Linjakaavio (PDF)</a> · <a href="https://www.tramalacant.es/es/">TRAMin aikataulut</a></p>
  </section>`,
};
