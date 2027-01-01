import { torMap } from "./last-mile.mjs";
// Source links below checked on 21 December 2026. A destination is not a fare zone.
import { torreviejaRideUrl } from "./travelpayouts-links.mjs";
const links = {to_torrevieja:torreviejaRideUrl,...{
  "from_lamata": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_alc_from_lamata&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fla-mata-alicante-airport",
  "to_lazenia": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_alc_to_lazenia&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-la-zenia",
  "from_torrevieja": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_alc_from_torrevieja&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Ftorrevieja-alicante-airport",
  "from_puntaprima": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_alc_from_puntaprima&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fpunta-prima-alicante-airport",
  "to_lamata": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_alc_to_lamata&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-la-mata",
  "to_puntaprima": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_alc_to_puntaprima&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Falicante-airport-punta-prima",
  "from_lazenia": "https://tp.media/r?campaign_id=1&marker=770258&p=647&sub_id=eo_alc_from_lazenia&trs=617588&u=https%3A%2F%2Fkiwitaxi.com%2Fen%2Fspain%2Fla-zenia-alicante-airport"
}};
const lines='<a href="https://torrevieja.avanzagrupo.com/lineas">Avanzan pysäkit ja vuorot</a>';
const city='<a href="https://torrevieja.es/es/noticias/2026-10-26-lineas-1-2-autobus-urbano-conectaran-directamente-centro-sin-transbordo">Kaupungin reittimuutokset</a>';
const inter='<a href="https://costazul.net/wp-content/uploads/2026/06/L02.pdf">L02:n pysäkit (PDF)</a> · <a href="https://costazul.net/lineas-interurbanas/">Costa Azulin linjat</a>';
const urban='<a href="https://hola-torrevieja.avanzagrupo.com/hc/es-es/articles/53579736916628-Zonas-urbanizaciones-y-puntos-de-inter%C3%A9s">Avanzan alueopas</a>';
const walk=place=>'<a href="https://www.google.com/maps/dir/?api=1&amp;travelmode=walking&amp;origin=Calle+del+Mar+40+Torrevieja&amp;destination='+encodeURIComponent(place+", Torrevieja")+'">Kävelyreitti asemalta ↗</a>';
const areas=[
  ["keskusta","Keskusta","torrevieja","L40 + kävely","Astu ulos Calle del Marin puolelta. Jos majoitut kirkkoaukion lähellä, käytä kartalla määränpäänä Plaza de la Constituciónia. Vaihda tilalle hotellisi osoite ennen lähtöä.","Käytä aseman jalankulkuovea osoitteessa Calle del Mar 40. Varaa aikaa oikean laiturin löytämiseen.",walk("Plaza de la Constitución")],
  ["playa-del-cura","Playa del Cura","torrevieja","L40 + kävely","Tarkista ensin kävelymatka Calle del Marilta omalle ovelle. Rannan itäpäässä matka voi olla pidempi kuin kartan rantamerkki antaa ymmärtää. Laukkujen kanssa voit ottaa taksin asemalta.","Laske matka hotellilta bussiasemalle, myös jos majoitus ilmoittaa etäisyyden vain rantaan.",walk("Playa del Cura")],
  ["la-mata","La Mata","lamata","L40 → 08 kohti La Mataa","Vaihda Torreviejassa kaupunkibussiin 08. Jos olet menossa kylän keskustaan, päätepysäkki on Calle Mayor 59. Cabo Cerverassa jää pois jo aiemmin. Tarkista lähtöpysäkki La Matan suunnan pysäkkilistasta.","Valitse 08 keskustaan päin ja jää pois Calle Antonio Machadolla bussiaseman vieressä. Jatka kentälle L40:llä.",lines+" · "+city],
  ["los-locos","Los Locos","torrevieja","L40 → 08 kohti La Mataa","Katso linjan 08 pysäkit Calle Goletalla ja Calle Mar Bálticolla. Valitse se, josta pääset helpoimmin majapaikkaasi. Bussi kulkee eri katuja eri suuntiin.","Etsi paluupysäkkiä esimerkiksi Calle Finlandialta tai Avenida de las Habanerasilta. Jää pois Calle Antonio Machadolla aseman kohdalla.",lines+" · "+city],
  ["punta-prima","Punta Prima","puntaprima","L40 → L02 tai kaupunkibussi 01","Katso ensin L02 Pilar de la Horadadan suuntaan ja Patio Andaluzin pysäkki N-332:n varrella. Tarkista kävelyreitti tien oikealle puolelle. Jos linja 01 palvelee osoitettasi paremmin, siirry sen lähtöpaikalle Gregorio Marañónille. Asemalta sinne kulkee myös C.","Tarkista L02:n Rocío del Marin pysäkki Torreviejan suuntaan. Jos palaat linjalla 01, varaa aikaa siirtyä Gregorio Marañónilta bussiasemalle.",inter+" · "+urban],
  ["orihuela-costa","Orihuela Costa","lazenia","L40 → L02 kohti Pilar de la Horadadaa","Vaihda Torreviejan asemalla etelään menevään L02-bussiin. La Zeniassa pysäkki on Calle Jade 2 kauppakeskuksen luona. Rantaan on vielä matkaa. Tarkista erikseen Playa Flamencan tai Cabo Roigin pysäkki, jos yövyt siellä.","Valitse L02 Torreviejan suuntaan. Varmista, että vuoro käy bussiasemalla ja ehdit vaihtaa L40:een. Orihuela Costa on rannikkoalue, Orihuelan kaupunki on sisämaassa.",inter+' · <a href="/kohteet/orihuela-costa/">Orihuela Costan alueet</a>']
];
export const directions=`<div id="maaranpaa">
  <h3>Missä majoitut Torreviejan seudulla?</h3>
  <p>L40 vie Alicanten lentokentältä Torreviejan bussiasemalle. Valitse alue kartalta. Näet ohjeet jatkomatkalle ja paluuseen.</p>
  <div class="mile-layout">${torMap}<div aria-live="polite">
  ${areas.map(([id,name,zone,route,out,back,source])=>`<article id="kyyti-${id}" data-area="${id}" data-zone="${zone}">
    <h4>${zone==="lazenia"?"La Zenia · Orihuela Costa":name}</h4><strong>${route}</strong>
    <p>${out}</p><p><strong>Paluumatka.</strong> ${back}</p><p class="route-source">${source}</p>
  </article>`).join("")}</div></div>
  <p class="route-source">Reitit tarkistettu 21.12.2026. <a href="#asemalta-majoitukseen">Bussiasema kartalla</a> · <a href="#ehdinko">Ehdinkö viimeiseen bussiin?</a></p>
</div>`;
const labels={torrevieja:"Torrevieja",lamata:"La Mata",puntaprima:"Punta Prima",lazenia:"La Zenia"};
export const rides=`<div id="area-rides" hidden>
  <h3>Suora kyyti ilman vaihtoa</h3>
  <p id="ride-note"></p>
  <div>${Object.entries(links).sort(([a],[b])=>b.localeCompare(a)).map(([key,url])=>{
    const [way,zone]=key.split("_");
    const route=way==="to"?"Alicanten kenttä → "+labels[zone]:labels[zone]+" → Alicanten kenttä";
    return `<a href="${url.replaceAll("&","&amp;")}"${key==="from_torrevieja"?' id="ride-to-airport"':""} data-ride="${zone}" data-direction="${way}" data-place="${labels[zone]}" rel="sponsored" target="_blank" referrerpolicy="no-referrer"><span>Mainoslinkki · Kiwitaxi</span>${route} ↗</a>`;
  }).join("")}</div>
  <p><a href="#fare-quote">Lisää menokyydin tarjous laskuriin</a> · <a href="#rt-direct">Lisää paluukyydin tarjous</a></p></div>`;
export const returnPlan=`<details id="fare-back" hidden>
  <summary>Aamulento – milloin lähden majoituksesta?</summary>
  <p>Valitse ensin <a href="#paluumatka">paluubussi</a>, joka saapuu kentälle ennen lentoyhtiön ilmoittamaa aikaa. Syötä paikalliset ajat. Lisää matkaan myös odotus ja kävely pysäkille.</p>
  <div class="fare-fields">
    <div><label for="fare-depart">L40 lähtee Torreviejasta</label><input id="fare-depart" type="time"></div>
    <div><label for="fare-minutes">Matka asemalle (min)</label><input id="fare-minutes" type="number" min="0" max="720" step="1"></div>
    <div><label for="fare-margin">Vaihtovara (min)</label><input id="fare-margin" type="number" min="0" max="180" step="1" value="15"></div>
  </div>
  <p id="fare-start" role="status"></p></details>`;
