// Each entry separates the hotel's published terms from questions for the family.
const pools = [
  ["ILUNION Miramar", "30 °C ympäri vuoden",
    'Hotellin mukaan lämmitetyn altaan käyttö on maksutonta. Uimalakki on pakollinen. Ulkona oleva lastenallas on käytössä vain kesäkaudella.',
    'Pääsevätkö lapset lämmitettyyn altaaseen, ja onko heille omat vuorot?',
    'Fuengirola', 'Jatka pääteasemalta Miramarin kauppakeskuksen suuntaan. Hotellin osoite on Calle San Miguel 1. Varaa rahaa jatkokyytiin, jos mukana on paljon laukkuja.',
    [["Allas ja uimalakki","https://www.ilunionhotels.com/hoteles/ilunion-miramar"],["Maksuton käyttö","https://www.ilunionhotels.com/hoteles/ilunion-miramar/Servicios/Instalaciones1"]]],
  ["Monarque Fuengirola Park", "Lämmitetty sisäallas",
    'Allas on hotellin kylpylässä. Siinä on hierovia vesisuihkuja. Tarkista, pääsevätkö lapset mukaan.',
    'Onko kylpylä auki lomaviikollanne? Kysy myös ikäraja, veden lämpötila ja koko perheen käyntihinta.',
    'Torreblanca', 'Jää junasta ennen Los Bolichesia. Tarkista kävelyreitti juuri Fuengirola Parkiin, sillä samalla hotelliketjulla on alueella useita hotelleja.',
    [["Kylpylä","https://www.monarquehotels.com/hotel-monarque-fuengirola-park/spa/"],["Saapuminen","https://www.monarquehotels.com/hotel-monarque-fuengirola-park/ubicacion/"]]],
  ["Hotel Yaramar", "Talvella lämmitetty ulkoallas",
    'Hotelli on suunnattu aikuisille, mutta myös lapset voivat majoittua siellä. Kolme vuotta täyttäneistä peritään aikuisen hinta. Tuulisena päivänä ulkoaltaan reunalla voi tulla kylmä, vaikka vesi olisi lämmintä.',
    'Saavatko lapset käyttää allasta? Kysy myös lämmityskauden päättymispäivä ja veden lämpötila.',
    'Los Boliches', 'Hotellin mukaan asemalta kävelee perille noin viidessä minuutissa. Varaa lasten ja laukkujen kanssa enemmän aikaa.',
    [["Allas ja lasten hinnat","https://www.hotelyaramar.es/en/frequent-questions.html"],["Kävelymatka","https://www.hotelyaramar.es/en/location.html"]]],
  ["IPV Palace & Spa", "Kylpylän ikäraja on 16 vuotta",
    'Kylpylän lämmitetty allas ei sovi pienten lasten uintipaikaksi. Kylpyläkierros maksaa hotellivieraille 30 € henkilöltä eli kahdelta 60 €.',
    'Jos nuori on täyttänyt 16 vuotta, tarkista, tarvitseeko hän aikuisen mukaan.',
    'Fuengirola', 'Jatka pääteasemalta Sohailin linnan suuntaan. Jos saavut myöhään, vertaa asemalta lähtevän taksin ja suoran kenttäkyydin hintaa.',
    [["Ikäraja ja hinnat","https://www.hotelipvpalace.com/en/the-spa.html"],["Sijainti","https://www.hotelipvpalace.com/localizacion-y-contacto.html"]]]
];

export function poolGuide() {
  return `<section class="guide-block ski-hotels" id="allas" aria-labelledby="pool-heading">
    <h2 id="pool-heading">Missä Fuengirolassa voi uida hiihtolomalla?</h2>
    <p>Helmikuussa merivesi on Fuengirolassa keskimäärin 15,2 °C. Jos lapset haluavat uida joka päivä, selvitä ensin, saavatko he käyttää hotellin lämmintä allasta. Espanjan <em lang="es">piscina climatizada</em> voi tarkoittaa myös kylpyläallasta, jolla on ikäraja.</p>
    <p><strong>IPV Palacen kylpylään pääsee vasta 16-vuotiaana.</strong> Muiden kolmen hotellin sivuilla ei kerrota lasten uintivuoroja. <a href="#kysy-hotellilta">Kysy omasta lomaviikostasi espanjaksi</a> tai <a href="#hotelliviikko">vertaa majoitusten hintoja</a>.</p>
    <div class="ski-hotels-list">${pools.map(([name,headline,terms,question,station,walk,refs])=>`
      <article><header><h3>${name}</h3><span>C1 · ${station}</span></header>
      <div><h4>${headline}</h4><p>${terms}</p>
      <p>${question}</p>
      <details><summary>Asemalta hotellille</summary><p>${walk}</p></details>
      <p class="small-note">${refs.map(([label,href])=>`<a href="${href}">${label}</a>`).join(" · ")}</p></div></article>`).join("")}</div>
    <p class="small-note">Hotellien omat tiedot tarkistettu 27.12.2026. Tarkista vielä reitti hotellin ovelle.</p>
    <aside class="ski-spa"><h3>Lasten kylpylävuoro Benalmádenassa</h3>
    <p><a href="https://pwa.holidayworldresort.com/info-experiencia/149?hotel=experiencias">Holiday Polynesia -hotellin kylpylä</a> ilmoittaa lasten vuoroiksi klo 10–14. Käynti kestää 90 minuuttia. Vahvista päivä ja kellonaika puhelimitse. Kysy samalla lasten ikärajoista, hinnoista ja siitä, pääsevätkö muualla majoittuvat mukaan. Tiedot tarkistettu 27.12.2026.</p></aside>
    <div class="ski-request" id="kysy-hotellilta">
      <h3>Kysy hotellilta espanjaksi</h3>
      <p>Muuta päivät vastaamaan koko oleskelua ja lisää lasten iät ennen lähettämistä. <a href="#viikot">Vaihda lomaviikkoa</a>.</p>
      <p lang="es" id="ski-message">Hola, vamos a viajar con niños <span>en febrero o marzo de 2027</span>. ¿Estará abierta y climatizada la piscina durante esas fechas? ¿A qué temperatura estará el agua? ¿Hay límites de edad u horarios para los niños? ¿Está incluido el acceso en el precio de la habitación? Si no, ¿cuánto cuesta para adultos y niños? Muchas gracias.</p>
      <button id="ski-copy" type="button" hidden>Kopioi viesti</button> <span id="ski-copied" role="status"></span>
    </div>
  </section>`;
}
