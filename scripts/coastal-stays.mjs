import { ben_kyyti } from "./travelpayouts-links.mjs";
const stops = [
  ["Carvajal", "Playa de Carvajal", 4],
  ["Torreblanca", "Torreblancan ranta", 3],
  ["Los Boliches", "Playa de Los Boliches", 2],
  ["Fuengirola", "Keskustan ranta", 1],
];

export const railMap = `<figure class="sol-plan" id="rantakartta">
  <figcaption><strong>C1-junan asemat ja Fuengirolan rannat kartalla</strong>Valitse asema, niin näet alueen majoitusvinkit. Kaaviokartta näyttää järjestyksen Málagan suunnasta, ei kävelymatkoja.</figcaption>
  <nav aria-label="Fuengirolan asemat ja ranta-alueet">
    <svg viewBox="0 0 360 360" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#f3e7cb" stroke="#fffaf0" stroke-width="8" d="M0 -10H322Q290 55 255 97T217 160Q195 225 156 275L165 284 154 296 140 290 80 370H0"/>
      <path fill="none" stroke="#fffbef" stroke-width="5" d="M30 0L175 240M0 200L265 0M0 305L245 90M0 245L180 360"/>
      <path stroke="#155552" stroke-width="5" d="M244 -20L131 332"/>
      <path stroke="#528e91" stroke-width="2" fill="none" d="M300 190q7 6 14 0t14 0m-28 9q7 6 14 0t14 0M228 332q7 6 14 0t14 0"/>
    </svg>
    ${stops.map(([station, beach, num], i) => `<a href="#majoitus-${num}" style="--stop:${62-8*i}%"><span>${station}</span><b aria-hidden="true"></b><small>${beach}</small></a>`).join("")}
  </nav>
  <p>● C1-asema vasemmalla · Ranta oikealla</p>
</figure>`;

export const fuengirolaTips = `<div class="coast-pair">
  <article><h3>Mihin majoittua hiihtolomalla?</h3>
  <p>Los Bolichesissa pääset junalta nopeasti rannalle. Jos aiot käydä Bioparcissa ja Miramarissa, valitse keskusta tai Sohailin linnan puoli. Torreblancassa tarkista mäet aseman ja hotellin välillä.</p>
  <p>Helmikuun merivesi on noin 15-asteista. <a data-next="ski-pools" href="/artikkelit/hiihtoloma-espanjassa/#allas">Vertaa hotellien lämmitettyjä altaita ja viikon hintaa</a>.</p>
  <p>Jos jäät koko talveksi, käy asunnolla iltapäivällä katsomassa, yltääkö aurinko olohuoneeseen. <a href="/artikkelit/fuengirola-vai-torrevieja/">Fuengirola vai Torrevieja talveksi?</a></p></article>
  <article><h3>Suomenkielistä seuraa Los Bolichesissa</h3>
  <p>Los Bolichesin suomalaisella seurakuntakodilla voi lainata kirjoja ja käydä kahvilla. Osoite on Avenida de las Salinas 3. Katso ennen lähtöä <a href="https://www.aurinkorannikonseurakunta.fi/kirkko-ja-tilat/kohtaamispaikat/seurakuntakoti">kahvilan ja kirjaston aukioloajat</a>.</p></article>
</div>`;

export const benidormGuide = `<section class="destination-profile-section" aria-labelledby="benidorm-reitti">
  <div class="section-heading"><p class="eyebrow">Benidormin nähtävyydet</p><h2 id="benidorm-reitti">Kävely Ponienten rannalta vanhankaupungin kautta Levantelle</h2></div>
  <ol class="coast-route">
    <li><strong>Ponienten itäpää ja satama</strong><p>Aloita Parque de Elchen palmujen alta ja kävele kohti satamaa. Sen takana, vanhankaupungin kallion juurella, on pieni Mal Pasin hiekkaranta. Tämä on hyvä uimapaikka, jos yövyt vanhassakaupungissa.</p></li>
    <li><strong>Vanhakaupunki ja Balcón del Mediterráneo</strong><p>Nouse kujia pitkin sinikupolisen San Jaimen kirkon luo. Plaza del Castillolta näet, miten erilaisilta rannat näyttävät niemen eri puolilla. Alemmalle näköalatasanteelle johtavat portaat voi jättää väliin.</p></li>
    <li><strong>Levanten rantakatu</strong><p>Laskeudu Levanten länsipäähän ja jatka rantaa itään. Jos haluat nähdä Benidormin tornitalot rannikon suunnasta, säästä voimia vielä Rincón de Loixin takana alkavaan nousuun.</p></li>
  </ol>
  <h3>Milloin kannattaa lähteä pidemmälle kävelylle?</h3>
  <p><strong>Keväällä ja syksyllä</strong> lähde Levanten itäpäästä Calle Alcalde Manuel Catalán Chanaa pitkin kohti Punta del Cavallia. Valitse risteyksessä rantaa seuraava reitti. La Cruzille vievä tie nousee ylemmäs. Katso <a href="https://contenidos.benidorm.org/sites/default/files/descargas/2025-01/rutas_por_serra_gelada.pdf">kaupungin reittikartta (PDF)</a>.</p>
  <p><strong>Kesällä</strong> kiertäisin vanhankaupungin aamulla ja jättäisin iltapäivän rannalle. <strong>Talvella</strong> kävelisin auringossa Ponienten rantakatua ja palaisin lounaalle sataman lähelle. Jos uinti ratkaisee ajankohdan, <a href="#kuukausivertailu">vertaa meriveden lämpöä eri kuukausina</a>.</p>
  <p class="small-note"><a href="https://www.turismoalicante.es/es/experiencias-en-alicante/benidorm-playas-y-rascacielos">Alicanten matkailutoimiston opas Benidormin rannoille</a></p>
</section>
<section class="destination-profile-section" aria-labelledby="alicantesta">
  <div class="section-heading"><h2 id="alicantesta">Miten Alicantesta pääsee Benidormiin?</h2></div>
  <div class="coast-pair">
    <article><h3>Lentoasemalta suoraan bussilla</h3><p>Hae Alsan vuoroa lähtöpaikasta Alicante Aeropuerto. Jos yövyt Levantella, vertaa pysäkkiä Avenida de Europa 8 ja <a href="/artikkelit/costa-blanca/#kartta-benidorm-bussiasema">Benidormin linja-autoasemaa</a>. Ne ovat eri paikkoja. Katso lipusta myös paluukyydin lähtöpysäkki.</p><a href="https://www.alsa.es/ruta/benidorm-aeropuerto-alicante-elche">Alsan lentoasemayhteys</a></article>
    <article><h3>Alicanten keskustasta ratikalla</h3><p>Ota Lucerosilta TRAMin linja 1. Jos aiot kävellä vanhaankaupunkiin, katso reitti <a href="/artikkelit/costa-blanca/#kartta-benidorm-tram">Benidormin asemalta</a>. Benidorm Intermodal on eri pysäkki linja-autoaseman luona. Kumpikaan ei ole rantakadulla.</p><a href="https://www.tramalacant.es/ca/consulta-horaris-i-planificador/">TRAMin reittihaku</a> · <a href="/kohteet/alicante/">Alicanten kohdeopas</a></article>
  </div>
  ${ben_kyyti}
</section>`;
