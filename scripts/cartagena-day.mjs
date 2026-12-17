import { cartagenaTicket } from "./travelpayouts-links.mjs";
const harbour = "Monumento a los Héroes de Cavite";
const theatre = "Plaza del Ayuntamiento, 9";
const square = "Plaza de San Francisco";
const forum = "Museo Foro Romano Molinete";
const park = "Parque Arqueológico del Molinete";

function walk(points, label) {
  const stops = points.map(place => place + ", Cartagena, Murcia, España");
  const query = new URLSearchParams({
    api: "1", origin: stops[0], destination: stops.at(-1),
    waypoints: stops.slice(1, -1).join("|"), travelmode: "walking",
  });
  return `<a class="ct-walk" href="https://www.google.com/maps/dir/?${query.toString().replaceAll("&", "&amp;")}">${label} · Google Maps →</a>`;
}

export const cartagenaDay = {
  title: "Cartagena, Espanja – nähtävyydet päivässä | Espanjaopas",
  description: "Mitä Cartagenassa ehtii nähdä 3 tai 6 tunnissa? Kävele satamasta roomalaiselle teatterille ja vanhaankaupunkiin. Katso reitit, lippuhinnat ja bussit Torreviejasta.",
  introduction: "Cartagenan satamasta kävelet muutamassa minuutissa roomalaisen teatterin museolle. Kolmessa tunnissa ehdit myös vanhankaupungin kahviloihin. Jos jäät lounaalle, jatka Molineten kukkulalle katsomaan kaupunkia kattojen yltä.",
  html: `<section class="destination-profile-section ct-day" id="cartagena-paivassa" aria-labelledby="ct-title">
    <div class="section-heading"><p class="eyebrow">Costa Cálida · kävellen</p><h2 id="ct-title">Cartagena päivässä</h2>
      <p>Molemmat kierrokset alkavat ja päättyvät satamaan. Jos yövyt <a href="#majoitusalueet">Plaza de San Franciscon lähellä</a>, voit aloittaa aukion kahviloista ja kävellä Calle Mayoria pitkin satamaan. Ajat sisältävät kävelyt ja tauot. Jos tulet bussilla, varaa lisäksi noin 20 minuuttia suuntaansa aseman ja sataman välille.</p>
    </div>
    <div class="ct-routes" data-places="day">
      <article id="cartagena-3h">
        <p class="eyebrow">3 tuntia · pääsylippu 7 €</p>
        <h3>Satama, roomalainen teatteri ja vanhakaupunki</h3>
        <ol>
          <li><strong>Satamapromenadi · 20 min</strong>Aloita Héroes de Cavite -muistomerkiltä. Kävele kohti valkoista kaupungintaloa ja ylitä katu Plaza del Ayuntamiento ‑aukiolle.</li>
          <li><strong>Roomalainen teatteri · 1 h 15 min</strong>Etsi aukiolta numero 9. Museon käytävä vie sinut kirkon raunioiden alta suoraan teatterin katsomoon. Sisäänkäynti on siis aukion laidalla, vaikka katsomo näkyy ylempänä rinteessä.</li>
          <li><strong>Vanhakaupunki ja paluu · 1 h 25 min</strong>Kävele Plaza de San Francisco ‑aukiolle kahville. Palaa satamaan Calle Mayoria pitkin ja katso välillä ylös. Kauppojen yläpuolella näet kaartuvia lasitettuja parvekkeita.</li>
        </ol>
        ${walk([harbour, theatre, square, "Calle Mayor", harbour], "Avaa 3 tunnin reitti")}
      </article>
      <article id="cartagena-6h">
        <p class="eyebrow">6 tuntia · pääsyliput 14 €</p>
        <h3>Teatteri, roomalaiset kylpylät ja Molineten näköalat</h3>
        <ol>
          <li><strong>Satama ja teatteri · 1 h 35 min</strong>Aloita kuten kolmen tunnin reitillä. Teatterin jälkeen jatka Calle Mayoria pitkin kohti Calle Hondaa ja foorumin museota.</li>
          <li><strong>Museo Foro Romano Molinete · 1 h 30 min</strong>Millainen oli roomalainen kylpylä? Museosta pääset katetulle kaivausalueelle, jossa näet kylpylän huoneet ja juhlasalien seinämaalauksia.</li>
          <li><strong>Molineten kukkula · 45 min</strong>Nouse arkeologisen puiston näköalapaikalle. Jos haluat välttää mäen, suuntaa museolta suoraan lounaalle.</li>
          <li><strong>Lounas ja paluu · 2 h 10 min</strong>Valitse ravintola Plaza de San Franciscon laidalta tai sen sivukaduilta. Jätä lopuksi puoli tuntia paluuseen satamaan.</li>
        </ol>
        ${walk([harbour, theatre, "Calle Mayor", forum], "Satamasta foorumille")}
        ${walk([forum, park, square, harbour], "Kukkulan kautta satamaan")}
      </article>
    </div>
    <div class="ct-plan">
      <div><h3>Milloin museot ovat auki?</h3>
        <p><strong>Tiistaista lauantaihin</strong> molemmat aukeavat yleensä klo 10. Sunnuntaina käy ensin teatterissa, sillä se sulkeutuu tavallisesti klo 14. Maanantaina molemmat ovat usein kiinni. Silloin voit kiertää sataman, Calle Mayorin ja Molineten puiston ilman museolippuja.</p>
        <p>Liput on laskettu aikuisen normaalihinnoilla. Jos varaat ruokaan 20 €, lyhyt retki maksaa 27 € ja pitkä 34 € matkojen lisäksi.</p>
        <p class="small-note">Tarkistettu 15.12.2026. Katso kausittaiset aukioloajat ja hinnat ennen retkeä <a href="https://puertodeculturas.cartagena.es/ficha_teatro_romano.asp">teatterin</a> ja <a href="https://puertodeculturas.cartagena.es/ficha_barrio_foro.asp">foorumin museon</a> sivuilta.</p>
        ${cartagenaTicket}
      </div>
      <div><h3>Bussilla Cartagenaan</h3>
        <p><strong><a href="/kohteet/torrevieja/">Torreviejasta</a></strong> matka kestää noin kaksi tuntia. Maanantaista lauantaihin aamubussi lähtee normaalisti klo 8.05 ja saapuu klo 10. Varaa retkeen koko päivä. Bus BAMin suora paluubussi lähtee vasta klo 20.45 ja on Torreviejassa klo 22.45. Klo 13.30 lähtevä vuoro pysähtyy Torreviejassa vain sunnuntaisin ja pyhinä. Tarkista molemmat suunnat <a href="https://www.busbam.com/horarios/almeria-cartagena-alicante/">Bus BAMin aikataulusta</a>.</p>
        <p><strong>Mar Menorilta</strong> pääset perille linjalla 47 <a href="/kohteet/los-alcazares/">Los Alcázaresista</a> ja <a href="/kohteet/san-pedro-del-pinatar/">San Pedro del Pinatarista</a>. La Mangasta etsi linja 43.</p>
        <a href="/artikkelit/costa-calida-ilman-autoa/#kartta-cartagena">Katso Cartagenan asemat ja satama kartalta →</a>
      </div>
    </div>
  </section>
      `,
};
