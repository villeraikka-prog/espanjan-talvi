// Editorial travel sections used only when generating the five expanded profiles.
export const travelGuideSourcesCheckedOn = "28.11.2026";

export const destinationTravelGuides = new Map(Object.entries({
  alicante: {
    title: "Alicante – nähtävyydet, päiväreitit ja rannat | Espanjaopas",
    description: "Mitä tehdä Alicantessa päivässä? Avaa kävelyreitti kartalla, löydä Santa Bárbaran linnan hissi ja vertaa keskustaa, Postiguetia ja Playa de San Juania.",
    introduction: "Kahdessa tunnissa ehdit kävellä Explanadan palmujen alta vanhaankaupunkiin ja Postiguetin rannalle. Jos haluat nähdä sataman myös Santa Bárbaran linnasta, varaa vähintään puoli päivää.",
    areas: [
      ["Keskusta ja vanhakaupunki", "Jos haluat kävellä illalliselta kotiin vanhankaupungin kujia pitkin, etsi majoitusta raatihuoneen läheltä. Usealle päiväretkelle lähtevän kannattaa katsoa myös Lucerosin aukion ympäristöä. Sieltä lähtevät ratikat El Campelloon ja Benidormiin."],
      ["Postiguet ja sataman seutu", "Täällä voit käydä aamu-uinnilla ennen kaupunkikierrosta. Katso kartalta, onko majoitus lähellä rantakatua vai ylempänä Benacantilin rinteellä. Lyhyt matka voi tarkoittaa monta porrasta."],
      ["Playa de San Juan", "Valitse pitkä hiekkaranta, jos vietät useimmat päivät veden äärellä. Avenida de Nizan varrella on ravintoloita. Linjalla 5 pääset Plaza de La Coruñalta Postiguetille. Tarkista viimeinen paluuvuoro, jos aiot syödä illalla keskustassa."],
    ],
    areaSources: [
      ["Alicanten kävelykartta", "https://alicanteturismo.com/wp-content/uploads/2025/04/Rutas-a-pie-por-Alicante-2025.pdf"],
      ["Postiguet", "https://alicanteturismo.com/playas/playa-del-postiguet/"],
      ["Playa de San Juan", "https://alicanteturismo.com/playas/playa-de-san-juan/"],
    ],
    arrival: "Ota Alicante–Elchen lentoasemalta C6-bussi keskustaan. Jää pois Renfen asemalla, jos jatkat junalla. Playa de San Juanille pääset vaihtamalla Lucerosin aukiolla raitiovaunuun. Tarkista osoitteen perusteella, sopiiko linja 3 vai 4 paremmin.",
    arrivalSources: [
      ["Aenan kenttäbussit", "https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html"],
      ["TRAM d’Alacant", "https://www.tramalacant.es/"],
    ],
    days: [
      ["Alicanten nähtävyydet jalan", "Jos kauppahalli on auki, aloita aamu Mercado Centralista. Jatka Santa Cruzin kujille tai valitse loivempi reitti Explanadan kautta. Käy linnassa ennen kuin asetut rannalle."],
      ["Ranta tai museopäivä", "Lähde Puerta del Marista linjalla 5 Playa de San Juanille ja jää lounaalle Avenida de Nizalle. Sadepäivänä voit tutustua nykytaiteeseen MACAssa tai arkeologiaan MARQissa."],
      ["El Campellon rannikko", "Lähde Lucerosin asemalta linjalla 3 El Campelloon. Jos haluat mieluummin nähdä Benidormin, valitse linja 1. Varaa retkeen oma päivä ja katso paluuvuoro etukäteen."],
    ],
    daySources: [
      ["Alicanten linnareitti ja museot", "https://alicanteturismo.com/wp-content/uploads/2025/04/Rutas-a-pie-por-Alicante-2025.pdf"],
      ["Linnan kulkutavat", "https://alicanteturismo.com/castillo-de-santa-barbara/"],
      ["Alicanten joukkoliikenne", "https://alicanteturismo.com/en/public-transport/"],
    ],
    seasons: [
      "Keväällä yhdistä linna ja vanhakaupunki kävelypäiväksi ja jätä rannalle varasuunnitelma sään mukaan.",
      "Kesällä käy linnalla aamulla tai myöhemmin päivällä ja varaa kuumin aika sisäkohteeseen tai tauolle. Kesäkuun Hogueras-juhlan aikaan tarkista ohjelma ja majoituksen sijainti suhteessa juhla-alueisiin.",
      "Syksyllä voit yhdistää rantapäivän ja kaupunkiloman. Jätä San Juanin rantapäivä joustavaksi ja siirrä sateiselle päivälle museo.",
      "Talvella valitsisin keskustan museoiden ja asioinnin takia. Pidemmällä jaksolla varmista asunnon lämmitys ja iltareitti pysäkiltä.",
    ],
    seasonSources: [["Hogueras de San Juan", "https://alicanteturismo.com/fiestas/hogueras-de-san-juan/"]],
  },
  torrevieja: {
    title: "Torrevieja – suolajärvi, rannat ja majoitus | Espanjaopas",
    description: "Mistä Torreviejan suolajärven pienoisjuna lähtee ja mitä liput maksavat? Katso myös La Matan luontopolut, keskustan rantakävely ja majoitusalueet.",
    introduction: "Torreviejan keskustasta kävelet merenrantaa pitkin Playa del Curalle. Vaaleanpunaiselle suolajärvelle ja La Matan luontopoluille lähdetään eri puolilta kaupunkia.",
    areas: [
      ["Keskusta ja Playa del Cura", "Jos tulet ilman autoa, etsi majoitusta keskustan ja Playa del Curan väliltä. Pääset kävellen sekä uimaan että illalliselle keskustaan."],
      ["Los Locos", "Los Locos sopii, jos viihdyt rannalla aamusta iltaan. Jos taas käyt iltaisin keskustassa, tarkista paluubussin aikataulu ennen varausta."],
      ["La Mata", "Pitkän hiekkarannan pohjoispäässä on Torrelamata ja eteläpäässä Molino del Aguan dyynialue. Katso kartalta, kummassa päässä asunto on ja kuinka kaukana lähin bussipysäkki on."],
    ],
    areaSources: [
      ["Torreviejan rantaopas", "https://turismo.torrevieja.es/es/que-ver/playas"],
      ["La Matan rannan osat", "https://turismo.torrevieja.es/es/poi/playa-de-la-mata-0"],
    ],
    arrival: "Alicante–Elchen lentoasemalta pääset suoralla bussilla Torreviejaan. Jos yövyt La Matassa, tarkista myös jatkoyhteys linja-autoasemalta. Myöhään saapuessa vertaa lennon saapumisaikaa viimeisen bussin lähtöön.",
    arrivalSources: [
      ["Aenan bussiyhteydet", "https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html"],
      ["Torreviejan liikkumisohje", "https://turismo.torrevieja.es/es/planifica/como-desplazarse"],
    ],
    days: [
      ["Suolajärveltä rantakadulle", "Käy pienoisjunalla suolajärvellä ja palaa lounaalle keskustaan. Jatka iltapäivällä rantakatua pitkin Playa del Curalle."],
      ["La Matan ranta ja dyynit", "Kävele aamulla Molino del Aguan dyynien tuntumassa ja jatka hiekkarantaa kohti Torrelamataa."],
      ["Pyöräily Vía Verdellä", "Vaihda rantakatu vanhaa ratalinjaa seuraavaan pyöräreittiin. Sovi pyörävuokraamon kanssa palautusaika ennen lähtöä."],
    ],
    daySources: [
      ["Meri- ja suolamuseo", "https://turismo.torrevieja.es/es/poi/museo-del-mar-y-la-sal"],
      ["Molino del Agua", "https://turismo.torrevieja.es/es/poi/paraje-natural-molino-del-agua"],
      ["Laguunipuisto", "https://turismo.torrevieja.es/es/poi/parque-natural-de-las-lagunas-de-la-mata-torrevieja"],
      ["Vía Verde ja pyöräreitit", "https://turismo.torrevieja.es/es/que-hacer/deportes"],
    ],
    seasons: [
      "Keväällä tekisin laguuniretken tai pyöräilisin Vía Verdeä. Rantapäivä voi painottua kävelyyn.",
      "Kesällä valitse ranta ja sen palvelut etukäteen. Esimerkiksi La Matan pohjoisosan avustettu uiminen on kausipalvelu, jonka ehdot ja saatavuus tarkistetaan erikseen.",
      "Syksyllä jätä tuuliselle tai sateiselle päivälle museovaihtoehto. Katso rantapalvelujen ja valvonnan kausi juuri valitulta rannalta.",
      "Talvella yhdistä rantakävelyt keskustan asiointiin. Jos viivyt kuukausia, vertaa talvehtimisosiossa myös Los Balconesin ja Lago Jardínin yhteyksiä.",
    ],
    seasonSources: [["La Matan palvelut ja kausirajaukset", "https://turismo.torrevieja.es/es/poi/playa-de-la-mata-0"]],
  },
  malaga: {
    title: "Málaga – nähtävyydet, linna ja majoitus | Espanjaopas",
    description: "Mitä nähdä Málagassa päivässä? Vertaa Alcazabaa ja Gibralfaron linnaa, katso lippujen hinnat ja seuraa kävelyreittiä vanhastakaupungista rannalle.",
    introduction: "Málagassa pääset kauppahallilta katedraalille ja Alcazaban portille kävellen. Yhteen päivään mahtuu vielä käynti Gibralfaron linnassa tai iltapäivä La Malaguetan rannalla.",
    areas: [
      ["Historiallinen keskusta", "Keskustasta kävelet Picasso-museoon, Alcazabaan ja Atarazanasin kauppahalliin. Jos hotelli on vilkkaan kadun varrella, pyydä huonetta sisäpihan puolelta."],
      ["La Malagueta", "La Malaguetassa voit käydä aamu-uinnilla ennen lähtöä keskustaan. Jos haluat syödä illalla Pedregalejon rantaravintoloissa, varaa aikaa siirtymiseen kauemmas itään."],
      ["Centro Alameda ja María Zambrano", "Centro-Alamedalta pääset kävellen Sohoon ja vanhaankaupunkiin. María Zambrano on kätevä, jos jatkat aamulla kaukojunalla."],
    ],
    areaSources: [
      ["Málagan kaupungin rannat", "https://www.malaga.eu/la-ciudad/playas/"],
      ["Málagan nähtävyydet", "https://www.spain.info/en/destination/malaga/"],
      ["Renfen lähijunakartta", "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas"],
    ],
    arrival: "Ota lentoasemalta C1-juna Málagan suuntaan. Jää María Zambranolla, jos vaihdat kaukojunaan. Vanhaankaupunkiin matkatessa jatka Centro-Alamedalle asti. Fuengirolaan junat lähtevät lentoasemalta vastakkaiseen suuntaan.",
    arrivalSources: [
      ["Aenan junaohje", "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html"],
      ["Renfen lähijunakartta", "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas"],
    ],
    days: [
      ["Kauppahalli ja vanhakaupunki", "Käy aamulla kauppahallissa ja Alcazabassa. Sateella voit vaihtaa iltapäivän linnakäynnin Picasso-museoon."],
      ["Satamasta rannalle", "Yhdistä Muelle Unon satamapromenadi ja La Malagueta. Jos kaipaat toisenlaista rantapäivää, varaa siihen erikseen Pedregalejo."],
      ["Fuengirola junalla", "Ota Centro-Alamedalta C1-juna pääteasemalle Fuengirolaan. Kävele rantaa pitkin etelään kohti Sohailin linnaa."],
    ],
    daySources: [
      ["Espanjan matkailutoimisto: Málaga", "https://www.spain.info/en/destination/malaga/"],
      ["Pedregalejon ranta", "https://www.malaga.eu/la-ciudad/playas/pedregalejo-las-acacias/"],
      ["Fuengirolan reitit", "https://www.somosfuengirola.es/que-hacer/rutas-senderismo/"],
    ],
    seasons: [
      "Keväällä varaa aikaa Alcazaban ulkoalueille ja keskustan kävelylle. Jos osut Semana Santan ajalle, katso kulkueet ja liikennepoikkeukset ennen majoituksen valintaa.",
      "Kesällä tee linnoituskierros aikaisin ja jätä museo tai pitkä lounastauko kuumimpaan aikaan. Rantojen palvelut ja uimavalvonta vaihtelevat kauden mukaan.",
      "Syksyllä yhdistä yksi rantapäivä ja yksi museopäivä. Vaihda niiden järjestystä ennusteen mukaan.",
      "Talvella vanhakaupunki on käytännöllinen tukikohta museoille ja kauppahallille. Kuukausiksi jäävän kannattaa selvittää asunnon lämmitys ja kauppareitti.",
    ],
    seasonSources: [
      ["Málagan matkailu ja juhlat", "https://www.spain.info/en/destination/malaga/"],
      ["Rantojen palvelukaudet", "https://www.malaga.eu/la-ciudad/playas/servicios-generales/"],
    ],
  },
  fuengirola: {
    title: "Fuengirola – rannat kartalla, nähtävyydet ja C1-juna | Espanjaopas",
    description: "Millä asemalla kannattaa jäädä pois? Vertaa Fuengirolan keskustaa, Los Bolichesia, Torreblancaa ja Carvajalia. Löydä Sohailin linna ja bussi Mijasiin.",
    introduction: "Jos haluat rannalle ja junaan kävellen, aloita Los Bolichesista. Keskustasta pääset helpoimmin retkelle Mijasiin. Torreblancassa ja Carvajalissa kannattaa katsoa myös, kuinka jyrkkä nousu rannalta on kotiin.",
    areas: [
      ["Keskusta ja Fuengirolan asema", "Jää pois pääteasemalla, jos yövyt sataman tai Plaza de la Constituciónin lähellä. Satamasta voit kävellä rantaa lounaaseen kohti Sohailin linnaa tai toiseen suuntaan Los Bolichesiin."],
      ["Los Boliches", "Aseman ja Los Bolichesin rannan väli sopii lomalle ilman autoa. Jos toinen lähtee aamulla Málagaan ja toinen jää uimaan, kummankaan ei tarvitse kiertää keskustan kautta."],
      ["Torreblanca", "Rantakadun varrelta pääset suoraan kävelylle kohti Los Bolichesia. Radalta sisämaahan päin maasto nousee. Katso asunnon sisäänkäynti etenkin, jos kuljet lastenrattaiden kanssa."],
      ["Carvajal", "Málagasta tullessa tämä on neljästä asemasta ensimmäinen. Valitse Carvajalin ranta, jos vietät päivän mieluiten meren äärellä. Jos käyt joka ilta keskustassa syömässä, tarkista ensin viimeinen paluujuna."],
    ],
    areaSources: [
      ["Fuengirolan rannat", "https://www.somosfuengirola.es/que-hacer/playas/"],
    ],
    arrival: "Ota Málagan lentoasemalta C1-juna Fuengirolan suuntaan. Tarkista lähin asema majoituksen osoitteella. Jos jäät junaan pääteasemalle asti, olet jo ohittanut Carvajalin, Torreblancan ja Los Bolichesin.",
    arrivalSources: [
      ["Aenan junaohje", "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html"],
      ["Renfen asemakartta", "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas"],
    ],
    days: [
      ["Sohailin linna ja jokisuu", "Kävele satamasta rantakatua pitkin joensuulle ja ylitä kävelysilta El Castillon rannalle. Täältä näet linnan alhaalta. Jos haluat nousta linnamäelle, tarkista ensin päivän tapahtumat ja pääsy linnaan."],
      ["Bussilla Mijas Puebloon", "Ota Fuengirolasta M-122 ylös Mijas Puebloon. Valitse määränpääksi nimenomaan vuoristokylä, sillä Mijas Costa on rannikolla. Kävele valkoisten talojen reunustamia kujia ja etsi näköalapaikalta tuttu rantaviiva."],
      ["Junalla Málagaan", "Jää pois pääteasemalla Málaga Centro-Alameda, jos aloitat Atarazanasin kauppahallilta. Jatka vanhaankaupunkiin ja valitse iltapäiväksi joko museo tai nousu Alcazabaan."],
    ],
    daySources: [["Sohailin linna", "https://www.somosfuengirola.es/listing/castillo-sohail/25779102/"]],
    seasons: [
      "Keväällä yhdistä rantakävely ja linnamäki. Jos aurinkoinen päivä osuu kohdalle, Los Bolichesin rannalle voi varata enemmän aikaa.",
      "Kesällä valitse rantapalvelut ja majoituksen jäähdytys etukäteen. Katso linnan tapahtumakalenteri, jos haluat konserttiin tai toivot rauhallista iltaa lähikortteleissa.",
      "Syksyllä valitse rantapäivä ennusteen mukaan. Sateiselle päivälle sopii Málagan museoretki.",
      "Talvella asemien lähellä asuminen helpottaa retkiä ja arjen asiointia. Tarkista lämmitys sekä oma kävelyreitti ruokakauppaan.",
    ],
    seasonSources: [["Sohailin linna ja tapahtumapaikka", "https://www.somosfuengirola.es/listing/castillo-sohail/25779102/"]],
  },
  valencia: {
    title: "Valencia – nähtävyydet, majoitus ja 3 päivää | Espanjaopas",
    description: "Suunnittele 2–3 päivää Valenciassa. Vertaa Ciutat Vellaa, Russafaa ja Cabanyalia sekä katso kenttämetro, Turia ja Albuferan retki.",
    introduction: "Valenciassa voit viettää päivän vanhassakaupungissa, toisen Turian puistossa ja kolmannen merenrannalla. Ensikertalaiselle keskusta on helppo tukikohta. Cabanyal sopii, jos haluat asua lähempänä rantaa.",
    areas: [
      ["Ciutat Vella", "Valitse vanhakaupunki, kun kauppahalli, katedraali ja Lonja de la Seda ovat matkasi pääkohteita. Jos saavut myöhään, varmista reitti metroasemalta majoitukseen."],
      ["Russafa / Ruzafa", "Hyvä vaihtoehto, jos haluat tukikohdan, jossa ravintolat ja iltakävelyt ovat osa matkaa. Rannalle kannattaa suunnitella oma matka."],
      ["El Cabanyal ja Malva-rosa", "Valitse Cabanyalin suunta, jos haluat rannalle useana päivänä. Ranta ja vanhakaupunki ovat erillisiä, joten etsi majoitus läheltä sinulle sopivaa bussi- tai ratikkapysäkkiä."],
    ],
    areaSources: [
      ["Visit València: vanhakaupunki", "https://blog.visitvalencia.com/en/what-to-do-in-barrio-del-carmen"],
      ["Russafa", "https://blog.visitvalencia.com/en/a-day-of-design-in-the-valencia-neighborhoods-of-ensanche-and-ruzafa"],
      ["El Cabanyal", "https://blog.visitvalencia.com/en/explore-el-cabanyal-valencias-trendy-neighbourhood"],
    ],
    arrival: "Aenan mukaan metrolinjat 3 ja 5 yhdistävät Valencian lentoaseman keskustaan. Tarkista Metrovalencialta asemavaihtoehto, mahdollinen vaihto rannalle ja viimeinen vuoro omana saapumispäivänäsi.",
    arrivalSources: [
      ["Aenan metro-ohje", "https://www.aena.es/en/valencia/como-llegar/underground.html"],
      ["Metrovalencia", "https://www.metrovalencia.es/en/"],
    ],
    days: [
      ["Kauppahalli ja vanhakaupunki", "Käy Mercado Centralissa ja Lonja de la Sedassa. Jatka katedraalin ja El Carmenin suuntaan sen mukaan, paljonko aikaa haluat varata yksittäisiin käynteihin."],
      ["Turia ja taiteiden ja tieteiden kaupunki", "Kulje osa vanhaan jokiuomaan rakennetusta Turian puistosta kohti Ciutat de les Arts i les Ciènciesiä. Valitse etukäteen yksi maksullinen sisäkohde, jos haluat yhdistää puistoreitin ja museon."],
      ["Ranta tai Albufera", "Kävele Cabanyalin ja Malva-rosan suunnalla tai käytä lisäpäivä Albuferan retkeen. Visit València neuvoo alueelle busseilla 24 ja 25. Tarkista, kumpi palvelee haluamaasi kohdetta, sekä paluuvuoro."],
    ],
    daySources: [
      ["Historiallisen keskustan reitti", "https://blog.visitvalencia.com/en/what-to-do-in-barrio-del-carmen"],
      ["Turia ja kulttuurikohteet", "https://blog.visitvalencia.com/en/plans-for-a-winter-getaway-to-valencia"],
      ["Albuferan retkiopas", "https://blog.visitvalencia.com/en/albufera-valencia"],
    ],
    seasons: [
      "Keväällä Turia sopii kävelyyn. Maaliskuun Fallas-juhlien aikaan tarkista ohjelma, melu ja liikennepoikkeukset, jos majoitut keskustassa.",
      "Kesällä jaa ulkoilu aamuun ja iltaan. Rantapäivän vastapainoksi voit varata sisäkohteen kuumimpaan vaiheeseen.",
      "Syksyllä pidä Albuferan päivä joustavana ja katso sään sekä bussivuorojen sopivuus ennen lähtöä.",
      "Talvella museot ja kauppahallit sopivat kaupunkilomaan. Varaa rannan suuntaan aikaa kävelylle ja pidemmän oleskelun asunnosta tarkista lämmitys.",
    ],
    seasonSources: [["Visit València: Fallas", "https://blog.visitvalencia.com/en/the-fallas-begin"]],
  },
}));
