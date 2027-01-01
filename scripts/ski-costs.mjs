import { hotelWeek, extras } from "../public/assets/ski-quote.mjs";
const euro = n=>n.toLocaleString("fi-FI")+" €";

function quoteFields(letter) {
  const values=hotelWeek.costs;
  const input=(key,label)=>`<label>${label} (€)<input type="text" inputmode="decimal" autocomplete="off" data-fare="${key}" value="${letter==="A"?values[key]:""}" aria-describedby="ski-error"></label>`;
  return `<fieldset ${letter==="B"?'id="ski-alt" hidden':""}><legend>Vaihtoehto ${letter}</legend>
    ${input("stay","Majoitus, 6 yötä")}${input("transfer","Kenttämatkat meno–paluu")}${input("other","Uintimaksut koko viikolta")}
    <div class="ski-tally" aria-live="polite" aria-atomic="true"><span>Majoitus, kyydit ja uinti</span><strong data-subtotal></strong>
    <span>Koko viikko arviolta</span><strong data-total></strong></div>
    <a data-next="ski-budget-${letter}" class="ski-action" href="/budjetti/?kohde=fuengirola&amp;esimerkki=hiihtoloma#lomabudjetti">Vie vaihtoehto ${letter} lomabudjettiin →</a>
  </fieldset>`;
}

export function skiCosts(offers) {
  const {flight,stay,transfer,shop,meal,visit}=hotelWeek.costs;
  return `<section class="guide-block ski-quotes" id="hotelliviikko" aria-labelledby="ski-prices">
    <h2 id="ski-prices">Paljonko viikko Fuengirolassa maksaa perheelle?</h2>
    <p>Kahden aikuisen ja kahden lapsen esimerkkiviikko maksaa <strong>${euro(stay+transfer+extras)}</strong>. Majoitukseen on varattu ${euro(stay)} kuudelta yöltä ja kenttämatkoihin ${euro(transfer)}. Luvut ovat samoja kuin <a href="/artikkelit/espanja-helmikuussa/#lomaviikko">helmikuun viikko-ohjelmassa</a>. Ne eivät ole hotellien tarjouksia.</p>
    <h3>Vertaa hintoja samoille päiville</h3>
    <p id="ski-stay-dates" hidden><span></span> <a href="#viikot">Vaihda viikkoa</a></p>
    <p>Ilmoita haussa lasten iät matkan aikana. Hotellihaku kattaa koko Fuengirolan. Tarkista altaan ehdot suoraan hotellilta. <a data-next="ski-ride" href="/artikkelit/malagan-lentokentalta-fuengirolaan/#kyytihinta">Vertaa C1-junaa ja suoraa kyytiä</a> ja laske mukaan matka asemalta ovelle kumpaankin suuntaan.</p>
    <div class="ski-ads">${offers}</div>
    <p class="small-note">Mainoslinkit avautuvat uuteen välilehteen. Voimme saada varauksesta palkkion. Kyytihaku koskee matkaa Málagan lentoasemalta Fuengirolaan. Tarkista paluukyyti erikseen.</p>
    <div id="ski-quotes" hidden>
      <h3>Kumpi majoitus tulee halvemmaksi?</h3>
      <p>Syötä koko perheen hinnat pakollisine maksuineen. Jos uinti kuuluu hintaan, merkitse 0. Voit verrata esimerkiksi hotellia aseman vieressä ja loma-asuntoa kauempana.</p>
      <p class="small-note">Laskuri lisää hintoihin ${euro(extras)}. Se sisältää lennot (${euro(flight)}), viikon ruoat (${euro((shop+meal)*7)}) ja retket (${euro(visit)}). Voit vaihtaa nämä luvut lomabudjetissa. Uintimaksut siirtyvät muihin kuluihin.</p>
      <button id="ski-compare" type="button" aria-expanded="false" aria-controls="ski-alt">Lisää toinen majoitus</button>
      <div class="ski-pair">${quoteFields("A")}${quoteFields("B")}</div>
      <p id="ski-error" role="status"></p><p id="ski-difference" aria-live="polite" aria-atomic="true"></p>
      <p class="small-note">Hinnat siirtyvät vain tässä välilehdessä. Aiempi matkasuunnitelma säilyy, kunnes tallennat uuden. <a href="/budjetti/?kohde=fuengirola&amp;esimerkki=viikko-2-2#lomabudjetti">Avaa alkuperäinen esimerkki</a>.</p>
      <p>Saitko tarjouksen koko perheen hiihtolomasta? <a href="/budjetti/#pakettimatka">Vertaa paketin hintaa itse varattuun matkaan</a>.</p>
    </div>
    <noscript><p>Kun lisäät muihin kuluihin (${euro(extras)}) majoituksen, molemmat kenttämatkat ja uintimaksut, saat viikon hinnan. Avaa laskuri ottamalla JavaScript käyttöön.</p></noscript>
  </section>`;
}
