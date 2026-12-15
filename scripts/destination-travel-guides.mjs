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
    title: "Torrevieja – rannat, majoitusalueet ja tekemistä | Espanjaopas",
    description: "Vertaa Torreviejan keskustaa, Los Locosia ja La Mataa. Suunnittele rantapäivät, laguuniretki, lentokenttäbussi ja pidempi talvijakso.",
    introduction: "Torreviejassa voit yhdistää kaupunkirannan ja suolalaguunien maisemat. Lyhyellä lomalla valitse ensin, haluatko kävellä keskustassa asioille vai viettää suurimman osan päivistä La Matan rannalla.",
    areas: [
      ["Keskusta ja Playa del Cura", "Valitsisin tämän alueen ensimmäiselle lyhyelle matkalle ilman autoa. Playa del Cura, Juan Aparicion rantakävely ja keskustan ruokapaikat sopivat samaan päivään. Tarkista kävelymatka erikseen linja-autoasemalta."],
      ["Los Locos", "Ranta ja sen ravintolat ovat lähellä, jos majoitut rantakadun tuntumaan. Katso etukäteen, haluatko kävellä keskustaan ja mistä pääset tarvittaessa bussilla takaisin."],
      ["La Mata", "Pitkät rantakävelyt puoltavat La Mataa. Pohjoisosan Torrelamata ja eteläosan Molino del Aguan dyynit ovat eri sijainteja. Vertaa majoituksen todellista pääsyä palveluihin ja bussille ennen varausta."],
    ],
    areaSources: [
      ["Torreviejan rantaopas", "https://turismo.torrevieja.es/es/que-ver/playas"],
      ["La Matan rannan osat", "https://turismo.torrevieja.es/es/poi/playa-de-la-mata-0"],
    ],
    arrival: "Aena listaa suoran bussin Alicante–Elchen lentoasemalta Torreviejaan. Tarkista vuoro ja päätepysäkki matkapäivälle ja suunnittele jatko asunnolle, etenkin jos majoitut La Matassa tai keskustan ulkopuolella. Myöhäiselle lennolle kannattaa selvittää myös taksivaihtoehto.",
    arrivalSources: [
      ["Aenan bussiyhteydet", "https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html"],
      ["Torreviejan liikkumisohje", "https://turismo.torrevieja.es/es/planifica/como-desplazarse"],
    ],
    days: [
      ["Keskustasta merelle", "Yhdistä meri- ja suolamuseo, Juan Aparicion rantakävely ja Playa del Cura. Tarkista museon aukiolopäivä ja vaihda kierroksen järjestystä tarvittaessa."],
      ["La Matan ranta ja dyynit", "Varaa päiväksi La Matan ranta ja Molino del Aguan reitit. Jos yhdistät päivään laguunin, suunnittele erikseen luonnonpuiston lähtöpaikka ja yhteys rannalta sinne."],
      ["Pyöräily Vía Verdellä", "Vía Verde tarjoaa vaihtoehdon rantapäivälle. Tarkista reitin lähtöpiste ja pyörän vuokraus ennen lähtöä."],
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
    title: "Málaga – nähtävyydet, rannat ja majoitus | Espanjaopas",
    description: "Valitse Málagassa keskusta, La Malagueta tai asemanseutu. Mukana 2–3 päivän reitti, lentoasemajuna ja vinkit eri vuodenaikoihin.",
    introduction: "Málaga sopii matkalle, jolla haluat saman päivän aikana kauppahalliin, museoon ja meren äärelle. Majoitus kannattaa valita sen mukaan, lähdetkö useammin vanhaan kaupunkiin, rannalle vai junalla muualle.",
    areas: [
      ["Historiallinen keskusta", "Hyvä valinta lyhyelle museolomalle. Atarazanasin kauppahalli, Alcazaba ja Picasso-museo sopivat kävelypäiviin. Vilkkaiden katujen varrella tarkista huoneen sijainti, jos haluat nukkua rauhassa."],
      ["La Malagueta", "Valitse rannan tuntu, kun haluat kävellä meren äärellä heti aamulla ja käydä keskustassa osan päivästä. Pedregalejo on tästä erillinen ranta-alue ja sopii omaksi retkeksi."],
      ["Centro Alameda ja María Zambrano", "Vertaa näitä asemanseutuja, jos kannat matkatavaroita tai aiot tehdä junaretkiä. Tarkista kävelyreitti majoituksesta sekä asemalle että vanhaan kaupunkiin."],
    ],
    areaSources: [
      ["Málagan kaupungin rannat", "https://www.malaga.eu/la-ciudad/playas/"],
      ["Málagan nähtävyydet", "https://www.spain.info/en/destination/malaga/"],
      ["Renfen lähijunakartta", "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas"],
    ],
    arrival: "Málagan lentoaseman C1-juna kulkee kaupungin suuntaan María Zambranon kautta Centro Alamedalle. Jos majoitut rannalla, selvitä ensin viimeinen osuus asemalta. Rannikon toisessa suunnassa samalla linjalla pääsee Fuengirolaan.",
    arrivalSources: [
      ["Aenan junaohje", "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html"],
      ["Renfen lähijunakartta", "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas"],
    ],
    days: [
      ["Kauppahalli ja vanhakaupunki", "Aloita Atarazanasin kauppahallista ja jatka vanhankaupungin kautta Alcazabaan. Jätä iltapäivälle aikaa museoille, jos linnoituskäynti on lyhyt tai sää muuttuu."],
      ["Satamasta rannalle", "Yhdistä Muelle Unon satamapromenadi ja La Malagueta. Jos kaipaat toisenlaista rantapäivää, varaa siihen erikseen Pedregalejo."],
      ["Fuengirola junalla", "Tee junaretki Fuengirolaan ja kävele rantapromenadilla. Jos energiaa riittää, jatka Sohailin linnan suuntaan ja palaa keskustan asemalta."],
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
    title: "Fuengirola – rannat, alueet ja junayhteydet | Espanjaopas",
    description: "Vertaa Fuengirolan keskustaa, Los Bolichesia ja Torreblancaa. Suunnittele rantaloma, Sohailin linnakäynti, retki Málagaan tai pidempi talvi.",
    introduction: "Fuengirolassa rantapromenadi ja lähijuna tekevät autottomasta lomasta helpon, kun majoitus on lähellä oikeaa asemaa. Keskusta, Los Boliches ja Torreblanca sopivat eri tarpeisiin.",
    areas: [
      ["Keskusta ja Fuengirolan asema", "Valitse tämä, jos haluat yhdistää keskustassa asioinnin, ravintolaillat ja junaretket. Rantapromenadilta voit jatkaa sataman tai Sohailin linnan suuntaan."],
      ["Los Boliches", "Hyvä valinta, kun rantapäivä ja junaretki ovat molemmat tärkeitä. Alueella on oma asema ja ranta. Tarkista, kumpaan haluat majoituksesta lyhyemmän kävelyn."],
      ["Torreblanca", "Harkitse, jos oma rantajakso ja C1-yhteys riittävät eikä keskustan tarvitse olla vieressä. Katso korkeuserot ja kävelyreitti majoituksesta rannalle ja asemalle."],
    ],
    areaSources: [
      ["Fuengirolan liikkumisopas", "https://www.somosfuengirola.es/planifica/como-moverse/"],
      ["Fuengirolan rannat", "https://www.somosfuengirola.es/que-hacer/playas/"],
    ],
    arrival: "Ota Málagan lentoasemalta C1 Fuengirolan suuntaan. Torreblanca ja Los Boliches ovat omia pysähdyksiään ennen keskustan pääteasemaa. Valitse asema oven sijainnin perusteella, varsinkin jos mukana on rattaita tai painavat matkalaukut.",
    arrivalSources: [
      ["Aenan junaohje", "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html"],
      ["Renfen asemakartta", "https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas"],
    ],
    days: [
      ["Promenadi ja Sohailin linna", "Kävele keskustasta meren äärellä jokisuulle. Linna on kukkulalla, joten varaa nousuun aikaa ja varmista pääsy etukäteen. Jokipuisto sopii kävelyn jatkoksi."],
      ["Los Bolichesin rantapäivä", "Valitse yksi osuus pitkästä rannasta perheen tai seurueen tarpeiden mukaan. Katso palvelut etukäteen ja jätä loppupäivä promenadille tai keskustan aukioille."],
      ["Museopäivä Málagassa", "Mene C1-junalla Centro Alamedalle kauppahalli- ja museopäivää varten. Tarkista paluuvuoro, jos jäät Málagaan illalliselle."],
    ],
    daySources: [
      ["Sohailin linna", "https://www.somosfuengirola.es/listing/castillo-sohail/25779102/"],
      ["Kaupungin puistot ja aukiot", "https://www.somosfuengirola.es/que-hacer/parques-y-plazas/"],
      ["Rantaopas", "https://www.somosfuengirola.es/que-hacer/playas/"],
    ],
    seasons: [
      "Keväällä yhdistä rantakävely ja linnamäki. Jos aurinkoinen päivä osuu kohdalle, Los Bolichesille voi varata enemmän aikaa.",
      "Kesällä valitse rantapalvelut ja majoituksen jäähdytys etukäteen. Katso linnan tapahtumakalenteri, jos haluat konserttiin tai toivot rauhallista iltaa lähikortteleissa.",
      "Syksyllä valitse rantapäivä ennusteen mukaan. Sateiselle päivälle sopii Málagan museoretki.",
      "Talvella asemien lähellä asuminen helpottaa retkiä ja arjen asiointia. Tarkista lämmitys sekä oma kävelyreitti ruokakauppaan.",
    ],
    seasonSources: [["Sohailin linna ja tapahtumapaikka", "https://www.somosfuengirola.es/listing/castillo-sohail/25779102/"]],
  },
  valencia: {
    title: "Valencia – nähtävyydet, majoitus ja 3 päivää | Espanjaopas",
    description: "Suunnittele 2–3 päivää Valenciassa. Vertaa Ciutat Vellaa, Russafaa ja Cabanyalia sekä katso kenttämetro, Turia ja Albuferan retki.",
    introduction: "Valenciassa vanhakaupunki, Turian puisto ja merenranta ovat kolme erilaista päivää. Ensikertalaiselle keskusta on helppo tukikohta. Cabanyal sopii, jos haluat asua lähempänä rantaa.",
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
