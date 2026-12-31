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
export function guideRoutes(html){
  const slug=html.match(/<link rel="canonical" href="https:\/\/espanjaopas\.fi\/artikkelit\/([^/]+)\/"/)?.[1];
  if(!Object.hasOwn(choices,slug))return html;
  const [id,title,...items]=choices[slug];
  const anchor=new RegExp('<section [^>]*\\bid="'+id+'"');
  if(!anchor.test(html))throw Error("Missing section "+slug+"/"+id);
  const links=items.map(([path,label,copy])=>`<a href="/artikkelit/${path}"><strong>${label}</strong><span>${copy}</span></a>`).join("");
  return html.replace("</head>",'<link rel="stylesheet" href="/assets/guide-routes.css">\n</head>')
    .replace(anchor,match=>`<nav class="route-options" aria-labelledby="route-options-title"><h2 id="route-options-title">${title}</h2><div>${links}</div></nav>\n${match}`);
}
