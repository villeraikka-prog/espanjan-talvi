# Lähderekisteri — Espanjaopas

Sisältölähteet tarkistettu 27.10.2026; ilmastokattavuuden lisäykset tarkistettu 28.10.2026; kuvalähteiden tarkistuspäivät on merkitty erikseen kuvalähteiden osioon. Aikaan sidotut markkina-, hallinto- ja liikennetiedot pitää tarkistaa uudelleen ennen julkista julkaisua. Tutkimuskansion alkuperäisiä raportteja ei ole muutettu.

## Ilmastonormaalit — AEMET

Kaikki taulukon ilmastoarvot on poimittu AEMETin asemasivun kuukausitaulukosta ja sen CSV-viennistä. Sivun ilmastonormaalien sarakkeet ovat: T = kuukauden keskilämpötila, TM = vuorokauden keskimääräinen ylin lämpötila, Tm = vuorokauden keskimääräinen alin lämpötila, R = sademäärä millimetreinä kuukaudessa, I = auringonpaistetunnit kuukaudessa. Lämpötilojen yksikkö on °C. AEMETin asematieto ja ilmoitettu vertailukausi kuuluvat jokaiseen datariviin; asemat eivät ole samanlaisia kaupunkien sisäisiä mittauspisteitä. AEMETin taulukon viiva tarkoittaa puuttuvaa arvoa, ei nollaa.

| Taulukossa käytetty kohde/rajaus | AEMET-asema; indeksi; korkeus | Vertailukausi | Sarjat sivulla | Kuukausidata ja virallinen lähde |
|---|---|---:|---|---|
| Alicante / Alacant (kaupunkiasema) | Alacant/Alicante; 8025; 81 m | 1981–2010 | T, TM, Tm, R, I | [AEMET-asemasivu](https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=8025) · [CSV](https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos_alicante.csv?k=and&l=8025) |
| Alicante-Elche (lentoasema, Elchen kunta) | Alicante-Elche Aeropuerto; 8019; 43 m | 1981–2010 | T, TM, Tm, R, I | [AEMET-asemasivu](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?k=val&l=8019) · [CSV](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos_alicante-elche-aeropuerto.csv?k=val&l=8019) |
| Málaga (lentoasema; ei Málaga Centro) | Málaga Aeropuerto; 6155A; 7 m | 1981–2010 | T, TM, Tm, R, I | [AEMET-asemasivu](https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=6155A) · [CSV](https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos_malaga-aeropuerto.csv?k=and&l=6155A) |
| Valencia / València (kaupunkiasema) | València; 8416; 13 m | 1981–2010 | T, TM, Tm, R, I | [AEMET-asemasivu](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=8416) · [CSV](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos_valencia.csv?k=val&l=8416) |
| Almería (lentoasema) | Almería Aeropuerto; 6325O; 21 m | 1981–2010 | T, TM, Tm, R, I | [AEMET-asemasivu](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=6325O) · [CSV](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos_almeria-aeropuerto.csv?k=and&l=6325O) |
| Murcia (kaupunkiasema) | Murcia; 7178I; 62 m | 1984–2010 | T, TM, Tm, R, I | [AEMET-asemasivu](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=7178I) · [CSV](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos_murcia.csv?k=mur&l=7178I) |
| Cádiz (kaupunkiasema) | Cádiz; 5973; 2 m | 1981–2010 | T, TM, Tm, R, I | [AEMET-asemasivu](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=5973) · [CSV](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos_cadiz.csv?k=and&l=5973) |
| Huelva (kaupungin Ronda Este; ei rantamittaus) | Huelva, Ronda Este; 4642E; 18 m | 1984–2010 | T, TM, Tm, R, I | [AEMET-asemasivu](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=4642E) · [CSV](https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos_huelva-ronda-este.csv?k=and&l=4642E) |

AEMET-taulukko esittää vertailukelpoiset kuukausiarvot asemakohtaisesti. Alicante-Elche ja Málaga ovat lentoasemia; Almerían taulukko käyttää lentoasemaa. Niitä ei nimetä täsmällisiksi kaupunki- tai asunto-olosuhteiksi. Huelvan Ronda Este on kaupungissa eikä rannikolla. Aluevertailun 24 profiilin tammikuun päivän ylin (TM) ja yön alin (Tm) näytetään nimetyn aseman historiallisina normaalilukemina: jos kohteella ei ole omaa tässä rekisterissä olevaa asemaa, käytetään alla olevaa alueellista vertailuasemaa. Arvoja ei interpoloida eikä nimetä kohteen omaksi mittaukseksi. AEMET-normaalit ovat ilmoitetuilta kausilta, pääosin 1981–2010 (Murcia ja Huelva 1984–2010); ne eivät ole sääennusteita. Cádiz-aseman AEMET-taulukossa heinä- ja elokuun I-arvo puuttuu. Sivulle ei ole laskettu tai täytetty puuttuvaa arvoa.

### AEMET-asema aluevertailun profiileittain

Kaupunkiasema tarkoittaa profiilin kanssa samannimistä AEMET-asemaa, lentoasema lentoasemalla sijaitsevaa asemaa ja alueellinen aluevertailuun valittua vertailuasemaa. Alueellinen arvo on aina lähteessä nimetyn aseman oma normaalilukema, ei kohteelle laskettu arvio. Taulukon asema-ID:t ja kaudet viittaavat yllä oleviin AEMET-asemasivuihin.

| Profiili | Käytetty asema | Tulkinta |
|---|---|---|
| Alicante / Alacant | 8025, Alicante / Alacant | Kaupunkiasema |
| Torrevieja | 8019, Alicante-Elche Aeropuerto | Alueellinen vertailuasema |
| Benidorm | 8025, Alicante / Alacant | Alueellinen vertailuasema |
| Orihuela Costa | 8019, Alicante-Elche Aeropuerto | Alueellinen vertailuasema |
| Guardamar del Segura | 8019, Alicante-Elche Aeropuerto | Alueellinen vertailuasema |
| Dénia | 8416, València | Alueellinen vertailuasema |
| Jávea / Xàbia | 8025, Alicante / Alacant | Alueellinen vertailuasema |
| Calp / Calpe | 8025, Alicante / Alacant | Alueellinen vertailuasema |
| Málaga | 6155A, Málaga Aeropuerto | Lentoasema |
| Fuengirola | 6155A, Málaga Aeropuerto | Alueellinen vertailuasema |
| Cartagena | 7178I, Murcia | Alueellinen vertailuasema |
| Los Alcázares | 7178I, Murcia | Alueellinen vertailuasema |
| San Pedro del Pinatar | 7178I, Murcia | Alueellinen vertailuasema |
| La Manga del Mar Menor | 7178I, Murcia | Alueellinen vertailuasema |
| Puerto de Mazarrón | 7178I, Murcia | Alueellinen vertailuasema |
| Águilas | 6325O, Almería Aeropuerto | Alueellinen vertailuasema |
| Almería | 6325O, Almería Aeropuerto | Lentoasema |
| Roquetas de Mar | 6325O, Almería Aeropuerto | Alueellinen vertailuasema |
| Almerimar | 6325O, Almería Aeropuerto | Alueellinen vertailuasema |
| Vera | 6325O, Almería Aeropuerto | Alueellinen vertailuasema |
| Valencia / València | 8416, València | Kaupunkiasema |
| Murcia | 7178I, Murcia | Kaupunkiasema |
| Cádiz | 5973, Cádiz | Kaupunkiasema |
| Huelva | 4642E, Huelva, Ronda Este | Kaupunkiasema; ei rantamittaus |

## Meriveden pintalämpötila — NOAA OISST

