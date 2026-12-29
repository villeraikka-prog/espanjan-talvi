import {hotelSearch} from "../public/assets/hotel-search.mjs";

const coast="https://www.comunitatvalenciana.com/es/alacant-alicante/";
const beaches=[
 ["alicante","Alicante","Postiguet","Hiekkaa · vanhankaupungin vieressä","Jos haluat uida kesken kaupunkipäivän, kävele Explanadalta Santa Bárbaran linnan juurelle. Rantakadulta pääset takaisin keskustaan ilman bussimatkaa.","https://alicanteturismo.com/playas/playa-del-postiguet/"],
 ["malaga","Málaga","La Malagueta","Keskikarkeaa hiekkaa · sataman lähellä","Yhdistä rantakäynti satamakävelyyn. Jos haluat aamu-uinnille suoraan hotellilta, etsi majoitusta rannan puolelta satamaa. Vanhastakaupungista kävelyä kertyy enemmän.","https://www.malaga.eu/la-ciudad/playas/la-malagueta/"],
 ["benidorm","Benidorm","Poniente","Vaaleaa hiekkaa · pitkä ranta","Ponientella on tilaa pitkälle rantakävelylle. Tarkista hotellin kohdalla oleva poikkikatu ennen varaamista. Rannan toisesta päästä voi olla pitkä matka vanhaankaupunkiin.",coast+"benidorm/playas/playa-poniente-benidorm"],
 ["calp","Calp","La Fossa","Hienoa hiekkaa · rantakatu","La Fossalta näet Ifachin kallion suoraan rannalta. Valitse tämä puoli kalliosta, jos haluat käydä uimassa ja syödä lounaan rantakadulla. Kartoissa ranta tunnetaan myös nimellä Levante.","https://calpe.es/es/playas/playa-de-levante-o-la-fossa"],
 ["javea-xabia","Jávea","El Arenal","Hiekkaa · ravintoloita rannassa","Jos haluat levittää pyyhkeen hiekalle, etsi majoitusta Arenalin lahdelta. Sataman La Grava on aivan toisenlainen ranta, vaikka veden lämpötilalukema on sama.",coast+"xabia-javea/playas/playa-del-arenal"],
 ["javea-xabia","Jávea","La Grava","Pyöreitä kiviä · sataman vieressä","La Grava sopii lyhyeen uintitaukoon satamakävelyllä. Pakkaa uimatossut, jos jalkapohjasi aristavat kivillä. Hiekkarantaa varten suuntaa Arenalille.",coast+"xabia-javea/playas/la-grava"],
 ["cadiz","Cádiz","La Victoria","Hiekkaa · Atlantin rannalla","Jos haluat yhdistää pitkän rantakävelyn ja lounaan, seuraa rantakatua kohti Cortaduraa. Jos aiot viettää illat vanhassakaupungissa, tarkista myös paluuyhteys keskustasta majapaikkaan.","https://turismo.cadiz.es/es/rutas-y-visitas-en-cadiz/playa-victoria"]
];
export function swimPair(){
 const choices=beaches.map(([,town,name],i)=>`<option value="${i}">${town} · ${name}</option>`).join("");
 return `<section id="rannat" class="swim" aria-labelledby="sw-title">
 ${[...new Set(beaches.map(b=>b[0]))].map(id=>`<span id="rannat-${id}"></span>`).join("")}
 <p class="eyebrow">7 rantaa · 6 kaupunkia</p>
 <h2 id="sw-title">Vertaa rantoja ja uimakautta</h2>
 <p>Miltä ranta tuntuu jalkojen alla? Vertaa hiekka- ja kivirantoja ja katso, milloin meri on tarpeeksi lämmin sinulle.</p>
 <noscript><p>Voit vertailla rantoja alla ja tarkistaa veden lämpötilan <a href="#kalenteri">vuosikalenterista</a>. Kahden rannan laskuri tarvitsee JavaScriptin.</p></noscript>
 <div id="sw-controls" hidden>
 <label for="sw-a">Ensimmäinen ranta<select id="sw-a">${choices}</select></label>
 <label for="sw-b">Toinen ranta<select id="sw-b">${choices.replace('value="1"','value="1" selected')}</select></label>
 <label for="sw-min">Vesi vähintään<select id="sw-min">${Array.from({length:13},(_,i)=>`<option value="${i+15}"${i===7?" selected":""}>${i+15} °C</option>`).join("")}</select></label>
 </div>
 <div id="sw-result" hidden>
 <div role="status"><p id="sw-summary"></p><p id="sw-shared"></p></div>
 <p id="sw-key"></p>
 <div id="sw-year" role="group" aria-label="Valitse matkakuukausi"></div>
 <p class="small-note">Valitse kuukausi, niin näet myös päivälämpötilat alla. Merkki ✓ tarkoittaa, että veden lämpö riittää molemmissa kohteissa.</p>
 </div>
 <p><strong>Paikalliset erot.</strong> Luvut ovat merialueen keskiarvoja vuosilta 1991–2020. Niitä ei ole mitattu juuri näillä uimarannoilla. Aallokko, tuuli ja veden syvyys vaikuttavat siihen, miltä vesi rannassa tuntuu. <a href="#aineisto">Miten luvut on laskettu?</a></p>
 <p class="small-note">Hotellihaut kattavat koko kaupungin. Tarkista kävelyreitti rannalle kartalta. Voimme saada mainoslinkin kautta tehdystä varauksesta palkkion.</p>
 <div id="sw-cards">${beaches.map(([id,town,name,surface,note,source],i)=>{
 const h=hotelSearch(id,"eo-swim-"+id+"-"+i);
 return `<article data-town="${id}" data-name="${name}">
 <h3>${name} · ${town}</h3>
 <strong>${surface}</strong>
 <p class="sw-stats" hidden></p>
 <p>${note}</p>
 <div class="sw-links"><a href="/kohteet/${id}/">Kohdeopas</a><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent("Playa "+name+", "+town+", España")}">Kartta ↗</a><a href="${source}">Rannan tiedot ↗</a></div>
 <a href="${h.href.replaceAll("&","&amp;")}" target="_blank" rel="sponsored">Mainoslinkki · Expedia<br>${h.label} ↗</a>
 </article>`;
 }).join("")}</div>
 <p><a href="/lomaviikon-saa/">Katso myös lomaviikon päivälämpötilat</a> tai <a href="#kalenteri">vertaa 24 kohteen merivettä</a>.</p>
 </section>`;
}
