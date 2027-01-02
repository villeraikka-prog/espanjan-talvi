import { activity, weekCosts } from "./week-costs.mjs";
import { marchPrices } from "./march.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";

const flights = {
  "4": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_4&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "6": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_6&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F",
  "2": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_2&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "5": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_5&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F",
  "1": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_1&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Fmalaga-spain%2F",
  "3": "https://tp.media/r?campaign_id=111&marker=770258&p=4136&sub_id=eo_week_3&trs=617588&u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F"
};

function winterWeek(month,city){
  const jan=month===1;
  const stay=jan?"Málagassa":"Fuengirolassa";
  return `<div id="talviviikko" class="sun-week">
    <p class="eyebrow">7 päivää · 6 yötä</p>
    <h3>Mitä viikko ${stay} maksaa kahdelle tai perheelle?</h3>
    <p>${jan?"Jos huone omalla keittiöllä maksaa 15 € enemmän yöltä, kuudelta yöltä kertyy 90 € lisää. Säästätkö aamiaisissa ja muissa aterioissa yhtä paljon?":"Jos altaallinen huone maksaa 20 € enemmän yöltä, maksat kuudesta yöstä 120 € lisää. Kolmella uintikerralla se tekee 40 € kerralta koko perheelle."}</p>
    <div hidden id="sun-edit" data-month="${month}">
      <p>Vaihda esimerkkisummat omiin hintoihisi. Syötä hinnat koko seurueelle. Ruokaan varattu summa kerrotaan seitsemällä.</p>
      <div class="sun-cols">${[0,2].map((kids,i)=>`<article>
        <h4>${kids?"2 aikuista ja 2 lasta":"2 aikuista"}</h4>
        ${["Meno–paluulennot","Majoitus, 6 yötä","Ruoka päivässä","Kenttämatkat ja paikallisliikenne","Retket ja uintimaksut"].map((label,j)=>`<label for="sun-${i}-${j}">${label} (€)<input id="sun-${i}-${j}" inputmode="decimal" maxlength="8" autocomplete="off"></label>`).join("")}
        <output aria-live="polite"></output>
        <a data-next="talviviikko-${i}" href="/budjetti/?kohde=${city}&amp;esimerkki=talviviikko#lomabudjetti">Jatka lomabudjettiin →</a>
      </article>`).join("")}</div>
      <p role="status"></p><button type="button">Palauta esimerkkihinnat</button>
    </div>
    <p class="sun-source">Lähtöluvut ovat suunnitteluesimerkkejä. Lentohinta henkeä kohti on sama kuin yllä olevan taulukon ensimmäisessä esimerkissä. Perheen majoitukseen on varattu 35 € enemmän yöltä kuin kahdelle. <a href="#talvihaut">Tarkista lennot ja majoitus omille päivillesi.</a></p>
    <a href="/artikkelit/espanja-${jan?"helmi":"tammi"}kuussa/#talvisaa">${jan?"Katso myös helmikuun":"Vertaa tammikuun"} säätä →</a>
  </div>`;
}

