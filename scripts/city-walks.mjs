import {overnight} from "./city-night.mjs";
// Stops are approximate landmarks on the unmodified IGN maps. The links provide walking directions.
const casino = "https://realcasinomurcia.com/visitas/";
const cathedral = "https://catedralmurcia.org/visita/";
const cadizCathedral = "https://catedraldecadiz.com/horarios-visita-turistica/";
const tavira = "https://torretavira.com/horarios-tarifas-y-localizacion";
const reserve = "https://torretavira.com/reservas";
const market = "https://turismo.cadiz.es/es/node/16985";
const river = "https://www.turismoregiondemurcia.es/es/lugar_de_interes/paseo-del-malecon-5120/";

const murcia = {
  id:"murcia", name:"Murcia", height:1160,
  title:"Murcian nähtävyydet kartalla – kävelyreitit 2–6 tunnille | Espanjaopas",
  description:"Murcian nähtävyydet päivässä. Valitse maksuton kävely, Santa Claran museo tai Real Casino. Katso reitti kartalta ja laske pääsylippujen hinta.",
  introduction:"Murcian tärkeimmät nähtävyydet ovat kävelymatkan päässä toisistaan. Aloita katedraalilta ja jatka Calle Traperíaa Real Casinolle. Kolmessa tunnissa ehdit joko sen tanssisaliin tai Santa Claran palatsipihalle ja vielä tapaksille Plaza de las Floresille.",
  action:"Reitti ja kartta", extra:'<a href="#rannikolta">Bussit rannikolta</a>',
  heading:"Murcian nähtävyydet kävellen",
  alt:"Katedraali ja Real Casino ovat vanhankaupungin itäosassa. Plaza de las Flores on niistä länteen. Puente Viejo ylittää Segurajoen Malecónin puutarhan itäpuolella.",
  stops:[
    ["Katedraali",72,46,"Plaza del Cardenal Belluga","Aukion vastalaidalta näet koko barokkijulkisivun. Jos käyt sisällä, varaa kierrokseen reilu tunti. Museoon ja kellotorniin on omat lippunsa."],
    ["Real Casino",76,29,"Calle Trapería","Kävele katedraalilta Calle Traperíaa pohjoiseen. Real Casino on historiallinen seuratalo. Katso, miten valo siivilöityy lasikaton läpi. Jatka sitten tanssisaliin kattokruunujen alle."],
    ["Plaza de las Flores",47,38,"Lounas vanhassakaupungissa","Käänny Calle Traperíalta länteen ja kulje vanhankaupungin kujia pitkin kukka-aukiolle. Jos jatkat joelle, suuntaa lounaan jälkeen etelään kohti Glorieta de Españaa."],
    ["Puente Viejo",58,60,"Näköala Segurajoelle","Kävele Plaza de las Floresilta Glorieta de Españan kautta joelle. Vanha kivisilta löytyy kartasta myös nimellä Puente de los Peligros. Palaa sillalta vanhankaupungin puolelle ennen puistokävelyä.",true],
    ["Jardín del Malecón",25,62,"Puutarha ja vanha tulvavalli",`Seuraa joen vartta länteen puutarhaan. Sen laidalla kulkeva <a href="${river}">Paseo del Malecón</a> rakennettiin alun perin suojaamaan kaupunkia tulvilta. Käänny takaisin, kun haluat lyhentää lenkkiä.`,true],
  ],
  variants:[
    ["2 h","Maksuton kävely","Katso katedraalin julkisivua Plaza del Cardenal Bellugalta. Jatka Calle Traperíaa Real Casinon ohi Plaza de Santo Domingolle. Palaa vanhankaupungin kujia pitkin Plaza de las Floresille."],
    ["3 h","Santa Claran museo ja tapakset","Aloita klo 10 katedraaliaukiolta. Ohita Real Casino ja kävele Plaza de Santo Domingon kautta Santa Claraan. Varaa museolle tunti ja palaa puolenpäivän aikaan Plaza de las Floresille. Museo on maksuton ja maanantaisin kiinni."],
    ["3 h","Real Casino, tapakset ja vanha silta","Aloita klo 11 katedraaliaukiolta. Kävele Real Casinoon klo 11.30 ja jatka klo 12.30 Plaza de las Floresille tapaksille. Lähde klo 13.30 Puente Viejolle. Kierros päättyy klo 14 sillalle. Varaa bussille siirtymiseen erikseen aikaa."],
    ["6 h","Kuusi tuntia ja jokikävely","Varaa aamupäivä katedraalille ja Real Casinolle. Pidä lounastauko Plaza de las Floresilla ja jätä iltapäivään noin kaksi tuntia joelle ja puistoon."],
  ],
  admission:[["Katedraali",6,cathedral],["Real Casino",6,casino]],
  ticketNote:`Katedraali ja museo maksavat yhdessä 8 €. Kun mukaan ottaa opastetun tornikäynnin, yhteishinta on 12 €. Real Casinon lippuun sisältyy ääniopastus.`,
  access:`<strong>Jos portaat hankaloittavat kulkua</strong>, jätä katedraalin torni väliin. Real Casinossa pyydä henkilökunnalta apua sivuovella. Keskikäytävälle pääsee pyörätuolilla, mutta osassa saleista on portaita. <a href="https://www.turismoregiondemurcia.es/es/monumento/real-casino-de-murcia-184/">Alueen matkailutoimiston tiedot</a> · <a href="https://www.puedoviajar.es/poi/real-casino-de-murcia.aspx">Sisäänkäynti ja kuvat</a>`,
  hours:`<a href="${cathedral}">Katedraalin kalenterissa</a> tavallinen vierailuaika on klo 10.45–17. Lyhyinä vierailupäivinä aikaa on vain klo 10–12.30. Viimeiset kävijät pääsevät sisään tuntia ennen sulkemista. <a href="${casino}">Real Casino</a> on yleensä avoinna päivittäin klo 10.30–19. Sunnuntaisin klo 19–21 käynti on maksuton. Elokuussa on lyhyemmät vierailuajat, ja sunnuntaisin sekä pyhinä ovet ovat kiinni.`,
  lunch:"Plaza de las Floresilla kannattaa maistaa murcialaista marineraa eli perunasalaatilla ja sardellilla päällystettyä leipärengasta. Aukiolta voit jatkaa suoraan kohti linja-autoasemaa tai kiertää joen kautta.",
  free:"Jatka Real Casinolta Calle Traperíaa Plaza de Santo Domingolle ja sieltä museoon. Entisen palatsin pihalla on säilynyt pitkä vesiallas. Kolmen tunnin kierroksella ehdit tänne, jos katsot Real Casinon vain ulkoa.",
};

