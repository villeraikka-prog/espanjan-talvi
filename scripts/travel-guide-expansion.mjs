import { locationCost } from "./location-cost.mjs";
import { beach } from "./may.mjs";
import { alc_laukut } from "./travelpayouts-links.mjs";
import { economyBookingsLink } from "./economybookings-link.mjs";
import { renderInterhomeLink } from "./interhome-links.mjs";

export function guideComparisonHref(month, destinationIds) {
  return `/?kuukausi=${month}&amp;kohteet=${destinationIds.join(",")}#comparison-results`;
}

const coastalComparisonIds = ["alicante", "torrevieja", "malaga", "valencia"];

export const costaBlancaArticles = [
  {
    slug: "costa-blanca",
    title: "Costa Blancan matkaopas",
    pageTitle: "Costa Blancan lomakohteet kartalla – vertaa 8 kohdetta",
    description: "Alicante, Torrevieja vai Benidorm? Vertaa Costa Blancan rantoja, meriveden lämpöä, majoitusta ja lentokenttämatkoja. Laske loman hinta omilla tarjouksilla.",
    topic: "Costa Blanca",
    jumps: [["kohdevertailu","Vertaa lomakohteita"],["kartta","Costa Blanca kartalla"],["lentoasemalta","Lentokentältä perille"]],
    lede: "Yhdistä Alicantessa kaupunkiloma, ranta ja ratikkaretket. Valitse Torrevieja, jos haluat viettää päivät rannalla ja kävellä rantareiteillä.",
    quickGuide: {
      id: "mika-kohde",
      heading: "Valitse tukikohta loman mukaan",
      html: `<ul>
          <li><a href="/artikkelit/alicante-ilman-autoa/">Alicante ilman autoa.</a> Keskustasta voit kävellä Postiguetin rannalle ja suunnata Lucerosilta päiväretkelle. <a href="/kohteet/alicante/#tekemista">Katso 3, 5 ja 7 päivän ohjelmat.</a></li>
          <li><a href="/artikkelit/torrevieja-majoitusalueet/">Torreviejan majoitusalueet.</a> Valitse keskustan palvelut, Los Locosin rantakorttelit tai La Matan pitkä ranta.</li>
          <li><a href="/kohteet/guardamar-del-segura/">Guardamar del Segura.</a> Valitse <a href="/kohteet/guardamar-del-segura/#dyynit">kävelyreitti dyyneille, satamaan tai luonnonrannalle</a>. <a href="#kartta-guardamar-del-segura">Guardamarin kartta</a></li>
          <li><a href="/kohteet/benidorm/">Benidorm.</a> <a href="/kohteet/benidorm/#majoitusalueet">Vertaa Levanten ja Ponienten rantoja</a> ja valitse, kummalla puolella vanhaakaupunkia haluat yöpyä. <a href="#kartta-benidorm">Benidormin kartta</a></li>
        </ul>
        <p><a class="profile-link" href="#kartta">Avaa autottoman matkailijan kartta</a></p>
        <p>Kun vertaat kahden paikkakunnan majoituksia, valitse samat päivät ja tarkista kartalta kävelymatka rannalle ja lähimmälle pysäkille.</p>`,
    },
    sections: [
      {
        id: "lentoasemalta",
        heading: "Lentoasemalta pohjoiseen tai etelään",
        html: `<p>Alicante–Elchen lentoasemalta C6 vie Alicanten keskustaan. Jos olet menossa ratikan radan varrelle, pääset C6:lla Lucerosin vaihtopaikalle. Torreviejaan on oma suora bussi lentoasemalta. Tarkista oma linja ennen kuin nouset kyytiin. <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html">Aenan lentokenttäbussit</a> · <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/">Bussi ja taksi Torreviejaan</a> · <a href="#kartta-yleiskuva">Katso lentoasema ja vaihtopaikat kartalta</a></p>
        <p>Jos loma on lyhyt ja lento saapuu myöhään, tarkista ensin kentältä majapaikkaan pääsy sillä kellonajalla. Kun vaihto osuu keskelle kaupunkia ja laukkuja on paljon, majoituksen sijainti lähellä saapumispysäkkiä voi ratkaista valinnan.</p>
        <p>Jos aiot käydä useammalla paikkakunnalla, voit vertailla vuokra-autoja Alicante–Elchen lentoasemalta (ALC). Tarkista myös, paljonko pysäköinti maksaa majoituksen lähellä. ${economyBookingsLink("eo_car_blanca")}.</p>`,
      },
      {
        id: "paivaretket",
        heading: "Päiväretket autottomasta tukikohdasta",
        html: `<p><strong>Alicantesta</strong> kokeile ensin Playa de San Juania tai El Campelloa. Suunnittele lähtö Lucerosilta ja varmista, mikä vuoro pysähtyy lähimpänä kohdettasi. Benidorm on pidempi retki. Tarkista paluuyhteys ennen kuin varaat illallisen tai ostat tapahtumalipun. <a href="https://www.tramalacant.es/ca/consulta-horaris-i-planificador/">TRAMin reittihaku</a></p>
        <p><strong>Torreviejasta</strong> La Mata on helppo ensimmäinen kokeilu, kun tarkistat lähimmän pysäkin ja paluusuunnan. Katso myös <a href="/kohteet/guardamar-del-segura/#torreviejasta">päiväretki Torreviejasta Guardamariin</a>. <a href="https://hola-torrevieja.avanzagrupo.com/hc/es-es/articles/53579736916628-Zonas-urbanizaciones-y-puntos-de-inter%C3%A9s">Avanzan paikallisliikenneopas</a> · <a href="https://guardamarturismo.com/en/the-guardamar-del-segura-dunes-and-gola-trail/">Guardamarin dyynireitti</a></p>`,
      },
      {
        id: "muut-kohteet",
        heading: "Kun etsit toisenlaista rantaa tai tukikohtaa",
        html: `<p><a href="/kohteet/orihuela-costa/">Orihuela Costalla</a> tarkista ensin, kuljetko samalta osoitteelta helposti rannalle ja iltaostoksille. Rannikon asuinalueilla nämä voivat olla eri suunnissa. Pidempää oleskelua varten vertaile asuntoa ja arjen reittejä yhdessä.</p>
        <p>Pohjoisempana <a href="/kohteet/calp/">Calp</a> sopii rannan ja Peñón de Ifachin maisemista kiinnostuneelle. <a href="/kohteet/javea-xabia/">Jáveassa</a> kannattaa katsoa <a href="/kohteet/javea-xabia/#javea-kartta">majoitusalueiden kartasta</a>, kuinka kaukana ranta on bussiasemalta. <a href="/kohteet/denia/">Déniassa</a> voit yhdistää sataman ja keskustan. <a href="/artikkelit/javea-vai-denia/#rantamatka">Vertaa Jávean ja Dénian kävelymatkoja hiekkarannalle</a>.</p>
        <p>Jos suuntaat Jáveaan, <a href="/kohteet/javea-xabia/#lentokentalta">vertaa jatkoyhteyksiä Alicanten ja Valencian lentoasemilta</a> ja katso <a href="/kohteet/javea-xabia/#kenttapysakit">yhteiskuljetuksen pysäkit</a>.</p>
        <p>Katso pysäkit ja majoitusalueet kartalta. <a href="#kartta-denia">Dénia</a> · <a href="#kartta-javea-xabia">Jávea</a> · <a href="#kartta-calp">Calp</a> · <a href="#kartta-orihuela-costa">Orihuela Costa</a></p>
        <p>Kun olet rajannut tukikohdan, etsi loma-asuntoja omille päivillesi ja vertaa sijainteja yllä olevaan karttaan. ${renderInterhomeLink("costa-blanca", "costa-blanca-opas")}.</p>`,
      },
      {
        id: "matka-aika",
        heading: "Kevään kaupunkiloma vai syksyn rantaloma?",
        html: `<p><a href="/artikkelit/espanja-toukokuussa/">Toukokuussa</a> meri voi olla vielä viileä. Valitse paikka, jossa pääset kävellen myös muualle kuin rannalle. <a href="/artikkelit/espanja-syyskuussa/">Syyskuussa</a> kannattaa verrata myös sademääriä ja miettiä, mitä teet sadepäivänä. Jos valintasi on jo Alicante tai Torrevieja, <a href="/alicante-vai-torrevieja/">kaupunkien vertailu</a> auttaa arvioimaan majoitusalueiden ja yhteyksien eroa.</p>`,
      },
    ],
  },
  {
    slug: "alicante-ilman-autoa",
    destinationId: "alicante",
    title: "Alicante ilman autoa",
    pageTitle: "Alicante ilman autoa – majoitusalueet, TRAM ja päiväretki",
    description: "Suunnittele Alicanten loma ilman vuokra-autoa. Valitse keskusta tai Playa de San Juan, löydä lentokenttäbussi ja kokeile kahden päivän ohjelmaa.",
    topic: "Costa Blanca",
    lede: "Majoitu Lucerosin tai vanhankaupungin lähelle, jos aiot kulkea keskustassa ja tehdä päiväretkiä. Playa de San Juan sopii, jos haluat rannalle kävellen.",
    quickGuide: {
      id: "majoitus",
      heading: "Kolme toimivaa majoitusaluetta",
      html: `<ul>
          <li><strong>Luceros ja Mercado.</strong> Valitse, jos haluat kävellä keskustan palveluihin ja lähteä ratikalla retkelle. Merkitse karttaan C6:n lähin pysäkki ja Lucerosin ratikka-asema. Tarkista kumpaankin kävelyreitti omalta osoitteeltasi. <a href="https://alicanteturismo.com/en/maps-brochures-and-apps/">Alicanten matkailukartat</a></li>
          <li><strong>Vanhakaupunki ja Postiguet.</strong> Valitse, jos haluat rannalle, satamaan ja illalliselle jalan. Santa Cruzin rinteessä tarkista portaat ja mäet, etenkin jos kuljet laukkujen tai lastenvaunujen kanssa. <a href="https://alicanteturismo.com/en/alicante-in-3-days/">Vanhakaupunki ja linnan ympäristö</a></li>
          <li><strong>Playa de San Juan.</strong> Valitse, jos pitkä ranta on päivän pääasia. Avaa kartalle sekä haluamasi rantakohta että lähin ratikkapysäkki ja tarkista, mistä palaat keskustassa vietetyn illan jälkeen. <a href="https://alicanteturismo.com/en/playas/san-juan-beach/">San Juanin ranta ja kulkuyhteydet</a></li>
        </ul>
        <p><a href="/artikkelit/costa-blanca/#kartta-alicante">Avaa Alicanten kartta</a> · <a href="${guideComparisonHref(5, ["alicante", "torrevieja", "valencia"])}">Vertaa Alicantea, Torreviejaa ja Valenciaa toukokuussa</a></p>
        <p>Jos etsit asuntoa Alicantesta, tarkista kartalta kävelymatka C6-bussin pysäkille tai TRAM-asemalle ennen varaamista. ${renderInterhomeLink("alicante", "alicante-majoitus-ilman-autoa")}.</p>`,
    },
    sections: [
      {
        id: "kenttakyyti",
        heading: "Lentoasemalta keskustaan ja rannalle",
        html: `<p><strong>Keskustaan.</strong> Ota lentoasemalta C6. Etsi majapaikkaa lähin pysäkki Aenan ilmoittamalta reitiltä. Plaza de los Luceros ja Alfonso X El Sabio palvelevat matkailijoita, jotka vaihtavat TRAMiin. Tarkista aikataulu myös kentälle paluuta varten. <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html">C6 Aenan sivulla</a></p>
        <p><strong>Playa de San Juaniin.</strong> Katso ensin koko reitti lentoasemalta lähtien. Voit vaihtaa keskustassa C6:sta TRAMiin. Vertaa matkaa taksiin, jos lento saapuu myöhään tai majapaikka on kaukana viimeisestä pysäkistä. Tarkista rannalla, onko paluureitin pysäkki sama kuin menomatkan lähin pysäkki. <a href="https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/train-tram.html">Aenan vaihto-ohje</a> · <a href="https://www.tramalacant.es/ca/consulta-mapes/">TRAMin linjakartat</a></p><h3>Minne laukut ennen sisäänkirjautumista?</h3>${alc_laukut}`,
      },
      {
        id: "kaksi-paivaa",
        heading: "Kaksi päivää kävellen ja ratikalla",
        html: `<ol class="numbered-list">
          <li><strong>Keskusta ja ranta.</strong> Aloita Mercado Centralilta ja jatka Explanadan kautta satamaan ja Postiguetille. Jos haluat Santa Bárbaran linnaan samana päivänä, tarkista erikseen ylös kulkeva hissi tai valitse kävelyreitti, jonka nousu sopii seurueelle. <a href="https://alicanteturismo.com/en/santa-barbara-castle/">Linna ja rantareitti</a> · <a href="/kohteet/alicante/#alicante-paivassa">Alicanten kävelyreitit 2, 4 tai 7 tunniksi</a> · <a href="/kohteet/alicante/#majoitusalueet">Vertaa keskustaa ja rantoja kartalla</a></li>
          <li><strong>San Juan tai El Campello.</strong> Valitse yksi kohde niin, että rannalle jää aikaa ilman ylimääräistä vaihtoa. Selvitä paluuvuoro ennen rantapäivää ja päätä sen mukaan, syötkö rannan tuntumassa vai keskustassa. <a href="https://www.tramalacant.es/ca/consulta-horaris-i-planificador/">TRAMin reittihaku</a></li>
        </ol>
        <p>Varaa kolmas päivä retkelle Benidormiin. Jos yövyt San Juanissa ja käyt keskustassa vain kerran, ehdit samalla tutustua kauppahalliin, Explanadaan ja vanhaankaupunkiin. <a href="/kohteet/benidorm/">Benidormin kohdeprofiili</a></p>`,
      },
      {
        id: "ennen-varausta",
        heading: "Tarkista majapaikalta kaksi oikeaa matkaa",
        html: `<p>Katso kartalta kaksi kävelyreittiä. Miten pääset lentokenttäbussin pysäkiltä majapaikkaan? Entä sieltä rannalle tai asemalle? Tarkista tienylitykset, portaat ja paluuvuoro valitsemallesi päivälle. Keskustassa lyhyestäkin linnareitistä voi tulla työläs helteellä tai rattaiden kanssa.</p>
        <p><a href="/kohteet/alicante/#tekemista">Alicante 3, 5 tai 7 päivässä</a> · <a href="/artikkelit/costa-blanca/">Costa Blancan muut tukikohdat</a> · <a href="/artikkelit/torrevieja-majoitusalueet/">Torreviejan majoitusalueet ilman autoa</a></p>`,
      },
    ],
  },
  {
    slug: "torrevieja-majoitusalueet",
    destinationId: "torrevieja",
    title: "Missä Torreviejassa kannattaa majoittua?",
    pageTitle: "Missä majoittua Torreviejassa? Viisi aluetta ilman autoa",
    description: "Playa del Cura vai Los Locos, La Mata vai keskusta? Vertaa viittä aluetta ja laske, paljonko majoitus ja kyydit maksavat Torreviejassa ilman autoa.",
    topic: "Costa Blanca",
    lede: "Ensimmäiselle autottomalle lomalle sopivat keskusta ja Playa del Cura. Los Locos ja La Mata sopivat rantapäiviin. La Matasta kannattaa suunnitella matkat keskustaan etukäteen.",
    quickGuide: {
      id: "alueet",
      heading: "Viisi aluetta satamasta La Mataan",
      html: `<div class="table-wrap"><table class="travel-month-table">
        <caption>Torreviejan majoitusalueet kävellen ja bussilla</caption>
        <thead><tr><th scope="col">Alue</th><th scope="col">Sopii, jos…</th><th scope="col">Tarkista</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="/artikkelit/costa-blanca/#kartta-torrevieja-keskusta">Keskusta ja satama</a></th><td>Käyt keskustassa syömässä ja lähdet bussilla retkille.</td><td>Matka uimarannalle sataman ohi.</td></tr>
          <tr><th scope="row"><a href="/artikkelit/costa-blanca/#kartta-torrevieja-playa-del-cura">Playa del Cura</a></th><td>Haluat uimaan heti aamulla ja kävellen keskustaan illalla.</td><td>Reitti rantakadulta kotiin ja makuuhuoneen suunta.</td></tr>
          <tr><th scope="row"><a href="https://www.google.com/maps/search/?api=1&amp;query=Playa+de+los+Naufragos+Torrevieja">Los Náufragos</a></th><td>Haluat asua sataman eteläpuolella lähellä hiekkarantaa.</td><td>Kävely keskustaan ja pysäkki asemalle päin.</td></tr>
          <tr><th scope="row"><a href="https://www.google.com/maps/search/?api=1&amp;query=Playa+de+Los+Locos%2C+Torrevieja">Los Locos</a></th><td>Tärkein päivän kohde on Los Locosin ranta.</td><td>Kaupan sijainti sekä paluu keskustasta illalla.</td></tr>
          <tr><th scope="row"><a href="https://www.google.com/maps/search/?api=1&amp;query=Playa+de+La+Mata%2C+Torrevieja">La Mata</a></th><td>Haluat kävellä pitkällä rannalla ja viettää useimmat päivät lähialueella.</td><td>Oma rantasisäänkäynti ja bussi keskustaan.</td></tr>
        </tbody>
      </table></div>
      <p><a href="#sijaintikulut">Laske, kummassa majoituksessa säästät kyytien jälkeen</a></p>
      <p><a href="/kohteet/guardamar-del-segura/#torreviejasta">Bussilla Guardamarin dyyneille ja rannalle</a> · <a href="/artikkelit/costa-blanca/#kartta-torrevieja">Avaa Torreviejan kartta</a> · <a href="${guideComparisonHref(9, ["torrevieja", "alicante", "guardamar-del-segura"])}">Vertaa Torreviejaa, Alicantea ja Guardamaria syyskuussa</a></p>`,
    },
    sections: [
      {
        id: "asemalta",
        heading: "Bussiasemalta majapaikkaan",
        html: `<p>Lentoasemabussi tuo Torreviejan bussiasemalle. Kävelyreittisi alkaa aseman jalankulkuovelta osoitteesta <strong>Calle del Mar 40</strong>. Bussien sisäänajon osoite on eri kadulla. Jos yövyt keskustan tai Playa del Curan tuntumassa, tarkista ensin kävelyreitti. Los Locosiin mennessä vertaa kävelyä, paikallisbussia ja taksia laukkujen kanssa. <a href="https://torrevieja.es/es/otros-lugares-interes/estacion-autobuses-torrevieja">Kaupungin asematiedot</a> · <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#kuljetuslaskuri">Vertaa bussin ja taksin hintaa majoitukseen asti</a></p>
        <p><a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#kyyti-la-mata">Katso La Matan meno- ja paluupysäkit</a> ja vertaa suoraa kyytiä bussinvaihtoon. Avanza listaa linjan 08 sekä bussiasemalle että La Mataan. Päiväsaikaan La Matassa kulkee muitakin linjoja. Varmista, että katsot oikeaa kulkusuuntaa ja matkustuspäivää. Jos lento saapuu myöhään, tarkista koko ketju lentokentältä majapaikkaan. <a href="https://hola-torrevieja.avanzagrupo.com/hc/es-es/articles/53579736916628-Zonas-urbanizaciones-y-puntos-de-inter%C3%A9s">Avanzan alue- ja linjaopas</a></p>`,
      },
      {
        id: "etelainen-ranta",
        heading: "Sataman pohjois- vai eteläpuolelle?",
        html: `<p>Jos teet usein bussiretkiä, majoitu keskustaan lähelle linja-autoasemaa. Playa del Curalla taas pääset aamulla suoraan uimaan ja voit palata keskustaan rantaa pitkin. Jos jäät useaksi kuukaudeksi, kokeile kävelyreittiä ennen kuin päätät asunnosta.</p>
        <p>Eteläpuolella vaihtoehtona on <a href="https://www.comunitatvalenciana.com/es/alacant-alicante/torrevieja/playas/playa-de-los-naufragos">Playa de los Náufragos</a>. Se on Torreviejan eteläisin uimaranta. Jos käyt usein keskustassa, mittaa kävelymatka sataman ympäri. Talvella kannattaa myös selvittää, onko lähin ruokakauppa avoinna koko oleskelun ajan.</p>
        <p>Los Locosin rantakadun uudistus alkoi <a href="https://torrevieja.es/es/noticias/2026-09-23-ayuntamiento-inicia-corte-primer-tramo-obras-reurbanizacion-paseo-playa-locos">kaupungin syyskuun 2026 tiedotteen</a> mukaan vaiheittain. Kysy majoittajalta, vaikuttavatko työt kulkuun oman matkasi aikana.</p>`,
      },
      {
        id: "lomapaivat",
        heading: "Miltä lomapäivä näyttää eri alueilla?",
        html: `<p><strong>Keskustassa</strong> voit yhdistää Playa del Curan ja Paseo Juan Aparicion samaan rantakävelyyn. Jos yövyt Los Locosissa, tee keskustakäynnistä oma kävelyretki ja pidä toinen päivä vapaana oman rannan lähellä.</p>
        <p><strong>La Matassa</strong> katso kartalta, onko majapaikastasi helpompi päästä rannan pohjois- vai eteläpäähän. Kaupunki esittelee ne erikseen. Tarkista, että reitti sopii koko seurueelle. <a href="https://torrevieja.es/es/ciudad/lugares/playas">Torreviejan rantalista ja sijainnit</a></p>`,
      },
      {
        id: "osoitetesti",
        heading: "Vertaile kahta majoitusta osoitteen perusteella",
        html: `<ol class="numbered-list">
          <li>Merkitse oma ranta, lähikauppa ja yksi illallispaikka kartalle. Katso matka majapaikan ovelta.</li>
          <li>Tee toinen reitti bussiasemalta majoitukseen. Jos tarvitset paikallisbussin, tarkista myös sunnuntai tai myöhäinen paluu.</li>
          <li>Jos viikon ohjelmassa on muutakin kuin ranta, tarkista yksi oikea retki ja paluuvuoro. Käytä sitä majoitusten valintaan.</li>
        </ol>
        ${locationCost(false)}
        <p>Tarvitsetko osoitteita vertailuun? Rajaa haku omille päivillesi ja katso kartalta, mihin kaupunginosaan kukin kohde osuu. ${renderInterhomeLink("torrevieja", "torrevieja-opas")}.</p>
        <p><a href="/artikkelit/torrevieja-vai-los-alcazares/#laskuri">Kannattaako lyhyemmästä rantamatkasta maksaa enemmän Torreviejassa tai Los Alcázaresissa?</a> · <a href="/kohteet/torrevieja/">Torreviejan kohdeopas</a> · <a href="/kohteet/torrevieja/#suolajarvi">Suolajärvi ja La Matan luontopolut</a> · <a href="/artikkelit/alicante-ilman-autoa/">Alicante ilman autoa</a> · <a href="/artikkelit/costa-blanca/">Costa Blancan matkaopas</a></p>`,
      },
    ],
  },
];