const plans = {
  1: {
    city:"malaga", heading:"Viikko Málagassa tammikuussa", airport:"Málagaan",
    intro:"Málagassa päivän ylin lämpötila on tammikuussa keskimäärin 16,8 °C ja yön alin 7,4 °C. Säästä aurinkoinen päivä linnoituksille ja jätä museopäivän ajankohta auki.",
    days:[
      ["1–2","Keskustasta satamaan","Tutustu ensin vanhaankaupunkiin ja kävele Muelle Unolle. Ota iltaa varten takki mukaan."],
      ["3–4","Kaksi erilaista päivää","Kiipeä poutapäivänä <a data-next=\"kohde\" href=\"/kohteet/malaga/#linnoitukset\">Gibralfaron näköalapaikalle</a>. Käy toisena päivänä Centre Pompidoussa tai istu pitkälle lounaalle keskustaan."],
      ["5–7","Junalla meren äärelle","Käy Fuengirolassa rantakävelyllä. Jos sataa, siirrä retki kuudennelle päivälle ja jätä lähtöaamuksi aikaa kahville."]
    ],
    tip:"Kysy ennen varausta, lämpiääkö myös makuuhuone ja sisältyykö lämmitys hintaan. Asunnon ilmoituksessa mainittu ilmastointi ei vielä kerro kumpaakaan.",
    route:["malagan-lentokentalta-keskustaan","Málagan kentältä keskustaan"],
    area:"Málagan majoitusalueet", outing:["/kohteet/malaga/?kuukausi=1#paivaohjelma","Valitse kävelyreitti Málagassa"]
  },
  2: {
    city:"fuengirola", heading:"Hiihtolomaviikko lasten kanssa Fuengirolassa", airport:"Málagaan",
    intro:"Helmikuussa merivesi on Fuengirolassa keskimäärin 15,2 °C. Jos lapset haluavat uida joka päivä, tarkista hotellin ikärajat jo ennen lentojen ostoa. <a data-next=\"ski-pools\" href=\"/artikkelit/hiihtoloma-espanjassa/#allas\">Vertaa neljän hotellin uima-altaita ja laske perheen viikon hinta</a>.",
    days:[
      ["1–2","Ranta ja lähikorttelit","Etsi ensin lähikauppa, leikkipaikka ja reitti juna-asemalle. Katso <a href=\"/kohteet/fuengirola/#fuengirola-kartta\">reitti Los Bolichesin asemalta rannalle</a> ja varaa aamupäivä hiekkaleikkeihin."],
      ["3–4","Eläinpuisto ja vapaa päivä","Käy aamulla Bioparcissa tai ota ämpäri ja lapio mukaan rannalle. Jätä seuraava päivä ilman pääsylippuja, jotta voit vaihtaa päivien järjestystä sään ja lasten jaksamisen mukaan."],
      ["5–7","Yksi junaretki riittää","Valitse <a data-next=\"kohde\" href=\"/kohteet/malaga/?kuukausi=2#paivaohjelma\">Málagasta lyhyt kävelyreitti</a>. Vietä viimeinen kokonainen päivä lähellä majoitusta ja tarkista paluujuna lentoasemalle jo illalla."]
    ],
    tip:"Jos mukana on rattaat, vertaa matkaa asemalta hotellille ja rannalle erikseen. Kysy myös, saako huoneen luovutuksen jälkeen jättää laukut hotellille.",
    route:["malagan-lentokentalta-fuengirolaan","Kenttäjuna ja muut kyydit Fuengirolaan"],
    area:"Fuengirolan alueet ja asemat", outing:["/kohteet/fuengirola/?kuukausi=2#paivaohjelma","Suunnittele päivä lasten kanssa"]
  },
  3: {
    city:"alicante", heading:"Maaliskuun kävelyloma Alicantessa", airport:"Alicanteen",
    intro:"Kevätviikolla saat vaihtelua ilman hotellin vaihtoa. Valitse tukikohdaksi Alicante, jos haluat yhdistää kaupunkikävelyt, merenrannan ja retken raitiovaunulla.",
    days:[
      ["1–2","Kauppahalli ja vanhakaupunki","Aloita <a data-next=\"kohde\" href=\"/kohteet/alicante/#alicante-paivassa\">aamukävely kauppahallilta</a> ja jatka Santa Cruzin kujille. Varaa linnalle oma päivä, jos portaissa kävely väsyttää."],
      ["3–4","Ratikalla San Juaniin","Valitse kävelysuunta tuulen mukaan ja palaa ratikalla. Jos rannalla tuulee liikaa, vaihda retki keskustan museopäivään."],
      ["5–7","Retki tai toinen rantapäivä","Käy Villajoyosassa katsomassa värikkäitä rantataloja. Jätä seuraava päivä suosikkipaikallesi ja vietä lähtöaamu lähellä kenttäbussin pysäkkiä."]
    ],
    tip:"Jos haluat istua terassilla myös illalla, pakkaa lämmin kerros. Päivän ylin lämpötila kertoo iltapäivästä, eikä sen perusteella kannata valita iltavaatteita.",
    route:["alicanten-lentokentalta-keskustaan","C6-bussilla Alicanten keskustaan"],
    area:"Missä yöpyä Alicantessa?", outing:["/artikkelit/alicante-ilman-autoa/","Alicante ilman autoa"]
  },
  4: {
    city:"fuengirola", heading:"Huhtikuun viikko Fuengirolassa", airport:"Málagaan",
    intro:"Jos haluat sekä rantapäiviä että retken Málagaan, etsi majoitusta Los Bolichesin aseman ja meren välistä. Pääset aamulla kävellen rannalle ja junalla museoon, jos sää vaihtuu.",
    days:[
      ["1–2","Los Bolichesista satamaan","Jätä laukut majoitukseen ja kävele rantakatua kohti satamaa. Jos mereltä tuulee, palaa sisäkatuja pitkin. Varaa ensimmäinen tyyni iltapäivä rannalle."],
      ["3–4","Junalla Málagaan","Jää C1-junasta Málaga Centro Alamedassa. Yhdistä kävely vanhassakaupungissa ja käynti Carmen Thyssenin museossa. Jätä seuraava aamu vapaaksi."],
      ["5–7","Keskustasta Sohailin linnalle","Kävele rantakatua joen suulle. Rannan yläpuolella näkyy <a href=\"https://mapas.fuengirola.es/es/patrimonio/resource/r/castillo-sohail\">Sohailin linna</a>. Tarkista viimeisenä iltana, millä junalla ehdit paluulennolle."]
    ],
    tip:"Fuengirolan edustalla meri on huhtikuussa keskimäärin 16,2-asteista. Jos haluat uida joka aamu, pyydä hotellilta kirjallinen vahvistus altaan lämmityksestä omalle viikollesi.",
    route:["malagan-lentokentalta-fuengirolaan","C1-junalla kentältä Fuengirolaan"],
    area:"Fuengirolan majoitusalueet", outing:["/artikkelit/aurinkorannikko-ilman-autoa/#c1","Katso junan pysäkit"]
  },
  5: {
    city:"torrevieja", heading:"Viikko Torreviejassa toukokuussa", airport:"Alicanteen",
    intro:"Jos viihdyt rannalla myös ilman uintia, varaa useampi päivä La Mataan. Keskustasta taas pääset helposti kävellen sekä ravintoloihin että Playa del Curalle.",
    days:[
      ["1–2","Kävelymatka rannalle","Kävele keskustasta Playa del Curalle. Jos palaat kesken päivän syömään tai lepäämään, kokeile reitti majoitukseen myös lasten tai rantatavaroiden kanssa."],
      ["3–4","Suojaa tuulelta","Kävele tyynellä säällä La Matan pitkällä rannalla. Tarkista ennen seuraavan päivän retkeä, <a data-next=\"kohde\" href=\"/kohteet/torrevieja/#suolajarvi\">miten pääset suolajärvelle</a>."],
      ["5–7","Retki Guardamariin","Käy <a data-next=\"dyynit\" href=\"/kohteet/guardamar-del-segura/#torreviejasta\">Guardamarin dyyneillä</a> ja mäntymetsässä. Jätä viimeinen rantapäivä vapaaksi ja varmista paluubussin lähtöpaikka ennen lähtöaamua."]
    ],
    tip:"Jos lämmin uimavesi ratkaisee, vertaa myös kesäkuuta ennen varausta. Tarkista erikseen, milloin majoituksen allas avataan ja onko se lämmitetty.",
    route:["alicanten-lentokentalta-torreviejaan","Laske bussin ja taksin hinta"],
    area:"Torreviejan rannat ja majoitus", outing:["/artikkelit/espanja-kesakuussa/","Vertaa kesäkuun uimavesiä"]
  },
  6: {
    city:"benidorm", heading:"Kesäkuun rantaviikko Benidormissa", airport:"Alicanteen",
    intro:"Jos haluat käydä kahdella eri rannalla saman päivän aikana, etsi majoitusta vanhankaupungin tuntumasta. Levante ja Poniente jäävät sen eri puolille.",
    days:[
      ["1–2","Aamu Levantella","Lähde uimaan ennen päivän kuuminta aikaa. Kokeile ensimmäisenä päivänä, miten nopeasti pääset rannalta takaisin huoneeseen lepäämään."],
      ["3–4","Mal Pas vai Poniente?","Käy katsomassa pientä Mal Pasin poukamaa. Jos kaipaat tilaa pitkälle rantakävelylle, jatka Ponienten puolelle. Säästä seuraava ilta vanhankaupungin kujille."],
      ["5–7","Aamupäivä Alteassa","Ota Benidormista <a href=\"https://www.tramalacant.es/wp-content/themes/metrovalencia/images/planos/plano-zonal-tramalicante.pdf\">L9-juna Alteaan (linjakartta, PDF)</a>. Lähde aikaisin, jos aiot <a href='/artikkelit/altea/#reitti'>kävellä Altean vanhaankaupunkiin</a>. Palaa seuraavana päivänä suosikkirannallesi ja tarkista lentokenttäbussin lähtöpysäkki."]
    ],
    tip:"Benidormin meriveden keskiarvo on kesäkuussa 21,7 °C. Jos olet lähdössä aivan kuun alussa, vilkaise myös toukokuun lukemaa ennen kuin päätät, tarvitsetko lämmitettyä allasta.",
    route:["alicanten-lentokentalta-benidormiin","Alicanten kentältä Benidormiin"],
    area:"Levante vai Poniente?", outing:["/artikkelit/costa-blanca/","Costa Blancan retkikohteet"]
  },
};

