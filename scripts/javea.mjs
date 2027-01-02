import { links } from "./partner-urls.mjs";
import { shuttleUrl } from "./javea-map.mjs";

const coast = "https://www.comunitatvalenciana.com/es/alacant-alicante/xabia-javea/playas/";
const beaches = [
  ["Arenal","Hiekkaa","Lasten kanssa","Jávean ainoa hiekkaranta. Rantakadulta on helppo poiketa syömään ja palata hiekalle. Jos käyt rannalla päivittäin, valitse asunto kävelymatkan päästä. Kesällä säästyt samalla parkkipaikan etsinnältä.","playa-del-arenal"],
  ["La Grava","Pikkukiviä","Uimaan satamassa","Jos asut Duanes de la Marissa, pääset suoraan rantakadulta uimaan. Ravintolat ovat lähellä. Uintikengistä on apua, jos pyöreät kivet tuntuvat jalkapohjissa ikäviltä.","la-grava"],
  ["Cala Blanca","Kiviä ja kalliota","Kaksi pientä poukamaa","Valkoisten rantakallioiden välissä on kaksi poukamaa. Ensimmäiseltä pääset toiseen rantaa pitkin. Lastenrattaiden kanssa Arenalin rantakadulla on helpompi liikkua. Ota juomavesi mukaan.","cala-blanca"],
  ["Portitxol","Kiviranta","Kävellen näköalapaikalta","Cala de la Barraca on saman poukaman toinen nimi. Cruz del Portitxolin näköalapaikalta laskeutuu polku rannalle. Säästä voimia paluun ylämäkeen. Kaupunki rajoittaa pääsyä kesällä.","cala-de-la-barraca-o-cala-de-portitxol"],
  ["Granadella","Pikkukiviä ja kalliota","Retki snorklaamaan","Rinne ympäröi pientä lahtea, ja ranta täyttyy kesällä nopeasti. Tarkista ennen ajoa, pääseekö autolla alas ja missä saa pysäköidä. Jos olet liikkeellä ilman autoa, sovi paluukyyti etukäteen.","cala-granadella"]
];
const ad=(id,brand,label)=>`<a href="${links["eo_javea"+id].replaceAll("&","&amp;")}" rel="sponsored" class="ja-ad"><small>Mainoslinkki · ${brand}</small><u>${label}</u></a>`;

