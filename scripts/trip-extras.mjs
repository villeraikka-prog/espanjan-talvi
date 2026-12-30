// One contextual block per guide. Keys identify individual placements in Travelpayouts.
import { extraLinks } from "./extra-links.mjs";

const brands = {
  "www.tiqets.com": "Tiqets",
  "wegotrip.com": "WeGoTrip",
  "bikesbooking.com": "BikesBooking",
  "radicalstorage.com": "Radical Storage",
  "www.autoeurope.eu": "Auto Europe",
  "kiwitaxi.com": "Kiwitaxi",
  "www.economybookings.com": "EconomyBookings",
  "www.kiwi.com": "Kiwi.com"
};

const guides = {
  "/artikkelit/alicante-ilman-autoa/": [
    "ennen-varausta",
    "Linnalle omin päin vai oppaan kanssa?",
    "Santa Bárbaran linnaan pääsee myös ilman kierrosta. Katso ennen varausta, millä kielellä opastus pidetään ja mistä ryhmä lähtee.",
    {
      "eo_a_alicanteilm_castle": "Santa Bárbaran opastukset"
    }
  ],
  "/kohteet/almeria/": [
    "matkan-hinta",
    "Päivä Cabo de Gatassa",
    "Jos lähdet merelle, tarkista lähtöranta ja paluukyyti. Retken hinta ei välttämättä sisällä kuljetusta Almerían keskustasta.",
    {
      "eo_a_almeria_gata": "Cabo de Gatan retket"
    }
  ],
  "/artikkelit/torrevieja-majoitusalueet/": [
    "osoitetesti",
    "Vesipuistopäivä lasten kanssa",
    "Tarkista ensin Aquopoliksen aukiolopäivät ja lasten pituusrajat. Katso sitten kartalta, miten pääsette puistosta takaisin majoitukseen.",
    {
      "eo_a_torreviejam_aqua": "Aquopolis Torreviejan liput"
    }
  ],
  "/artikkelit/malagan-lentokentalta-keskustaan/": [
    "ensimmainen-paiva",
    "Ehditkö vielä Alcazabaan?",
    "Jätä lennon ja kierroksen väliin aikaa junamatkalle ja laukkujen vientiin. Myöhäiselle lennolle sopii paremmin seuraavan aamun kierros.",
    {
      "eo_a_malaganlent_fort": "Málagan Alcazaban kierrokset"
    }
  ],
  "/artikkelit/espanja-tammikuussa/": [
    "matkavinkit",
    "Valencian vanhakaupunki talvipäivänä",
    "Jos haluat pysähtyä välillä kahville, omatoiminen äänikierros joustaa. Silkkipörssiin tutustuessa voit valita myös opastuksen. Tarkista kieli ennen ostoa.",
    {
      "eo_a_espanjatamm_audiov": "Äänikävely Valencian keskustassa",
      "eo_a_espanjatamm_silk": "Silkkipörssin kierrokset"
    }
  ],
  "/artikkelit/espanja-helmikuussa/": [
    "matkavinkit",
    "Kävely ja museokäynti Málagassa",
    "Tarkista, mitä Picasso-museon ja kaupunkikävelyn yhdistelmään sisältyy. Ääniopastuksen kieli voi olla eri kuin museon oman opastuksen.",
    {
      "eo_a_espanjahelm_audiom": "Picasso-museo ja omatoiminen kävely"
    }
  ],
  "/artikkelit/espanja-maaliskuussa/": [
    "matkavinkit",
    "Pyöräpäivä Alicantessa",
    "Jos vuokraat pyörän rantaretkelle, tarkista ensin noutopaikka ja palautusaika. Lisää vuokra viikon liikkumiskuluihin.",
    {
      "eo_a_espanjamaal_alc": "Pyöränvuokraus Alicantessa"
    }
  ],
  "/artikkelit/espanja-huhtikuussa/": [
    "uinti",
    "Pääsiäisen kaupunkipäivä Valenciassa",
    "Kulkueet voivat muuttaa kävelyreittiä. Omatoimisen kierroksen voi sovittaa omiin menoihin. Tarkista opastuskieli ja lataa kierros ennen lähtöä.",
    {
      "eo_a_espanjahuht_audiov": "Valencian vanhankaupungin äänikierros"
    }
  ],
  "/artikkelit/espanja-toukokuussa/": [
    "viikonloppu",
    "Viikonloppu Málagassa",
    "Valitse aamuksi linnakierros tai lähde pyörällä rannikolle. Jos palautat pyörän vasta illalla, varmista vuokraamon sulkemisaika.",
    {
      "eo_a_espanjatouk_fort": "Alcazaban opastukset",
      "eo_a_espanjatouk_agp": "Pyöränvuokraus Málagassa"
    }
  ],
  "/artikkelit/espanja-kesakuussa/": [
    "juhannus",
    "Vesipuisto vai akvaario?",
    "Torreviejassa päivä kuluu ulkona, Valenciassa osan ajasta voi viettää sisällä. Tarkista vesipuiston kauden aloitus ja akvaarion sisäänpääsyaika.",
    {
      "eo_a_espanjakesa_aqua": "Aquopolis Torrevieja",
      "eo_a_espanjakesa_eo_may": "Valencian Oceanogràfic"
    }
  ],
  "/artikkelit/espanja-syyskuussa/": [
    "sadepaiva",
    "Retkipäivä Almerían rannikolla",
    "Katso, mistä Cabo de Gatan retki lähtee. Jos kuljetus ei kuulu hintaan, selvitä myös paluuyhteys ennen maksamista.",
    {
      "eo_a_espanjasyys_gata": "Retket Cabo de Gatassa"
    }
  ],
  "/artikkelit/fuengirola-vai-torrevieja/": [
    "arki",
    "Kumpi sopii lasten retkipäivään?",
    "Fuengirolassa voit yhdistää eläinpuiston keskustakävelyyn. Torreviejan vesipuisto sopii kesäreissulle, jos se on auki matkapäivänä.",
    {
      "eo_a_fuengirolav_eo_fue": "Fuengirolan Bioparc",
      "eo_a_fuengirolav_aqua": "Torreviejan Aquopolis"
    }
  ],
  "/artikkelit/malaga-vai-alicante/": [
    "arki",
    "Kumman kaupungin linnoitus kiinnostaa?",
    "Omatoimiselle käynnille et tarvitse opasta. Jos haluat kuulla linnoituksen historiasta, vertaa kierrosten kieltä, kestoa ja hintaan sisältyviä pääsymaksuja.",
    {
      "eo_a_malagavaial_fort": "Málagan Alcazaba",
      "eo_a_malagavaial_castle": "Alicanten Santa Bárbara"
    }
  ],
  "/artikkelit/costa-blanca-vai-costa-calida/": [
    "arki",
    "Kaksi erilaista päiväretkeä",
    "Alicanten linnalla kannattaa varata aikaa näköalapaikoille. Cartagenassa teatterin ja museon voi yhdistää kävelyyn satamassa.",
    {
      "eo_a_costablanca_castle": "Alicanten linnakierrokset",
      "eo_a_costablanca_eo_calida": "Cartagenan roomalainen teatteri"
    }
  ],
  "/kohteet/alicante/": [
    "liikkuminen",
    "Pyörällä vai skootterilla?",
    "Rantapäivää varten voi riittää pyörän vuokraaminen muutamaksi tunniksi. Jos valitset skootterin, tarkista ajokorttivaatimus, kypärät ja vakuutuksen omavastuu.",
    {
      "eo_b_alicante_alc": "Polkupyörät Alicantessa",
      "eo_b_alicante_scoot": "Skootterit Alicantessa"
    }
  ],
  "/kohteet/malaga/": [
    "matkan-hinta",
    "Kahdella pyörällä rannikolle",
    "Vertaa noutopaikkaa omaan reittiisi. Kysy pyörän lukosta tai tarkista skootterin ajokorttivaatimus ja mahdollisen toisen kypärän hinta.",
    {
      "eo_b_malaga_agp": "Polkupyörät Málagassa",
      "eo_b_malaga_scootm": "Skootterit Málagassa"
    }
  ],
  "/kohteet/torrevieja/": [
    "liikkuminen",
    "Kokeile pyörää ennen pitkää vuokraa",
    "Aja ensin majoitukselta kauppaan ja rantaan. Jos reitti sopii arkeesi, kysy viikkohintaa ja sovi, missä pyörää saa säilyttää yöllä.",
    {
      "eo_b_torrevieja_tor": "Pyöränvuokraus Torreviejassa"
    }
  ],
  "/kohteet/calp/": [
    "matkan-hinta",
    "Pyörä päiväksi Calpiin",
    "Jos aiot ajaa rantaa pidemmälle, tarkista vaihteet ja sähköpyörän akun kesto. Vertaa myös noutopaikan etäisyyttä omalta rannaltasi.",
    {
      "eo_b_calp_cal": "Vuokrapyörät Calpissa"
    }
  ],
  "/kohteet/benidorm/": [
    "matkan-hinta",
    "Viimeinen päivä Benidormissa",
    "Jos luovutat huoneen aamulla, kysy ensin hotellin säilytyksestä. Avenida de Europan seudulla voit jättää laukut lähelle lähtöpaikkaasi, jos bussi kulkee sitä kautta.",
    {
      "eo_b_benidorm_ben": "Laukkusäilytys Avenida de Europalla"
    }
  ],
  "/kohteet/cartagena/": [
    "matkan-hinta",
    "Satamakävely ennen junaa",
    "Tarkista säilytyspisteen osoite ja varaa noutoon aikaa. Aseman lähellä oleva piste voi sijaita erillisessä liikkeessä.",
    {
      "eo_b_cartagena_car": "Laukkusäilytys Cartagenan aseman lähellä"
    }
  ],
  "/kohteet/murcia/": [
    "hyvat-ja-huonot-puolet",
    "Ilman laukkuja vanhaankaupunkiin",
    "Jos saavut junalla Murcia del Carmenin asemalle, kysy ensin hotellilta, voitko jättää laukut sinne. Artillerían säilytyspiste toimii liikkeessä. Tarkista noutoaika ja varaa säilytys verkossa. Saat tarkan osoitteen varauksen jälkeen. Rannikolta tulevat bussit saapuvat eri asemalle.",
    {
      "eo_b_murcia_mur": "Laukkusäilytys Artillerían alueella"
    }
  ],
  "/kohteet/cadiz/": [
    "hyvat-ja-huonot-puolet",
    "Matkatavarasäilytys Cádizin aseman lähellä",
    "Kysy ensin hotellilta, säilyttääkö se laukut lähtöpäivänä. Radical Storagen piste on aseman lähellä sijaitsevassa hotellissa. Varaa paikka verkossa ja tarkista noutoaika. Saat osoitteen varauksen jälkeen. Varaa paluumatkalle aikaa myös laukkujen noutoon.",
    {
      "eo_b_cadiz_cad": "Laukkusäilytys Cádizin aseman lähellä"
    }
  ],
  "/kohteet/orihuela-costa/": [
    "matkan-hinta",
    "Tarvitsetko auton koko viikoksi?",
    "Laske mukaan pysäköinti ja vertaa viikon vuokraa muutaman retkipäivän hintaan. Tarkista, onko nouto lentoasemalla vai Alicanten keskustassa.",
    {
      "eo_b_orihuelacos_alccar": "Autonvuokraus Alicantessa"
    }
  ],
  "/artikkelit/javea-vai-denia/": [
    "arki",
    "Autolla rannalta toiselle",
    "Jos saavut Alicanten kautta, tarkista vuokraamon noutopaikka ja paluupäivän aukiolo. Kysy majoittajalta pysäköinnistä ennen kuin varaat auton viikoksi.",
    {
      "eo_b_javeavaiden_alccar": "Vuokra-autot Alicantessa"
    }
  ],
  "/artikkelit/costa-blanca/": [
    "matka-aika",
    "Päiväretki pyörällä",
    "Valitse vuokraamo sen mukaan, missä yövyt. Jos palaat illalla eri kaupunkiin, sovi palautuksesta etukäteen.",
    {
      "eo_b_costablanca_bena": "Pyörät Benidormissa",
      "eo_b_costablanca_cal": "Pyörät Calpissa"
    }
  ],
  "/artikkelit/malagan-lentokentalta-marbellaan/": [
    "lahto",
    "Jos jatkat Marbellasta vuoristoon",
    "Laske yhteen bussiliput ja auton vuokra retkipäiväksi. Vertaa summaa koko loman autovuokraan. Lisää laskelmaan hotellin pysäköinti.",
    {
      "eo_b_malaganlent_agpcar": "Vuokra-autot Málagan lentoasemalla"
    }
  ],
  "/artikkelit/alicanten-lentokentalta-benidormiin/": [
    "ensimmainen-paiva",
    "Pyörä perillä Benidormissa",
    "Jos pääset hotellille bussilla ja haluat pyörän vain yhdeksi päiväksi, tarkista noutopaikka ja lyhin vuokra-aika.",
    {
      "eo_b_alicantenle_bena": "Vuokrapyörät Benidormissa"
    }
  ],
  "/artikkelit/alicanten-lentokentalta-calpiin/": [
    "perilla",
    "Calpissa ilman vuokra-autoa",
    "Jos yövyt La Fossan rannalla, tarkista matka vuokraamoon ennen varausta. Keskustasta noudettava pyörä sopii parhaiten päivään, jonka aloitat siellä.",
    {
      "eo_b_alicantenle_cal": "Pyöränvuokraus Calpissa"
    }
  ],
  "/artikkelit/alicanten-lentokentalta-keskustaan/": [
    "ensimmainen-paiva",
    "Keskustasta rannalle pyörällä",
    "Jätä matkatavarat ensin majoitukseen. Lyhyellä pysähdyksellä tarkista, saako pyörän muutamaksi tunniksi ja milloin se pitää palauttaa.",
    {
      "eo_b_alicantenle_alc": "Vuokrapyörät Alicantessa"
    }
  ],
  "/artikkelit/costa-de-almeria-ilman-autoa/": [
    "paluu",
    "Jos bussit eivät sovi retkipäivään",
    "Vertaa yhden päivän autonvuokraa koko seurueen meno- ja paluukyyteihin. Hae noutopaikaksi Almería ja tarkista, missä auto pitää palauttaa.",
    {
      "eo_b_costadealme_esp": "Hae vuokra-autoa Espanjasta"
    }
  ],
  "/kohteet/huelva/": [
    "matkan-hinta",
    "Retkipäivä Huelvan ulkopuolella",
    "Jos lennät Sevillaan, vertaa auton noutoa jo kentältä siihen, että vuokraat auton vasta Huelvassa. Tarkista mahdollinen maksu palautuksesta eri paikkaan.",
    {
      "eo_b_huelva_esp": "Vertaa vuokraamoja Espanjassa"
    }
  ],
  "/kohteet/roquetas-de-mar/": [
    "matkan-hinta",
    "Lentoasemalta oikealle rannalle",
    "Syötä hotellin osoite jo hintahakuun. Roquetasin keskustaan päättyvä kyyti voi jättää pitkän matkan Playa Serenaan.",
    {
      "eo_c_roquetasdemar_roqu": "Almerían lentoasemalta Roquetasiin"
    }
  ],
  "/kohteet/almerimar/": [
    "matkan-hinta",
    "Kyyti suoraan venesatamaan",
    "Jos yövyt satamassa, anna kuljettajalle majoituksen osoite El Ejidon keskustan sijaan. Varaussivu on espanjaksi.",
    {
      "eo_c_almerimar_mar": "Almerían lentoasemalta Almerimariin"
    }
  ],
  "/kohteet/vera/": [
    "vera-highlights-title",
    "Kyyti vai vuokra-auto Almerían kentältä?",
    "Yhdellä rannalla lomailevalle voi riittää kyyti molempiin suuntiin. Hae hinta majoituksen osoitteella. Jos aiot kiertää rannikkoa, vertaa kyytien yhteishintaa auton vuokraan Almerían lentoasemalta (LEI). Lisää polttoaine, pysäköinti ja mahdolliset lastenistuimet.",
    {
      "eo_c_vera_lei": "Kenttäkyyti Almeríasta majoitukseen",
      "eo_vera_car_lei": "Vuokra-auto Almerían lentoasemalta"
    }
  ],
  "/kohteet/puerto-de-mazarron/": [
    "matkan-hinta",
    "Varmista lähtöpaikka paluupäiväksi",
    "Valitse noutopaikaksi Puerto de Mazarrón, jos lähdet satamasta. Tarkista lentoaseman nimi ja sovittu lähtöaika varausvahvistuksesta.",
    {
      "eo_c_puertodemazarron_maz": "Kyydit Puerto de Mazarrónista"
    }
  ],
  "/kohteet/aguilas/": [
    "matkan-hinta",
    "Jos saavut Corveran kautta",
    "Hae kyytiä suoraan majoitukseesi Águilasissa. Jos vertaat hintaa bussilippuihin, laske mukaan myös matka asemalta perille.",
    {
      "eo_c_aguilas_cor": "Tarkista saatavuus Murcian lentoasemalta"
    }
  ],
  "/kohteet/guardamar-del-segura/": [
    "liikkuminen",
    "Ehtiikö lennolta jatkoyhteyteen?",
    "Jos lennät Helsingistä, katso ensin saapumisaika Alicanteen. Vertaa sitä saman viikonpäivän viimeiseen bussiin ja varaa aikaa laukkujen odottamiseen.",
    {
      "eo_c_guardamardelsegu_alcair": "Lennot Helsingistä Alicanteen"
    }
  ],
  "/kohteet/denia/": [
    "liikkuminen",
    "Vertaa kahta tulokenttää",
    "Jos lähdet Helsingistä, tarkista myös vaihdollisen lennon kokonaiskesto. Laske molempiin vaihtoehtoihin matka lentoasemalta Déniaan.",
    {
      "eo_c_denia_alcair": "Helsinki–Alicante",
      "eo_c_denia_vlcair": "Helsinki–Valencia"
    }
  ],
  "/kohteet/javea-xabia/": [
    "liikkuminen",
    "Lento ja jatkomatka Jáveaan",
    "Vertaa lentojen saapumisaikoja ja paluulennon lähtöaikoja. Aikainen aamulento voi vaatia yöpymisen kentän lähellä.",
    {
      "eo_c_javeaxabia_vlcair": "Helsingistä Valenciaan",
      "eo_c_javeaxabia_alcair": "Helsingistä Alicanteen"
    }
  ],
  "/kohteet/fuengirola/": [
    "matkan-hinta",
    "Ehditkö illan junaan?",
    "Vertaa Helsingistä lähtevien lentojen saapumisaikoja C1-junan aikatauluun. Myöhäisen lennon säästö voi kulua taksiin.",
    {
      "eo_c_fuengirola_agpair": "Helsingistä Málagaan"
    }
  ],
  "/kohteet/valencia/": [
    "matkan-hinta",
    "Aamuksi vai illaksi Valenciaan?",
    "Laske, mihin aikaan pääset perille majoitukseen. Tarkista vaihdollisella matkalla, pitääkö laukut noutaa välillä itse.",
    {
      "eo_c_valencia_vlcair": "Helsingistä Valenciaan"
    }
  ],
  "/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/": [
    "arki",
    "Alicanten vai Murcian kentältä?",
    "Katso ensin lentovaihtoehdot. Jos saavut Corveraan, hae kyydin hinta majoituksen osoitteella kumpaankin rantakaupunkiin.",
    {
      "eo_c_losalcazaresvais_flights": "Lennot Suomesta Espanjaan",
      "eo_c_losalcazaresvais_cor": "Kyydit Murcian lentoasemalta"
    }
  ],
  "/artikkelit/roquetas-de-mar-vai-almerimar/": [
    "arki",
    "Vertaa kyytiä hotellin ovelle",
    "Hae molemmat hinnat samalle lentoajalle ja samalla matkustajamäärällä. Almerimarin varaussivu on espanjaksi.",
    {
      "eo_c_roquetasdemarvai_roqu": "Almerían kentältä Roquetasiin",
      "eo_c_roquetasdemarvai_mar": "Almerían kentältä Almerimariin"
    }
  ],
  "/artikkelit/almeria-vai-almerimar/": [
    "arki",
    "Valitse oikea määränpää",
    "Almerían lentoasema on kummankin haun lähtöpaikka. Valitse ensin kaupunkihotellisi osoite ja vertaa hintaa Almerimarin kyytiin. Jälkimmäinen sivu on espanjaksi.",
    {
      "eo_c_almeriavaialmeri_lei": "Kyydit Almerían kentältä",
      "eo_c_almeriavaialmeri_mar": "Suoraan Almerimariin"
    }
  ],
  "/artikkelit/costa-blanca-vai-aurinkorannikko/": [
    "vuodenajat",
    "Vertaa saman viikon lentoja",
    "Katso molempien rannikoiden hinnat samoilla matkatavaroilla. Lisää meno- ja paluumatkat kentän ja majoituksen välillä.",
    {
      "eo_c_costablancavaiau_alcair": "Helsinki–Alicante",
      "eo_c_costablancavaiau_agpair": "Helsinki–Málaga"
    }
  ],
  "/artikkelit/milloin-espanjaan/": [
    "jatka-vertailuun",
    "Joustavatko matkapäivät?",
    "Kokeile lähtöä muutamaa päivää aiemmin ja myöhemmin. Jos lento halpenee, tarkista vielä, paljonko ylimääräiset yöt maksavat.",
    {
      "eo_c_milloinespanjaan_flights": "Vertaa lentoja Suomesta Espanjaan"
    }
  ],
  "/artikkelit/costa-calida-ilman-autoa/": [
    "majoitus-ja-rannat",
    "Kun viimeinen bussi on jo mennyt",
    "Jos lennät Corveraan (RMU), tarkista kyydin hinta koko seurueelle. Alicanten lentoasemalta (ALC) lähtevä tarjous koskee eri matkaa.",
    {
      "eo_c_costacalidailman_cor": "Murcian kenttä (RMU)"
    }
  ],
  "/artikkelit/malagan-lentokentalta-fuengirolaan/": [
    "paluu",
    "Jos paluulentoa ei ole vielä varattu",
    "Vertaa paluulennon lähtöaikaa ensimmäisen kenttäjunan saapumiseen. Tarkista myös, jääkö aikaa laukkujen luovutukseen ja turvatarkastukseen.",
    {
      "eo_c_malaganlentokent_agpair": "Helsingin ja Málagan meno-paluulennot"
    }
  ]
};

export function addTripExtras(html, path, block) {
  if (!Object.hasOwn(guides, path)) return html;
  const [before, heading, advice, choices] = guides[path];
  const anchor = new RegExp('<section [^>]*(?:id|aria-labelledby)="'+before+'"');
  if (!anchor.test(html)) throw Error(path+" missing "+before);
  const items = Object.entries(choices).map(([id,label]) => {
    const href = extraLinks[id];
    const query = new URL(href).searchParams;
    const brand = brands[new URL(query.get("u")).hostname];
    if (!brand || query.get("sub_id") !== id) throw Error(id);
    return `<a href="${href.replaceAll("&","&amp;")}" rel="sponsored"><span>Mainoslinkki · ${brand}</span><u>${label}</u></a>`;
  });
  const card = `<aside class="trip-booking trip-extra" aria-labelledby="trip-extra-title"><h2 id="trip-extra-title">${heading}</h2><p>${advice}</p><div>${items.join("")}</div></aside>`;
  return html.replace(anchor, match => block(card)+match);
}