Lähde on NOAA/NCEI:n OISST AVHRR-only v2.1:n kuukausittainen normaalitaso 1991–2020. Etusivun 12 kuukauden arvot luettiin [NOAA PSL:n 0,25° OPeNDAP-aineistosta](https://psl.noaa.gov/thredds/dodsC/Datasets/noaa.oisst.v2.highres/sst.mon.ltm.1991-2020.nc.html). Muuttuja on `sst` (°C). Jokaisessa 19 meriruudussa on 30 kelvollista vuotta jokaiselle kuukaudelle (`valid_yr_count`). Kuukausijärjestys varmistettiin aineiston `climatology_bounds`-arvoista: indeksi 0 alkaa 1.1.1991, indeksi 1 alkaa 1.2.1991. ERDDAPin ankkurivuoden kalenteriesitys voi näyttää päivämäärän edellisen kuukauden lopulla. Aiemmin tammikuuksi merkityt arvot haettiin indeksistä 1; tammikuun luvut ja lähdelinkit on oikaistu indeksiin 0. Näkyvä arvo pyöristetään lähimpään kokonaisasteeseen. Vertailusolut linkittävät [NOAA ERDDAPiin](https://comet.nefsc.noaa.gov/erddap/griddap/noaa_psl_55a2_880b_1f29.html) valitulle kuukaudelle ja ruudulle.

Ruudukko kuvaa laajempaa merialuetta, ei rantaveden paikallista lämpötilaa. 0,25° resoluutio ei erota yksittäisiä rantoja eikä Mar Menorin laguunia. Los Alcázaresin ja La Mangan kohdalla käytetään Mar Menorin kaakkoispuolen Välimerta, ei laguunin sisäosaa. Murcian sisämaakaupungille esitetään lähirannikon meriruutu vertailutietona, ei Murcian mittauspisteenä. Toistuvat tai lähekkäiset koordinaatit tarkoittavat, että profiilit käyttävät samaa ruutua.

| Profiili | NOAA-ruudun keskipiste (leveys, pituus) | Tammikuu, °C (pyöristetty) |
|---|---:|---:|
| Alicante / Alacant | 38,375; −0,375 | 15 |
| Torrevieja | 37,875; −0,625 | 15 |
| Benidorm | 38,375; −0,125 | 15 |
| Orihuela Costa | 37,875; −0,625 | 15 |
| Guardamar del Segura | 38,125; −0,625 | 15 |
| Dénia | 38,875; 0,125 | 14 |
| Jávea / Xàbia | 38,875; 0,125 | 14 |
| Calp / Calpe | 38,625; 0,125 | 15 |
| Málaga | 36,625; −4,375 | 15 |
| Fuengirola | 36,375; −4,625 | 16 |
| Cartagena | 37,375; −0,875 | 15 |
| Los Alcázares | 37,625; −0,625 | 15 |
| San Pedro del Pinatar | 37,875; −0,625 | 15 |
| La Manga del Mar Menor | 37,625; −0,625 | 15 |
| Puerto de Mazarrón | 37,375; −1,375 | 15 |
| Águilas | 37,375; −1,625 | 15 |
| Almería | 36,625; −2,375 | 15 |
| Roquetas de Mar | 36,625; −2,625 | 15 |
| Almerimar | 36,625; −2,875 | 15 |
| Vera | 37,125; −1,875 | 15 |
| Valencia / València | 39,375; −0,125 | 14 |
| Murcia (lähirannikko) | 37,875; −0,625 | 15 |
| Cádiz | 36,625; −6,375 | 16 |
| Huelva | 37,125; −6,875 | 15 |

Kuukausisarjat ja kattavuus tarkistettu 29.11.2026. Käyttöliittymän kokonaisasteet kuvaavat historiallista normaalitasoa.

**Tarkistus 27.10.2026:** kahdeksan aseman kaikkien kuukausien T-, TM-, Tm-, R- ja I-arvot (yhteensä 480 solua) verrattiin linkitettyihin AEMETin CSV-vienteihin. Arvot täsmäsivät; Cádiz-aseman puuttuvat heinä- ja elokuun I-arvot säilytettiin puuttuvina.

## Vuokraindeksi — Idealista

Alla olevat luvut ovat Idealistan syyskuun 2026 kaupunki- tai aluekohtaisia vuokrailmoitusten pyyntihintaindeksejä (€/m²/kk). Vuonna 2026 päivitetty menetelmä suodattaa tavanomaisen asuntomarkkinan indeksistä kausi- ja lomavuokraukseen tarkoitetut ilmoitukset. Indeksi ei ole toteutunut vuokra eikä yksittäisen kalustetun talvikauden asunnon tarjoushinta. Raportin alue voi olla kunta tai sitä pienempi paikallisuus tai rannikkoalue.

| Kaupunki tai vertailualue | Syyskuu 2026, €/m²/kk | Idealistan kohde- tai alueraportti |
|---|---:|---|
| Alicante / Alacant | 13,9 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/alicante-alacant/) |
| Torrevieja | 12,7 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/torrevieja/) |
| Benidorm | 17,7 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/benidorm/) |
| Orihuela Costa (Orihuelan kunnan rannikkoalue) | 13,2 | [Alueraportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/orihuela/orihuela-costa/) |
| Guardamar del Segura | 11,4 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/guardamar-del-segura/) |
| Dénia | 13,9 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/denia/) |
| Jávea / Xàbia | 15,4 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/javea-xabia/) |
| Calp / Calpe | 15,0 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/alicante/calpe/) |
| Málaga | 16,5 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/malaga-provincia/malaga/) |
| Fuengirola | 17,2 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/malaga-provincia/fuengirola/) |
| Almería | 9,4 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/almeria-provincia/almeria/) |
| Valencia / València | 16,3 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/comunitat-valenciana/valencia-provincia/valencia/) |
| Murcia | 9,9 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/murcia/) |
| Cádiz | 12,4 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/cadiz-provincia/cadiz/) |
| Huelva | 10,7 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/huelva-provincia/huelva/) |
| Cartagena | 9,4 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/cartagena/) |
| Los Alcázares | 10,5 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/los-alcazares/) |
| San Pedro del Pinatar | 10,2 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/san-pedro-del-pinatar/) |
| La Manga del Mar Menor (rannikkoalue, ei kunta) | 11,7 | [Alueraportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/la-manga-del-mar-menor/) |
| Puerto de Mazarrón (Mazarrónin kunnan rannikkokohde) | 10,8 | [Alueraportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/mazarron/puerto-de-mazarron/) |
| Águilas | 8,3 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/murcia-region/murcia-provincia/aguilas/) |
| Roquetas de Mar | 9,2 | [Kuntaraportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/almeria-provincia/roquetas-de-mar/) |
| Almerimar (El Ejidon kunnan rannikkopaikallisuus) | 9,4 | [Alueraportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/almeria-provincia/el-ejido/almerimar/) |
| Vera | 9,5 | [Raportti](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/andalucia/almeria-provincia/vera/) |

