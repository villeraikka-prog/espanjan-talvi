import { links } from "./partner-urls.mjs";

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
<p><strong>Talvella</strong> vaihtaisin rantapäivän kävelyyn satamasta Arenalille. Reitti vie noin 35 minuuttia yhteen suuntaan. Jos haluat palata ennen pimeää, lähde heti lounaan jälkeen. <a href="/artikkelit/javea-vai-denia/">Vertaa Jáveaa ja Déniaa</a> tai katso <a href="/artikkelit/espanja-toukokuussa/">toukokuun uintikelit</a>.</p></section>`;

export const airports = `<section class="ja-guide" id="lentokentalta" aria-labelledby="ja-air"><p class="eyebrow">Alicante vai Valencia?</p><h2 id="ja-air">Miten pääsen lentokentältä Jáveaan?</h2>
<p>Jos et vuokraa autoa, aloita Alicanten kenttäkuljetuksen pysäkeistä. Valenciasta tullessa katso ensin, miltä asemalta bussi lähtee. Lisää lentolipun hintaan myös viimeinen matka pysäkiltä asunnolle.</p>
<div class="ja-grid ja-air">
<article><h3>Alicante · ALC</h3><p><a href="https://www.beniconnect.com/en/shuttle-airport-transfer/alicante-airport-alc/javea/costa-shuttle-connect/">Beniconnectin Costa Connect</a> vie kentältä Jávean pysäkeille. Arenalissa yksi niistä on Katmandoo Playa del Arenal. Tarkista lähin pysäkki kartalta ennen varausta.</p>
<p>Palvelu arvioi ajoajaksi noin tunnin. Lisäksi kentällä voi joutua odottamaan muita matkustajia, ja pysähdykset voivat pidentää matkaa.</p>
${ad("","Kiwitaxi","Kyyti Alicanten kentältä majapaikkaan")}</article>
<article><h3>Valencia · VLC</h3><p><a href="https://www.aena.es/es/valencia/como-llegar/metro.html">Metrolinjat 3 ja 5</a> vievät kentältä kaupunkiin. Tarkista <a href="https://www.alsa.es/es/ruta/valencia-javea">Alsan lipusta</a>, lähteekö bussisi linja-autoasemalta vai AVE-juna-asemalta. Ne ovat eri paikoissa.</p>
<p>Esimerkiksi linja-autoaseman aamuvuorolla matka Jáveaan kestää noin kolme tuntia. Varaa erikseen aikaa kentältä asemalle ja vaihtoon.</p>
${ad("_vlc","Kiwitaxi","Kyyti Valencian kentältä majapaikkaan")}</article></div>
<p class="small-note">Reitit ja esimerkkihinta tarkistettu 26.12.2026. Tarkista oman lentosi jatkoyhteys ennen lippujen ostamista. <a href="/artikkelit/costa-blanca/#kartta-javea-xabia-bussiasema">Xàbian bussiasema kartalla</a>.</p>
<div class="ja-calc" id="kyytivertailu"><h3>Paljonko kyyti maksaa koko seurueelle?</h3>
<p>Vertaa hintoja yhteen suuntaan. Beniconnectin yhteiskuljetus Alicantesta maksaa alkaen 29,50 € hengeltä. Tällä hinnalla kaksi matkustaa 59 eurolla. Lisää vielä matka pysäkiltä asunnolle.</p>
<form hidden id="ja-form" autocomplete="off">
<label for="ja-n">Matkustajia<select id="ja-n">${Array.from({length:12},(_,i)=>`<option${i===1?" selected":""}>${i+1}</option>`).join("")}</select></label>
<label for="ja-price">Liput / henkilö (€)<input id="ja-price" value="29,50" inputmode="decimal" maxlength="8"></label>
<label for="ja-end">Jatkokyyti kaikille (€)<input id="ja-end" value="0" inputmode="decimal" maxlength="8"></label>
<label for="ja-ride">Yksityiskyyti (€)<input id="ja-ride" placeholder="Oma tarjous" inputmode="decimal" maxlength="8"></label>
<output aria-live="polite" for="ja-n ja-price ja-end ja-ride"></output><button type="reset">Palauta esimerkki</button></form>
<p class="small-note">Jos tulet Valenciasta, vaihda esimerkkihinnan tilalle metro- ja bussilipun yhteishinta henkeä kohti. Merkitse jatkokyydiksi 0 €, jos kävelette. Syötä yksityiskyydin hinta koko seurueelle. Tarkista, että autoon mahtuvat kaikki matkustajat ja laukut.</p></div>
<h3>Milloin vuokra-auto kannattaa?</h3><p>Jos asut Arenalissa ja vietät päivät rannalla, auto voi seistä koko viikon. Granadellan ja Portitxolin retkillä siitä on enemmän hyötyä, jos pysäköintitilaa löytyy. <a href="/artikkelit/autonvuokraus-espanjassa/">Laske koko vuokra-ajan kulut ja tarkista vakuus</a>.</p>
<div class="ja-grid ja-air">${ad("_alccar","EconomyBookings","Vuokra-autot Alicanten kentällä")}${ad("_vlccar","EconomyBookings","Vuokra-autot Valencian kentällä")}</div>
</section><script type="module" src="/assets/javea.mjs"></script>`;