export const seasonalTravelArticles = [
  {
    slug: "espanja-toukokuussa",
    title: "Espanja toukokuussa",
    pageTitle: "Espanja toukokuussa – missä on lämmintä ja voiko jo uida?",
    description: "Torreviejassa päivän ylin on toukokuussa noin 24 °C ja merivesi 18 °C. Vertaa Alicanten, Málagan ja Valencian säätä ja katso, mitä kesäkuussa muuttuu.",
    topic: "Matka-aika",
    lede: "Alicantessa, Torreviejassa, Málagassa ja Valenciassa päivän ylin lämpötila on toukokuussa keskimäärin 23–24 °C. Rannalle lähtisin kuun lopulla. Jos haluat uida pitkään, Torreviejassa kannattaa odottaa kesäkuuhun. Merivesi lämpenee keskimäärin 18,3 asteesta 21,6 asteeseen.",
    jumps: [
      ["toukokuu-saataulukko", "Vertaa toukokuun säätä"],
      ["torrevieja-toukokuussa", "Torrevieja toukokuussa"],
      ["rantakausi", "Toukokuun alku vai loppu?"],
      ["matka-aika", "Touko- vai kesäkuu?"],
    ],
    quickGuide: {
      compareMonths: true,
      id: "toukokuu-saataulukko",
      heading: "Toukokuun sää neljässä rannikkokohteessa",
      climateComparison: { month: 5, destinationIds: coastalComparisonIds },
    },
    sections: [
      {
        id: "torrevieja-toukokuussa",
        heading: "Torrevieja toukokuussa: sää ja merivesi",
        html: `<p>Torreviejan seudulla päivän ylin on keskimäärin <strong>23,8 °C</strong>, yön alin <strong>13,9 °C</strong> ja merivesi noin <strong>18 °C</strong>. Sadetta kertyy toukokuussa keskimäärin 28 mm. Ilman lämpötila ja sademäärä mitataan <a href="https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=8019">Alicante–Elchen lentoasemalla</a>, joten luvut kuvaavat seudun säätä. Katso oman rantapäiväsi olot <a href="https://www.aemet.es/es/eltiempo/prediccion/playas">AEMETin rantaennusteesta</a>.</p>
        <p>Jos suunnittelet rantaviikkoa, <a href="#lomaviikko">katso Torreviejan esimerkkiviikon kulut</a>. Tuulisena päivänä voit käydä <a href="https://turismo.torrevieja.es/es/poi/museo-del-mar-y-la-sal">meri- ja suolamuseossa</a>. <a href="/artikkelit/torrevieja-majoitusalueet/">Vertaa Torreviejan majoitusalueita kartalla</a>.</p>
        <p><a class="profile-link" href="/kohteet/torrevieja/?kuukausi=5&amp;vertaa=9#kuukausivertailu">Vertaa Torreviejan touko- ja syyskuuta</a></p>`,
      },
      {
        id: "kaupunkiloma",
        heading: "Minne Espanjaan toukokuussa?",
        html: `<ul class="may-trip-choices">
          ${beach("torrevieja", 'Jos haluat viettää päivän hiekalla, suuntaa La Mataan. Tuulisena päivänä valitse Playa del Cura ja kävele rantakadulta <a href="/kohteet/torrevieja/">Torreviejan keskustaan</a> lounaalle.')}
          ${beach("alicante", 'Aloita päivä vanhassakaupungissa ja kävele lounaan jälkeen <a href="https://alicanteturismo.com/playas/playa-del-postiguet/">Postiguetin rannalle</a>. Jos tuulee, jatka satamaan. Katso <a href="/artikkelit/alicante-ilman-autoa/">Alicanten reitit ilman autoa</a>.')}
          ${beach("malaga", 'Aurinkorannikolla voit yhdistää <a href="/kohteet/malaga/#linnoitukset">Alcazaban</a> ja La Malaguetan rannan samaan päivään. Jos meri tuntuu kylmältä, kävele sataman kautta keskustan museoihin. Fuengirolaan pääset <a href="/artikkelit/aurinkorannikko-ilman-autoa/#c1">C1-junalla</a>.')}
        </ul>
        <p>Jos punnitset Alicanten kaupunkilomaa ja Torreviejan rantapäiviä, <a href="/alicante-vai-torrevieja/">vertaa rantoja ja liikkumista samassa oppaassa</a>.</p>`,
      },
      {
        id: "ranta-ja-merivesi",
        heading: "Voiko Espanjassa uida toukokuussa?",
        html: `<p>Voi, jos noin 18-asteinen vesi tuntuu sinusta sopivalta. Alicantessa meriveden keskiarvo on 18,4 °C ja Málagassa 17,6 °C. Tuuli voi vaikuttaa rantapäivään enemmän kuin vajaan asteen ero vedessä. Jos haluat uida joka päivä, <a href="#lammitetty-allas">kysy hotellilta altaan lämmityksestä</a> tai <a href="/artikkelit/espanja-kesakuussa/#matka-aika">vertaa kesäkuun uimakohteita</a>. Jos lomasi voi odottaa syksyyn, katso myös <a href="/artikkelit/espanja-syyskuussa/#syyskuu-saataulukko">syyskuun merilämpötilat</a>.</p>`,
      },
      {
        id: "viikonloppu",
        heading: "Mitä pakata toukokuun matkalle?",
        html: `<p>Pakkaa päiväksi kevyet vaatteet, iltaa varten ohut takki ja kaupunkipäivään kävelykengät. Ota uimapuku mukaan, jos viileä vesi sopii sinulle tai majoituksessa on lämmitetty allas. Tarkista ennen lähtöä <a href="https://www.aemet.es/es/eltiempo/prediccion/municipios">oman paikkakunnan päivä- ja iltaennuste</a> ja siirrä rantapäivä tarvittaessa vähemmän tuuliseen päivään.</p>`,
      },
    ],
  },
  {
    slug: "espanja-kesakuussa",
    title: "Espanja kesäkuussa",
    pageTitle: "Espanja kesäkuussa – uimavesi, helteet ja juhannus",
    description: "Missä Espanjassa tarkenee uida kesäkuussa? Vertaa Alicanten, Torreviejan, Málagan ja Valencian säätä ja katso, miten juhannus näkyy Alicantessa.",
    topic: "Alkukesä Manner-Espanjassa",
    lede: "Alicantessa ja Málagassa päivän ylin lämpötila on kesäkuussa keskimäärin 28 °C. Uimarille eron tekee meri. Alicanten edustalla vesi on keskimäärin 21,8 °C ja Málagan edustalla 19,8 °C. Jos vältät hellettä, katso myös Valencian kesäkuun ensimmäistä viikkoa.",
    jumps: [["kesakuu-saataulukko","Sää ja merivesi"],["rantapaiva","Rannan valinta"],["juhannus","Juhannus Alicantessa"]],
    quickGuide: {
      compareMonths: true,
      id: "kesakuu-saataulukko",
      heading: "Kesäkuun sää neljässä rannikkokohteessa",
      climateComparison: { month: 6, destinationIds: coastalComparisonIds },
    },
    sections: [
      {
        id: "rantapaiva", heading: "Missä kesäkuussa tarkenee uida?",
        html: `<p>Jos 21 astetta riittää sinulle, <a href="/kohteet/torrevieja/?kuukausi=6">Torrevieja</a> ja <a href="/kohteet/valencia/?kuukausi=6">Valencia</a> ylittävät rajan kesäkuun keskiarvoissa. Jos toivot vähintään 24-asteista vettä, harkitse samalla rannikolla heinäkuuta tai <a href="/artikkelit/espanja-syyskuussa/">syyskuuta</a>.</p>
        <p>Heti koulujen päätyttyä vesi voi vielä tuntua viileältä. Kuukauden keskiarvo yhdistää alku- ja loppukuun. Katso ennen lähtöä <a href="https://www.aemet.es/es/eltiempo/prediccion/playas">AEMETin rantaennusteesta</a> myös aallokko ja tuuli.</p>
        <h3>Postiguet vai San Juan?</h3><p>Jos haluat pulahtaa mereen kesken kaupunkipäivän, kävele Alicanten satamasta Postiguetille. Jos varaat rannalle koko päivän, lähde ratikalla San Juaniin. <a href="/artikkelit/alicante-ilman-autoa/#kaksi-paivaa">Katso kahden päivän reitti ilman autoa</a>.</p>`
      },
      {
        id: "juhannus", heading: "Juhannus Alicantessa – juhlahumua vai yörauhaa?",
        html: `<p>Alicanten <a href="https://alicanteturismo.com/fiestas/hogueras-de-san-juan/">Hogueras de San Juan</a> täyttää kaupungin 20.–24. kesäkuuta. Kaduilla näet suuria veistoksia, jotka poltetaan juhlan päätteeksi. Juhlapäivät ovat joka vuosi samat, vaikka Suomen juhannuksen ajankohta vaihtelee.</p>
        <p>Jos haluat seurata juhlaa, etsi majoitus kävelymatkan päästä keskustasta. Jos lapset menevät aikaisin nukkumaan, kysy ennen varausta, onko ikkunan alla juhlateltta tai esiintymislava. Katso myös <a href="/kohteet/alicante/?kuukausi=6#majoitusalueet">Alicanten majoitusalueet</a>.</p>`
      },
      {
        id: "helteet", heading: "Minne jos helle väsyttää?",
        html: `<p><a href="/kohteet/cadiz/?kuukausi=6">Cádizissa</a> päivän ylin on keskimäärin 25,3 °C. Sisämaassa <a href="/kohteet/murcia/?kuukausi=6">Murciassa</a> vastaava luku on 31 °C. Jos helle väsyttää, lähde <a href="/kohteet/cadiz/#cadiz-paivassa">Cádizissa rannan suuntaan</a>. <a href="/kohteet/murcia/#murcia-paivassa">Murcian vanhankaupungin kierros</a> kannattaa aloittaa aamulla.</p>
        <p>Málagassa käy Alcazabassa aamulla ja jätä museot iltapäivään. Tarkista <a href="/kohteet/malaga/#linnoitukset">linnoitusten reitit ja liput</a>. Toukokuussa päivät ovat keskimäärin lähes neljä astetta viileämpiä. <a href="/artikkelit/espanja-toukokuussa/#rantakausi">Vertaa toukokuun alkua ja loppua</a> tai <a href="/artikkelit/espanja-toukokuussa/#rantavalinta">valitse rantakohde ilman ja meriveden lämpötilan perusteella</a>.</p>`
      },
    ],
  },
  {
    slug: "espanja-syyskuussa",
    title: "Espanja syyskuussa",
    pageTitle: "Espanja syyskuussa – sää ja merivesi Alicantesta Málagaan",
    description: "Syyskuussa päivän ylin on sekä Alicantessa että Málagassa noin 28 °C. Meri on Alicantessa noin 25 °C ja Málagassa 22 °C. Vertaa myös sateita ja öitä.",
    topic: "Matka-aika",
    lede: "Alicantessa ja Málagassa päivän ylin on syyskuussa keskimäärin noin 28 °C. Uidessa eron huomaa helpommin. Alicanten edustalla meri on noin 25-asteinen ja Málagan edustalla noin 22-asteinen.",
    jumps: [["syyskuu-saataulukko", "Sää ja merivesi"], ["matka-aika", "Syys- vai lokakuu?"], ["uimaan", "Rannan valinta"]],
    quickGuide: {
      compareMonths: true,
      id: "syyskuu-saataulukko",
      heading: "Syyskuun sää neljässä rannikkokohteessa",
      climateComparison: { month: 9, destinationIds: coastalComparisonIds },
    },
    sections: [
      {
        id: "uimaan",
        heading: "Missä merivesi on syyskuussa lämmintä?",
        html: `<p>Jos haluat uida lämpimässä vedessä, Alicante ja Torrevieja ovat lähes tasoissa. Meriveden keskilämpötila on Alicanten edustalla 24,8 °C ja Torreviejan edustalla 24,7 °C. Rannan voit siis valita sen mukaan, miten haluat viettää loppupäivän.</p><p><strong>Alicantessa</strong> Postiguetilta kävelet suoraan vanhaankaupunkiin. Jos aiot viettää koko päivän rannalla, katso myös, <a href="/artikkelit/alicante-ilman-autoa/">miten pääset San Juanin rannalle</a>.</p><p><strong>Torreviejassa</strong> Playa del Cura sopii keskustassa yöpyvälle. Jos nautit pitkistä rantakävelyistä, etsi <a href="/artikkelit/torrevieja-majoitusalueet/">majoitusta La Matasta</a>.</p><p><a href="/meriveden-lampotila-espanjassa/#haku-9">Vertaa meriveden lämpöä 24 kohteessa</a></p>
        <p>Meriveden kuukausikeskiarvo auttaa valitsemaan kohteen. Katso uimapaikalla rantalippu ja tarkista oman rannan tuuli- ja aallokkoennuste. <a href="https://www.aemet.es/es/eltiempo/prediccion/playas">AEMETin rantaennusteet</a></p>`,
      },
      {
        id: "sadepaiva",
        heading: "Suunnittele myös sadepäivä",
        html: `<p>Sateen määrä vaihtelee alueittain. Almerían lentoasemalla syyskuun keskiarvo on 14 mm ja Valenciassa 70 mm. Jos rannalle osuu huono päivä, <strong>Alicantessa</strong> voit vaihtaa retken keskustakäyntiin. <strong>Málagassa</strong> voit käydä museossa tai Atarazanasin kauppahallissa ja jättää rannan poutapäivään. <strong>Valenciassa</strong> majoitus keskustassa helpottaa vaihto-ohjelmaa, jos rantapäivä siirtyy. Tarkista kohteiden aukiolot ennakkoon. <a href="/kohteet/malaga/">Málagan ohjelmavinkit</a> · <a href="/kohteet/valencia/">Valencian majoitusalueet</a></p>
        <p>Jos sääennuste muuttuu nopeasti, katso alueen voimassa olevat varoitukset ennen rantareittiä tai pitkää bussimatkaa. <a href="https://www.aemet.es/es/eltiempo/prediccion/avisos">AEMETin säävaroitukset</a></p>`,
      },
      {
        id: "rantaloma-ilman-autoa",
        heading: "Rantaloma ilman autoa",
        html: `<p>Tarkista ennen varausta, mitä kautta majapaikasta pääsee kävellen rannalle. Torreviejassa valitse alue, jossa arki toimii myös ilman päivittäistä bussimatkaa. Jos haluat samalle viikolle rannan ja useita kaupunkiretkiä, vertaa Alicantea ja Málagaa, joissa voit rakentaa päivän myös raideliikenteen ympärille. <a href="/artikkelit/costa-blanca/">Costa Blancan matkaopas</a> · <a href="/artikkelit/costa-blanca-vai-aurinkorannikko/">Costa Blanca vai Aurinkorannikko?</a></p>
        <p>Jos valitsit Torreviejan, hae asuntoja samoille syyskuun päiville ja vertaa kartalta matkaa rannalle sekä lähikauppaan. ${renderInterhomeLink("torrevieja", "syyskuu-torrevieja-majoitus")}.</p>
        <p>Kevätlomaa suunnitteleva voi vertailla <a href="/artikkelit/espanja-toukokuussa/">toukokuun säätä samoissa neljässä kohteessa</a>. Nyrkkisääntönä kevät sopii pitkille kävelyille ja syyskuu uimapäivien ympärille rakennettuun lomaan.</p>`,
      },
    ],
  },
];