const cadiz = {
  id:"cadiz", name:"Cádiz", height:976,
  title:"Cádiz päivässä – nähtävyydet kartalla ja La Caletan ranta | Espanjaopas",
  description:"Mitä Cádizissa ehtii nähdä ennen paluujunaa? Syötä junien ajat, valitse 2–7 tunnin kävely ja vertaa katedraalia, Torre Taviraa ja La Caletan rantaa.",
  introduction:"Cádizin vanhakaupunki on kapean niemimaan kärjessä Atlantin rannalla. Asemalta ehdit kahdessa tunnissa El Pópulon kujille ja katedraaliaukiolle sekä takaisin. Jos haluat käydä Torre Taviran näköalatornissa, varaa kierrokseen kolme tuntia. La Caletan rantaan tutustut neljän tunnin reitillä.",
  action:"Reitti ja kartta", extra:'<a href="#rannat">Rantojen vertailu</a><a href="#sevillasta">Junalla Sevillasta</a>',
  heading:"Cádizin nähtävyydet kävellen",
  alt:"Rautatieasema on vanhankaupungin itälaidalla. Katedraali, kauppahalli ja Torre Tavira jäävät matkan varrelle, kun kävelet länteen La Caletan rannalle.",
  stops:[
    ["Cádizin asema",83,61,"Estación de Cádiz","Lähde aseman pääovelta Plaza de San Juan de Diosille. Aukion laidalla näet kaupungintalon. Jatka El Pópulon kujia pitkin katedraalille."],
    ["Katedraali",58,56,"Plaza de la Catedral","Pysähdy aukiolle katsomaan julkisivua. Jos haluat tutustua katedraaliin äänioppaan kanssa, varaa noin puolitoista tuntia. Sunnuntaina matkailijat pääsevät sisään vasta iltapäivällä."],
    ["Mercado Central",45,44,"Plaza de la Libertad",`Kulje Plaza de las Floresin kautta hallille. <a href="${market}">Kauppahalli</a> on avoinna maanantaista lauantaihin klo 9–15. Ruokakojujen päivävuoro jatkuu arkisin klo 15.30 ja lauantaisin klo 16 asti. Sunnuntaina voit jatkaa aukiolta suoraan La Viñaan.`],
    ["Torre Tavira",47.3,39.4,"Calle Marqués del Real Tesoro 10",`<a href="${reserve}">Varaa aika etukäteen</a> ja maksa paikan päällä. Pimeässä huoneessa näet kattojen ja katujen tapahtumat valkoiselle pinnalle heijastettuina. Vierailu kestää noin 45 minuuttia.`,true],
    ["La Caleta",21.2,48,"La Viñan kujilta Atlantille","Kulje La Viñan läpi pienelle rannalle Santa Catalinan ja San Sebastiánin linnoitusten väliin. Tarkista kävelyaika takaisin asemalle ennen kuin levität pyyhkeen hiekalle."],
  ],
  variants:[
    ["2 h","Maksuton kierros asemalta","Kävele El Pópulon kautta katedraaliaukiolle ja jatka kauppahallille. Katso katedraali ulkoa. Käänny viimeistään tunnin kuluttua takaisin asemalle, jos olet lähdössä junalla."],
    ["3 h","Torre Tavira ja paluu asemalle","Lähde asemalta klo 10 ja pysähdy katedraaliaukiolla. Jatka kauppahallin ohi tornille hyvissä ajoin ennen klo 11 varausta. Kierroksen jälkeen ehdit välipalalle Plaza de las Floresille. Lähde takaisin klo 12.15, jos haluat olla asemalla klo 13."],
    ["4 h","Puoli päivää ja rantatauko","Kävele kauppahallilta La Viñaan lounaalle ja jatka La Caletaan. Jätä viimeinen tunti paluuseen asemalle. Jos käyt sisällä katedraalissa, lyhennä rantataukoa."],
    ["7 h","Koko päivä ja Torre Tavira","Varaa aamupäivä katedraalille ja kauppahallille. Sovita lounas tornin varausaikaan ja jätä iltapäiväksi La Caletan ranta. Palaa asemalle Plaza de San Juan de Diosin kautta."],
  ],
  admission:[["Katedraali",12,cadizCathedral],["Torre Tavira",8,tavira]],
  ticketNote:`Koko päivän reitillä voit valita, nousetko Torre Taviraan vai katsotko tornia kadulta. Varaa paikka <a href="${reserve}">tornin omasta varauskalenterista</a>. Katedraalin hinta koskee tavallista matkailijavierailua.`,
  access:`<strong>Torre Taviraan on 173 porrasta.</strong> <a href="https://torretavira.com/si-al-ascensor">Tornissa ei ole hissiä</a>. Jos nousu ei sovi sinulle, valitse kierros ilman tornia ja tutustu <a href="https://turismo.cadiz.es/es/rutas/accesible">kaupungin esteettömyysoppaaseen</a>. Tarkista erikseen rakennusten sisäänkäynnit ja kulku rantahiekalle.`,
  hours:`<a href="${tavira}">Torre Tavira</a> on tavallisesti auki loka–huhtikuussa klo 10–18 ja touko–syyskuussa klo 10–20. Varaa 45 minuutin kierros etukäteen. Viimeinen sisäänpääsy on tuntia ennen sulkemista. Torni on kiinni 25.12., 1.1. ja 6.1. <a href="${cadizCathedral}">Katedraali</a> on tavallisesti auki ma–la klo 10–19 ja su klo 13.30–19. Katedraaliin pääsee sisään viimeistään klo 18. Kellotornilla ja museolla on omat aikataulunsa.`,
  lunch:`Tornin jälkeen voit palata Plaza de las Floresille välipalalle. Etsi listalta tortillitas de camarones eli rapeita, ohuita katkarapupihvejä. Jos jatkat rannalle tai tulet sunnuntaina, etsi lounaspaikkaa La Viñasta <a href="https://turismo.cadiz.es/es/donde-comer-en-cadiz/la-dorada">Calle Virgen de la Palman</a> varrelta.`,
  free:"Poikkea asemalta katedraalille kävellessäsi El Pópulon kujille. Roomalaisen teatterin näyttelykeskukseen pääsee maksutta. Rakennustöiden vuoksi pääsyä itse raunioille on rajoitettu.",
};

