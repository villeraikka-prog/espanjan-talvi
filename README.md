# Espanjaopas

Suomenkielinen staattinen opas Espanjan-matkoihin ja pidempään oleskeluun eri vuodenaikoina. Kohdevalikoimassa on 24 paikkaa Manner-Espanjassa, ja talvehtimisesta on oma käytännön opas. Ensisijainen tuotanto-osoite on [espanjaopas.fi](https://espanjaopas.fi/), ja hosting on Vercelissä; tämän repositorion GitHub-etärepo on [villeraikka-prog/espanjan-talvi](https://github.com/villeraikka-prog/espanjan-talvi). Search Consolen `espanjaopas.fi`-domain-propertyn omistajuus vahvistettiin DNS-TXT:llä 28.11.2026. Uusi sitemap on Success (35 löydettyä sivua), ja vanhan Netlify-propertyn osoitteenmuutos on käynnistetty. Cloudflare Web Analytics -tagi on koodissa paikallisen version kaikilla 46 indeksoitavalla HTML-sivulla. Raportissa näkyi espanjaopas.fi:n käyntejä ja sivukatseluja 28.11.2026. Cloudflaren asetuksia tai infrastruktuuritason lokitus- ja säilytyskäytäntöjä ei ole itsenäisesti varmennettu. Sivusto julkaistaan staattisena `public/`-hakemistosta. Vercelin build-komento tarkistaa generaattorien tuotokset ja sivuston ennen julkaisua. Kun budjettilaskurin JavaScript-moduuli toimii, se käsittelee syötteet selaimessa ja estää lomakkeen tavallisen lähetyksen. HTML-lomake ei määritä `method`-arvoa, joten jos JavaScript ei toimi, selaimen oletusarvoinen GET-lähetys voi liittää nimetyt kenttäarvot URL:iin. Paikallisessa projektissa ei ole omaa backendia, kirjautumista tai uutiskirjettä. Osa majoitusoppaista sisältää merkittyjä TradeTracker-mainoslinkkejä.

## Rakenne

- `public/` — julkaistava sivusto: HTML-sivut, CSS, paikalliset kuvat, favicon, selainpuolen budjettilaskuri, `robots.txt` ja `sitemap.xml`.
- `scripts/check-site.mjs` — staattinen tarkistin: sivujen metatiedot, canonicals, sisäiset linkit ja kuvat, sitemap sekä budjettilaskurin laskenta ja reunatapaukset.
- `SOURCES.md` — ilmasto-, vuokra-, liikkumis-, hallinto-, julkaisu- ja mittauslähteiden rekisteri.
- `IMAGE-SOURCES.md` — kuvien lähdesivut, kuvaajat, käyttöehdot ja paikalliset tiedostot.
- Tutkimuskansiossa olevia alkuperäisiä raportteja ei ole muokattu.

Sivuston arkkitehtuuri on HTML/CSS/JavaScript ilman palvelinpuolen sovellusta tai riippuvuuksien asennusta. Vercelin julkaistava hakemisto on `public/`; versionhallittu `vercel.json` määrittää staattisen julkaisun ja tarkistuskomennon ilman riippuvuuksien asennusta. Kohdesivujen generaattori ylläpitää staattista hakemistoa ja profiileja, ja se ajetaan ennen näiden sivujen julkaisemista. Kun laskurin JavaScript toimii, laskenta tapahtuu käyttäjän selaimessa. Tämän repositorion lomakkeen tavallinen GET-varatapa voi JavaScriptin puuttuessa liittää syötteet URL:iin. Tässä projektikoodissa ei ole omaa backendia, CMS:ää, tietokantaa tai ulkoisia kuvapyyntöjä.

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

- `/` — etusivu ja interaktiivinen vertailutyökalu 24 kohteelle; matkakuukausi vaihtaa kaikkien valittujen kohteiden AEMET- ja NOAA/OISST-luvut. Oletuksena näkyy kuluva kuukausi. Kuukauden ja enintään neljä kohdetta voi jakaa osoitteella, esimerkiksi `/?kuukausi=5&kohteet=alicante,malaga,valencia#comparison-app`. Pitkäaikaisen vuokrauksen ilmoitusindeksi säilyy samana eri kuukausina.
- `/kohteet/` ja `/kohteet/{slug}/` — 24 kohteen alueittain ryhmitelty hakemisto ja yksilölliset profiilit.
- `/vuokraus/` — asunnon talvikunto, kysymykset ennen maksua, vertailupohja sekä virallinen lakilähde.
- `/budjetti/` — selaimessa toimiva henkilökohtainen laskuri 1–2 matkustajalle ja 1–6 kuukaudelle; kulukentät ovat aluksi tyhjiä. Käyttäjä voi halutessaan kokeilla kuvitteellista esimerkkiä tyhjässä laskurissa.
- `/elinkustannukset/` — alueelliset ja kansalliset elinkustannusindikaattorit sekä vuokraindeksit; ei kokonaistulos-pistemäärää.
- `/talvehtiminen-espanjassa/` — 1–6 kuukauden suunnittelupolku, aikajana, talvikodin tarkistus, liikkuminen sekä viranomaislinkit.
- `/artikkelit/` — matkaoppaiden hakemisto. Hakemistossa on Costa Blancan alueopas sekä omat oppaat Alicantessa liikkumiseen ja Torreviejan majoitusalueisiin. Touko- ja syyskuun oppaiden ilmastotaulukot muodostuvat samoista AEMET- ja NOAA/OISST-aineistoista kuin etusivun vertailu.
- `/espanja-ilman-autoa/` — 24 kohteen toimituksellinen käveltävyys-, joukkoliikenne- ja lentoasemalähteiden vertailu ilman yhdistettyä autottomuuspistettä.
- `/alicante-vai-torrevieja/` — syventävä kahden Costa Blancan kaupungin päätösopas.
- `/palvelut-ja-linkit/` — viranomais- ja arjen palvelulinkkejä.
- `/toimitusperiaatteet/` ja `/tietosuoja/` — sivuston rajat, lähteet ja tietosuojakuvaus.
- `/aluevertailu/` — vanha reitti ohjataan uudelleen etusivulle.

Paikallisen version kaikilla 46 indeksoitavalla URL-osoitteella on oma sivu ja itseensä osoittava canonical. `public/sitemap.xml` sisältää kaikki 46 kanonista sivua eikä listaa noindex- tai uudelleenohjattuja reittejä. `public/sitemap-google.xml` on vaihtoehtoinen, sisällöltään identtinen sitemap. Vanha `/aluevertailu/`-osoite ohjataan etusivulle Vercelin `vercel.json`-säännöillä ja Netlifyn `public/_redirects`-säännöillä. `robots.txt` osoittaa ensisijaiseen sitemap-tiedostoon. SEO-URL-osoitteiden ensisijainen origin on `https://espanjaopas.fi/`; originin vaihtuessa päivitä HTML:n canonical- ja `og:url`-arvot, molemmat sitemap-tiedostot, robots.txt sekä tarkistusskriptin origin yhdessä.

## Lähteet ja päiväykset

`SOURCES.md` sisältää kahdeksan AEMET-aseman tunnisteet, vertailukaudet, kuukausisarjat ja niiden lähde- sekä CSV-URL:t; lisäksi kunkin kaupungin Idealista-syyskuun 2026 arvon ja kaupunkiraportin. Kunkin taulukon rivit on linkitetty lähteeseen myös sivulla. Idealistan lukua kuvataan vain ilmoitustarjonnan €/m²-mittarina: sitä ei kerrota talvikauden kalustetun vuokrauksen hinnalla. Tällaisesta vertailukelpoisesta kausivuokrasta, sähköstä, internetistä tai vakuudesta ei esitetä yleishintaa.

Kaupunki- ja liikkumiskuvaukset linkittävät paikalliseen liikenneviranomaiseen tai operaattoriin. Aikatauluja tai taksoja ei kovakoodata, koska ne muuttuvat. Vuokra- ja viranomaisväitteet on rajattu ja BOE:n tekstit linkitetään suoraan; yksittäisiä sopimuksia ei tulkita.

Kuvat on kopioitu paikallisesti `public/assets/`-kansioon, pienennettyä JPEG-resoluutiota käyttäen, ja sivut valitsevat `srcset`-kautta 700 tai 1 400 pikselin version. Tekijät ja kuvasivut on hyvän tavan mukaisesti krediitoitu kuvateksteissä. Lisenssien tiedot ovat [IMAGE-SOURCES.md](IMAGE-SOURCES.md).

## Vercel — tuotanto ja julkaisu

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
- **Nykyinen tila:** uuden domainin omistajuus, sitemap ja osoitteenmuutto on varmennettu 28.11.2026. Uuden domainin hakumittareita ja indeksoitumisen etenemistä ei vielä ole varmennettu. Cloudflare Web Analyticsin Hosts-erittelyssä näkyi espanjaopas.fi:n käyntejä ja sivukatseluja 28.11.2026 tehdyssä tarkistuksessa. Raportti oli edelleen vanhalla sivuston nimellä. Budjettilaskurin käyttöä tai mainoslinkkien klikkauksia ei mitata erillisinä tapahtumina sivuston omassa analytiikassa.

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
