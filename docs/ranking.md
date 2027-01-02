# Espanjaoppaan viikkoseuranta

Aja komennot projektin juuresta. Säilytä kaikki raakadata ja raportit projektin ulkopuolella hakemistossa `../../outputs`. Tunnuksia ei tarvita raportin muodostamiseen.

1. Hae Search Consolen kohteesta `sc-domain:espanjaopas.fi` verkkohakujen viimeisin vahvistettu päivä (`gsc_query`, date, final). Vertaa kahta peräkkäistä 14 päivän jaksoa, jotka päättyvät siihen. Tallenna uusi tiedosto `seo-YYYY-MM-DD.json` käyttäen viimeistä tilastopäivää. Älä korvaa vanhaa raporttia samalla päivällä.
2. Nouda sivuston kokonaisluvut komennolla `gsc_performance_overview`. Hae kummallekin jaksolle erikseen `gsc_query` ulottuvuuksilla page, query+device sekä device Suomen maarajauksella (country equals fin). Kaikissa hauissa type web ja data_state final. Käytä 1 000 rivin sivuja loppuun asti. Säilytä sivuosoitteiden kyselyosat.
3. Tarkista tuotannon sivukartan kaikki osoitteet `gsc_indexing_issues`-lukutyökalulla enintään sadan erissä ilman välimuistia. Hae myös `gsc_sitemaps`. Älä pyydä indeksointia. Tarkista, että paikallinen sivukartta vastaa julkaistua.
4. Muodosta JSON seuraavassa muodossa. Korvaa esimerkkirivit tuloksilla. Taulukon periods ensimmäinen alkio sisältää vanhemman ja toinen uudemman jakson samoilla kentillä. Korvaa myös päivämäärät ja poista URL-osoitteista vain oman sivuston alkuosa, paitsi Googlen canonicalista.

```json
{
  "end": "2026-12-31",
  "checked": "2027-01-02",
  "inspection": [["/", "PASS", "Submitted and indexed", "2026-12-26T15:33:10Z", "https://espanjaopas.fi/"]],
  "periods": [
    {"total":[645,10,18.3],"fi":[["MOBILE",375,4,11.7]],"queries":[["esimerkki","MOBILE",3,0,9]],"pages":[["/",3,1,6]]},
    {"total":[1954,28,12.1],"fi":[["MOBILE",1363,22,9.3]],"queries":[["esimerkki","MOBILE",4,1,7]],"pages":[["/",4,1,5]]}
  ]
}
```

Jokaisen tilastorivin kolme viimeistä arvoa ovat näyttökerrat, klikkaukset ja keskimääräinen sijoitus. Tarkastusrivillä ovat polku, verdict, coverage_state, last_crawl_time ja google_canonical. Käytä tyhjää merkkijonoa puuttuvalle käyntiajalle tai canonicalille.

5. Hae D1-tietokannan espanjaopas-linkit clicks-taulusta pelkästään päiväsummat samalta 28 päivän ajalta. Tallenna Wranglerin JSON-tulos sellaisenaan. Älä lisää link_events-taulun osajoukkoja lukuihin. Puuttuvan mittauksen voi jättää pois.

```sql
SELECT day, SUM(hits) AS clicks FROM clicks WHERE day BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD' GROUP BY day ORDER BY day
```

6. Käynnistä raportti seuraavan mallin mukaan. Anna julkaisulle varmennettu UTC-aika. Valitsimet --release, --previous ja --clicks voi jättää pois, jos tietoa ei ole.

```sh
python scripts/ranking.py ../../outputs/seo-UUSI.json --previous ../../outputs/seo-EDELLINEN.json --clicks ../../outputs/d1-UUSI.json --release AIKA
```

Tulokset syntyvät uuteen ranking-YYYY-MM-DD-kansioon. Seuraa sijoitusta koko sivustolla ja erikseen saman haku–laitejoukon sisällä. Otos valitaan uudelleen joka raportissa. Painona on kahdesta näyttömäärästä pienempi. Raportoi aina otoskoko. Viikoittaiset 28 päivän ikkunat ovat päällekkäisiä. GSC jättää osan hauista näyttämättä. D1 sisältää kaikki kanavat. Tarkista sivun viimeisin Google-käynti ennen kuin tulkitset julkaisun vaikutuksia.

## Julkaisun tarkistus

Päivitä molempien sivukarttojen lastmod vain, kun sivun varsinainen sisältö, merkityksellinen linkitys tai rakenteinen tieto muuttuu. Jaettu tyylimuutos ei yksin muuta päivää. Generaattorit lukevat saman päiväyksen JSON-LD-tietoihin. Aja `node scripts/check-site.mjs`, `python scripts/check-discovery.py` ja `python scripts/check-presets.py --webkit`. Lisää Python-testeihin tuotannossa --live. Tarkista käyttöönoton versio ja UTC-aika yksityiseen julkaisulokiin.
