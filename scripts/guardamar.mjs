import {returnWalk} from "./return-walk.mjs";
const tourism = "https://guardamarturismo.com/";
const routeMap = tourism + "wp-content/uploads/2020/04/Plano-de-rutas-Guardamar-del-Segura.pdf";
const localMap = "/artikkelit/costa-blanca/#kartta-guardamar-del-segura";

// North to south. Lat/lon from each beach's Cómo llegar link.
const beaches = [
  ["Els Tossals", "38.1151117,-0.6413716", "Naturistiranta joen pohjoispuolella. Jos tulet kävellen, seuraa Tossalsin reittiä rautasillalta. Jokisuulla ei pääse suoraan vastarannalle."],
  ["La Babilònia", "38.0959472,-0.6453356", "Jos kävelet keskustasta pohjoiseen, lähesty rantaa Avenida Ingeniero Codorniun kautta. Tarkista paikan päällä, mistä pääset hiekalle."],
  ["Playa Centre", "38.0868486,-0.6467403", "Helpoin valinta ensimmäiselle bussiretkelle. Rantakadulla on lounaspaikkoja ja Reina Sofían puisto on lähellä."],
  ["La Roqueta", "38.0777027,-0.6478561", "Keskustan eteläpuolella hiekkarantaa riittää yli kilometrin verran. Rannalle on myös esteettömiä kulkuväyliä."],
  ["El Moncayo (Montcaio)", "38.0650115,-0.6490461", "Valitse tämä, jos etsit väljempää rantaa dyynien vierestä. Rantabaareja ja muita kesäpalveluja ei välttämättä ole talvella."],
];

const trails = [
  ["Dyynit ja jokisuu", "Las dunas y la Gola", 3.2, "Matkailuneuvonta → Espigón de la Gola",
    "Lähde Plaça de la Constitució ‑aukiolta Paseo del Ingeniero Miralle. Reitti vie mäntymetsän halki dyynien viertä Segurajoen suulle. Jos aikaa on vähän, käänny takaisin jo metsässä."],
  ["Jokivartta satamaan", "Ruta del Puerto", 2.7, "Puente de Hierro → kalasatama",
    "Seuraa rautasillalta joen oikeaa rantaa alavirtaan. Joen ja männikön väliseltä polulta voit tarkkailla vesilintuja. Tämä on kolmesta lyhin kävely."],
  ["Joen yli luonnonrannalle", "Ruta dels Tossals", 3.8, "Puente de Hierro → Els Tossals",
    "Lähde rautasillalta ensin länteen, poispäin merestä. Reitti kiertää joen ylityspaikan kautta ja jatkuu vanhan jokiuoman yli kävelysiltaa pitkin. Viimeinen osuus kulkee männikön ja joen välissä."],
];

function trail([title, name, km, ends, text], i) {
  const distance = n => n.toLocaleString("fi-FI");
  const minutes = Math.ceil(km * 2 / 4 * 60 / 5) * 5;
  return `<details id="polku-${i+1}" class="gd-trail"${i === 0 ? " open" : ""}>
    <summary>${i + 1}. ${title}<span>${distance(km * 2)} km edestakaisin · <b>${Math.floor(minutes / 60)} h ${minutes % 60} min</b></span></summary>
    <p><strong>${ends}</strong><br>${distance(km)} km yhteen suuntaan</p>
    <p>${text} Palaa samaa tietä.</p>
    <a href="${tourism}rutas-y-excursiones/#ruta-${i + 1}">Reitti ${i + 1} · ${name} (espanjaksi)</a>
  </details>`;
}

