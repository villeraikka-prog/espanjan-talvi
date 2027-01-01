// Each link should answer a different question at this point in the guide.
const choices={
  "espanja-syyskuussa":["rantaloma-ilman-autoa","Millainen ranta sopii syyskuun lomalle?",
    ["torrevieja-vai-los-alcazares/#alueet","Välimeri vai Mar Menor?","Vertaa Torreviejan uimarantoja ja Los Alcázaresin matalaa rantavettä."],
    ["benidorm-vai-torrevieja/#laskuri","Benidorm vai Torrevieja?","Laske Benidormin ja Torreviejan majoitus ja kenttämatkat samalle viikolle."]],
  "costa-blanca-vai-aurinkorannikko":["budjetti","Mitä hotellin hintaan sisältyy?",
    ["fuengirola-vai-benidorm/#laskuri","Puolihoito vai ateriat erikseen?","Vertaa Fuengirolan ja Benidormin hotelleja. Laske mukaan vain ne illalliset, joille ehdit retkiltä."],
    ["autonvuokraus-espanjassa/#laskuri","Auto vain retkipäiviksi?","Jos hotellilla on maksullinen pysäköinti, vertaa koko viikon vuokraa muutaman päivän vuokraan."]],
  "alicante-ilman-autoa":["ennen-varausta","Yksi päivä ratikalla Alicantesta",
    ["villajoyosa/#reitti","Villajoyosa ilman vaihtoa","Kävele La Vila Joiosan pysäkiltä värikkäiden talojen lomitse rantaan."],
    ["altea/#reitti","Alteaan Benidormin kautta","Varaa aikaa vaihtoon ja nousuun vanhankaupungin kirkkoaukiolle."]],
  "espanja-tammikuussa":["lomaviikko","Mihin jäät Málagan lennon jälkeen?",
    ["malaga-vai-fuengirola/#laskuri","Kaupunki vai ranta?","Valitse retkipäivät ja vertaa, kuinka paljon aikaa kuluu junassa."],
    ["malagan-lentokentalta-marbellaan/","Jatkatko Marbellaan?","Tarkista suora bussi ennen kuin varaat majoituksen. C1-juna päättyy Fuengirolaan."]],
  "espanja-helmikuussa":["lomaviikko","Jos hotelli ratkaisee talviloman kohteen",
    ["fuengirola-vai-benidorm/#laskuri","Fuengirola vai Benidorm?","Laske, paljonko puolihoito säästää, kun osa aterioista jää silti maksettavaksi."],
    ["alicanten-lentokentalta-benidormiin/#perilla","Benidormin hotellille bussilla","Katso, kummalta pysäkiltä pääset lyhyemmällä kävelyllä hotellille."]],
  "espanja-maaliskuussa":["matka-aika","Päiväretki Alicantesta rannikolle",
    ["altea/#reitti","Altean vanhakaupunki","Nouse kirkkoaukiolle näköalojen vuoksi ja palaa rantaan kujia pitkin."],
    ["villajoyosa/#reitti","Villajoyosan värikkäät talot","Yhdistä rantakävely ja käynti suklaamuseossa. Tarkista kierrosaika ensin."]],
  "espanja-toukokuussa":["kaupunkiloma","Mistä kannattaa etsiä majoitusta Costa Blancalla?",
    ["benidorm-vai-torrevieja/#alueet","Benidorm vai Torrevieja?","Vertaa hotellin sijaintia ja kävelymatkaa hiekkarannalle."],
    ["javea-vai-denia/#majoitushinta","Jávea vai Dénia?","Vertaa rantakadun ja keskustan asuntoja. Lisää hintaan myös kyydit."]],
  "fuengirola-vai-torrevieja":["kartat","Miten retket muuttavat viikon hintaa?",
    ["autonvuokraus-espanjassa/#laskuri","Auto osaksi viikkoa","Laske vuokran lisäksi polttoaine ja pysäköinti ennen kuin päätät, monenako päivänä tarvitset autoa."],
    ["costa-calida-ilman-autoa/","Cartagenasta Mar Menorille","Jos jatkat etelään, katso mistä bussit lähtevät La Mangaan ja Los Alcázaresiin."]],
  "malagan-lentokentalta-fuengirolaan":["ensimmainen-paiva","Jos majoitus on vielä valitsematta",
    ["hotelli-vai-loma-asunto-espanjassa/","Hotelli vai loma-asunto?","Laske mukaan loppusiivous ja tarkista, miten saat avaimet, jos lento saapuu myöhään."],
    ["fuengirola-vai-benidorm/#talvi","Fuengirola vai Benidorm talvella?","Vertaa helmikuun ilmaa ja merivettä ennen lentokentän valintaa."]]
};
// Short, route-specific decisions that sit next to the relevant comparison.
const decisions={
  "fuengirola-vai-benidorm":["Kannattaako puolihoidosta maksaa enemmän?",'Merkitse ensin, monenako iltana ehditte syödä hotellilla. Jos vietätte kaksi iltaa retkillä, varaa <a href="/elinkustannukset/#paivabudjetti">rahaa ravintolaillallisiin</a> myös puolihoidossa.'],
  "benidorm-vai-torrevieja":["Kumpi loma tulee halvemmaksi?",'Toukokuussa 2026 hotellihuone maksoi Torreviejassa keskimäärin 79,47 € ja Benidormissa 103,11 € yöltä. Viikon ero oli 165,48 €. <a href="/espanjan-halvimmat-lomakohteet/#aineisto">Hotellitilasto</a> antaa vertailukohdan. Käytä alla omia tarjouksiasi, sillä esimerkiksi puolihoito voi muuttaa järjestyksen.'],
  "hiihtoloma-espanjassa":["Minne Espanjaan hiihtolomalla?",'Jos kahdessa hotellissa on lapsille sopiva lämmitetty allas, ratkaise valinta iltojen perusteella. <a href="/artikkelit/fuengirola-vai-benidorm/#laskuri">Vertaa Fuengirolan ja Benidormin puolihoitoa</a> vain niiltä illoilta, joina perhe ehtii hotellille syömään.'],
  "autonvuokraus-espanjassa":["Vuokra-auton nouto Alicantessa ja Málagassa",'Jos vietät ensimmäiset päivät keskustassa, pyydä tarjous myös myöhemmästä noudosta kaupungista. Lisää siihen <a href="/artikkelit/alicanten-lentokentalta-keskustaan/">Alicanten C6-bussin</a> tai <a href="/artikkelit/malagan-lentokentalta-keskustaan/">Málagan C1-junan</a> liput. Vähennä säästöstä mahdollinen maksu auton palautuksesta eri toimipisteeseen.'],
  "alicanten-lentokentalta-calpiin":["Pääseekö Calpiin samalla bussilla?",'Jos lipussa on vaihto Benidormissa, vertaa pysäkkien nimiä. <a href="/artikkelit/alicanten-lentokentalta-benidormiin/#perilla">Levanten pysäkki ja Benidormin linja-autoasema</a> ovat eri paikkoja. Tarkista myös, mistä paluubussi lähtee.'],
  "costa-calida-ilman-autoa":["Murcian lentoasemalta Cartagenaan ja rannikolle",'Jos lentoja on tarjolla sekä Murciaan että Alicanteen, vertaa koko menomatkaa hotellille. <a href="/artikkelit/torrevieja-vai-los-alcazares/">Torreviejan ja Los Alcázaresin vertailusta</a> näet, miten rannan valinta vaikuttaa myös matkaan Alicanten lentoasemalta.']
};
export function guideRoutes(html){
  const slug=html.match(/<link rel="canonical" href="https:\/\/espanjaopas\.fi\/artikkelit\/([^/]+)\/"/)?.[1];
  if(Object.hasOwn(decisions,slug)){
    const [title,copy]=decisions[slug];
    const heading=title+"</h2>";
    if(html.split(heading).length!==2)throw Error("Check decision heading "+slug);
    html=html.replace(heading,heading+"<p>"+copy+"</p>");
  }
  if(!Object.hasOwn(choices,slug))return html;
  const [id,title,...items]=choices[slug];
  const anchor=new RegExp('<section [^>]*\\bid="'+id+'"');
  if(!anchor.test(html))throw Error("Missing section "+slug+"/"+id);
  const links=items.map(([path,label,copy])=>`<a href="/artikkelit/${path}"><strong>${label}</strong><span>${copy}</span></a>`).join("");
  return html.replace("</head>",'<link rel="stylesheet" href="/assets/guide-routes.css">\n</head>')
    .replace(anchor,match=>`<nav class="route-options" aria-labelledby="route-options-title"><h2 id="route-options-title">${title}</h2><div>${links}</div></nav>\n${match}`);
}
