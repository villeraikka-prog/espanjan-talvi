export function roundTrip(id){
  const rail=id==="fuengirola";
  const mode=rail?"C1-juna":"L40-bussi";
  const field=(key,label,hint)=>`<label for="rt-${key}">${label}<input type="text" inputmode="decimal" autocomplete="off" id="rt-${key}" placeholder="${hint}"></label>`;
  return {id:"meno-paluu",heading:rail?"Junalla hotelliin, taksilla takaisin?":"Bussilla perille, taksilla kentälle?",html:`<p>${rail?'Renfen tavallisella <a href="https://www.renfe.com/es/en/cercanias/cercanias-malaga/tarifas/billetes">meno-paluulipulla</a> pitää palata samana päivänä. Jos yövyt Fuengirolassa, laske junamatkat erikseen. Esimerkiksi kahdelta aikuiselta kaksi 2,70 euron lippua mennessä ja 45 euron paluukyyti tekevät yhteensä 50,40 euroa.':'Jos ensimmäinen L40 saapuu kentälle liian myöhään, varaa suora kyyti vain paluuksi. Esimerkiksi kahdelta aikuiselta 7 euron bussiliput, 12 euron taksi asemalta hotellille ja 65 euron paluukyyti maksavat yhteensä 91 euroa.'} Hinnat ovat esimerkkejä. Tarkista matkapäiväsi hinnat ennen varausta.</p>
  <div id="rt-box" hidden>
    <div class="rt-top"><div><p class="eyebrow">Meno ja paluu · koko seurue</p><h3 id="rt-area"></h3></div><a href="#${rail?"jaamispaikka":"kuljetuslaskuri"}">Vaihda ${rail?"asema":"alue"}</a></div>
    <div class="rt-grid">
    <div>
      <h3>1. Kentältä majoitukseen</h3>
      <p id="rt-out"></p><a href="#${rail?"kyytihinta":"fare-inputs"}">Muuta matkustajia ja menohintoja ↑</a>
      <p id="rt-gear"></p>
      <h3>2. Majoituksesta kentälle</h3>
      <label class="rt-check" for="rt-same"><input type="checkbox" id="rt-same" checked><span id="rt-copy"></span></label>
      <div id="rt-other" hidden>${field("tickets","Paluuliput yhteensä, €","Koko seurue")}</div>
      ${field("first","Majoituksesta asemalle, €","Kävellen 0")}${rail?"":`
      <details class="rt-local"><summary>Taxi-Connect bussiasemalle</summary>
      <p>Vain kentälle päin. Osta L40-lippu vähintään 48 tuntia etukäteen. Costa Azul suosittelee noutoa viimeistään 45 minuuttia ennen bussin lähtöä.</p>
      <p>Varmista noutoalue ja auton koko. Valitse oman osoitteesi hinta, niin se korvaa matkan hinnan bussiasemalle. Bussiliput tulevat lisäksi.</p>
      <label class="rt-check" for="rt-extra"><input type="checkbox" id="rt-extra"> Viikonloppu, pyhä tai yö klo 22–6 (+10 %)</label>
      <div id="rt-local-prices">${["Keskusta","Reuna-alueet","Orihuela Costa"].map((name,i)=>`<button type="button" data-local="${[10,16,22][i]}" data-label="${name}">${name}</button>`).join("")}</div>
      <a href="https://costazul.net/taxi-autobus-aeropuerto/">Tarkista Costa Azulin hinnat ja noutoehdot ↗</a></details>`}
      ${field("direct","Suoraan lentoasemalle, €","Koko auton hinta")}
      <p>Lisää hintaan laukkujen ja lastenistuinten mahdolliset lisämaksut. Tarkista noutoaika kuljettajalta.</p>
      <a id="rt-search" href="#${rail?"paluuhaku":"ride-to-airport"}">Tarkista paluukyydin hinta</a>
      <details><summary>Vertaa myös vuokra-autoa</summary>
      ${field("car","Vuokra-auto koko loman ajaksi, €","Kaikki kulut")}
      <p>Sisällytä vuokra, vakuutukset, polttoaine, pysäköinti ja mahdollinen maksu palautuksesta aukioloaikojen ulkopuolella. <a href="#muut-kyydit">Tarkista vuokraehdot</a>.</p></details>
    </div>
    <div>
      <h3>3. Sopivatko vuorot lentoihin?</h3>
      <p id="rt-time"></p><p>Tarkista tulolennon jälkeen ensimmäinen valitsemasi vuoro. Paluussa ratkaisee, ehtiikö ${rail?"juna":"bussi"} kentälle ennen tavoiteaikaasi.</p>
      <div class="rt-jump"><a href="#ehdinko">Tulolento ja ${rail?"juna":"bussi"}</a><a href="#paluulento">Paluulento ja kentälle saapuminen</a></div>
      <div class="rt-summary" role="status" aria-atomic="true">
        <h3 id="rt-head">Meno ja paluu</h3>
        <p id="rt-info"></p>
        <div id="rt-list"></div>
      </div>
      <p>Ensimmäinen kulkutapa koskee menoa, toinen paluuta. ${mode} ja matka asemalta tai asemalle lasketaan yhteen. Viiva tarkoittaa puuttuvaa hintaa. Suoran kyydin saatavuutta ei tarkisteta automaattisesti.</p>
      <div id="rt-send" hidden><label for="rt-pick">Valitse matka<select id="rt-pick"></select></label>
      <label for="rt-kids">Matkustajista lapsia<select id="rt-kids"></select></label>
      <section id="rt-plan" aria-labelledby="rt-title">
        <h3 id="rt-title" aria-live="polite" aria-atomic="true">Valittu matka</h3>
        <p id="rt-difference"></p>
        <div id="rt-legs"></div>
        <p id="rt-warning"></p>
      </section>
      <a id="rt-budget" href="/budjetti/?kohde=${id}&amp;esimerkki=kenttamatkat#lomabudjetti">Vie valittu summa lomabudjettiin →</a></div>
    </div></div>
  </div>
  <p><a href="/espanja-ilman-autoa/?reitti=${id}#kuljetusvertailu">Vertaa myös muiden lomakohteiden kenttämatkoja</a> · <a href="/kohteet/${id}/#majoitusalueet">Katso majoitusalueet kartalla</a></p>`};
}
