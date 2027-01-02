# Espanjaopas

Espanjaopas on suomenkielinen matkaopas, jossa on 24 Manner-Espanjan kohdetta ja 81 indeksoitavaa sivua. Tuotanto on Cloudflaren Workerissa `espanjaopas` osoitteessa [espanjaopas.fi](https://espanjaopas.fi/). Lähdekoodi on [GitHubissa](https://github.com/villeraikka-prog/espanjan-talvi).

[Viikoittainen GSC-seuranta, indeksointi ja julkaisun SEO-tarkistukset](docs/ranking.md)

## Lomaviikon sää

Päivitä NOAA:n havaintosarja komennolla `python scripts/week-observations.py`. Tarkista vuosirajat, lähdepäivä ja esimerkkiluvut ennen julkaisua. Aja `node scripts/generate-organic-guides.mjs`, `node scripts/check-week-weather.mjs` ja `python scripts/check-week-weather.py --webkit`. Lisää selaintestiin `--live` tuotannon tarkistusta varten. Testi pysäyttää kumppanilinkkien avaukset ja mittauspyynnöt.

### Kevätloman valinta

Kevätvertailu on sääsivun osio `#kevat`. Kuukausioppaista avataan `#kevat-3` … `#kevat-6`. Käytä samoja säähavaintoja kuin lomaviikon laskurissa. Tarkista toiminta komennoilla `node scripts/check-season.mjs` ja `python scripts/check-season.py --webkit`. Tuotannossa lisää selaintestiin `--live`.

Sisäinen kumppaniraportti näyttää kevätvertailun vaiheet, Travelpayoutsin viisi vilkkainta tuntia ja majoitusverkostojen aineiston saatavuuden. Anna Travelpayoutsin vientiin mukaan `created_at_hour`. Päivän ja tunnisteen täsmäys kertoo enintään mahdollisten vastaavuuksien määrän. CJ:n ja TradeTrackerin viitteet ovat yksilöllisiä vain kumppanin sisällä. Raportti ja sen syötteet säilytetään projektin ulkopuolella.

## Toimitustiedot

Kun sivun sisältö muuttuu olennaisesti, päivitä sen lastmod tiedostoon `public/sitemap.xml` ja kopioi sama sisältö tiedostoon `public/sitemap-google.xml`. Merkitse lähteen tarkistuspäivä erikseen kyseisen tiedon yhteyteen. Pelkkä sivupohjan muutos ei vaihda sisältöpäivää.

Jos muokkaat ruokakoria tai päiväbudjettia, päivitä ensin `scripts/generate-food.mjs` ja aja `node scripts/generate-food.mjs`. Aja `node scripts/editorial.mjs` käsin ylläpidetyille sivuille ja sen jälkeen molemmat sivugeneraattorit. Tarkista tulos komennoilla `node scripts/editorial.mjs --check` ja `node scripts/check-site.mjs`. Yhteinen toimitusmoduuli muodostaa sivukartan päivämäärästä näkyvän päiväyksen ja WebPage-tiedon. Tarkista tietosuoja- ja toimitusperiaatesivujen otsikon päiväys myös käsin.

Tammi–kesäkuun oppaiden esimerkkiviikot löytyvät tiedostoista `scripts/week-plan.mjs` ja `scripts/week-costs.mjs`. Esimerkkisummat ovat euroina tiedostossa `public/assets/week-examples.mjs`. Taulukko ja lomabudjetti laskevat samalla `holiday`-funktiolla sentteinä. Esimerkkilinkissä välitetään vain kohde ja valmiin vaihtoehdon tunnus.

Maalis–kesäkuun oppaissa `scripts/spring.mjs` tuottaa palvelimella luettavan vertailun. `public/assets/spring.mjs` laskee sekä oletusnäkymän että selaimessa tehdyt valinnat. Lämpörajat siirtyvät vuosikalenteriin URL-osoitteen ankkurissa. Altaan hintaeroa ei tallenneta eikä siirretä. Aja `node scripts/check-spring.mjs`, `python scripts/check-spring.py` ja `python scripts/check-spring.py --webkit`. Lisää Python-komennoille `--live` tarkistaaksesi tuotannon. Testi estää ulkoiset siirtymät ja sieppaa mittauspyynnöt.

Lomabudjetin maksuerittelyn ja kohdevertailun logiikka on tiedostossa `public/assets/holiday-comparison.mjs`. Budjettiraja ja ennen lähtöä vielä maksettava summa tallentuvat sentteinä vain valitun kohteen mukana. Vertailukohde on väliaikainen. Päivitä tulosten kohdekohtaiset kumppanilinkit sivulla `public/budjetti/index.html`, tarkista kohderajaukset tiedostosta `public/assets/holiday.mjs` ja aja `node scripts/check-partners.mjs --write`.

## Hiihtoloma ja sivujen löydettävyys

Hiihtolomaoppaan hotellit ja lähteet ovat tiedostossa `scripts/fuengirola-pools.mjs`. Tarkista ennen sesonkia allasehdot ja lasten vuorot erikseen. Lomaviikon lähtöhinnat tulevat helmikuun toisesta viikkoesimerkistä. Hinnat siirtyvät laskuriin vain käyttäjän valitessa vaihtoehdon, saman välilehden kertakäyttöisessä tallenteessa. Sisäinen raportti erittelee siirtymät allasvertailuun, kyytivertailuun ja budjettiin. Niitä ei lasketa mukaan kumppaniavauksiin.

Aja `python scripts/check-ski.py` ja `python scripts/check-ski.py --webkit` sekä julkaisun jälkeen samat komennot lisävalitsimella `--live`. Testit estävät mittauspyynnöt ja ulkoiset siirtymät. Komento `python scripts/check-discovery.py` tarkistaa sivukartat, ensisijaiset osoitteet ja staattiset sisältölinkit etusivulta. Valitsin `--live` lukee tuotannon. Tulos kertoo, mitä reittiä sivulle pääsee. Tarkista erikseen Search Consolesta indeksointi, Googlen valitsema osoite ja viimeisin lukukerta.

### Talven kustannukset

Talvikohteiden vertailusta voi siirtää kaksi kohdetta, vuokrat, paikallismatkat ja kenttäkyydit samalla välilehdellä budjettiin. `winter-handoff.mjs` tarkistaa tiedot, poistaa kertakäyttöisen siirron ja näyttää esikatselun ennen tuontia. Syötetyt hinnat eivät kuulu verkko-osoitteeseen eivätkä mittaustapahtumiin. Tallennettu laskelma säilyy vain käyttäjän valitessa tallennuksen.

Pika-arvio käyttää sivun laskuesimerkkejä. Tarkista myös `winter-quick.mjs` muuttaessasi esimerkkihintoja. Kertamaksu ja kuukausivuokra vaikuttavat maksuaikatauluun. Palautettava vakuus kasvattaa alkusummaa, ja puskuri näytetään erikseen. Kohdekorteissa näkyy ensisijaisesti Interhomen loma-asuntohaku tai vaihtoehtoisesti Expedia ensimmäisille öille.

Aja `node scripts/check-winter.mjs` ja `python scripts/check-winter.py` sekä selaintestit valitsimilla `--webkit` ja `--chrome` (paikallinen Edge). Lisää kullekin selaintestille `--live` julkaisun jälkeen. Testiselain pysäyttää mittauspyynnöt ja kumppanisivuille siirtymisen.

### Kentältä majoitukseen

Torreviejan aluekartta ja Fuengirolan asemakartta syntyvät tiedostossa `scripts/last-mile.mjs`. Tarkista lippuhintojen muuttuessa myös oppaiden tekstit, hakukuvaukset, esimerkit ja laskureiden oletushinnat. Laskuri vertaa koko seurueen lippuja edullisimpaan näytettyyn suoraan kyytiin. Oma tarjous korvaa ennakkokyydin arvion. Suurin lisäkustannus ennen tasahintaa lasketaan sentteinä.

Aja `python scripts/check-last-mile.py` ja `python scripts/check-last-mile.py --webkit` sekä julkaisun jälkeen molemmat valitsimella `--live`. Testit tarkistavat muun muassa karttojen kosketuskohteet, perhehinnat, keskiyön ylittävät matkat ja hintapyynnön. Testiselain pysäyttää kumppanilinkkien siirtymät ja mittauspyynnöt.

## Rakenne

- `public/` — julkaistava sivusto: HTML-sivut, CSS, paikalliset kuvat, favicon, selainpuolen budjettilaskuri, `robots.txt` ja `sitemap.xml`.
- `scripts/check-site.mjs` — staattinen tarkistin: sivujen metatiedot, canonicals, sisäiset linkit ja kuvat, sitemap sekä budjettilaskurin laskenta ja reunatapaukset.
- `SOURCES.md` — ilmasto-, vuokra-, liikkumis-, hallinto-, julkaisu- ja mittauslähteiden rekisteri.
- `IMAGE-SOURCES.md` — kuvien lähdesivut, kuvaajat, käyttöehdot ja paikalliset tiedostot.
- Tutkimuskansiossa olevia alkuperäisiä raportteja ei ole muokattu.

Sivusto on staattinen HTML-, CSS- ja JavaScript-sivusto. Generoi sivut ennen julkaisua. Vertailut ja laskenta toimivat selaimessa. Vuokrakulut siirtyvät käyttäjän pyynnöstä budjettiin välilehtikohtaisen `sessionStorage`-muistin kautta. Summia ei lisätä URL-osoitteeseen.

Matkakuukausi, valitsimen toiveet, suosikit ja viimeisin vertailu säilyvät välilehdessä erillään budjetista. Käyttäjän valinnasta vain suosikit ja kuukausi tallennetaan laitteelle (`localStorage`). Osoitteen `kuukausi` ohittaa aiemman valinnan. Kun kuukautta ei ole valittu, työkalut käyttävät omia oletuksiaan.

## Opaskuvien päivittäminen

Oppaiden kuvavalinnat ja krediitit ovat tiedostossa `scripts/guide-photos.json`. Tallenna molemmat koot (700 ja 1 400 pikseliä) kaikissa kolmessa muodossa ja kirjaa lähde tiedostoon `IMAGE-SOURCES.md`. Aja sivugeneraattorien jälkeen `node scripts/check-guide-photos.mjs --write` päivittääksesi budjetin, vuokrauksen ja palvelusivun kuvat. Sivustotesti tarkistaa myös kuvien ja lisenssitietojen vastaavuuden.

## Kumppanilinkkien tarkistus

Aja `node scripts/check-partners.mjs` ja `node scripts/check-events.mjs`. Komento `python scripts/check-booking-ui.py` tarkistaa Chromessa lomabudjetin näkyvät tarjoukset Fuengirolassa ja Torreviejassa. Se edellyttää Pythonin Playwright-kirjastoa. Testi estää ulkoiset pyynnöt ja käsittelee mittaustapahtumat paikallisesti.

Viikoittainen GitHub Actions -ajo tallentaa 30 päiväksi tiedoston `partner-check.json`. Siinä on tarkistusaika, lähdesivu, sijoittelu, kumppani, suora kohde ja vastaus. 200 kertoo sivun vastanneen. Tarkista 403, 429 ja Kiwitaxin 404 tavallisessa selaimessa suorasta kohdeosoitteesta ilman seurantaa. Varmista tarjouksen sisältö, lähtöpaikka ja suunta. Tarkista pelkät seurantaosoitteet kumppanin hallinnasta. Älä tee omia mainosklikkauksia.

## Paikallinen käyttö ja testit

Avaa PowerShell tässä projektikansiossa:

```powershell
node scripts/check-site.mjs
py -m http.server 4173 --directory public
```

Avaa `http://localhost:4173/`. Pysäytä käynnistetty palvelin `Ctrl+C`-näppäinyhdistelmällä. Jos Python Launcher `py` puuttuu, kokeile `python -m http.server 4173 --directory public`.

**Erillistä sovelluksen käännöstä ei tarvita.** `node scripts/check-site.mjs` on projektin tarkistuskomento; sivuston lähdetiedostot toimivat suoraan julkaisujuuren `public/` kautta. Node.js 24 tai uudempi on testattu, mutta itse julkaistu staattinen sivu ei tarvitse Nodea palvelimella.

Oppaiden sisältöä ylläpidetään tiedostoissa `scripts/travel-articles.mjs` ja `scripts/generate-organic-guides.mjs`. Päivitä staattiset opassivut komennolla `node scripts/generate-organic-guides.mjs` ja tarkista ne samalla komennolla lisäämällä `--check`.

## Sivuarkkitehtuuri ja sisältö

- `/` — etusivu ja interaktiivinen vertailutyökalu 24 kohteelle; matkakuukausi vaihtaa kaikkien valittujen kohteiden AEMET- ja NOAA/OISST-luvut. Oletuksena näkyy valittu tai kuluva kuukausi. Kuukauden ja enintään neljä kohdetta voi jakaa osoitteella, esimerkiksi `/?kuukausi=5&kohteet=alicante,malaga,valencia#comparison-app`. Pitkäaikaisen vuokrauksen ilmoitusindeksi säilyy samana eri kuukausina.
- `/minne-espanjaan/` — kohdevalitsin ja Oma matka. Lämpörajat koskevat matkan jokaista kuukautta. Tämän jälkeen `public/assets/recommend.mjs` laskee sopivuuden ja järjestää kohteet. Painot selitetään sivulla. Päivitä tuloslaskenta, selitys ja testit yhdessä.
- `/kohteet/` ja `/kohteet/{slug}/` — 24 kohteen alueittain ryhmitelty hakemisto ja yksilölliset profiilit. Vuosikaaviossa voi verrata kahta kohdetta. Kaavio ja valitsin lukevat saman `trip-data.mjs`-aineiston, joka syntyy kohdeoppaiden generoinnin yhteydessä.
- `/vuokraus/#vertailu` — enintään kolmen asunnon kulut, palautettava vakuus erikseen ja siirto budjettiin.
- `/meriveden-lampotila-espanjassa/` — 24 kohteen vuosikalenteri NOAA/OISST-aineistosta ja haku meriveden sekä päivälämpötilan mukaan. Tuloksista voi poimia 2–4 kohdetta vertailuun.
- `/artikkelit/costa-de-almeria-ilman-autoa/` — viisi karttanäkymää ja 13 kohdemerkkiä. Karttapohjat IGN / Sistema Cartográfico Nacional, CC BY 4.0, WMS `IGNBaseTodo`, EPSG:4326. Rajaukset ovat tiedostossa `scripts/costa-almeria-map.mjs`.
- `/budjetti/` — selaimessa toimiva henkilökohtainen laskuri 1–2 matkustajalle ja 1–6 kuukaudelle; kulukentät ovat aluksi tyhjiä. Käyttäjä voi halutessaan kokeilla kuvitteellista esimerkkiä tyhjässä laskurissa.
- `/elinkustannukset/` — alueelliset ja kansalliset elinkustannusindikaattorit sekä vuokraindeksit; ei kokonaistulos-pistemäärää.
- `/talvehtiminen-espanjassa/` — 1–6 kuukauden suunnittelupolku, 24 kohteen talvivertailu, Mar Menorin neljän kohteen arjen valinta, talvikodin tarkistus, liikkuminen sekä viranomaislinkit.
- `/artikkelit/` — matkaoppaiden hakemisto. Hakemistossa on Costa Blancan alueopas sekä omat oppaat Alicantessa liikkumiseen ja Torreviejan majoitusalueisiin. Touko- ja syyskuun oppaiden ilmastotaulukot muodostuvat samoista AEMET- ja NOAA/OISST-aineistoista kuin etusivun vertailu.
- `/espanja-ilman-autoa/` — 24 kohteen toimituksellinen käveltävyys-, joukkoliikenne- ja lentoasemalähteiden vertailu ilman yhdistettyä autottomuuspistettä.
- `/alicante-vai-torrevieja/` — syventävä kahden Costa Blancan kaupungin päätösopas.
- `/palvelut-ja-linkit/` — viranomais- ja arjen palvelulinkkejä.
- `/toimitusperiaatteet/` ja `/tietosuoja/` — sivuston rajat, lähteet ja tietosuojakuvaus.
- `/aluevertailu/` — vanha reitti ohjataan uudelleen etusivulle.

Kaikilla 78 indeksoitavalla sivulla on oma canonical-osoite. `public/sitemap.xml` ja `public/sitemap-google.xml` sisältävät samat osoitteet. `robots.txt` viittaa ensisijaiseen sivukarttaan. Tuotannon osoite on `https://espanjaopas.fi/`.

## Cloudflare ja indeksointi

Aja ennen julkaisua `python scripts/check-discovery.py` ja julkaisun jälkeen `python scripts/check-discovery.py --live`. Testi käy läpi molemmat sivukartat ja seuraa sivujen sisältölinkkejä ilman JavaScriptiä. Raportin links on linkittävien sivujen määrä ja depth lyhin reitti etusivulta. Työkalujen kyselyparametrit eivät kasvata lukua. Google-indeksoinnin tila tarkistetaan erikseen Search Consolesta.

Julkaise juuren asetuksilla `npx wrangler@4.173.1 deploy --config wrangler.jsonc`. Tuotantoverkkotunnus on kytketty Cloudflaressa. Asetukset estävät workers.dev-rinnakkaisjulkaisun. Merivesihaun vanhat parametrit ohjataan pysyvästi saman sivun ankkureihin. Muut sivut ja tiedostot palvellaan staattisina.

Kun lisäät sivun, päivitä molemmat sivukartat sekä vinoviivattoman ja index.html-osoitteen 301-ohjaukset tiedostoon `public/_redirects`. Merkitse lastmod vain, kun tiedät viimeisen merkittävän muutoksen päivän. Aja `node scripts/check-site.mjs` ennen julkaisua.

## Vertailut, majoitusalueet ja talvikausi

- `/artikkelit/#kohdevertailut` kokoaa seitsemän toimitettua vertailua. Jokainen avaa kaksi valmista IGN-karttaa kohdemerkkeineen. Rannikoita verrataan neljän esimerkkikohteen avulla.
- `/artikkelit/#talvikuukaudet` sisältää tammi-, helmi- ja maaliskuun oppaat. Marras- ja joulukuun eroista kerrotaan talvehtimisoppaassa. Talvivertailuun pääsee osoitteessa `/talvehtiminen-espanjassa/#talvivertailu`.
- `scripts/holiday-choices.mjs` sisältää toimitukselliset vertailut, majoitusvinkit ja kuukausitekstit. Viiden alkuperäisen kohteen alueet ovat edelleen tiedostossa `scripts/destination-travel-guides.mjs`. Muokkaa talvioppaan runkoa tiedostossa `scripts/winter-template.html`.
- `scripts/decision-guides.mjs` tuottaa oppaiden taulukot ja karttaotteet. `public/assets/season.mjs` hoitaa kuukausivalinnan sekä talven alue- ja järjestysvalinnat. Sivut toimivat myös ilman JavaScriptiä oletuskuukauden tiedoilla.
- Kun päivität tietoja, aja ensin kohdesivujen ja sitten oppaiden generointi. Pidä myös tekstien luvut, päivämäärät, ilmoitusindeksin selite, molemmat sivukartat sekä `scripts/check-site.mjs` ajan tasalla.

## Lähteet ja päiväykset

`SOURCES.md` sisältää kahdeksan AEMET-aseman tunnisteet, vertailukaudet, kuukausisarjat ja niiden lähde- sekä CSV-URL:t; lisäksi kunkin kaupungin Idealista-syyskuun 2026 arvon ja kaupunkiraportin. Kunkin taulukon rivit on linkitetty lähteeseen myös sivulla. Idealistan lukua kuvataan vain ilmoitustarjonnan €/m²-mittarina: sitä ei kerrota talvikauden kalustetun vuokrauksen hinnalla. Tällaisesta vertailukelpoisesta kausivuokrasta, sähköstä, internetistä tai vakuudesta ei esitetä yleishintaa.

Kaupunki- ja liikkumiskuvaukset linkittävät paikalliseen liikenneviranomaiseen tai operaattoriin. Aikatauluja tai taksoja ei kovakoodata, koska ne muuttuvat. Vuokra- ja viranomaisväitteet on rajattu ja BOE:n tekstit linkitetään suoraan; yksittäisiä sopimuksia ei tulkita.

Kuvat on kopioitu paikallisesti `public/assets/`-kansioon, pienennettyä JPEG-resoluutiota käyttäen, ja sivut valitsevat `srcset`-kautta 700 tai 1 400 pikselin version. Tekijät ja kuvasivut on hyvän tavan mukaisesti krediitoitu kuvateksteissä. Lisenssien tiedot ovat [IMAGE-SOURCES.md](IMAGE-SOURCES.md).

## Tuotanto ja julkaisu Cloudflareen

Julkaise tarkistetun `main`-version `public/` staattisina resursseina nykyiseen `espanjaopas`-Workeriin. Säilytä Workerissa käytetty `auto-trailing-slash`, `404-page` sekä `_redirects`-tiedoston ohjaukset `/aluevertailu / 301` ja `/aluevertailu/ / 301`. Tarkista julkaisun jälkeen pääosoite, molemmat sivukartat sekä laskurit ja kartat suoraan tuotannossa.

## Aiempi julkaisuympäristö (historiatieto, marraskuu 2026)

Ensisijainen osoite on <https://espanjaopas.fi/>. Vercel-projekti `espanjan-talvi` käyttää GitHub-repositoriota `villeraikka-prog/espanjan-talvi`, tuotantohaaraa `main` ja julkaistavaa hakemistoa `public`. Framework-asetus on Other. `vercel.json` määrittää build-komennon: molempien generaattorien `--check` ja `node scripts/check-site.mjs`. Valmiit HTML-tiedostot säilyvät versionhallinnassa. Riippuvuuksia ei asenneta. Tarkista todellinen Production-deploy, commit ja HTTPS ennen kuin ilmoitat julkaisun onnistuneeksi.

DNS säilyy Zonerissa. Vaihda vain Vercelin edellyttämät apex-/www-verkkotietueet ja lisää tarvittaessa Googlen vahvistus-TXT; säilytä sähköpostin MX- ja SPF-tietueet. `www` ohjataan pysyvästi apexiin ja nykyiset sivupolut säilyttävät loppukauttaviivan. Google-vahvistuksen HTML-tiedoston nimeä ei muuteta.

Vanha `espanjan-talvi.netlify.app` ohjataan hostiin rajatuilla `public/_redirects`-säännöillä uuteen osoitteeseen. Vanha `espanjan-talvi.pages.dev` ohjataan Cloudflare Pagesin `functions/_middleware.js`-tiedostolla suoraan uuteen osoitteeseen. Molempien vanhojen palvelujen on julkaistava päivitetty ohjaus, jotta se on voimassa tuotannossa. Älä poista vanhoja projekteja tai Search Console -propertyjä.

Julkinen yhteysosoite on `nettisaitit@gmail.com`, ja se on toimitusperiaatteissa ja tietosuojasivulla. Hosting-palvelun teknisiä loki- tai säilytyskäytäntöjä ei voi todentaa sivuston lähdekoodista. Cloudflare Web Analytics säilyy erillisenä analytiikkapalveluna.

### Domainvaihdon tuotantovarmennus 28.11.2026

- Vercel Production Ready: commit `575605f3804a09181dc3418fe8c8ce915db78b00`, deployment `CyQgnFGD2iY6Xa6DGfaAYUcV2Cdv` (GitHub PR #5; toteutuscommit `e451d75489374f72f729bc53c9fc9d7263664e91`).
- Zoner: apex A `216.198.79.1`, www CNAME `366f1b24f4b8e067.vercel-dns-017.com`. MX- ja SPF-tietueet säilytettiin. Apexin HTTPS-varmenne ja www-HTTPS toimivat testissä.
- Kaikki 35 kanonista tuotantosivua: HTTP 200, self-canonical, ei noindexiä. Tuntematon reitti: 404. Molemmat sitemapit ovat identtiset. Kaikkien 35 sivun tuotanto-HTML vastasi paikallista versiota; 188 resurssipyyntöä palautti HTTP 200. Vertailutyökalua, Torreviejan profiilia ja autotonta opasta testattiin desktopissa ja mobiilissa.
- Netlify ja Cloudflare: 35 sitemap-reittiä sekä vanha vertailureitti, CSS ja tuntematon polku palauttivat 301:n suoraan uuteen domainiin; query-parametrit säilyivät. www ja Vercelin oletushost on lisäksi asetettu Dashboardissa 301-ohjaukseen apexiin. HTTPS-pakotus ja loppukauttaviivan normalisointi voivat käyttää Vercelin 308-koodia.
- Cloudflaren vanha pages.dev-host palautti Python-urllib-User-Agentille HTTP 403 / error 1010. Curl-, Chrome- ja Googlebot-User-Agentit saivat testatussa ketjussa 301 → 200. Tämä on vanhan palvelualustan rajoitus; Cloudflaren suojausasetuksia ei muutettu eikä UA-testi todista aidon Googlebot-IP:n käyntiä.
- Netlifyn automaattinen tuotantobuild jäi krediittirajan vuoksi Skipped-tilaan. Valmis ja tarkistettu PR #5 -artifakti julkaistiin Netlifyn normaalilla Publish deploy -toiminnolla, deploy `6b0ae8610d8c0af6ea17f13c` (julkaistu 28.11.2026 klo 16.52 Suomen aikaa). Sen context pysyy deploy-preview, mutta published_deploy ja tuotannon 301:t vahvistettiin. Maksullista päivitystä ei tehty.

## Google Search Console — domainmigraatio

Vanhan URL-prefix-propertyn `https://espanjan-talvi.netlify.app/` omistajuus säilyy. Uuden `espanjaopas.fi`-domain-propertyn omistajuus vahvistettiin DNS-TXT:llä 28.11.2026; säilytä tämä TXT-tietue Zonerissa. Etusivun aiempi `google-site-verification`-meta-tunniste ja Googlen HTML-vahvistustiedosto säilytetään vanhan URL-prefix-omistajuuden ylläpitämiseksi. Search Console -vahvistus itsessään ei asenna Google Analyticsia tai muuta kävijämittausta; Cloudflare Web Analytics on tästä erillinen, HTML-koodissa oleva toteutus.

1. Uuden hostin sitemap `https://espanjaopas.fi/sitemap.xml` lähetettiin ja sen tila varmistettiin Search Consolessa: Success, 35 löydettyä sivua (28.11.2026). Vanhan Netlify-propertyn Change of Address läpäisi omistajuus- ja 301-validoinnin ja vahvistettiin samana päivänä; tila on This site is currently moving → espanjaopas.fi. Vanha property ja sen historiatiedot säilytetään. Seuraa edelleen Sitemaps- ja Page indexing -raportteja; sitemapin käsittely ei takaa sivujen indeksointia. [Googlen sitemap-ohje](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
2. Käytä URL inspection -työkalua etusivun ja tärkeimpien laskeutumissivujen tilan lukemiseen. Älä käytä Request indexing -painiketta (käyttäjän pysyvä ohje; kiintiö ylittyy). Tarkista canonicalit, crawl- ja indexing-virheet sekä löytyneiden sivujen tila.
3. Performance-raportista voi seurata näyttökertoja, klikkauksia, CTR:ää, keskimääräistä sijaintia ja hakukyselyjä sekä laskeutumissivuja. Tuloksia ei pidä olettaa ennen kuin ne näkyvät raportissa.

## Mittaussuunnitelma ja mitä ei vielä mitata

- **Indeksointi/sitemap:** uuden domainin omistajuus ja sitemapin Success-tila (35 sivua) varmistettiin 28.11.2026. Tämä ei tarkoita, että kaikki sivut olisivat jo indeksoituja tai että aiemmat hakumittarit siirtyisivät uuteen raporttiin.
- **Hakutulokset:** tarkista Performance-raportista impressions/clicks/queries/pages sekä ajan myötä CTR. Tämänhetkisiä lukuja ei ole tarkistettu eikä niitä päätellä lähdekoodista.
- **Budjettilaskurin käyttö:** tällä hetkellä ei mitata. Search Console näyttää budjettisivun haku- ja laskeutumissivutietoja, ei lomakkeen käyttöä. Jos erillinen mittaus myöhemmin hyväksytään, mittaa korkeintaan laskurin aloitus/laskentatapahtuma suostumus- ja tietosuojaratkaisun jälkeen; älä koskaan lähetä euroarvoja, matkan päivämääriä tai muita lomakekenttien sisältöjä analytiikkaan.
- **Mainoslinkit:** Interhomen syvälinkit ja sivukohtaiset TradeTracker-viitteet määritetään oppaiden ja kohdesivujen lähdetiedostoissa sekä tiedostossa `scripts/interhome-links.mjs`. EconomyBookingsin yleinen Circlewise-seurantalinkki on tiedostossa `scripts/economybookings-link.mjs`. Verkostot raportoivat klikkaukset ja varaukset omissa palveluissaan.
- **Nykyinen tila:** uuden domainin omistajuus, sitemap ja osoitteenmuutto on varmennettu 28.11.2026. Uuden domainin hakumittareita ja indeksoitumisen etenemistä ei vielä ole varmennettu. Cloudflare Web Analyticsin Hosts-erittelyssä näkyi espanjaopas.fi:n käyntejä ja sivukatseluja 28.11.2026 tehdyssä tarkistuksessa. Raportti oli edelleen vanhalla sivuston nimellä. Budjettilaskurin käyttöä ei mitata. Mainoslinkkien erillinen laskenta on kuvattu alla.

### Mainoslinkit ja seuranta

Sivusto lähettää osoitteeseen /mittaus/linkki vain sivun kanonisen polun, kumppanin ja ennalta määritetyn linkkitunnisteen. Laskurin valintoja ei välitetä. Worker hyväksyy vain tunnetut yhdistelmät ja ohittaa DNT- ja GPC-pyynnöt. Tietokannan espanjaopas-linkit taulu clicks sisältää kumppanien päiväkohtaiset kokonaisluvut myös vanhoista selaimeen tallentuneista versioista. Uusi link_events erittelee saman liikenteen linkeittäin ja sisältää lisäksi viikko-ohjelmien sisäiset siirtymät (partner = 'internal'). Älä laske taulujen lukuja yhteen. Valinnainen link_views sisältää näyttöjen päiväsummat 26.12.2026 alkaen (ensimmäinen päivä vajaa). Luo se ennen julkaisua tiedostolla scripts/link-views.sql. Linkistä näkyy vähintään puolet sekunnin ajan näkyvällä välilehdellä. Kukin sijoittelu lasketaan kerran sivulatausta kohti. Nopea avaus voi jäädä ilman näyttöä. Tarkista selaimen tapahtumat komennolla python scripts/check-javea.py. Testi estää ulkoiset kutsut ja mittauksen lähetyksen. Aikavyöhyke on UTC. Kyse on avauksista, joihin estot, robotit ja keskeytyneet pyynnöt vaikuttavat. Vahvistetut varaukset tarkistetaan verkostojen raporteista.

Uudessa ympäristössä luo erittelytaulu ennen julkaisua tiedostolla scripts/link-events.sql. Tuotannossa se on luotu 21.12.2026. Hae viimeiset 28 täyttä päivää D1 Consolessa seuraavasti.

```sql
SELECT page, partner, category, placement, section, SUM(hits) AS openings
FROM link_events
WHERE day >= date('now','-28 days') AND day < date('now')
GROUP BY page, partner, category, placement, section
ORDER BY openings DESC;
```

Linkkejä muutettaessa generoi sivut ja aja `node scripts/check-partners.mjs --write` sekä `node scripts/check-partners.mjs`. Viikoittainen GitHub Actions -tarkistus avaa suorat tuotesivut ilman seurantaa. Tarkista varoitukset selaimella ja puuttuvat kohdeosoitteet kumppaniverkostossa. Tee GSC-vertailu kokonaisilta 7 ja 28 päivän jaksoilta. Tarkista ensin, milloin Google näki uudet otsikot.

## Avoimet tietotäydennykset ja ylläpito

- Julkinen korjaus- ja tietosuojakanava on `nettisaitit@gmail.com`. Ylläpitäjän henkilönimeä ei ole vahvistettu; älä päättele sitä Git-tiedoista.
- Tarkista vuokrausta koskevat lakilinkit ja omaan tilanteeseen soveltuvat viranomaisohjeet uudelleen; yleisopas ei ole juridinen tarkistus.
- Varmista kaikki vuokraraporttien syyskuu 2026 arvot uudestaan, jos julkaisu siirtyy tai raportointi päivittyy. Päivitä taulukko ja lähderekisteri yhdessä.
- Ensisijainen canonical-origin on `https://espanjaopas.fi/`; pidä generaattorit, HTML, sitemapit, robots.txt ja tarkistin samassa originissa.
- Harkitse omistajan tarkistusta kaupungin arjen kuvauksiin sekä kunkin lainatun kuvan käyttöön ennen kaupallista muutosta. Sivuston kuvat ovat peräisin useista lähteistä, kuten Unsplashista ja Wikimedia Commonsista. Kuvatiedostojen lähteet, tekijätiedot ja käyttöoikeudet on dokumentoitu `IMAGE-SOURCES.md`-tiedostossa; yksittäisten kuvien lisenssit ja attribuutiovaatimukset vaihtelevat lähteen mukaan.

### Kohdevertailun ylläpito

Kohteiden lyhyet arjen vinkit, vaihtoehtoiset kohteet ja pysäkkikarttojen ankkurit ovat tiedostossa `public/assets/travel-notes.mjs`. Muutosten jälkeen päivitä sekä kohteet että oppaat ja aja tarkistukset.

```sh
node scripts/generate-destination-pages.mjs
node scripts/generate-organic-guides.mjs
node scripts/check-site.mjs
```

Etusivun vertailulinkissä `kohteet` sisältää enintään neljä tunnistetta pilkuilla eroteltuina. `kuukausi` on luku 1–12. Käytä valmiissa vertailussa ankkuria `#comparison-results` ja kohteiden valinnassa `#comparison-app`. Kohdeoppaan kahden kuukauden vertailuun voi linkittää esimerkiksi osoitteella `/kohteet/torrevieja/?kuukausi=5&vertaa=9#kuukausivertailu`.

## Maaliskuun vertailu

Aja `python -X utf8 scripts/check-march-climate.py` tarkistaaksesi, vastaavatko neljän NOAA GHCN-Daily -aseman 2002–2026 maaliskuun TMAX-havainnot tiedostoa `scripts/march-stations.json`. Kynnys on aidosti yli 20 °C. Puuttuvat ja laaduntarkastuksessa hylätyt päivät jätetään pois. Tarkista lähteen muutokset ennen tilastojen päivitystä ja vaihda tapahtumavuosi päivämäärineen seuraavan kauden alkaessa.

Aja `python -X utf8 scripts/check-march.py` paikallisesti ja julkaisun jälkeen valitsimella `--live`. Vaihtoehtoina ovat myös `--webkit` ja `--chrome` (Edge). Testi pysäyttää kumppaniliikenteen ja mittaukset. Laskurin hintatiedot kulkevat kertakäyttöisesti saman välilehden istuntomuistissa enintään kymmenen minuutin ajan. Niitä ei lähetetä tapahtumamittaukseen.

## Kumppaniraportti

Aja paikallisesti PowerShell 7:ssä. Pidä lähtötiedostot ja raportti julkaisuhakemiston ja Gitin ulkopuolella.

```powershell
node scripts/channel-report.mjs 2026-11-22 2026-12-19 ../gscG.json ../d1G.json ../tpG.json > ../report.html
```

- GSC on samalle aikavälille rajattu JSON-taulukko riveistä `[polku, näyttökerrat, klikkaukset, sijoitus]`. Käytä kanonista polkua ilman verkkotunnusta.
- D1 on taulukko `[clicks, link_events, link_views]`, jossa kumpikin osa sisältää vastaavan taulun rivit objekteina. Päiväsummat alkavat 20.12.2026 ja linkkierittely 21.12.2026 UTC. Älä laske taulujen lukuja yhteen.
- Hae Travelpayouts vain paikallisen Invoke-Travelpayouts.ps1-apurin Report-toiminnolla EspanjaOpas-projektille. Vie JSON-taulukkoon tapahtumarivit kenttineen `date, campaign_name_en, type, sub_id, is_bot, paid_profit_eur, processing_profit_eur, traffic_source`. Kohdistus perustuu sivuston yksilöllisiin sub_id-tunnuksiin.
- Muiden verkostojen erillisen JSON-tiedoston voi antaa viimeisenä argumenttina. Rivin kentät ovat `day, page, partner, placement, openings, paidEUR`. Älä tuo samoja tapahtumia kahteen kertaan.
- Tarkista tunnisteet ja laskureiden toiminta komennoilla `node scripts/check-partners.mjs` ja `node scripts/check-events.mjs`. Jälkimmäinen käyttää muistissa toimivaa testitietokantaa.
- CJ:n Expedia-riveillä placement on sid ja TradeTrackerin Interhome-riveillä r. Käytä päivää ja tunnistetta kohti yhtä riviä. Anna openings kokonaislukuna ja paidEUR euromääränä. Jos yksilöllinen tunniste vastaa vain yhtä linkkiä, page voidaan jättää pois. Älä kohdista kampanjan kokonaissummaa yksittäiseen linkkiin. Puuttuva raportti merkitään majoitustaulukossa viivalla.
- Vertailu laskee saman päivän ja sijoittelun mahdollisille osumille ylärajan käyttämällä pienempää avaus- ja ohjausmäärää. Vain TP -ohjaukset eritellään 27.12.2026 alkaen näyttöjen perusteella, kun täydellinen link_views-aineisto on mukana. Puuttuva näyttö ei todista automaattista liikennettä.
- Aja raportin rajauksille `node scripts/check-channel-quality.mjs`. Päiväkohtainen erittely näyttää erikseen sivuston avaukset, Travelpayoutsin ohjaukset ja verkoston bottiluokituksen. Oranssi rivi ei yksin osoita bottiliikennettä. Sadan näytön suhdeluku lasketaan vain saman sijoittelun omista avauksista ja näytöistä 27.12.2026 alkaen. Mukana on nopeita ja toistuvia avauksia. Valitse päättynyt raportointijakso.
- Worker ohittaa esilataukset ja Cloudflaren vahvistamiksi boteiksi merkitsemät pyynnöt, jos tieto on saatavilla. Mittaus ei tallenna laitteen tietoja tai päättele kävijän aitoutta maasta.
- Alicante-opas käyttää tiedostoja `scripts/alicante-areas.mjs`, `scripts/alicante-day.mjs` ja `scripts/outing-data.mjs`. Aja projektin juuresta `python scripts/check-alicante.py` tai julkaisun jälkeen `python scripts/check-alicante.py --live`. Testi pysäyttää mittauspyynnöt ja ulkoiset siirtymät selaimessa.

### Lentoasemareitit ja mittauksen tarkistus

- `scripts/airport-board.mjs` kokoaa oppaiden ja kuljetusvertailun reitit. Seitsemän reitin laskenta on tiedostossa `public/assets/airport-routes.mjs`. Jávean kahdeksas linkki avaa erillisen vertailun. Tarkista ajat ja hinnat lähteistä, kun päivität oppaita.
- Aja `python scripts/check-airport-board.py` ja julkaisun jälkeen sama komento valitsimella `--live`. Testi estää ulkoiset siirtymät ja mittauspyynnöt.
- Sääkalenterin valinnat jaetaan muodossa `#saakalenteri?kohde=aguilas&kk=7`. Worker ohjaa vanhat kyselyt pysyvästi ja jättää muut parametrit osoitteen kyselyosaan. Pidä polku mukana asetuksessa `run_worker_first`.
- Yksityinen `channel-report.mjs` yhdistää päivän, sivun, kumppanin ja sijoittelun vain, jos Travelpayoutsin tunniste on yksiselitteinen. Valinnainen `created_at_hour` kertoo ohjausten jakaumasta verkoston ajassa. Yhteinen päivä ja linkki eivät osoita, että kyseessä olisi sama käynti. Älä julkaise aineistoja sivustolla.

### Jávean kartta

Tiedosto `scripts/javea-map.mjs` tuottaa majoitusalueet, bussiaseman, kahdeksan kenttäkyydin maamerkkiä ja kävelyreitit. `scripts/holiday-choices.mjs` lisää aluekuvaukset ja nykyisen majoitushaun. Pisteiden paikat lasketaan IGN-kartan rajauksesta. Nimet ja numerot sijoitetaan erikseen, jotta niihin voi osua puhelimella. `public/assets/javea-map.mjs` vaihtaa näkymää ja säilyttää valinnan ankkurissa. Alueiden vanhat linkit `#alue-1`–`#alue-3` toimivat edelleen. Ilman JavaScriptiä reitit näkyvät luettelona.

Aja `python scripts/check-javea.py` ja `python scripts/check-javea.py --webkit`. Lisää `--live` tarkistaaksesi tuotannon. Testi estää ulkoiset siirtymät ja mittauspyynnöt. Tarkista lähteiden muutokset erityisesti ennen kenttäpysäkkien, kävelymatkojen tai lippuhinnan päivittämistä.

## Almería ja Almerimar

Reittien lähteet ja mittaustapa ovat tiedostossa SOURCES.md. `scripts/lei-neighborhoods.mjs` piirtää reitit IGN-kartoille tiedostosta `scripts/lei-routes.mjs`. `scripts/lei.mjs` kokoaa kenttäyhteydet. Kaikki reittilinkit ja vertailun ohjeet toimivat ilman JavaScriptiä. Kartan valinnat ja laskurit toimivat selaimessa, hintoja ei lähetetä palvelimelle.

Aja `python scripts/check-lei.py` ja `python scripts/check-lei.py --webkit`. Lisää `--live` tuotannon tarkistukseen. Selainkokeet estävät ulkoiset siirtymät ja sieppaavat mittauspyynnöt paikallisesti.

## Talviloman kohteet ja hinnat

Tammi–maaliskuun vertailu syntyy tiedostosta `scripts/winter-choice.mjs`. Käytä vain EspanjaOpas-projektille hyväksyttyjä linkkejä ja omia tunnisteita kullekin oppaalle. `eo_wm1_`, `eo_wm2_` ja `eo_wm3_` viittaavat oppaaseen riippumatta siitä, minkä kuukauden lukija valitsee. Tarkista hintojen esimerkit ja joukkoliikenteen raja samalla kun päivität oppaita. Majoitushinta koskee koko seuruetta ja kaikkia öitä. Ruokapäiviä on yksi enemmän kuin öitä.

Aja `node scripts/generate-organic-guides.mjs`, `node scripts/check-partners.mjs --write`, `node scripts/check-channel-quality.mjs`, `node scripts/check-events.mjs` ja `node scripts/check-site.mjs`. Selaintestit ovat `python scripts/check-winter-choice.py --all-ads` ja `python scripts/check-winter-choice.py --webkit`. Lisää `--live` tuotannossa. Mainosklikkaukset ja mittauspyynnöt siepataan testissä.

Sisäinen channel-report näyttää talviloman tapahtumat oppaittain. Vaihe lasketaan kerran sivun latausta kohti. Nähty tarkoittaa, että vähintään puolet vertailun otsikosta oli näkyvissä. Mainokseen tarkoittaa ensimmäistä kumppanilinkin avausta vertailussa. Avaukset sisältävät myös toistot. Budjettiin tarkoittaa siirron käynnistymistä selaimen tallennuksen onnistuttua. Ensimmäinen kokonainen mittauspäivä on 1.1.2027 UTC. Älä tulkitse lukuja käyttäjiksi. Travelpayoutsin tuntitarkistuksessa käytetään created_at_hour-kenttää. Älä yhdistä eri ajanjaksojen lukuja tai kohdista CJ:n tai TradeTrackerin kampanjasummia yksittäisille sivuille.