// Preserve complete routes and prices with scripting disabled.
function routes(city,walk){
  const directions=(places,label,mode="")=>`<a href="${walk(city.name,places)}"${mode?' data-version="'+mode+'"':""}>${label} ↗</a>`;
  if(city===murcia) return directions(["Plaza del Cardenal Belluga","Real Casino de Murcia","Plaza de Santo Domingo","Plaza de las Flores"],"Katedraalilta tapaksille","short half long")
    +directions(["Plaza del Cardenal Belluga","Real Casino de Murcia","Plaza de Santo Domingo","Museo de Santa Clara","Plaza de las Flores"],"Katedraalilta Santa Claran kautta tapaksille","museum")
    +directions(["Plaza de las Flores","Glorieta de España","Puente de los Peligros"],"Glorieta de Españan kautta sillalle","half")
    +directions(["Plaza de las Flores","Puente de los Peligros","Jardín del Malecón","Paseo del Malecón"],"Jatka puutarhaan","long");
  const start=["Estación de tren de Cádiz","Catedral de Cádiz","Mercado Central de Abastos"];
  return directions([...start,"Plaza de San Juan de Dios","Estación de tren de Cádiz"],"Kauppahallille ja takaisin asemalle","short")
    +directions([...start,"Torre Tavira","Plaza de las Flores","Estación de tren de Cádiz"],"Tornilta Plaza de las Floresin kautta asemalle","three")
    +directions([...start,"Playa de la Caleta"],"Rannalle ilman tornia","half")
    +directions([...start,"Torre Tavira","Playa de la Caleta"],"Rannalle tornin kautta","long")
    +directions(["Playa de la Caleta","Plaza de San Juan de Dios","Estación de tren de Cádiz"],"Rannalta takaisin asemalle","half long");
}

