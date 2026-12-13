// Route order follows Renfe's published network map. IDs address the existing map panels.
const stations = [
  ["Málaga-Centro Alameda", "malaga-centro-alameda", "Keskusta ja vanhakaupunki"],
  ["Málaga María Zambrano", "malaga-maria-zambrano", "Kaukojunat ja linja-autoasema"],
  ["Victoria Kent"], ["Guadalhorce"],
  ["Aeropuerto", "yleiskuva-lentoasema", "Málagan lentoasema"],
  ["Plaza Mayor"],
  ["Los Álamos", "torremolinos-los-alamos-asema"],
  ["La Colina", "torremolinos-la-colina"],
  ["Torremolinos", "torremolinos-asema", "Keskusta ja yhteys alas rantaan"],
  ["Montemar Alto", "torremolinos-montemar-alto"],
  ["El Pinillo", "torremolinos-el-pinillo"],
  ["Benalmádena-Arroyo de la Miel", "benalmadena-arroyo-de-la-miel", "Rannalle on vielä matkaa"],
  ["Torremuelle", "benalmadena-torremuelle"],
  ["Carvajal"], ["Torreblanca"],
  ["Los Boliches", "fuengirola-los-boliches-asema", "Fuengirolan itäpuolen rantakorttelit"],
  ["Fuengirola", "fuengirola-asema", "Keskusta ja jatkobussit"],
];

export const trainGuide = {
  id: "c1", heading: "Málaga–Fuengirola-junan pysäkit järjestyksessä",
  html: `<p>Valitse lentoasemalla <strong>Fuengirola</strong>, jos matkustat Torremolinosiin tai Benalmádenaan. Málagan keskustaan lähdet vastakkaiseen suuntaan kohti <strong>Málaga-Centro Alamedaa</strong>. Aenan mukaan junamatka kentältä Fuengirolaan kestää noin 34 minuuttia ja Málagan keskustaan 12 minuuttia.</p>
    <div class="rail-guide">
      <div><h3>C1 · 17 asemaa</h3><p>Fuengirolasta lähtiessäsi lue lista alhaalta ylös. Alleviivattu asema avautuu <a href="#kartta">kartalla</a>.</p>
      <ol class="c1-stops">${stations.map(([name, id, note]) =>
        `<li${name === "Aeropuerto" ? ' class="c1-airport"' : ""}>${id ? `<a href="#kartta-${id}">${name}</a>` : name}${note ? `<small>${note}</small>` : ""}</li>`).join("")}</ol></div>
      <div><h3>Millä asemalla jään pois?</h3>
      <p><strong>Málaga.</strong> Jää María Zambranolla, jos jatkat kaukojunalla. Jos yövyt <a href="/kohteet/malaga/">vanhankaupungin lähellä</a>, jatka pääteasemalle Centro Alamedaan.</p>
      <p><strong>Torremolinos ja Benalmádena.</strong> Rantakadulta voi olla jyrkkä nousu asemalle. Mittaa kävely hotellin ovelta ja vertaa myös bussireittiä, jos kuljet matkalaukkujen kanssa.</p>
      <p><strong>Fuengirola.</strong> Jos yövyt Los Bolichesissa, jää pois jo ennen pääteasemaa. Läntisiin rantakortteleihin ja linja-autoasemalle sopii usein paremmin <a href="/kohteet/fuengirola/">Fuengirolan keskusta</a>.</p>
      <h3>Paluumatka kentälle</h3>
      <p>Fuengirolasta valitse Málaga-Centro Alameda. Málagasta valitse Fuengirola. Jää kummastakin suunnasta pysäkillä Aeropuerto. Tarkista erityisesti aikaisen lennon ensimmäinen juna ja mahdolliset poikkeukset.</p>
      <p><a class="choice-link" href="https://www.renfe.com/es/es/cercanias/cercanias-malaga/horarios">Renfen aikatauluhaku →</a></p>
      <p class="small-note">Asemat ja matka-ajat tarkistettu 13.12.2026. <a href="https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas">Renfen linjakartta</a> · <a href="https://www.aena.es/es/malaga-costa-del-sol/como-llegar/tren.html">Aenan junaohje</a>.</p></div>
    </div>`,
};
