const days = [
  ["Postiguet ja vanhakaupunki", "Jätä laukut majoitukseen. Kävele Explanadaa satamaan ja jatka Postiguetin rannalle. Jos saavut vasta illalla, säästä uinti lähtöaamuksi ja suuntaa suoraan vanhaankaupunkiin syömään."],
  ["Santa Bárbara ja Santa Cruz", 'Nouse aamulla <a href="#santa-barbara">Santa Bárbaran linnaan</a>. Kävele Santa Cruzin kujia pitkin alas vanhaankaupunkiin lounaalle. Jos haluat välttää portaat, palaa hissillä rantakadulle. Sateella valitse <a href="#retki-3">museokierros</a>.'],
  ["Rantapäivä San Juanissa", 'Ota Lucerosilta L4 tai sataman Porta del Marista L5. Valitse pysäkki <a href="#majoitus-3">rantakartan</a> avulla. Jos asut jo San Juanissa, jätä päivä vapaaksi uinnille ja pitkälle lounaalle Avenida de Nizalla.'],
  ["Villajoyosan värikkäät rantatalot", 'Nouse Lucerosilla L1-ratikkaan ja jää pois La Vila Joiosassa. Kävele vanhankaupungin läpi rantaan. Varaa paluumatkalle aikaa ylämäkeen. <a href="/artikkelit/villajoyosa/">Katso kävelyreitti Villajoyosassa</a>.'],
  ["Kauppahalli ja eväsretki", 'Hae Mercado Centralista eväät ja vietä iltapäivä Postiguetilla. Jos halli on kiinni, vaihda päivien järjestystä tai poikkea lähikauppaan. <a href="/budjetti/#lomakori">Paljonko viikko maksaa?</a>'],
  ["Altean valkoiset kujat", 'Matkusta L1:llä Benidormiin ja vaihda siellä L9:ään kohti Déniaa. Jää pois Alteassa. Kiipeä ensin <a href="/artikkelit/altea/">vanhaankaupunkiin</a> ja palaa rantaan kahville. Tarkista molemmat paluuyhteydet ennen lähtöä.'],
  ["Lähtöaamu lähellä hotellia", 'Sovi laukkujen säilytyksestä ennen huoneen luovutusta. Jos aikaa on vähän, jää oman alueen kahvilaan. Tarkista <a href="/artikkelit/alicanten-lentokentalta-keskustaan/">C6-bussin paluupysäkki</a> ja varaa San Juanista aikaa myös vaihtoon.']
];
export const itinerary = `<div class="alc-week">
  <div class="alc-choice"><p>Kolmessa päivässä ehdit linnaan ja rannalle. Viidessä päivässä ehdit myös Villajoyosaan. Viikon lomalla voit käydä lisäksi Alteassa. Tulo- ja lähtöpäivä ovat mukana.</p>
  <div id="alc-length" hidden role="group" aria-label="Matkan kesto päivinä">${[3,5,7].map(n=>`<button type="button" aria-pressed="${n===7}" data-length="${n}">${n} päivää</button>`).join("")}</div>
  <p id="alc-base" role="status">Viikoksi valitsisin Lucerosin, jos haluat tehdä molemmat retket. San Juan sopii paremmin, jos vaihdat toisen retken rantapäivään.</p>
  </div><ol>${days.map(([title,text])=>`<li><strong>${title}</strong>${text}</li>`).join("")}</ol>
  <div class="alc-book"><div class="alc-forward"><a href="#aluehinta" id="alc-duration">Vertaa majoituksen ja matkojen hintaa</a> <a href="#aluehaut">Katso majoitusvaihtoehdot</a></div>
  <p><a href="#alicante-retket">Mihin muualle Alicantesta pääsee ilman autoa?</a> · <a href="https://www.tramalacant.es/ca/consulta-horaris-i-planificador/">Tarkista TRAMin meno- ja paluuvuorot</a></p>
  <p class="small-note">Reitit tarkistettu 1.1.2027 · <a href="https://www.tramalacant.es/wp-content/uploadsTram/2026/05/Plano-zonal-tarifario-TRAM-dAlacant.pdf">TRAMin linjakartta (PDF)</a>. Tarkista matkapäivän poikkeukset ennen lähtöä.</p>
</div></div>`;