function tickets(city){
  const [first,second]=city.admission;
  const tower=city===cadiz;
  return `<div class="cw-tickets" id="paivan-liput">
    <div>
      <p class="eyebrow">Pääsyliput</p>
      <h3>Paljonko käynnit maksavat?</h3>
      <p>Kävelyreitti on maksuton. Alla ovat aikuisten normaalihinnat. Ruoka ja matkat eivät sisälly summaan.</p>
      <ul>${city.admission.map(([title,cost,url])=>`<li><a href="${url}">${title} · ${cost} €</a></li>`).join("")}</ul>
      <p>${city.ticketNote}</p>
    </div>
    <div class="cw-calc" hidden>
      <label for="cw-people">Aikuisia<select id="cw-people">${[1,2,3,4,5,6].map(i=>`<option value="${i}">${i}</option>`).join("")}</select></label>
      <label data-version="half long" for="cw-church">Katedraali<select id="cw-church">
        <option value="0">Vain ulkoa · 0 €</option>
        <option value="${first[1]}">Sisään · ${first[1]} €</option>
        ${tower?"":'<option value="8">Katedraali ja museo · 8 €</option><option value="12">Myös tornikierros · 12 €</option>'}
      </select></label>
      <label class="cw-checkbox" data-version="${tower?"three long":"half long"}" for="cw-extra"><input id="cw-extra" type="checkbox" checked value="${second[1]}"> ${second[0]} · ${second[1]} €</label>
      ${tower?'':`<label class="cw-checkbox" for="cw-evening" hidden><input type="checkbox" id="cw-evening"> Käyn Real Casinossa sunnuntain maksuttomalla vuorolla klo 19–21 (ei elokuussa)</label>`}
      <a href="#kaupunkikartta">Vaihda reittiä ↑</a>
      <output id="cw-total" aria-live="polite"></output>
      <p id="cw-advice"></p>
      <a href="/budjetti/?kohde=${city.id}#lomabudjetti">Laske koko loman hinta →</a>
    </div>
  </div>
  <div class="cw-access">
    <h3 id="vierailuajat">Aukioloajat ja esteettömyys</h3>
    <p>${city.hours}</p><p>${city.access}</p>
    <p class="small-note">Lippujen hinnat ja vierailuajat tarkistettu 31.12.2026. Varmista poikkeusajat sekä lasten ja alennusryhmien hinnat kohteiden omilta sivuilta.</p>
  </div>`;
}

