import { guidePhoto } from "./guide-photos.mjs";
import { hotelSearch } from "../public/assets/hotel-search.mjs";
import { staySearch } from "../public/assets/stay-search.mjs";
import { samples, example, money } from "../public/assets/stay-compare.mjs";

export const staySlug="hotelli-vai-loma-asunto-espanjassa";
const route="/artikkelit/"+staySlug+"/";
const name="Hotelli vai loma-asunto Espanjassa?";
const fields=["Yöhinta","Ruoka / yö","Liikkuminen / yö","Loppusiivous","Muut kertamaksut","Palautettava vakuus"];
function column(title,i){
  return `<fieldset><legend>${title}</legend>${fields.map((label,j)=>`<label>${label}<input type="text" inputmode="decimal" autocomplete="off" ${j===0?"required":""} value="${samples[1][i][j]}"></label>`).join("")}</fieldset>`;
}
function offers(id,city){
  const link=(brand,item)=>`<a href="${item.href.replaceAll("&","&amp;")}" rel="sponsored noopener" referrerpolicy="no-referrer" target="_blank"><small>Mainoslinkki · ${brand}</small>${item.label} ↗</a>`;
  return `<div class="stay-town"><h3><a href="/kohteet/${id}/">${city}</a></h3>${link("Expedia",hotelSearch(id,"eo-stay-"+id))}${link("Interhome",staySearch(id,"eo-stay-"+id))}</div>`;
}
function row(i,n){
  const {hotel,flat}=example(i,n);
  return `<tr><th scope="row">${n}</th><td>${money(hotel.total)}</td><td>${money(flat.total)}</td></tr>`;
}
export function stayPage({renderHead,renderHeader,renderImage,renderBreadcrumbs,renderFooter,canonicalOrigin}){
  const photo=guidePhoto("/vuokraus/");
  const breadcrumb=[["Etusivu","/"],["Oppaat","/artikkelit/"],[name,route]].map(([name,url])=>({name,url:canonicalOrigin+url}));
  return `${renderHead({photo,route,breadcrumb,title:name+" Laske hintaero",description:"Milloin loma-asunto tulee hotellia halvemmaksi? Vertaa siivousta, ruokaa ja matkoja laskurilla. Katso viikon, kahden viikon ja kuukauden esimerkit.",mapStyles:'<link rel="stylesheet" href="/assets/stay-compare.css"><script type="module" src="/assets/stay-compare.mjs"></script>'})}
<body>
  ${renderHeader("/artikkelit/")}
  <main id="sisalto" class="article-shell article-shell-wide decisions stay">
    ${renderBreadcrumbs(name,'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
    <div class="month-top"><header class="decision-head">
      <p class="eyebrow">Majoitus · Hintavertailu</p>
      <h1>${name}</h1>
      <p class="lede">Hotelli maksaa 110 euroa yöltä aamiaisineen, asunto 88 euroa. Jos aamupalatarvikkeisiin kuluu kymppi päivässä ja siivoukseen ja lakanoihin 96 euroa, viikon loma on halvempi hotellissa. Asunto voittaa vasta yhdeksäntenä yönä.</p>
      <nav class="guide-jumps" aria-label="Oppaan sisältö"><a href="#laskuri">Laske omilla hinnoilla</a><a href="#esimerkit">7, 14 ja 30 yötä</a><a href="#haut">Hae majoitusta</a></nav>
    </header>${renderImage(photo,{eager:true})}</div>
    <section class="guide-block" id="laskuri">
      <h2>Milloin loma-asunto tulee hotellia halvemmaksi?</h2>
      <p>Syötä euroina koko seurueen kulut. Jos tarvitsette kaksi hotellihuonetta, laske niiden hinnat yhteen. Jaa koko jakson majoitushinta öiden määrällä. Merkitse hintaan sisältyvät lisät nollaksi.</p>
      <noscript>Ota JavaScript käyttöön laskeaksesi omilla hinnoilla tai katso <a href="#esimerkit">valmiit hintavertailut</a>.</noscript>
      <form hidden id="stay-form" autocomplete="off">
        <div class="stay-controls"><label>Öitä (1–90)<input required inputmode="numeric" value="7"></label>
        <div>Vaihda esimerkkihintoihin <div class="stay-buttons">${samples.map(([label],i)=>`<button type="button" aria-pressed="${i===1}">${label}</button>`).join("")}</div></div></div>
        <div class="stay-pair">${column("Hotelli",1)}${column("Loma-asunto",2)}</div>
        <output aria-live="polite"></output>
      </form>
      <p>Laske mukaan vain kulut, jotka eroavat majoitusten välillä. Jos taksi maksaa asunnolle mennen tullen yhteensä 40 euroa enemmän, lisää 40 euroa asunnon kertamaksuihin.</p>
      <p>Laskuri olettaa, että yökohtaiset kulut pysyvät samoina. Jos saat viikko- tai kuukausialennuksen, tee uusi laskelma kyseisen jakson hinnalla. Palautettava vakuus näkyy erikseen.</p>
    </section>
    <section class="guide-block" id="esimerkit"><h2>Viikko, kaksi viikkoa vai kuukausi?</h2>
      <p>Nämä ovat laskuesimerkkejä. Hinnat eivät perustu varauspalvelujen tarjouksiin. Kuukausi tarkoittaa tässä 30 yötä.</p>
      <div class="stay-grid">${[
        "Hotelli 76 €/yö. Asunto 60 €/yö, aamiainen 6 € ja bussit 4 € päivässä. Siivous 70 € ja liinavaatteet 10 €.",
        "Hotelli 110 €/yö. Asunto 88 €/yö ja aamiainen kahdelle 10 € päivässä. Siivous 80 € ja liinavaatteet 16 €.",
        "Perhehuone 180 €/yö. Asunto 120 €/yö, ruoka 20 € ja matkat 10 € päivässä. Siivous 95 € ja liinavaatteet 25 €."
      ].map((text,i)=>`<div><h3>${samples[i][0]}</h3><p>${text}</p><table aria-label="${samples[i][0]}, hinnat euroina"><thead><tr><th>Öitä</th><th>Hotelli</th><th>Asunto</th></tr></thead><tbody>${[7,14,30].map(n=>row(i,n)).join("")}</tbody></table><b>${example(i,7).tip}</b></div>`).join("")}</div>
    </section>
    <section class="guide-block" id="haut"><h2>Vertaa majoituksia samoille päiville</h2>
      <p>Jos tiedät jo lentojen hinnan, <a href="/budjetti/#majoitusraja">laske huoneen enimmäishinta</a> ennen hakua. Voit jättää osan matkabudjetista varalle.</p>
      <p>Valitse molemmissa hauissa samat päivät, aikuisten määrä ja lasten iät. Tarkista kartalta osoite. Jos harkitset majoitusta kauempana kentästä, lisää laskelmaan myös <a href="/artikkelit/alicanten-lentokentalta-benidormiin/">kyyti Benidormiin</a> tai <a href="/artikkelit/malagan-lentokentalta-marbellaan/">bussimatka Marbellaan</a> molempiin suuntiin. Esimerkiksi Fuengirolassa aseman lähellä voi säästyä kahdelta taksimatkalta, jos saavut <a href="/artikkelit/malagan-lentokentalta-fuengirolaan/">junalla Málagan lentoasemalta</a>.</p>
      <p>Voimme saada palkkion mainoslinkin kautta tehdystä varauksesta. Laskurin tietoja ei siirretä varauspalveluihin.</p>
      <div class="stay-grid">${offers("fuengirola","Fuengirola")}${offers("alicante","Alicante")}${offers("torrevieja","Torrevieja")}</div>
    </section>
    <section class="guide-block"><h2>Mitä hinnasta voi jäädä huomaamatta?</h2>
      <h3>Saapuminen ja avaimet</h3><p>Jos lento laskeutuu myöhään, selvitä, mistä saat avaimet ja veloitetaanko myöhäisestä tulosta. Etenkin lyhyellä lomalla ylimääräinen taksimatka avainten noutoon voi syödä koko säästön.</p>
      <h3>Keittiö ja loppusiivous</h3><p>Jos syötte joka ilta ulkona, oman keittiön säästö voi jäädä aamukahvin varaan. Tarkista myös, veloitetaanko pyyhkeistä ja lakanoista henkilöittäin ja mitä pitää siivota itse ennen lähtöä. Katso <a href="https://www.interhome.fi/asiakaspalvelu/faq/">Interhomen ohjeet siivouksesta ja lisäkuluista</a>.</p>
      <h3>Vakuus ja peruutus</h3><p>Jos asunto maksaa 782 euroa ja vakuus on 200 euroa, voit tarvita varaukseen ja vakuuteen yhteensä 982 euroa. Kun saat vakuuden kokonaan takaisin, kuluksi jää 782 euroa. Tarkista vapautuspäivä ja maksutapa ennen varausta.</p>
      <p>Vertaa myös päivää, johon asti voit perua maksutta. Jos lennot ovat vielä ostamatta, selvitä, paljonko menettäisit, jos loma siirtyisi viikolla.</p>
    </section>
    <nav class="season-next" aria-label="Jatka matkan suunnittelua"><a href="/budjetti/#pakettimatka">Vertaa pakettimatkaa ja omatoimimatkaa</a><a href="/vuokraus/">Vertaa kuukausivuokria</a><a href="/espanja-ilman-autoa/">Testaa viikko ilman autoa</a></nav>
  </main>
  ${renderFooter()}
</body>
</html>`;
}