export const guardamar = {
  title: "Guardamar del Segura – rannat, dyynit ja päiväretki | Espanjaopas",
  description: "Millainen lomakohde Guardamar del Segura on? Vertaa viittä rantaa, laske aika dyynikävelylle ja suunnittele päiväretki Torreviejasta bussilla.",
  introduction: "Guardamar del Segura on Costa Blancan rantakaupunki Torreviejan pohjoispuolella. Playa Centren rantakadulla voit poiketa hiekalta suoraan lounaalle. Jos haluat nähdä dyynit ja Segurajoen suun, varaa edestakaiseen kävelyyn noin 1 h 40 min ilman taukoja.",
  links: '<a class="profile-link" href="#rannat">Rannat</a><a href="#dyynit">Kävelyreitit</a><a href="#retkiaika">Kävelylaskuri</a><a href="#torreviejasta">Bussilla Torreviejasta</a>',
  html: `<div class="gd-guide">
    <section id="rannat" aria-labelledby="gd-beach">
      <p class="eyebrow">Pohjoisesta etelään</p>
      <h2 id="gd-beach">Guardamarin rannat</h2>
      <p>Viisi rantaa eri puolilta Guardamaria. Rannan nimestä avautuu sen sijainti Google Mapsissa.</p>
      <ol class="gd-shore">${beaches.map(([name, point, text], i) => `<li>${i === 1 ? '<span class="gd-river">Segura-joki</span>' : ""}
        <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(point)}">${name} <span aria-hidden="true">↗</span></a>
        <p>${text}</p></li>`).join("")}</ol>
      <a href="${tourism}playas-de-guardamar/">Kaikki rannat ja kausipalvelut (espanjaksi)</a>
    </section>
    <section id="dyynit" aria-labelledby="gd-trails">
      <p class="eyebrow">Dyynit ja mäntymetsä</p>
      <h2 id="gd-trails">Valitse kävelyreitti</h2>
      <p>Arviot perustuvat 4 km:n tuntivauhtiin. <a href="#retkiaika">Laske kävelyaika omalla vauhdillasi</a>.</p>
      ${trails.map(trail).join("")}
      <a class="gd-map" href="${routeMap}">Avaa kaupungin reittikartta (PDF) →</a>
      <p class="small-note">Etsi kartalta reitin numero. Pysy merkityillä poluilla, jotta dyynien kasvillisuus säilyy.</p>
    </section>
  </div>
  ${returnWalk("Ehditkö jokisuulle ja takaisin?", "Dyynireitti alkaa matkailuneuvonnasta. Sataman ja Els Tossalsin reitit alkavat rautasillalta. Varaa erikseen aikaa kävelyyn bussiasemalta lähtöpaikalle ja takaisin.",trails.map(([name,,km],i)=>[name,km,"#polku-"+(i+1)]))}
  <section id="torreviejasta" class="gd-trip" aria-labelledby="gd-trip-title">
    <p class="eyebrow">Päiväretki ilman autoa</p>
    <h2 id="gd-trip-title">Torreviejasta Guardamariin bussilla</h2>
    <p>Saavutko suoraan lentokentältä? <a href="https://www.aena.es/es/alicante-elche-miguel-hernandez/como-llegar/autobus.html">Aenan bussiluettelosta</a> löydät Bus Sigüenzan yhteyden Alicanten kentältä Guardamariin. <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#bussilla">Torreviejan L40</a> ajaa Guardamarin ohi pysähtymättä.</p>
    <p>Torreviejasta Bus BAMin bussilla matka kestää noin 20 minuuttia. Esimerkin aamuvuoro kulkee maanantaista lauantaihin, paitsi pyhäpäivinä.</p>
    <ol>
      <li><strong>9.00–9.20 · Menomatka</strong>Katso <a href="/artikkelit/costa-blanca/#kartta-torrevieja-bussiasema">Torreviejan bussiasema kartalta</a>. Jää pois Guardamarin asemalla Calle Moliventilla. Varaa noin 10 minuuttia kävelyyn keskustan matkailuneuvontaan.</li>
      <li><strong>9.30–12.00 · Dyynit</strong>Seuraa <a href="#dyynit">reittiä 1</a> jokisuulle ja takaisin. Jos haluat kävellä vähemmän, kierrä Reina Sofían puiston kautta suoraan Playa Centrelle.</li>
      <li><strong>12.00–17.15 · Rantapäivä</strong>Kävele keskustasta Playa Centrelle, syö rantakadulla ja vietä iltapäivä rannalla. Jos haluat palata jo klo 12.45 lähtevällä bussilla, suuntaa dyynikävelyltä suoraan asemalle.</li>
      <li><strong>17.45–18.05 · Paluu</strong>Lähde Playa Centreltä viimeistään klo 17.15. Varaa asemalle kävelyyn noin 20 minuuttia ja jätä aikaa oikean laiturin löytämiseen.</li>
    </ol>
    <h3 id="guardamarin-linna">Lyhyempi kävely Guardamarin linnalle</h3>
    <p>Jos haluat ehtiä myös rannalle, vaihda pitkä dyynikävely linnamäkeen. <a href="${tourism}rutas-y-excursiones/">Linnan polkuja</a> on yhteensä 1,2 km. Mäellä näet vanhan kaupungin muurit ja niiden takana levittäytyvän rannikon. Vuoden 1829 maanjäristykset tuhosivat suuren osan kukkulalla sijainneesta kaupungista.</p>
    <p><a href="${tourism}patrimonio/el-castillo/">Guardamarin linnaan</a> on vapaa pääsy. Tarkista porttien aukiolo ennen nousua.</p>
    <p><strong>Miksi dyyneillä kasvaa mäntyjä?</strong> Matkailuneuvonnan kanssa samassa talossa toimii <a href="${tourism}patrimonio/casa-museo-ingeniero-mira/">Casa Museo Ingeniero Mira</a>. Sen vanhat valokuvat kertovat, miten liikkuvaa hiekkaa sidottiin istuttamalla metsää.</p>
    <p><a href="${localMap}">Bussiasema, puisto ja ranta kartalla</a> · <a href="/artikkelit/torrevieja-majoitusalueet/">Missä päin Torreviejaa kannattaa yöpyä?</a></p>
    <p class="small-note">Tiedot tarkistettu 15.12.2026. Kävelyajat ovat arvioita. Tarkista lähtöpysäkit ja oman matkasi vuorot <a href="https://www.busbam.com/horarios/almeria-cartagena-alicante/">Bus BAMin aikataulusta</a>. Etsi meno taulukosta Cartagena–Alicante ja paluu taulukosta Alicante–Cartagena. Katso myös <a href="${tourism}como-llegar-a-guardamar/">Guardamarin bussiaseman tiedot</a>.</p>
  </section>
      `,
};