function freeVisit(city,walk){
  const inland=city===murcia;
  const [name,address,hours,url,places]=inland
    ? ["Museo de Santa Clara","Avenida Alfonso X, 1","Museo on yleensä auki tiistaista sunnuntaihin klo 10–13. Syyskuusta kesäkuuhun pääset sisään myös tiistaista lauantaihin klo 16–18.30. Maanantaisin museo on kiinni.","https://www.turismoregiondemurcia.es/es/museo/museo-de-santa-clara-102/",["Real Casino de Murcia","Plaza de Santo Domingo","Museo de Santa Clara"]]
    : ["Teatro Romano de Cádiz","Calle Mesón, 11–13","Sunnuntaisin klo 10–14. Kuukauden ensimmäisenä maanantaina suljettu. Jätä aikaa jonottamiseen.","https://www.juntadeandalucia.es/aaiicc/enclaves/enclave-arqueologico-teatro-romano-de-cadiz",["Estación de Cádiz","Calle Mesón 11","Catedral de Cádiz"]];
  return `<article class="cw-free" id="maksuton-kaynti">
    <span>Maksuton käynti · 0 €</span>
    <h3>${name}</h3>
    <p>${city.free}</p>
    <p><strong>${address}</strong><br>${hours}</p>
    <a href="${url}">Tarkista vierailuajat ja poikkeukset ↗</a>
    <a href="${walk(city.name,places)}">Kävelyreitti Google Mapsissa ↗</a>
  </article>`;
}

