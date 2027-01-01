export function locationCost(fue){
  const areas=fue?["Los Boliches","Keskusta","Torreblanca","Carvajal"]:["Playa del Cura","La Mata","Keskusta","Los Locos","Los Náufragos"];
  const tips=fue?`<h3>Los Boliches vai Fuengirolan keskusta?</h3>
    <p>Jos käyt usein satamassa tai Bioparcissa, aloita haku pääteaseman läheltä. Los Bolichesissa voit yhdistää rannan ja junaretket lyhyellä kävelyllä. Talveksi asuntoa etsivän kannattaa kokeilla reittiä myös ruokakassien kanssa ja kysyä, sisältyykö lämmitys vuokraan.</p>
    <h3>Torreblanca vai Carvajal?</h3>
    <p>Junalla pääset molemmilta asemilta suoraan lentoasemalle. Torreblancassa katso ensin radan ja rannan väliin jääviä kortteleita. Carvajalissa tarkista nousu rannalta asemalle. Jos palaisit illalla mieluummin taksilla, laske mukaan vain ne kyydit, joita todella käyttäisit.</p>
    <p><a href="https://www.renfe.com/content/dam/renfe-viajeros/cercanias/mapas/pdf/mapa_malaga_abril_2025.pdf">Renfen C1-linjan asemat (PDF)</a> · <a href="/budjetti/#talven-hinta">Laske koko talven kulut</a></p>`:
    `<h3>Playa del Cura vai Los Locos lasten kanssa?</h3>
    <p>Jos palaatte kesken rantapäivän päiväunille, tarkistakaa, pääseekö rannalta ovelle rattailla. Playa del Cura sopii perheelle, joka käy myös keskustassa syömässä. Los Locos voi olla parempi valinta, jos asunto on lähellä rantaa ja illat kuluvat omalla terassilla.</p>
    <h3>La Mata vai keskusta talveksi ilman autoa?</h3>
    <p>Jos käyt keskustassa monta kertaa viikossa, laske bussimatkat koko kuukaudelta. La Matassa voit säästää matkoissa, jos kauppa ja päivittäinen kävelyreitti ovat jo naapurissa. Aikaiselle lentoasemabussille lähtöä helpottaa asunto <a href="#asemalta">linja-autoaseman lähellä</a>.</p>
    <p><a href="https://torrevieja.avanzagrupo.com/">Tarkista Avanzan vuorot ja hinnat</a> · <a href="/kohteet/torrevieja/#majoituskartta">Katso ranta-alueet kartalla</a></p>`;
  return `<section class="lc" id="sijaintikulut" aria-labelledby="lc-title">
    <h2 id="lc-title">Paljonko sijainnista kannattaa maksaa ${fue?"Fuengirolassa":"Torreviejassa"}?</h2>
    ${tips}
    <p><strong>Esimerkki kahdelle.</strong> Jos säästätte viikossa majoituksesta 70 € mutta käytätte neljään edestakaiseen matkaan yhteensä 32 € ja taksiin 20 €, säästöä jää 18 €. Luvut ovat esimerkkejä.</p>
    <form hidden>
      <h3>Vertaa kahta majoitusta</h3>
      <p>Laske hinnat koko seurueelle samalta ajalta. Lisää siivous ja muut pakolliset maksut majoitukseen. Jätä yhteiset kulut pois.</p>
      <label>Öitä<input inputmode="numeric" name="nights" value="7"></label>
      <div class="lc-grid">${["A","B"].map((id,i)=>`<fieldset>
        <legend>Majoitus ${id}</legend>
        <label>Alue<select name="area${id}">${areas.map((a,j)=>`<option${i===j?" selected":""}>${a}</option>`).join("")}</select></label>
        <label>Majoitus koko ajalta (€)<input name="price${id}" placeholder="Hinta lisineen" inputmode="decimal"></label>
        <label>Edestakaisia matkoja<input name="count${id}" inputmode="numeric" value="0"></label>
        <label>Meno–paluu yhteensä (€)<input name="fare${id}" inputmode="decimal" value="0"></label>
        <label>Muut kyydit yhteensä (€)<input name="extra${id}" inputmode="decimal" value="0"></label>
      </fieldset>`).join("")}</div>
      <p>Syötä yhden meno–paluun hinta kaikille matkustajille yhteensä. Lisää muihin kyyteihin esimerkiksi taksi ${fue?"asemalta asunnolle":"bussiasemalta La Mataan"}. Laske sama matka vain kerran.</p>
      <div class="lc-result" role="status" aria-atomic="true"></div>
      <button type="button">Palauta alkuarvot</button>
${fue?'      <div class="lc-hotels"></div><p><a href="#aluehaut">Vertaa myös loma-asuntoja ja hotelleja koko kaupungissa</a></p>':""}
    </form>
    <p><a href="/artikkelit/fuengirola-vai-torrevieja/#kulut">Vertaa Fuengirolan ja Torreviejan matkoja lentoineen</a></p>
  </section>`;
}