const springTips = {
  3: `<p><strong>Keskiviikkona 24.3.2027</strong> Santa Cruzin kulkue voi hidastaa kävelyä vanhassakaupungissa. Käy kujilla aamulla tai siirrä kävely toiseen päivään. <a href="/artikkelit/paasiainen-espanjassa/#alicante">Missä Alicantessa kannattaa yöpyä kulkueiden aikaan?</a></p>`,
  4: `<p><strong>Kaksi junaretkeä vai yö Málagassa?</strong> Jos haluat viettää kaupungissa myös illan, vertaa yhtä hotelliyötä koko seurueen edestakaisiin junalippuihin. Yöpymällä säästät illan paluumatkan ja aamun menomatkan. Tarkista ensin, voitko lyhentää Fuengirolan varausta ilman lisämaksua. <a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/#laskuri">Laske majoitus ja matkat yhdessä</a>.</p>`,
  5: `<p><strong>Ensimmäinen rantaviikko lasten kanssa.</strong> Jos valitset hotellin uima-altaan takia, kysy erikseen lastenaltaan lämpötilaa. Esimerkiksi 18 euron lisähinta yöltä tekee kuudelta yöltä 108 euroa. Kahdella uintikerralla se on 54 euroa kerralta. <a href="#lammitetty-allas">Laske oman hotellisi hintaero</a> tai <a href="/artikkelit/espanja-huhtikuussa/#lomaviikko">vertaa huhtikuun kaupunkilomaan</a>.</p>`
};