function itinerary(city,walk){
  const {id,stops}=city;
  const modes=city===cadiz?["short","three","half","long"]:["short","museum","half","long"];
  const mode=i=>i<3?"":' data-version="'+((city===murcia?i===3:i===4)?"half long":city===cadiz?"three long":"long")+'"';
  return `<section class="destination-profile-section city-days" id="${id}-paivassa">
    <div class="cw" data-walk="${id}">
      <p class="eyebrow">${city.name} päivässä</p>
      <h2 id="kaupunkikartta">${city.heading}</h2>
      <div class="cw-plans"${city===murcia?' id="santa-clara-kierros"':""}>
        <div class="cw-switch" hidden role="group" aria-label="Valitse kävelyreitti">${city.variants.map(([name],i)=>`<button type="button" data-route="${modes[i]}" aria-pressed="${modes[i]==="long"}">${name}<span>${(city===murcia?["Kujat","Santa Clara","Real Casino","Jokiranta"]:["Vanhakaupunki","Torre Tavira","La Caleta","Torni ja ranta"])[i]}</span></button>`).join("")}</div>
        <div aria-live="polite">${city.variants.map(([name,title,copy],i)=>`<p data-version="${modes[i]}"><strong>${name} · ${title}</strong> ${copy}${modes[i]==="museum"?' <a href="#museoreitti">Katso museoreitti kartalla</a>.':""}</p>`).join("")}</div>
      </div>
      <nav class="cw-jump" aria-label="Päivän suunnittelu"><a href="#maksuton-kaynti">${city===murcia?"Santa Clara":"Roomalainen teatteri"}</a><a href="#sunnuntai">Sunnuntai</a><a href="#paluuaika" id="cw-clock-link" hidden>${city===cadiz?"Junien ajat":"Paluuaika"}</a><a href="#paivan-liput">Lippuhinnat</a><a href="#paivaretki-vai-yoksi">Yöpyminen</a>${city===murcia?'<a href="#koko-paiva">Aamusta iltaan</a>':''}</nav>
      <div class="cw-layout">
        <figure>
          <div class="cw-frame"><div class="cw-img">
            <img src="/assets/${id}-walk.jpg" alt="${city.alt}" width="1480" height="${city.height}" loading="lazy" decoding="async">
            ${stops.map(([name,x,y,,,long],i)=>`<a href="#${id}-piste-${i+1}" class="cw-pin" style="--x:${x}%;--y:${y}%" aria-label="${i+1}. ${name}"${mode(i)}><span>${i+1}</span></a>`).join("")}
          </div></div>
          <figcaption>Valitse pysähdys numerosta. Sijainnit ovat suuntaa antavia. Kartta © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption>
        </figure>
        <div>
          <div class="cw-stops">${stops.map(([name,,,subtitle,tip,long],i)=>`<details id="${id}-piste-${i+1}"${mode(i)}${i===0?" open":""}>
            <summary><b>${i+1}</b>${name}</summary>
            <div><h3>${subtitle}</h3>${city===murcia && i===1?`<p data-version="short half long">${tip}</p><p data-version="museum">Museoreitillä katso Real Casinoa ulkoa. Jatka Calle Traperíaa Plaza de Santo Domingolle ja sieltä <a href="#maksuton-kaynti">Santa Claran museoon</a>. <a href="#museoreitti">Katso kävelyohjeet</a>.</p>`:`<p>${tip}</p>`}</div>
          </details>`).join("")}</div>
          <nav aria-label="Kävelyohjeet Google Mapsissa" class="cw-directions"${city===murcia?' id="museoreitti"':""}><strong>Google Maps</strong>${routes(city,walk)}</nav>
        </div>
      </div>
      <div class="cw-return" id="paluuaika" hidden>
        <div><h3>${city===murcia?"Milloin pitää lähteä bussille?":"Mitä ehdin nähdä junien välissä?"}</h3>
        ${city===cadiz?`<p>Syötä saman päivän junien ajat. Reitteihin sisältyy kävely takaisin asemalle. Laskuri vähentää junien välisestä ajasta vain asemalle varaamasi minuutit.</p><p>Tarkista paluukävelyn kesto kartasta, niin näet, milloin viimeiseltä pysähdykseltä pitää lähteä. Ajat ovat esimerkkejä.</p>`:'<p>Katso kävelyaika viimeiseltä pysähdykseltä asemalle kartasta. Lisää varaa laukkuihin, lipun ostoon ja oikean lähtöpaikan löytämiseen. Alla on laskuesimerkki.</p>'}</div>
        <div class="cw-clock">
          ${city===cadiz?'<label for="cw-arrive">Juna saapuu<input type="time" required value="10:00" id="cw-arrive"></label>':""}<label for="cw-depart">${city===murcia?"Bussi":"Juna"} lähtee<input type="time" required value="18:00" id="cw-depart"></label>
          <label for="cw-walk">${city===cadiz?"Paluukävely (min)":"Kävely (min)"}<input type="number" min="0" max="240" required value="${city===murcia?25:35}" id="cw-walk"></label>
          <label for="cw-buffer">${city===cadiz?"Asemalla (min)":"Aikavara (min)"}<input type="number" min="0" max="240" required value="20" id="cw-buffer"></label>
          ${city===cadiz?'<output id="cw-fit" aria-live="polite"></output><button type="button" id="cw-use" hidden></button>':""}<output id="cw-leave" aria-live="polite"></output>
        </div>
      </div>
      <div class="cw-break">
        ${freeVisit(city,walk)}
        <div class="cw-pick"><h3>${city===murcia?"Santa Clara vai Real Casino?":"Torre Tavira vai La Caleta?"}</h3>
        <p>${city===murcia?'Jos haluat nähdä tanssisalin ja lasikaton, valitse <a href="#murcia-piste-2">Real Casino</a>. Jos sinua kiinnostaa islamilaisen ajan Murcia, käy Santa Clarassa ennen lounasta. Maanantaisin näistä kahdesta vain Real Casino on yleensä auki. <a href="https://www.turismodemurcia.es/es/ruta-de-la-catedral-a-alfonso-x">Kaupungin kävelyreitti katedraalilta Santa Claraan</a>.':'Torre Tavirasta näet kaupungin kattojen yli. <a href="'+reserve+'">Varaa käyntiaika tornin sivuilta</a>. Jos et halua sitoa päivää varausaikaan, kävele La Viñan läpi <a href="#rannat">La Caletan rannalle</a>. Jätä vähintään tunti aikaa palata rannalta asemalle.'}</p>
        <h3>Missä kannattaa syödä?</h3><p>${city.lunch} <a href="/elinkustannukset/#paivabudjetti">Arvioi päivän ruokamenot</a>.</p></div>
      </div>
      <div class="cw-sunday" id="sunnuntai">
        <p class="eyebrow">Sunnuntai ${city===murcia?"Murciassa":"Cádizissa"}</p>
        <h3>${city===murcia?"Palaatko lounaan jälkeen vai jäätkö iltaan?":"Tornille aamulla, katedraaliin iltapäivällä"}</h3>
        ${city===murcia?`<p><strong>Aamupäivä.</strong> Tarkista ensin <a href="${cathedral}">katedraalin vierailukalenteri</a>. Jos aika on lyhyt, valitse vain yksi sisäkohde. Maksuttomalla kierroksella voit jatkaa aukiolta suoraan Calle Traperíalle ja katsella Real Casinon julkisivua.</p>
        <p><strong>Ilta.</strong> <a href="${casino}">Real Casinon</a> sunnuntaikäynti on maksuton klo 19–21. Elokuun sunnuntaisin rakennus on kiinni. Jos viimeinen bussi lähtee aikaisin, vertaa pääsylipun hintaa paluukyydin lisäkuluihin.</p>
        <p><a href="#paivan-liput">Laske liput iltakäynnillä</a> · <a href="#paivaretki-vai-yoksi">Jää yöksi keskustaan</a></p>`:
        `<p><strong>Aamupäivä.</strong> Kävele El Pópulon kautta katedraaliaukiolle. Jätä kauppahallin ostokset toiseen päivään. Jos <a href="${reserve}">Torre Taviran esitykseen</a> ei ole tilaa, kävele La Viñan kautta La Caletan rantamuurille.</p>
        <p><strong>Klo 13.30 alkaen.</strong> <a href="${cadizCathedral}">Katedraalin matkailijavierailut</a> alkavat tavallisesti vasta lounasaikaan. Jos palaat junalla jo alkuiltapäivästä, katso kirkko ulkoa. Kellotorniin ja museoon on eri vierailuajat.</p>
        <p><a href="#paivan-liput">Vertaa lippuhintoja</a> · <a href="#paivaretki-vai-yoksi">Jatka iltaan La Viñassa</a></p>`}
      </div>
      ${tickets(city)}
    </div>
    ${city===murcia?`<h3 id="koko-paiva">Koko päivä Murciassa aamusta iltaan</h3>
    <p>Aloita klo 10 kahvilla Plaza del Cardenal Bellugalla. Jos katedraali avautuu klo 10.45, käy siellä ensin ja varaa keskipäivä Real Casinolle. Syö klo 14 Plaza de las Floresilla ja kävele iltapäivällä Malecónin puistoon.</p>
    <p>Jos jäät illaksi, palaa joelta Plaza de Santo Domingolle jäätelölle. Tarkista ennen illallista viimeinen bussi rannikolle. Jos haluat nähdä <a href="/artikkelit/paasiainen-espanjassa/#murcia">pitkäperjantain aamukulkueen</a>, jää kaupunkiin yöksi jo kiirastorstaina. <a href="#paivaretki-vai-yoksi">Vertaa päiväretken ja yhden yön hintaa</a>.</p>`:""}
    ${city===murcia?fromCoast(walk):fromSeville}
  </section>`;
}