export const shore = `<section class="ja-guide" id="rannat" aria-labelledby="ja-beaches">
<p class="eyebrow">Jávean rannat</p><h2 id="ja-beaches">Hiekalle vai kallioiden suojaan?</h2>
<p>Rantapäivä onnistuu helpoimmin Arenalissa tai satamassa. Jos haluat nähdä poukamia, varaa aikaa myös matkaan alas rantaan ja takaisin.</p>
<figure><img src="/assets/granadella-960.jpg" srcset="/assets/granadella-960.jpg 960w, /assets/granadella-1920.jpg 1920w" sizes="(max-width: 760px) 100vw, 1150px" width="1920" height="467" loading="lazy" decoding="async" alt="Granadellan kiviranta ja turkoosi lahti jyrkkien rinteiden välissä">
<figcaption><a href="https://commons.wikimedia.org/wiki/File:Cala_de_la_Granadella,_Jávea,_España,_2014-07-01,_DD_29-33_PAN.jpg">Granadella, 2014</a> · Diego Delso, <a href="https://delso.photo/">delso.photo</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Kuvaa on pienennetty ja puhelimessa rajattu.</figcaption></figure>
<div class="ja-shores">${beaches.map(([name,surface,tag,copy,slug])=>`<article><div><h3>${name}</h3><span>${surface}</span></div><div><strong>${tag}</strong><p>${copy}</p></div><div><a href="${coast+slug}" aria-label="${name}, rantatiedot">Rantatiedot ↗</a> · <a aria-label="${name} kartalla" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent((name==="Portitxol"?"Cala de la Barraca":name==="Granadella"?"Cala de la Granadella":"Playa "+name)+", Xàbia, España")}">Kartta ↗</a></div></article>`).join("")}</div>
<p class="small-note">Rantatiedot avautuvat Valencian alueen matkailusivustolla. Tarkistettu 26.12.2026. Pysäköinti ja rantapalvelut vaihtelevat vuodenajan mukaan. Tarkista <a href="https://www.xabia.org/">kaupungin ajankohtaiset ohjeet</a> ennen retkeä.</p>
</section>`;

export const plans = `<section class="ja-guide" id="kolme-paivaa"><h2>Kolme päivää Jáveassa ilman autoa</h2>
<div class="ja-grid"><article><h3>1 · Kauppahallilta merelle</h3><p>Seuraa <a href="#nahtavyydet">päiväreittiä</a> vanhastakaupungista satamaan. Jos haluat viettää iltapäivän La Gravalla, ota uima-asu mukaan jo aamulla.</p></article>
<article><h3>2 · Arenal tai Cala Blanca</h3><p>Vietä aamu hiekkarannalla. Jos lähdet iltapäiväksi Cala Blancaan, selvitä ensin paluureitti. Pienten lasten kanssa voit jäädä koko päiväksi Arenalin rantakadun lähelle.</p></article>
<article><h3>3 · Retki Déniaan</h3><p>Tarkista ensin <a href="https://www.autocarescarrio.es/horarios">Carrión meno- ja paluuvuorot</a>. Jos aikaa on vain muutama tunti, käy <a href="/kohteet/denia/#linna">Dénian linnassa</a> ja syö vanhassakaupungissa.</p></article></div>
<p><strong>Talvella</strong> vaihtaisin rantapäivän kävelyyn satamasta Arenalille. Reitti vie noin 35 minuuttia yhteen suuntaan. Jos haluat palata ennen pimeää, lähde heti lounaan jälkeen. <a href="/artikkelit/javea-vai-denia/">Vertaa Jáveaa ja Déniaa</a> tai katso, miten rantakausi etenee <a href="/artikkelit/espanja-toukokuussa/">toukokuusta</a> <a href="/artikkelit/espanja-kesakuussa/">kesäkuuhun</a>.</p></section>
<section class="ja-guide" id="viikko"><h2>Viikko Jáveassa ilman autoa</h2>
<p>Aloita <a href="#kolme-paivaa">kolmen päivän ohjelmasta</a>. Jätä loppuviikon ohjelmaan pelivaraa ja vietä viimeinen päivä lähellä majapaikkaa. <a href="/lomaviikon-saa/">Vertaa lomaviikkosi säätä Alicantessa ja Valenciassa</a>, jos harkitset yöpymistä jommassakummassa kaupungissa matkalla Jáveaan.</p>
<dl class="jx-days">
<dt>4. päivä · Rantakävely</dt><dd>Lähde La Gravalta kohti Arenalia aamulla. Edestakaisin matkaa kertyy noin 4,6 km. Jos palaat kävellen, pidä pitkä tauko rantakadulla ennen paluuta.</dd>
<dt>5. päivä · Eväsretki</dt><dd>Hae eväät kauppahallista sen aukioloaikana ja kävele alamäkeen satamaan. Sateella jää vanhaankaupunkiin lounaalle ja säästä retki seuraavaan aamuun.</dd>
<dt>6. päivä · Uusi poukama</dt><dd>Jos vietit toisen päivän Arenalilla, käy nyt Cala Blancassa. Kallioranta sopii paremmin maisemien katseluun kuin hiekkaleikkeihin. Jos meri käy kovaa, jää rantakadulle.</dd>
<dt>7. päivä · Aamu omalla alueella</dt><dd>Selvitä jo illalla, mihin jätät laukut huoneen luovutuksen jälkeen. Jos palaat yhteiskuljetuksella, tarkista lähtöpaikka varauksesta ja kävele reitti pysäkille etukäteen.</dd>
</dl>
<nav class="jx-trip" aria-label="Viikon kulut"><a href="/budjetti/?kohde=javea-xabia&amp;esimerkki=javea#lomabudjetti">Laske viikon kulut Jáveassa</a><a href="#lentokentalta">Vertaa kenttäkyytejä</a></nav></section>`;

function journey(code,name){
  const bus=code==="alc"?"Yhteiskuljetus":"Metro ja bussi";
  const leg=(id,label)=>`<div class="jr-leg">
    <label for="jr-${code}-${id}">${label}<select id="jr-${code}-${id}"><option>${bus}</option><option>Yksityiskyyti</option><option>Muu kyyti</option></select></label>
    <label for="jr-${code}-${id}Cost">Yhteensä (€)<input id="jr-${code}-${id}Cost" maxlength="8" inputmode="decimal" placeholder="Oma hinta"></label>
  </div>`;
  return `<article id="jr-${code}"><h4>${name} <small>${code.toUpperCase()}</small></h4>
    <div hidden data-fields>
      <label for="jr-${code}-flight">Lennot meno–paluu (€)<input id="jr-${code}-flight" inputmode="decimal" maxlength="8" placeholder="Koko seurue"></label>
      ${leg("out","Kentältä asuntoon")}${leg("back","Asunnolta kentälle")}
      <p class="jr-total"></p>
      <a data-next="javea-budget-${code}" class="jr-send" hidden href="/budjetti/?kohde=javea-xabia&amp;esimerkki=javea#lomabudjetti">Siirrä lomabudjettiin →</a>
    </div>
    ${ad("_back"+code,"Kiwitaxi","Jáveasta "+(code==="alc"?"Alicanten":"Valencian")+" lentoasemalle")}
  </article>`;
}
const roundTrip=`<section class="jr" id="javea-menopaluu" aria-labelledby="jr-title">
<p class="eyebrow">Meno ja paluu</p><h3 id="jr-title">Kumman kentän kautta matka Jáveaan tulee halvemmaksi?</h3>
<p>Jos kahden hengen meno–paluukyyti Alicantesta maksaa 118&nbsp;€ ja lennot Valenciaan ovat yhteensä 60&nbsp;€ halvemmat, Valencia kannattaa, kun sen kenttämatkat maksavat alle 178&nbsp;€.</p>
<div hidden id="jr-controls">
<p>Syötä koko seurueen hinnat matkatavaroineen. Laske mukaan myös matka pysäkiltä ovelle. Merkitse maksuton matka nollalla. Voit palata eri kyydillä kuin tulit.</p>
<div class="jr-line"><label for="jr-adults">Aikuisia<select id="jr-adults">${Array.from({length:12},(_,i)=>`<option${i===1?" selected":""}>${i+1}</option>`).join("")}</select></label>
<label for="jr-kids">Lapsia<select id="jr-kids">${Array.from({length:13},(_,i)=>`<option>${i}</option>`).join("")}</select></label></div>
<button type="button" id="jr-copy">Kopioi menokyydin hinta yllä olevasta laskurista</button>
<p id="jr-note" role="status"></p></div>
<div class="jr-grid">${journey("alc","Alicante")}${journey("vlc","Valencia")}</div>
<p hidden id="jr-result" role="status"></p>
<p><strong>Aikainen paluu tai myöhäinen saapuminen?</strong> Tarkista ensin, saatko <a href="${shuttleUrl}">yhteiskuljetuksen</a> omalle lennollesi. Valenciassa tarkista sekä metro että <a href="https://www.alsa.es/">bussivuoro</a>. Jos vaihto ei onnistu, vertaa suoraa kyytiä kenttähotelliin ja lisää tarvittaessa yöpyminen lomabudjettiin.</p>
<h4>Paljonko sijainnista kannattaa maksaa?</h4>
<p>Jos Arenalissa yö maksaa 10 € enemmän kuin vanhassakaupungissa, kuuden yön ero on 60 €. Jos rantakyyteihin kuluisi neljänä päivänä 15 € päivässä, hintaero katoaa. Satamasta pääset kävellen La Gravan kivirannalle. Jos haluat hiekalle, vertaa myös matkaa Arenaliin.</p>
<a href="#javea-kartta">Vertaa alueita ja pysäkkejä kartalla</a> · <a href="/artikkelit/javea-vai-denia/">Jávea vai Dénia ilman autoa?</a>
</section>`;
export const airports = `<section class="ja-guide" id="lentokentalta" aria-labelledby="ja-air"><p class="eyebrow">Alicante vai Valencia?</p><h2 id="ja-air">Alicanten vai Valencian lentokentältä Jáveaan?</h2>
<p>Jos et vuokraa autoa, aloita Alicanten kenttäkuljetuksen pysäkeistä. Valenciasta tullessa katso ensin, miltä asemalta bussi lähtee. Jos harkitset myös Déniaa, <a href="/artikkelit/javea-vai-denia/#kenttamatkat">vertaa molempien kohteiden kenttämatkoja</a>. <a href="#javea-menopaluu">Vertaa lentojen ja kenttämatkojen yhteishintaa</a> molempiin suuntiin.</p>
<div class="ja-grid ja-air">
<article id="jx-alc"><h3>Alicante · ALC</h3><p><a href="${shuttleUrl}">Beniconnectin Costa Connect</a> tarjoaa Jáveassa kahdeksan pysäkkivaihtoehtoa. <a href="#kenttapysakit">Katso pysäkit kartalta</a> ennen varausta. Jos yövyt satamassa, etsi nimellä Rotonda de los Delfines.</p>
<p>Itse ajomatka kestää noin tunnin. Kentällä voit joutua odottamaan muita matkustajia. Jos tarvitset vielä taksin pysäkiltä, vertaa yhteishintaa suoraan kyytiin ovelle.</p>
${ad("","Kiwitaxi","Kyyti Alicanten kentältä majapaikkaan")}</article>
<article id="jx-vlc"><h3>Valencia · VLC</h3><p><a href="https://www.aena.es/es/valencia/como-llegar/metro.html">Metrolinjat 3 ja 5</a> vievät kentältä kaupunkiin. Tarkista <a href="https://www.alsa.es/es/ruta/valencia-javea">Alsan lipusta</a>, lähteekö bussisi linja-autoasemalta vai AVE-juna-asemalta. Ne ovat eri paikoissa.</p>
<p>Esimerkiksi linja-autoaseman aamuvuorolla matka Jáveaan kestää noin kolme tuntia. Varaa erikseen aikaa kentältä asemalle ja vaihtoon.</p>
${ad("_vlc","Kiwitaxi","Kyyti Valencian kentältä majapaikkaan")}</article></div>
<p class="small-note">Alicanten yhteiskuljetus tarkistettu 27.12.2026. Tarkista oman lentosi jatkoyhteys ennen lippujen ostamista. <a href="#javea-bussiasema">Xàbian bussiasema kartalla</a>.</p>
<div class="ja-calc" id="kyytivertailu"><h3>Paljonko kyyti maksaa koko seurueelle?</h3>
<p>Esimerkkihinta Alicantesta on 29,50 € hengeltä eli kahdelta 59 € yhteen suuntaan. Tarkista <a href="${shuttleUrl}">oman lähtösi hinta</a> ja lisää mahdollinen jatkokyyti pysäkiltä ovelle.</p>
<nav class="jx-trip" aria-label="Etsi tarjous laskuriin"><a href="#jx-alc">Kyydit Alicantesta</a><a href="#jx-vlc">Kyydit Valenciasta</a><a href="#aluehaut">Majoitushaut</a></nav>
<form hidden id="ja-form" autocomplete="off">
<label for="ja-n">Matkustajia<select id="ja-n">${Array.from({length:12},(_,i)=>`<option${i===1?" selected":""}>${i+1}</option>`).join("")}</select></label>
<label for="ja-price">Liput / henkilö (€)<input id="ja-price" value="29,50" inputmode="decimal" maxlength="8"></label>
<label for="ja-end">Jatkokyyti kaikille (€)<input id="ja-end" value="0" inputmode="decimal" maxlength="8"></label>
<label for="ja-ride">Yksityiskyyti (€)<input id="ja-ride" placeholder="Oma tarjous" inputmode="decimal" maxlength="8"></label>
<output aria-live="polite" for="ja-n ja-price ja-end ja-ride"></output><button type="reset">Palauta esimerkki</button></form>
<p class="small-note">Jos tulet Valenciasta, vaihda esimerkkihinnan tilalle metro- ja bussilipun yhteishinta henkeä kohti. Merkitse jatkokyydiksi 0 €, jos kävelette. Syötä yksityiskyydin hinta koko seurueelle. Tarkista, että autoon mahtuvat kaikki matkustajat ja laukut.</p></div>
${roundTrip}<h3>Milloin vuokra-auto kannattaa?</h3><p>Jos asut Arenalissa ja vietät päivät rannalla, auto voi seistä koko viikon. Granadellan ja Portitxolin retkillä siitä on enemmän hyötyä, jos pysäköintitilaa löytyy. <a href="/artikkelit/autonvuokraus-espanjassa/">Laske koko vuokra-ajan kulut ja tarkista vakuus</a>.</p>
<div class="ja-grid ja-air">${ad("_alccar","EconomyBookings","Vuokra-autot Alicanten kentällä")}${ad("_vlccar","EconomyBookings","Vuokra-autot Valencian kentällä")}</div>
</section><script type="module" src="/assets/javea.mjs"></script>`;

export const areaChoices = `<section class="jx-options" aria-labelledby="jx-title">
<h2 id="jx-title">Millainen lomakohde Jávea on?</h2>
<p>Ilman autoa pärjäät hyvin, jos valitset majapaikan sen mukaan, missä vietät eniten aikaa. Valitse alta alue, niin näet kävelymatkat kartalla.</p>
<div><a href="#alue-3"><img width="720" height="480" src="/assets/xabia-arenal.webp" alt="Palmuja Arenalin hiekkarannalla"><span><strong>Arenal</strong><b>Hiekkaranta ja rantakatu</b>Jávean ainoa hiekkaranta sopii etenkin lapsiperheille. Satamaan kävelet noin 35 minuutissa.</span></a>
<a href="#alue-2"><img width="720" height="480" src="/assets/xabia-grava.webp" alt="La Gravan kiviranta iltavalaistuksessa"><span><strong>Satama</strong><b>La Gravan kiviranta</b>Kurkista Loreton kirkkoon, jonka katto muistuttaa laivan pohjaa. Vanhaankaupunkiin on 2 km, osin ylämäkeä.</span></a>
<a href="#alue-1"><img width="720" height="480" src="/assets/xabia-kirkko.webp" alt="Sant Bertomeun kirkon kivijulkisivu"><span><strong>Vanhakaupunki</strong><b>Kauppahalli ja kujat</b>Aloita Sant Bertomeun linnoituskirkolta. Satamaan kävelet noin 30 minuutissa ja suoraan Arenalille 50 minuutissa.</span></a>
</div>
<p class="jx-inland"><strong>Vanhakaupunki ja hiekkaranta samalla lomalla?</strong> Jávean vanhastakaupungista kävelet hiekkarannalle noin 50 minuutissa. <a href="/kohteet/denia/#ranta-raset">Déniassa kauppahallilta Punta del Rasetin rannalle</a> pääset noin 20 minuutissa. <a href="#kavelymatkat">Vertaa kävelyreittejä</a>.</p>
<nav class="jx-trip" aria-label="Majoituksen suunnittelu"><a href="#aluehaut">Hae majoitusta</a><a href="#rantamatkat">Kannattaako yöpyä rannalla?</a><a href="#kenttapysakit">Kenttäkyydin pysäkit</a><a href="#viikko">Viikon ohjelma</a></nav>
<details><summary>Alueiden lähteet ja kuvien tekijät</summary><p><a href="https://www.spain.info/en/destination/javea-xabia/">Espanjan matkailutoimisto · Jávean vanhakaupunki ja satama</a></p><ul><li><a href="https://commons.wikimedia.org/wiki/File:Arenal-beach-javea4_resize.jpg">Arenal</a> · Javeanspain · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li><li><a href="https://commons.wikimedia.org/wiki/File:Platja_de_la_Grava_de_nit,_X%C3%A0bia.jpg">Satama</a> · Joanbanjo · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></li><li><a href="https://commons.wikimedia.org/wiki/File:Xabia_Iglesia_de_San_Bartolom%C3%A9_2.jpg">Vanhakaupunki</a> · Txo · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a></li></ul>Kuvat on rajattu, pienennetty ja muunnettu WebP-muotoon alkuperäisin lisenssein.</details>
</section>`;