export function week(month) {
  const p = plans[month];
  if (!p) return "";
  const hotel = hotelSearch(p.city, "eo-week-"+month);
  const next = (id,url,text)=>`<a data-next="${id}" href="${url}">${text} →</a>`;
  const ad = (url,brand,label)=>`<a href="${url.replaceAll("&","&amp;")}" rel="sponsored"><span>Mainoslinkki · ${brand}</span><u>${label}</u></a>`;
  return `<section class="week-plan" id="lomaviikko" aria-labelledby="week-title">
    <p class="eyebrow">7 päivää ilman autoa</p>
    <h2 id="week-title">${p.heading}</h2><p>${p.intro}</p>${springTips[month]||""}
    <ol>${p.days.map(([range,name,copy])=>`<li><span>Päivät ${range}</span><h3>${name}</h3><p>${copy}</p></li>`).join("")}</ol>
    <div class="week-tip"><strong>Ennen varausta</strong> ${p.tip}</div>
    <nav aria-label="Suunnittele lomaviikko">${next("kentta","/artikkelit/"+p.route[0]+"/",p.route[1])}${next("alue","/kohteet/"+p.city+"/?kuukausi="+month+"#majoitusalueet",p.area)}${next("retki",...p.outing)}</nav>
    ${weekCosts(month,p.city)}${month<=2?winterWeek(month,p.city):""}
    <div class="trip-booking week-prices"${month===5?' id="toukokuun-haut"':""}${month===3?' id="maaliskuun-haut"':""}${month<=2?' id="talvihaut" style="scroll-margin-top:6rem"':""}><h3>Tarkista hinnat omille matkapäivillesi</h3>
    <p>${({1:"Vertaa kuuden yön majoitusta Málagan vanhassakaupungissa ja María Zambranon aseman lähellä. Jos lento saapuu myöhään, tarkista viimeinen C1-juna. Jos harkitset helmikuuta, katso <a href='/artikkelit/hiihtoloma-espanjassa/'>hiihtolomaviikkojen päivämäärät ja perheen esimerkkibudjetti</a>.",2:"Ilmoita lasten iät ja tarkista, mahtuuko koko perhe samaan huoneeseen. Varmista, että lämmitetty allas on lasten käytössä juuri lomaviikollanne. Lisää ruumaan menevät laukut lentojen hintaan. Jos tarvitsette kaksi huonetta, <a href='/artikkelit/hotelli-vai-loma-asunto-espanjassa/#laskuri'>vertaa kahden huoneen ja loma-asunnon hintoja</a>.",3:"Vertaa Alicanten hotelleja kävelyreitin varrelta. Lisää lentohintaan tarvitsemasi matkatavarat.",4:"Katso kuuden yön kokonaishinta ja tarkista, kuuluuko lämmitetyn altaan käyttö huoneen hintaan.",6:"Vertaa Levanten ja Ponienten hotelleja samoille öille. Jos ranta on vielä valitsematta, <a href='/artikkelit/benidorm-vai-torrevieja/'>vertaa Benidormin ja Torreviejan rantoja</a>. Tarkista myös kävelymatka kenttäbussin pysäkiltä.",5:"Vertaa toukokuun viimeistä viikkoa kesäkuun ensimmäiseen. Hae lennot ja hotelli samoille viikonpäiville ja yhtä monelle yölle. Jos valmistat osan aterioista itse, <a href='/artikkelit/hotelli-vai-loma-asunto-espanjassa/'>vertaa myös loma-asunnon kokonaishintaa</a>. Lisää molempiin hintoihin lentokenttäbussit ja mahdolliset allasmaksut. Hotellihaussa näkyy myös majoituksia ilman lämmitettyä allasta."})[month]}</p>
    <div>${ad(flights[month],"Kiwi.com","Lennot Helsingistä "+p.airport)}${ad(hotel.href,"Expedia",hotel.label)}${activity(month,ad)}</div><p class="week-more"><a href="/budjetti/?kohde=${p.city}#lomabudjetti">Laske oma lomabudjetti →</a><a href="/espanja-ilman-autoa/?kohde=${p.city}#autottomuustesti">Kannattaako auto vuokrata viikoksi?</a></p></div>
  </section>${month===3?marchPrices(ad):""}`;
}