function fromCoast(walk){
  return `<h2 id="rannikolta">Murciaan Cartagenasta tai La Mangasta</h2>
    <p>Etsi <a href="https://www.interbusmurcia.es/mur-083-cartagena-murcia-la-manga-murcia/">Interbusin MUR-083-aikatauluista</a> lähtöpaikkasi. Cartagenan ja La Mangan vuorot ovat eri taulukoissa. Cabo de Palosista matkustat La Mangan linjalla.</p>
    <p>Kaikki kierrokset alkavat katedraalilta. Varaa lisäksi aikaa <a href="${walk("Murcia",["Estación de Autobuses de Murcia","Plaza de las Flores","Plaza del Cardenal Belluga"])}">kävelyyn linja-autoasemalta katedraalille</a> ja paluuseen. Jos bussi lähtee pian lounaan jälkeen, lähde Plaza de las Floresilta suoraan asemalle.</p>
    <p><a href="/artikkelit/costa-calida-ilman-autoa/#kartta-cartagena-linja-autoasema">Cartagenan linja-autoasema kartalla</a> · <a href="/kohteet/cartagena/#cartagena-paivassa">Kävelypäivä Cartagenassa</a> · <a href="/kohteet/la-manga-del-mar-menor/#mar-menor">La Mangan rannat</a> · <a href="/artikkelit/espanja-maaliskuussa/">Murcian sää maaliskuussa</a></p>`;
}