Costa Blancan vuokraindeksivertailussa on kahdeksan valittua riviä. Orihuela Costa on Orihuelan kunnan rannikkoalue, ei itsenäinen kunta; sen Idealista-alueindeksiä ei pidä sekoittaa Orihuela Ciudadin riviin. Jávea/Xàbian raportissa on myös erillisiä aluerivejä; vertailussa käytetään nimetyn Jávea/Xàbia-kohteen pääriviä. Costa Blancan aluekuvauksen lähteet: [Costa Blancan rannikkoalueet ja pohjois–etelä-jako](https://www.costablanca.org/es/discover/seaside/beaches), [Orihuela Costan kunnallinen rantatieto](https://www.orihuela.es/desarrollo-de-la-ciudad/costa/playas/), [Xàbian matkailun strategiasuunnitelma](https://www.xabia.org/ver/9309/Plan-Estrat%C3%A9gico-2023-2026.html) ja [Calpin Peñón d’Ifach -luonnonpuisto](https://www.calpe.es/es/descubre-calpe/espacios-naturales/pe%C3%B1on-de-ifach). Tarkistusajankohta: 28.10.2026.

Costa Cálidan kuuden kohteen rajaus perustuu rannikkokohteiden vertailuun. Cartagenan 9,4 €/m²/kk viittaa kuntatason Idealista-raporttiriviin, ei samannimiseen sisäkkäiseen alueriviin. Los Alcázaresista käytetään kuntatason 10,5 €/m²/kk -riviä; saman niminen sisäkkäinen Idealista-alue on 10,0 €/m²/kk, eikä sitä ole sekoitettu kuntalukuun. La Manga on rannikkoalue eikä kunta. Puerto de Mazarrón on Mazarrónin kunnan rannikkokohde; Mazarrónin kunnan erillistä 10,2 €/m²/kk -lukua ei sisällytetä Costa Cálidan kuuden kohteen taulukkoon. San Javierin ja Santiago de la Riberan rivejä ei lisätä tässä vaiheessa. Alueen kohdekuvaukset: [Murcian alueen rannikkokohteet](https://turismoazul.turismoregiondemurcia.es/turismoazul/es/destinos), [La Manga ja kuntarajaus](https://www.turismoregiondemurcia.es/webs/murciaturistica/documentos/1/DOCUMENTOS_1_1336.pdf), [Puerto de Mazarrónin satamatieto](https://www.turismoregiondemurcia.es/es/puerto_deportivo/puerto-deportivo-de-mazarron-1282/).

Costa de Almerían vertailussa Almería ja Roquetas de Mar esitetään kuntakohteina; Aguadulcea ei lisätä Roquetasin rinnalle, koska se on kunnan sisäinen paikallisuus. Almerimar esitetään omalla alueindeksillään El Ejidon kuntarivin sijasta. Veran indeksi on Vera-nimiseltä Idealista-alueelta, eikä sitä nimetä Vera Playan hinnaksi. Adralle ja Mojácarille ei lisätä syyskuun 2026 lukua, koska raporttisivut näyttävät ajankohdalle arvon `n.d.`. Aluekuvaukset: [Roquetas de Mar ja sen asutuskeskukset](https://www.andalucia.org/listing/roquetas-de-mar/19218102/), [Turismo El Ejido: Info Práctica](https://turismo.elejido.es/index.php/informacion/info-practica/), [Costa de Almería](https://www.andalucia.org/actividades-y-atracciones/playas/costa-de-almeria/), [Vera](https://www.andalucia.org/listing/vera/19240102/). Tarkistusajankohta: 28.10.2026.

- [Idealista: Espanjan vuokrahintaraportti, syyskuu 2026](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/report/) — julkaisuajankohta ja kaupunki-/aluearvojen taustat.
- [Idealista: menetelmäkuvaus 2026 (PDF)](https://st3.idealista.com/cms/archivos/static/price-indicator/es-metodologia-informes-de-precios-vivienda-2026.pdf?VersionId=t7nqokhgfa6VQpcM43AdTT8K3J5FSjj3&fv=lJHOzQn2&v=1556008208) — uudistetun hintaindeksin kuvaus ja kausi-/lomavuokraukseen tarkoitettujen ilmoitusten suodatus.
- [Idealista/data: metodologiadokumentti](https://st3.idealista.com/cms/archivos/metodologia-informes-de-precios-vivienda.pdf?fv=Q1YiTy17&v=1556008208) — ilmoitustarjonnan mittari, ei sopimuksissa sovittu tai maksettu vuokra. Idealista ilmoittaa myös raporttien metodologian uudistuksesta heinäkuussa 2026.

**Talvikauden vertailulähdettä ei ole vahvistettu.** Sivustolla ei julkaista “tyypillistä talvikuukausivuokraa”, vakuuden määrää, varausmaksua, sähkölaskua tai internetin kustannusta, koska vertailukelpoista, päivitettyä lähdeaineistoa ei ole koottu. Käyttäjää ohjataan vertaamaan todellisia tarjouksia samoille päiville ja pyytämään kulut kirjallisesti.

## Liikkuminen ja kaupungin arki — ensisijaiset lähteet

| Kaupunki / alue | Lähde ja mitä sillä tuetaan |
|---|---|
| Alicante | [Alicanten TAM](https://www.alicante.es/es/contenidos/transporte-alicante-metropolitano-tam) — kaupunki- ja seudun bussi-/raitiotieverkko; [TRAM d’Alacant](https://www.tramalacant.es/) — reitti- ja matkansuunnittelu. Kaupungin yleissivu voi näyttää vanhoja hintoja; sivulla ei ole hintoja lainattu. |
| Torrevieja | [Linja-autoasema](https://torrevieja.es/es/otros-lugares-interes/estacion-autobuses-torrevieja) — bussi- ja alueyhteydet; [kaupungin 13.7.2026 tiedote uudesta verkosta](https://torrevieja.es/es/noticias/2026-07-13-presentado-plano-oficial-nueva-red-transporte-urbano-torrevieja-ocho-lineas) ja [26.10.2026 tiedote reittimuutoksesta](https://torrevieja.es/es/noticias/2026-10-26-lineas-1-2-autobus-urbano-conectaran-directamente-centro-sin-transbordo) — verkko on käyttöönottovaiheessa ja muuttuu. |
| Benidorm | [TRAM d’Alacant](https://www.tramalacant.es/) — Benidormin seudun raitiotie- ja junayhteyksien reitti-/aikatarkistus. |
| Málaga ja Fuengirola | [Renfe: Cercanías Málaga](https://www.renfe.com/es/es/cercanias/cercanias-malaga/mapas) — C-1-reitti Málaga–lentoasema–Fuengirola ja ajantasaisen yhteyden tarkistus; [Fuengirolan asema](https://www.renfe.com/es/es/inspirate/estaciones/estacion-fuengirola). |
| Almería | [Almerían kaupunki: kaupunkibussit](https://almeriaciudad.es/autobuses-urbanos) ja [Surbús: linjat/reitit](https://www.surbusalmeria.es/lineas). Kaupunkisivulla linjamäärästä on päivityksiä; sisällössä ei luvata tiettyä määrää. |
| Valencia / València | [Metrovalencia / FGV](https://www.metrovalencia.es/) — virallinen verkko, reittikartta, aikataulut ja häiriöt; sivulla ei toisteta lipunhintoja. |
| Murcia | [Tranvía de Murcia](https://www.tranviademurcia.es/) — linja, pysäkit, ajankohtaiset aikataulut ja reittihaku. |
| Cádiz | [Renfe: Cercanías Cádiz](https://www.renfe.com/es/es/cercanias/cercanias-cadiz) ja [Trambahía](https://www.renfe.com/es/es/cercanias/cercanias-cadiz/tranvia-bahia-cadiz) — lähijuna- ja alueellinen raitiotieverkko. |
| Huelva | [EMTUSA](https://www.emtusahuelva.com/lineas) — kaupunkibussin linjat, reitit ja reaaliaikaiset saapumiset. |

Reitti- ja palvelukuvausten tarkoitus on kertoa, mistä käyttäjä voi tarkistaa oman matkansa. Sivusto ei julkaise pysyviä aikatauluja tai hintoja. Tarkista liikennöitsijän sivu matkustuspäivälle.

## Oleskelu, terveys, verotus ja vuokrasääntely — viralliset lähteet

- [EU Your Europe, suomeksi: oleskeluoikeus toisessa EU-maassa](https://europa.eu/youreurope/citizens/residence/residence-rights/index_fi.htm) — yleiset EU-kansalaisen oleskelutiedot.
- [Espanjan Policía Nacional: EU-kansalaisen rekisteröintitodistus](https://sede.policia.gob.es/portalCiudadano/_en/tramites_extranjeria_tramite_certificadoregistrociudadanoue.php) — virallinen asiointitiedon lähde.
- [Kela: eurooppalainen sairaanhoitokortti](https://www.kela.fi/european-health-insurance-card) — Suomen vakuutustilanteeseen liittyvä viranomaisohje.
- [Espanjan verohallinto: luonnollisen henkilön verotuksellinen asuminen](https://sede.agenciatributaria.gob.es/Sede/en_gb/ciudadanos-familias-personas-discapacidad/residencia-personas-fisicas-juridicas/residencia-personas-fisicas.html) — yksilölliseen tilanteeseen soveltuvat ohjeet.
- [BOE: Ley 29/1994, de Arrendamientos Urbanos, konsolidoitu teksti](https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003) — konsolidoitu teksti ilmoittaa viimeisimmäksi muutokseksi 7.10.2026; BOE huomauttaa konsolidoidun version olevan informatiivinen, oikeudelliseen käyttöön on tarkistettava virallinen julkaisu.
- [BOE: Real Decreto-ley 29/2026, 6.10.2026](https://www.boe.es/eli/es/rdl/2026/10/06/29/) — virallinen julkaisu 7.10.2026. Sivusto ei tulkitse yksittäisten sopimusten oikeudellista luonnetta.

## Palvelut ja linkit — hakemiston lähderekisteri

Alla olevat palvelusivut tarkistettiin 29.10.2026. Kuvaus kertoo, millaiseen käyttäjän tarkistukseen lähde soveltuu; viranomaisasioiden paikalliset ehdot, palvelujen saatavuus ja liikennetiedot on tarkistettava alkuperäiseltä tarjoajalta.

| Ryhmä | Lähde ja URL | Mitä se tukee | Tarkistettu | Huomio |
|---|---|---|---|---|
| Viranomaiset | [Espanjan hallinto: EU-kansalaisen oleskelun rekisteröinti](https://administracion.gob.es/en/tu-espacio-europeo/derechos-obligaciones/ciudadanos/residencia/obtencion-residencia/inscribirte-residente) | Menettelyn, aikarajan ja tilanteen mukaan tarvittavien asiakirjojen tarkistaminen. | 29.10.2026 | Virallinen yleisohje; yksittäinen tilanne ja paikalliset käytännöt on tarkistettava. |
| Viranomaiset | [Espanjan Policía Nacional: NIE-tunnuksen hakeminen](https://sede.policia.gob.es/portalCiudadano/_es/tramites_extranjeria_tramite_asignacion_nie.php) | NIE-tunnuksen hakemismenettely ja hakemusasiakirjat. | 29.10.2026 | Espanjankielinen virallinen menettelysivu. |
| Viranomaiset | [Espanjan hallinto: ajanvaraustiedot](https://administracion.gob.es/informacion/solicitar-cita-previa?imprimir=1) | Julkishallinnon ajanvarauksen aloituspisteet, myös ulkomaalaisasiat. | 29.10.2026 | Sivun ilmoittama päivitys 15.9.2026; kaikki menettelyt eivät käytä samaa ajanvarausjärjestelmää. |
| Padrón / paikallinen asiointi | [Torrevieja: Censo y Estadística](https://torrevieja.es/es/ciudad/atencion-al-publico-censo-estadistica) | Torreviejan padrón-asiointi ja kaupungin sähköisten menettelyjen linkit. | 29.10.2026 | Kuntakohtainen esimerkki; ei yleisohje koko Espanjaan. |
| Padrón / paikallinen asiointi | [València: padrón-toimistot](https://www.valencia.es/es/cas/oficina-del-padron-municipal) | Valèncian padrónin paikalliset palvelut, rekisteröinti ja yhteydenottokanavat. | 29.10.2026 | Kuntakohtainen esimerkki; vaatimukset ja ajanvaraus voivat poiketa muualla. |
| Terveydenhuolto | [Kela: eurooppalainen sairaanhoitokortti](https://www.kela.fi/eurooppalainen-sairaanhoitokortti) | Kortin tarkoitus, käyttö ja Suomen vastuu hoitokustannuksista. | 29.10.2026 | Oikeus korttiin riippuu siitä, onko henkilö Suomessa vakuutettu tai vastaako Suomi hoidon kustannuksista. |
| Terveydenhuolto | [EU Your Europe: sairaanhoito tilapäisen oleskelun aikana](https://europa.eu/youreurope/citizens/health/unplanned-healthcare/temporary-stays/index_en.htm) | EHIC-kortin käyttö ja rajaukset tilapäisellä oleskelulla EU:ssa. | 29.10.2026 | EU:n virallinen yleisohje. |
| Terveydenhuolto | [Euroopan komissio: sairaanhoitokortin käyttö Espanjassa](https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/european-health-insurance-card/how-use-card/spain-european-health-insurance-card_en) | Espanjakohtaiset sairaanhoitokortin käyttöohjeet. | 29.10.2026 | Maakohtainen ohje ei korvaa henkilökohtaisen vakuutustilanteen tarkistamista. |
| Terveydenhuolto | [Espanjan terveysministeriö: toisessa EU-maassa vakuutettu](https://www.sanidad.gob.es/en/servCiudadanos/internacional/asistenciaTransfronterizaUE/ciudadanoUE/home.htm) | Espanjaan matkustavan tai siellä tilapäisesti oleskelevan EU-vakuutetun tiedot ja yhteyspisteet. | 29.10.2026 | Viranomaisen englanninkielinen yleissivu. |
| Hätätilanteet | [Euroopan komissio: 112](https://digital-strategy.ec.europa.eu/en/policies/112) | EU:n hätänumeron käyttö ja hätäpalvelut. | 29.10.2026 | 112 on tarkoitettu hätätilanteisiin, ei yleiseen tiedusteluun. |
| Junat | [Renfe](https://www.renfe.com/es/en) | Junareittien, aikataulujen ja lippujen haku. | 29.10.2026 | Liikennöitsijän etusivu; tarkista valittu reitti ja matkustuspäivä. |
| Bussit | [ALSA: aikataulut ja reitit](https://www.alsa.com/en/bus-schedules) | Lähtöpaikan, määränpään ja päivän mukainen bussihakutoiminto. | 29.10.2026 | Hakutulos vahvisti sivun tarkoituksen, mutta suora avaus tarkistustyökalussa päätyi uudelleenohjaussilmukkaan; linkin toimivuutta selaimessa ei vahvistettu. |
| Paikallisliikenne | [Torreviejan matkailusivusto: liikkuminen](https://turismo.torrevieja.es/es/planifica/como-desplazarse) | Torreviejan kaupungin bussit ja muut liikkumistavat. | 29.10.2026 | Kaupungin matkailusivulla kuvattu bussiverkko ja reittihaku. |
| Paikallisliikenne | [TRAM d’Alacant](https://www.tramalacant.es/) | Alicante–Benidorm-seudun raideverkon reitti-, aika- ja palvelutietojen haku. | 29.10.2026 | FGV:n virallinen TRAM-palvelu. |
| Alueellinen liikenne | [Consorcio de Transporte Metropolitano del Área de Málaga](https://ctmam.es/) | Málagan metropolialueen julkisen liikenteen operaattorit ja matkustajatiedot. | 29.10.2026 | Tarkista muuttuvat reitit ja palvelut matkustuspäivälle. |
| Paikallisliikenne | [Transportes de Murcia](https://tmurcia.com/) | Murcian kaupunkibussipalvelun etusivu, linjat ja palvelun tiedotteet. | 29.10.2026 | Sivu näkyi hakutuloksissa ajankohtaisine 2026 tiedotteineen, mutta suora avaus tarkistustyökalussa palautti 403:n; linkin toimivuutta selaimessa ei vahvistettu. |
| Alueellinen liikenne | [Murcian itsehallintoalue: MOVIBUS-liikennetiedot](https://sede.carm.es/web/pagina?IDCONTENIDO=3749&IDTIPO=240&RASTRO=c%24m40293) | Alueellisten linja-autopalvelujen ja MOVIBUSin perus- ja reittitietojen tarkistaminen. | 29.10.2026 | Ei korvaa Murcian kaupungin paikallislinjojen aikataulutietoja. |
| Suomalaisyhteisö | [Aurinkorannikon suomalainen seurakunta](https://www.aurinkorannikonseurakunta.fi/) | Fuengirolassa toimivan suomalaisen seurakunnan yhteystiedot, kohtaamispaikat ja toiminta. | 29.10.2026 | Paikallinen Costa del Solin seurakunta; tapahtumat ja aukioloajat tarkistettava sivulta. |
| Suomalaisyhteisö | [Asociación Finlandesa Suomela](https://www.suomela.info/) | Fuengirolan yhdistyksen harrastukset, tapahtumat, jäsenyys ja yhteystiedot. | 29.10.2026 | Sivusto kertoo toiminnan olevan tarkoitettu jäsenille; ehdot tarkistettava yhdistykseltä. |
| Suomalaisyhteisö | [Costa Blancan seurakunta: tietoa meistä](https://costablancanseurakunta.fi/tietoa-meista/) | Torreviejassa kotipaikkaansa pitävän itsenäisen suomalaisen evankelis-luterilaisen seurakunnan toiminta ja yhteystiedot. | 29.10.2026 | Paikallinen seurakunta, ei yleinen asiointipalvelu. |
| Suomalaisyhteisö | [Costa Blanca Suomi-Seura](https://www.costablancasuomiseura.es/uusisivu/) | Yhdistyksen tapahtumat, kokoukset ja toiminnan tiedotteet. | 29.10.2026 | Omalla sivulla oli julkaisuja vuodelta 2026; tarkista tapahtumien ajantasaisuus ja osallistumisehdot seuralta. |
| Suomalaisyhteisö | [Suomi-Espanja Seura](https://www.suomiespanjaseura.fi/) | Suomessa toimivan ystävyysseuran kulttuuri- ja kielitoiminta sekä tapahtumat. | 29.10.2026 | Suomessa toimiva yhdistys, ei Espanjassa oleva palvelupiste. |
| Kaupunkipalvelut | [Alicante: matkailu- ja rantapalvelujen hakemisto](https://www.alicante.es/es/directorio/patronato-municipal-de-turismo-y-playas) | Kunnan matkailuneuvonnan yhteystiedot ja kaupungin omien palvelujen hakemisto. | 29.10.2026 | Alicanten kaupungin virallinen hakemistosivu. |
| Kaupunkipalvelut | [Torrevieja: sähköinen asiointipalvelu](https://torrevieja.es/es/sede-electr%C3%B3nica) | Kaupungin sähköiset asiointikanavat ja esimerkkejä paikallisista menettelyistä. | 29.10.2026 | Palvelut ovat kuntakohtaisia ja voivat edellyttää paikallista tunnistautumista. |
| Kaupunkipalvelut | [València: padrón-toimistot](https://www.valencia.es/es/cas/oficina-del-padron-municipal) | Kaupungin padrón-toimistot, rekisteröinnin paikalliset kanavat ja yhteystiedot. | 29.10.2026 | Tiedot koskevat Valènciaa. |
| Kaupunkipalvelut | [Málagan kaupungintalo](https://www.malaga.eu/) | Kaupungin sähköinen asiointi, liikenne-, kaupunginosa- ja matkailupalvelujen lähtöpisteet. | 29.10.2026 | Virallinen kuntaportaali; yksittäisen palvelun tiedot avautuvat sen omilta sivuilta. |

Kaupungin omat sivut ovat valikoituja esimerkkejä. Padrón-, ajanvaraus- ja muut kunnalliset käytännöt tarkistetaan aina sen kunnan omasta portaalista, jossa asia hoidetaan.

## Kuvien lähteet

Kuvaajien nimet, kaikki 24 paikallista kuvatiedostoparia, lisenssit, attribuutiot ja lähdesivut: [IMAGE-SOURCES.md](IMAGE-SOURCES.md). Jokaisella kohdeprofiililla on nyt oma, kyseiseen paikkaan paikannettu valokuva. Aiemmat 10 kuvaa ja uudet 14 ehdokasta tarkistettiin lähdesivuilta 27.–28.10.2026. Kuvatiedostot on tallennettu paikallisesti eikä ulkoisia kuvia hotlinkitetä.

## Julkaisu- ja mittausohjeiden lähteet

- [Cloudflare Pages: Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/) — Git-julkaisu; palvelun ohje sanoo, ettei Git-integraatioprojektia voi vaihtaa Direct Upload -projektiksi jälkikäteen.
- [Cloudflare Pages: Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) — manuaalinen lataus; Direct Upload -projektia ei voi vaihtaa Git-integraatioksi jälkikäteen.
- [Cloudflare Privacy Policy](https://www.cloudflare.com/policies/privacy/) — hosting-palvelun yleinen tietosuojatieto; tarkista Pagesin ajantasaiset ehdot ennen käyttöönottoa.
- [Google Search Console: Performance report](https://support.google.com/webmasters/answer/7576553?hl=en) — kyselyt, laskeutumissivut, klikkaukset ja näyttökerrat.
- [Google Search Console: URL-prefix property](https://support.google.com/webmasters/answer/10432366?hl=en) — protokollan ja URL-etuliitteen sisältävä property.
- [Google Search Central: sitemap-ohje](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) — sitemapin muodostus ja lähettäminen.

## Taustalla ollut kilpailijasisältö (ei faktalähde)

- [Fuengirolaan.fi: Talvehtiminen Fuengirolassa](https://fuengirolaan.fi/blog/talvehtiminen-fuengirolassa) — aihealueen ja lukijan kysymysten hahmottamiseen, ei faktatiedon lähteenä.
- [Espanjassa.fi: Asunnon vuokraus Espanjassa](https://www.espanjassa.fi/blogs/oppaat/asunnon-vuokraus-espanjassa) — käytännön aiheen vertailuun, ei lakilähteenä.

## Elinkustannukset-sivu

### Asuminen

- [Idealista: Espanjan vuokrailmoitusindeksi, syyskuu 2026](https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/report/) — kansallinen vertailuarvo 15,1 €/m²/kk. Sivun 24 kohteen paikalliset indeksit ja niiden Idealista-raporttilinkit luetaan suoraan etusivun `#vuokrausdata`-taulukosta; uusia paikallisia vuokrahintoja ei ylläpidetä kolmannessa taulukossa.
- Suhteellinen indeksi lasketaan kaavalla `100 × kohteen €/m²/kk / Espanjan €/m²/kk`, ja tulos pyöristetään yhteen desimaaliin (Espanja = 100). Viitekuukausi on kaikille syyskuu 2026. Paikallisindeksi kuvaa kunkin Idealista-raportin nimettyä aluetta, joka voi olla kunta tai sitä pienempi alue; se ei ole toteutunut vuokra eikä kalustetun talviasunnon hinta.

### Elintarvikkeet

- [Eurostat: Comparative price levels for food, beverages and tobacco (PDF)](https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/50524.pdf?v=6501977341129626) ja dataset [prc_ppp_ind_1](https://ec.europa.eu/eurostat/databrowser/view/prc_ppp_ind_1/default/table?lang=en) — vuoden 2025 Espanjan elintarvikkeiden hintatasoindeksi 94,9, EU = 100. Kyse on koko maan hintatasosta, ei yhdestäkään tässä vertailussa olevasta kaupungista. Eurostat sallii tilastotietojen kaupallisen ja ei-kaupallisen uudelleenkäytön lähde mainiten: [Eurostatin käyttöehdot](https://ec.europa.eu/eurostat/help/copyright-notice). Tieto tarkistettu 29.10.2026.
- MAPA:n vuoden 2025 vuosityökirjasta on tarkistettu kahdeksan erillistä tuoteryhmää Espanjalle ja Comunitat Valencianalle, Región de Murcialle sekä Andalusialle. Näytettävä hinta lasketaan `Σ VALOR / Σ VOLUMEN`; suhdeluku on `100 × alueen tuoteryhmän hinta / Espanjan saman ryhmän hinta`. Viitejakso on 1.1.–31.12.2025. Tämä on kotitalouksien ostojen alueellinen keskihintamittari, ei saman vakioidun tuotteen kauppahinta eikä 24 kaupungin hintasarja; saman itsehallintoalueen kohteilla on sama arvo. Ryhmäkohtaiset määritelmät, lähdearvot, tarkistukset ja rajoitteet: `notes/elintarvikehintojen-validointi.md`.
- [MAPA: vuoden 2025 vuosityökirja, korjattu, INE 2021 -pohja](https://www.mapa.gob.es/es/dam/jcr:709a23d0-3e92-4368-9872-c52ad957742a/2025-datos-anuales-panel-consumo-hogares-base2021_corregido.2026-09-03-13-09-59.xlsx), [vuoden 2025 kuukausittainen CCAA-työkirja](https://www.mapa.gob.es/es/dam/jcr:fbc5c7de-ac34-4dde-aaf5-5c490165ff05/2025dic-datos-mensuales-panel-consumo-hogares-ccaa-base2021-ok2.2026-09-03-13-12-58.xlsx), [tuoteryhmien määritelmät ja luokitukset, heinäkuu 2025](https://www.mapa.gob.es/dam/mapa/contenido/alimentacion/temas/consumo-y-tendencias-en-alimentacion/panel-de-consumo-alimentario/metodologia/definiciones-y-clasificaciones-panel-hogares-rev-julio2025_v1.xlsx), [AYUCONSUM-ohje](https://www.mapa.gob.es/es/alimentacion/temas/consumo-tendencias/panel-de-consumo-alimentario/base-de-datos-de-consumo-en-hogares/ayuconsum) ja [MAPA:n menetelmäkuvaus](https://www.mapa.gob.es/es/alimentacion/temas/consumo-tendencias/panel-de-consumo-alimentario/metodologia/). Tarkistus 30.10.2026. MAPA:n vuoden 2026 kuukausityökirjassa tammikuuksi, helmikuuksi ja maaliskuuksi nimetyt välilehdet olivat sisällöltään identtiset ja otsikoitu FEBRERO 26; siksi aiempi syyskuu 2025 – elokuu 2026 kolmen tuotteen pilotti ei ole kelvollinen varmennettuna 12 kuukauden sarjana. Pilotin tutkimusmuistiot: `notes/elintarvikeindeksi-pilotti.md` ja `notes/elintarvikeindeksi-vaihtoehdot.md`.

### Julkinen liikenne

- [CTMAM: tariffit](https://ctmam.es/tarifas/) — tavallisen aikuisen kertalippu Málagan alueen kaukoliikenteen bussissa, voimassa 15.7.–31.12.2026; hinta riippuu vyöhykesiirtymistä (0–4 siirtymää). [CTMAM: kertalipun ehdot](https://ctmam.es/titulos-de-transporte/) — tavallinen kertalippu maksetaan käteisellä bussiin noustessa eikä oikeuta vaihtoon. [CTMAM: tariffijärjestelmä ja alue](https://ctmam.es/sistema-tarifario/) — palvelualue sisältää Málagan ja Fuengirolan; matkan vyöhykkeet ja reitti on tarkistettava. Tämä ei ole yleinen hintaindeksi eikä yksittäisen reitin hinta ilman matkatietoa. Tarkistus 29.10.2026.
- [EMTUSA Huelva: liput ja tariffit](https://www.emtusahuelva.com/titulos-de-viaje) — sivu ilmoittaa voimassa olevaksi hyväksytyksi tariffiksi yleisen matkustajaprofiilin tavallisen kaupunkibussin kertalipun 1,10 €/matka. Sivulla ei ilmoiteta päättymispäivää; tarkistettu 29.10.2026, hinta tarkistettava ennen matkustamista.
- Muille kohteille ei esitetä lippuhintaa, ellei tavallista aikuisen tuotetta, palvelualuetta, vyöhykkeitä ja voimassaoloa ole varmennettu. Viralliset reitti- ja tariffilähtöpisteet on linkitetty kohdekohtaisesti Elinkustannukset-sivulle. Lähikunnan tariffia tai erityistä siirtotuotetta ei käytetä kohteen proxyna.

### Matkat Suomeen

- [Aena: lentoasemien nimet ja IATA-koodit](https://www.aena.es/en/passengers/our-airports.html) sekä lentoasemakohtaiset reittitiedot: [Alicante-Elche Miguel Hernández (ALC)](https://www.aena.es/en/alicante-elche-miguel-hernandez/airlines-and-destinations/airport-destinations.html), [Málaga-Costa del Sol (AGP)](https://www.aena.es/en/malaga-costa-del-sol/airlines-and-destinations/airport-destinations.html), [Internacional Región de Murcia (RMU)](https://www.aena.es/es/internacional-region-de-murcia/aerolineas-y-destinos/destinos-del-aeropuerto.html), [Almería (LEI)](https://www.aena.es/es/almeria/aerolineas-y-destinos/destinos-del-aeropuerto-de-almeria.html), [Valencia (VLC)](https://www.aena.es/es/valencia/aerolineas-destinos/destinos-aeropuerto.html), [Jerez (XRY)](https://www.aena.es/en/jerez/airlines-and-destinations/.html) ja [Sevilla (SVQ)](https://www.aena.es/en/sevilla/airlines-and-destinations/airport-destinations.html). Reittitiedot perustuvat lentoyhtiöiden aikatauluihin ja voivat muuttua.
- Päivämääräkohtainen [Google Flights -haku](https://www.google.com/travel/flights?hl=fi&curr=EUR) muodostetaan käyttäjän valitsemalle Helsinki (HEL)–lentoasemalle -menopaluumatkalle. Sivusto ei näytä lentohintaa eikä lupaa suoraa tai talvikaudella liikennöitävää yhteyttä. Lentoasemat näytetään vaihtoehtoina ilman vahvistamatonta ensisijaisuus- tai matka-aikajärjestystä.

## Vertailut, talvi ja majoitusalueet 13.12.2026

Kuusi vertailua ja kolme kuukausiopasta käyttävät kohdeoppaiden samoja AEMET-asemia, NOAA/OISST-meriruutuja ja syyskuun 2026 vuokraindeksejä. Talvivertailu kuvaa Manner-Espanjan 24 esimerkkikohdetta. Saman aseman havaintoja ei yhdistetä rannikon keskiarvoksi. Talvioppaan yksi ja kolme kuukautta kattavat laskelmat ovat kuvitteellisia esimerkkejä.

Karttaotteet syntyvät neljän alueoppaan IGN-kartoista samalla rajauksella. Kunkin sijaintimerkin ja majoitusalueen linkki vie alueoppaan karttaan tai suoraan matkailupalveluun. Suositukset ovat toimituksellisia. Niihin ei sisälly lukijakertomuksia.

Uusia lähteitä aluevalintoihin ja matka-ajankohtaan

- [Almerían kaupungin rantaopas](https://www.turismodealmeria.org/wp-content/uploads/2025/10/sol-y-playa.pdf) ja [El Ejidon rantojen esittely](https://turismo.elejido.es/index.php/ver-y-hacer/playas/) kuvaavat El Zapilloa ja Almerimarin rantoja.
- [Roquetas de Marin rannat](https://turismoroquetasdemar.es/c/playas/) auttavat paikantamaan Playa Serenan ja Aguadulcen.
- [Comunitat Valencianan Los Náufragos](https://www.comunitatvalenciana.com/es/alacant-alicante/torrevieja/playas/playa-de-los-naufragos) ja [Torreviejan kaupungin 23.9.2026 tiedote](https://torrevieja.es/es/noticias/2026-09-23-ayuntamiento-inicia-corte-primer-tramo-obras-reurbanizacion-paseo-playa-locos) käsittelevät eteläistä uimarantaa ja Los Locosin rantakadun työvaihetta. Työmaan nykytilaa ei päätellä syyskuun tiedotteesta.
- [Huelvan kaupungin opas](https://turismo.huelva.es/wp-content/uploads/2026/11/ca428b3a-3f7e-456d-8ef6-acd704b53142.pdf) ja [Murcian Paseo del Malecón](https://www.turismodemurcia.es/es/paseo-del-malecon) taustoittavat majoitusalueita.
- [Visit Valèncian Fallas-opas](https://blog.visitvalencia.com/en/ten-must-sees-during-the-fallas-de-valencia) kuvaa maaliskuun juhlaa. Ohjelma vaihtelee vuosittain.

## Hintavertailu 23.12.2026
Alicanten esimerkit [Lunzar Bar](https://lunzarbar.com/es/carta) ja [Harry’s](https://www.harryscoffee.es/carta.html). Aamiainen 4,20 €, salaatti 11,50 € ja 0,5 litraa vettä 2 €. Tarkista ruokalistat ennen seuraavaa hintapäivitystä. Suomen vertailuhinta on käyttäjän kuitti tai MAPA-korin arvio Eurostatin vuoden 2025 elintarvikeindeksien suhteella 105,7 / 94,9. Majoitus ja paikallismatkat ovat käyttäjän vaihdettavia esimerkkikuluja.

## Jávea 26.12.2026

Rantojen lähteet (Comunitat Valenciana) on linkitetty kunkin rannan kohdalta scripts/javea.mjs:ssä. [Beniconnect](https://www.beniconnect.com/en/shuttle-airport-transfer/alicante-airport-alc/javea/costa-shuttle-connect/) näyttää lähtöhinnan 29,50 €/henkilö, pysäkit ja noin tunnin ajoajan. [Aena](https://www.aena.es/es/valencia/como-llegar/metro.html) ja [Alsa](https://www.alsa.es/es/ruta/valencia-javea) ilmoittavat metrolinjat sekä eri asemien bussivuorot. Kolme tuntia koskee esimerkkiä klo 8–11 linja-autoasemalta. Tarkista hinnat ja kesärajoitukset uudelleen ennen kautta.

## Lentokenttämatkat 26.12.2026

- [Renfe, Málaga Cercanías](https://www.renfe.com/es/es/cercanias/cercanias-malaga/tarifas/descuentos/ninos-y-jovenes) – alle 6-vuotiaat C1-junassa.
- [Aena](https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html), [Alsa](https://www.alsa.es/es/aeropuertos/alicante-elche) ja [Costa Azul](https://costazul.net/en/purchase-ticket-alicante-elche-airport/) – Alicanten lentoaseman reitit. Hinnat ja ajat tarkistetaan matkapäivälle. Lähtölaskurin 15 minuuttia on muutettava esimerkki.

## Kuukausioppaiden viikot 27.12.2026

- AEMETin päivittäisten ylimpien lämpötilojen keskiarvot 1981–2010, [Tenerife Sur](https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=C429I) ja [Málaga Aeropuerto](https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=6155A). Teneriffa on erillinen vertailukohta tammi- ja helmikuun oppaissa.
- [Centre Pompidou Málaga](https://centrepompidou-malaga.eu/visita/), [Bioparc Fuengirola, 2026](https://bioparcfuengirola.es/en/entradas/), [Santa Bárbaran linna](https://castillodesantabarbara.com/preguntas-frecuentes/), [hissi](https://castillodesantabarbara.com/informacion-del-castillo/) ja [Salinas de Torrevieja](https://www.visitasalinasdetorrevieja.com/es/tren-turistico/). Tarkista retkitiedot ja hinnat uudelleen kauden vaihtuessa.
- Viikkobudjetit ovat toimituksen laskuesimerkkejä. Lento-, majoitus- ja ruokasummat eivät ole hintahavaintoja. Koko seurueen luvut ovat tiedostossa `public/assets/week-examples.mjs`.

## Lomabudjetti 27.12.2026

Viikon esimerkit yksin, kahdelle ja perheelle ovat laskuharjoituksia. Ennen lähtöä maksettaviksi oletetaan lennot ja majoitus, ja jo maksettu osuus vähennetään ensin niistä. Käyttäjä voi korvata oletuksen jäljellä olevalla ennakkomaksulla. Hakuja varten lisättiin 20 Espanjaoppaan Travelpayouts-linkkiä (12 Kiwitaxi-reittiä, 6 Tiqets-kohdetta ja 2 Kiwi.com-lentohakua). Laskuri ei hae hintoja kumppaneilta.

### Reittivalinta lentoasemalta, 27.12.2026

- [Aena, Alicante](https://www.aena.es/es/alicante-elche-miguel-hernandez/como-llegar/autobus.html), [Alsa](https://www.alsa.es/es/aeropuertos/alicante-elche) ja [Vectalian liput](https://alicante.vectalia.es/bonos-y-tarifas/). C6:n kertahinta tulee yhteisestä hintataulukosta. Calpin matka riippuu vuorosta ja vaihdosta.
- [Torreviejan L40](https://torreviejago.com/es/guias/autobus-aeropuerto-alicante-torrevieja/) ja [Beniconnect, Jávea](https://www.beniconnect.com/en/shuttle-airport-transfer/alicante-airport-alc/javea/costa-shuttle-connect/). Tunnin ajoaika ei sisällä odotusta kentällä. Torreviejan hinta on esimerkki, Jávean hinta alkaen.
- [Aena, Málagan lähijuna](https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html) ja [Avanza, Marbella](https://malaga.avanzagrupo.com/es/destinos/aeropuerto). Matka-ajat on ilmoitettu perille asemalle. Laskuriin syötetään oman lähdön ajat ja jatkomatka erikseen.

### Jávean majoitusalueet ja kenttäpysäkit, 27.12.2026

- [Beniconnect, Alicanten kentältä Jáveaan](https://www.beniconnect.com/en/shuttle-airport-transfer/alicante-airport-alc/javea/costa-shuttle-connect/) luettelee kahdeksan pysäkkiä. Käytä oman varauksen vahvistusta noutopaikan, tien puolen ja hinnan tarkistamiseen. Kartassa ei luvata tarkkaa noutopistettä. Numerot ovat Espanjaoppaan kartan tunnisteita.
- [Silvasol](https://silvasol.es/contacto/) ja [Kathmandu](https://kathmandugroup.es/kathmandu-javea/) tarkistettiin osoitteen perusteella [CartoCiudadin](https://www.cartociudad.es/) ja IGN:n kartasta. Karttamerkit on sijoitettu kadun varteen viereisten osoitenumeroiden perusteella. [Avenida de Lepanton taksiasema](https://www.javea.com/taxis/) ja [Pinosol](https://www.hotelpinosoljavea.es/) toimivat maamerkkeinä satamassa ja sisämaassa.
- OpenStreetMapin kohteet [Euromarket](https://www.openstreetmap.org/way/460537427), [Buceo Cabo La Nao](https://www.openstreetmap.org/node/11398183009), [Quick Save](https://www.openstreetmap.org/node/5874133386) ja [Saladar](https://www.openstreetmap.org/way/441777855). Kartan taustakuva ja käyttöehdot löytyvät tiedostosta IMAGE-SOURCES.md.
- [OSRM:n kävelymatkat](https://routing.openstreetmap.de/routed-foot/table/v1/driving/0.16343,38.789315;0.181837,38.792233;0.190828,38.774912;0.16555,38.78702;0.15875,38.78633;0.17267,38.7876;0.1805,38.7931;0.18848,38.77491;0.192,38.7705;0.18626,38.77085;0.19907,38.76093;0.18214,38.75594?destinations=0;1;2;3&annotations=distance,duration), © [OpenStreetMapin tekijät](https://www.openstreetmap.org/copyright). Kohteet ovat Sant Bertomeu, La Grava, Arenalin pohjoispää ja Xàbian bussiasema tässä järjestyksessä. Matkat on pyöristetty 100 metriin ja siitä laskettu kävelyaika vauhdilla 4 km/h seuraavaan viiteen minuuttiin ylöspäin. Esimerkiksi asemalta kirkolle oli 521 m, La Gravalle 1 817 m ja Arenalille 2 914 m. Lähtö- ja päätepisteet ovat vertailupisteitä, joten majoituspaikan ja pysäkin todellinen välimatka vaihtelee.

## Almería ja Almerimar, aluekartat ja kenttämatkat 27.12.2026

- Almerían [kauppahalli](https://www.turismodealmeria.org/lugar/mercado-central/), [tapaskadut](https://www.turismodealmeria.org/wp-content/uploads/2025/02/Ruta-Gastro-Tour.pdf), [rannat](https://www.turismodealmeria.org/wp-content/uploads/2025/10/sol-y-playa.pdf#page=5), [asema](https://www.adif.es/w/56312-almeria) ja [Carrefour Express](https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-express/avda-cabo-gata-almeria-s.aspx). Kävely Carrefourille päättyy Avenida Cabo de Gatalle kaupan kohdalle. Aseman lähtöpiste kuvaa aluetta. Tarkista työmaiden vaikutus aseman sisäänkäynteihin.
- Almerimarin [satama](https://turismo.elejido.es/index.php/puerto-deportivo/), [ravintolat](https://turismo.elejido.es/index.php/gastronomia/restaurantes/), [Poniente](https://turismo.elejido.es/index.php/playa-poniente/), [Levante](https://turismo.elejido.es/index.php/playa-levante/) ja [Covirán Origen, La Goleta 12, Alimarket](https://www.alimarket.es/alimentacion/establecimiento/1052080-2026-2573330/coviran-origen-almerimar). Osoitteiden paikantamisessa on käytetty [CartoCiudadia](https://www.cartociudad.es/). Ponienten lähtöpiste on asuinkortteleiden kävelytiellä ja päätepiste Paseo de Ponientella.
- Reitit © [OpenStreetMapin tekijät](https://www.openstreetmap.org/copyright), ODbL 1.0. [OSRM:n kävelyreititys](https://routing.openstreetmap.de/), 18 reittiä. Tiedostossa `scripts/lei-routes.mjs` on jokaisesta reitistä pituus metreinä ja yksinkertaistettu murtoviiva. Käytä tarkistuksessa polkua `/routed-foot/route/v1/driving/{alku};{loppu}?overview=simplified&geometries=geojson&steps=false`, jossa alku ja loppu ovat viivan ensimmäinen ja viimeinen piste järjestyksessä pituusaste, leveysaste. Tiet laskettiin julkaisua varten kerran. Näytettävä matka pyöristetään alle kilometrin reiteillä lähimpään 50 metriin ja siitä alkaen 100 metriin. Kävelyaika lasketaan metreistä 4 km/h nopeudella ja pyöristetään seuraavaan viiteen minuuttiin. Google Maps voi valita eri reitin.
- [Almerían lentoasema, Aena](https://www.aena.es/es/almeria/como-llegar/autobus.html), [Surbus 30](https://www.surbusalmeria.es/tiempos-de-espera/linea/30), [Almería–El Ejido](https://siu.ctal.es/es/horarios_origen_destino.php?ida=10&vuelta=26), El Ejidon [linja 11](https://www.culturaelejido.com/bus-urbano-linea-11/) ja [linja 21](https://www.culturaelejido.com/bus-urbano-linea-21/).
- [Málagan lentoaseman C1-juna, Aena](https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html), [Málagan linja-autoasema](https://www.alsa.es/es/estaciones/estacion-malaga) ja [Málaga–Almería, Alsa](https://www.alsa.es/es/ruta/malaga-almeria). Kahdeksan minuuttia koskee pelkkää junamatkaa. El Ejidon jatkoyhteys on tarkistettava matkapäivän mukaan.
- Talvilaskurin esimerkkisummat havainnollistavat laskutoimitusta. Niitä ei ole kerätty alueiden hintatilastosta. Kenttävertailu käyttää vain matkailijan omia hintoja.

## Maalis–kesäkuun vertailu ja esimerkkiviikot 27.12.2026

Ilman lämpötila ja sade perustuvat edellä kuvattuihin AEMETin asemiin ja pintavesi NOAA OISST -aineistoon vuosilta 1991–2020. Vertailu käyttää `public/assets/trip-data.mjs`-tiedoston samoja arvoja kuin kohdeoppaat. Kuukauden keskiarvoa verrataan käyttäjän valitsemaan vähimmäislämpötilaan. Ensimmäistä molemmat ehdot täyttävää kuukautta haetaan maaliskuusta joulukuuhun. Murcia ja Huelva eivät osallistu merivertailuun. Mar Menorin luvut kuvaavat Välimeren puolta.

- [AEMETin rantaennusteet](https://www.aemet.es/es/eltiempo/prediccion/playas) täydentävät kuukausikeskiarvoja matkan lähestyessä.
- Fuengirolan viikko perustuu [C1-linjan karttaan](https://www.renfe.com/content/dam/renfe/es/Viajeros/Secciones/Cercanias/Mapas/2025/Mapa_Malaga_Cercanias.pdf), [Sohailin linnan sijaintiin](https://mapas.fuengirola.es/es/patrimonio/resource/r/castillo-sohail) ja [Carmen Thyssenin museon hinnastoon](https://carmenthyssenmalaga.org/horarios-tarifas-ubicacion). Tavallinen lippu 12 € aikuiselta, sunnuntaisin maksuton sisäänpääsy klo 16 alkaen.
- Benidormin viikossa käytettiin [Valencian alueen matkailutietoja](https://www.comunitatvalenciana.com/es/alacant-alicante/benidorm), [Ponienten rannan esittelyä](https://www.comunitatvalenciana.com/es/alacant-alicante/benidorm/playas/playa-poniente-benidorm) ja [TRAM d’Alacantin linjakarttaa](https://www.tramalacant.es/wp-content/themes/metrovalencia/images/planos/plano-zonal-tramalicante.pdf). Altean retken 20 € on matkavara kahdelle. Tarkista [matkapäivän yhteys ja hinta](https://www.tramalacant.es/es/consulta-estaciones/).
- Esimerkkiviikot sisältävät seitsemän päivää ja kuusi yötä. Lentojen, majoituksen, ruokailun ja liikkumisen summat ovat laskuesimerkkejä. Allasvertailu jakaa majoitusten kokonaishintojen eron seurueen uintipäivillä. Allaslämmitys varmistetaan majoitukselta.