const fromSeville=`<h2 id="sevillasta">Päiväretki Sevillasta junalla</h2>
    <p>Hae <a href="https://www.renfe.com/es/es/inspirate/rutas/sevilla-cadiz">Renfen junia välille Sevilla Santa Justa – Cádiz</a>. Asema on vanhankaupungin laidalla. Valitse ensin paluujuna, sitten mahdollinen tornikäynti. Jos junien väliin jää vain pari tuntia, käänny takaisin kauppahallilta. Pidemmillä reiteillä varaa paluuaikaa myös laukkujen noutoon.</p>
    <h3 id="rannat">La Caleta vai Playa de la Victoria?</h3>
    <div class="city-pair">
      <article><span>Uimatauko kaupunkipäivään</span><h3>La Caleta</h3>
        <p>Valitse tämä ranta, jos haluat yhdistää kauppahallin, uimisen ja illallisen La Viñassa. Ranta on vanhankaupungin länsilaidalla.</p>
        <a href="https://turismo.cadiz.es/es/node/16370">La Caletan rantatiedot ↗</a>
      </article>
      <article><span>Pitkälle rantakävelylle</span><h3>Playa de la Victoria</h3>
        <p><a href="https://turismo.cadiz.es/es/rutas-y-visitas-en-cadiz/playa-victoria">Victorian 2,8 kilometrin ranta</a> on etelämpänä. Jos tulet vain päiväksi, lyhennä vanhankaupungin kierrosta ja suuntaa tänne La Caletan sijaan.</p>
        <a href="/meriveden-lampotila-espanjassa/#haku-cadiz">Katso Cádizin meriveden lämpötila</a>
      </article>
    </div>
    <details><summary>Autolla Cádiziin · missä pysäköidä?</summary>
      <p><a href="https://www.saba.es/es/parking-cadiz/parking-saba-estacion-tren-cadiz">Rautatieaseman pysäköintihalli</a> on kierroksen alussa. <a href="https://www.interparking.es/es/aparcamientos/cadiz/canalejas/">Canalejasin pysäköintihallista</a> voit kävellä suoraan Plaza de San Juan de Diosille.</p>
      <p>Jos yövyt vanhassakaupungissa, pyydä majapaikalta ajo-ohje ja pysäköintihinta ennen matkaa. Tarkista myös <a href="https://institucional.cadiz.es/delegaci%C3%B3n-de-movilidad-7">kaupungin liikennerajoitukset</a>.</p>
    </details>
    <p><a href="/artikkelit/espanja-tammikuussa/">Cádizin sää tammikuussa</a> · <a href="/kohteet/huelva/">Huelva ja Atlantin rannikko</a></p>`;

export function cityWalks(walk){
  return Object.fromEntries([murcia,cadiz].map(city=>[city.id,{
    title:city.title, description:city.description, introduction:city.introduction,
    walkHeading:city.name+" – nähtävyydet ja kävelyreitti",
    links:`<a class="profile-link" href="#${city.id}-paivassa">${city.action}</a><a href="#paivan-liput">Pääsyliput</a><a href="#sunnuntai">Sunnuntai</a><a href="#vierailuajat">Aukioloajat</a>${city.extra}`,
    first:itinerary(city,walk)+overnight(city.id),
  }]));
}
