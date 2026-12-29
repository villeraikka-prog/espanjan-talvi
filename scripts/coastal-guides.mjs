const map=(label,query)=>`<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(query)}">${label} ↗</a>`;
const tr='https://www.tramalacant.es/es/';
const cv='https://www.comunitatvalenciana.com/es/';
const vila='https://www.turismolavilajoiosa.com/recurso/';
const guides=[
{
 slug:"altea", name:"Altea", region:182272, code:"altea",
 title:"Altea, Espanja – vanhakaupunki, rannat ja retki Alicantesta",
 description:"Mistä Altean vanhaankaupunkiin kannattaa nousta? Katso kävelyreitti sinikupoliselle kirkolle, La Rodan ranta ja junanvaihto Benidormissa.",
 heading:"Altea – valkoisilta kujilta merenrantaan",
 lead:"Altean valkeat talot näkyvät rantakadulta, mutta sinikupolisen kirkon luo on vielä mäki kiivettävänä. Nousisin sinne heti aamulla ja jättäisin lounaan ja uinnin alas La Rodan rantaan.",
 hero:["altea-kuja",857,"Kukkivia köynnöksiä ja valkoisia taloja Altean kivetyllä kujalla","Altean vanhankaupungin kujilla","diego_cue","Street_of_Altea_-_Alicante_-_Spain_-_panoramio.jpg","3.0"],
 detail:["altea-kupoli",855,"Altean kirkon kupolin sinisiä ja valkoisia kattotiiliä","Kirkon kupolin kuvio erottuu läheltä.","Nikon63","Cúpula_d'Altea.jpg","4.0"],
 quick:["Keskustan asema","Altea","Ranta","Kiviä, soraa ja hiekkaa","Alicantesta","L1 ja L9"],
 question:"Mäelle vai merenrantaan?",
 plans:[
 ["Vanhakaupunki ensin","Varaa kävelyyn ja kahvitaukoon noin kaksi tuntia. Suuntaa Portal Vellin kautta kirkolle, käy näköalapaikalla ja laskeudu rantaan Bellaguardan kautta. Jos päivä kuumenee, pisin nousu on jo takana."],
 ["Rantakatu ilman pitkää nousua","Jää alas La Rodan rantakadulle. Kävele meren puolella kohti satamaa ja palaa samaa tietä, kun haluat pitää tauon. Jos haluat silti nähdä kirkon, kysy taksilta, kuinka lähelle aukiota pääsee. Osa kujista on kapeita ja portaallisia."]
 ],
 routeTitle:"Kävelyreitti Altean vanhaankaupunkiin",
 stops:[
 ["Portal Vell","Valitse kartalta vanha kaupunginportti ensimmäiseksi välietapiksi. Pelkkä haku sanalla Altea voi viedä sinut alas keskustaan. Portin jälkeen jatka valkoisten talojen lomitse kohti kirkonaukiota.","Portal Vell, Altea"],
 ["Plaza de la Iglesia","Aukiolla näet Nuestra Señora del Consuelon kirkon kupolit. Kävele vielä aukion reunalta näköalapaikalle. Sieltä näet, miten lahti kaartuu kohti Serra Geladan vuoria.","Plaza de la Iglesia, Altea"],
 ["Bellaguardan torni","Palaa eri reittiä Torre de Bellaguardan kautta. Tornin ympärillä kujat ja portaat ovat osa kävelyn viehätystä. Jos polvet kipeytyvät helposti alamäessä, palaa mieluummin tuttua reittiä.","Torre de Bellaguarda, Altea"]
 ],
 highlight:"Millainen La Rodan uimaranta on?",
 prose:`<p>La Roda on keskustan pitkä ranta. Samalla rannalla voi tulla vastaan hiekkaa, soraa ja pyöreitä kiviä. Uimatossut kannattaa pakata mukaan. Rantakadun ravintoloihin on vain muutama askel.</p>
 <p>Jos lapsille tärkeintä on hiekkalinnojen rakentaminen, valitsisin yöpaikaksi <a href="/artikkelit/villajoyosa/">Villajoyosan Playa Centron</a> ja kävisin Alteassa iltaretkellä. Tarkista silloin paluuyhteys ennen illallista.</p>`,
 beach:["La Roda kartalla","Playa de la Roda, Altea"],
 transit:"Miten Alicantesta pääsee Alteaan?",
 ride:`Ota <a href="/kohteet/alicante/">Alicanten</a> Luceros-asemalta TRAM-linja L1 Benidormiin. Vaihda Benidormin asemalla linjalle L9 Dénian suuntaan ja jää pois Alteassa. Tarkista pysäkin nimi huolella. Olla Altea on eri pysäkki kauempana keskustasta.`,
 tip:`<a href="/kohteet/benidorm/">Benidormista</a> pääset perille pelkällä L9:llä. Jos jatkat saman päivän aikana <a href="/kohteet/calp/">Calpiin</a>, tarkista etukäteen myös paluumatkan vaihto Benidormissa.`,
 stay:"Rantakatu vai vanhakaupunki?",
 sleep:"Jos uit joka aamu tai kuljet lastenrattaiden kanssa, etsisin huonetta La Rodan läheltä. Vanhassakaupungissa valitsisin majapaikan sen mukaan, kuinka pitkälle laukut joutuu kantamaan. Pyydä majoittajalta lähin paikka, jossa taksi voi pysähtyä. Kartan lyhin reitti saattaa kulkea portaita.",
 sources:[[cv+'itinerarios/que-ver-en-altea-en-un-dia','Valencian alueen matkailutoimisto · kävelyreitti'],[cv+'alacant-alicante/altea/playas/playa-de-la-roda','La Rodan rantatiedot']]
},
{
 slug:"villajoyosa", name:"Villajoyosa", region:180888, code:"vila",
 title:"Villajoyosa eli La Vila Joiosa – värikkäät talot ja suklaamuseo",
 description:"Näe Villajoyosan värikkäät talot rannalta ja jokipuistosta. Valitse TRAM-pysäkki, ajoita vierailu Valorin suklaamuseoon ja löydä Playa Centron hiekkaranta.",
 heading:"Villajoyosa – mistä värikkäät talot näkee?",
 lead:"Villajoyosan taloista saa kaksi aivan erilaista kuvaa. Rannalla parvekkeet avautuvat merelle, Amadoriojoen puolella talot näyttävät roikkuvan vanhan muurin päällä. Molemmat näkymät ehtii nähdä ennen lounasta.",
 hero:["vila-julkisivut",853,"Vihreä, sininen ja punainen talo vierekkäin Villajoyosassa","Villajoyosan talojen värikkäät julkisivut","Bic","Gekleurde_huizen_La_Vila_Joiosa_2.JPG","4.0"],
 detail:["vila-muuri",853,"Villajoyosan vanhat talot kohoavat kivimuurin päällä","Jokipuistosta näet, miten talot on rakennettu muurin päälle.","Bic","Gekleurde_huizen_La_Vila_Joiosa.JPG","4.0"],
 quick:["Keskustan pysäkki","Creueta","Ranta","Hiekkaranta","Alicantesta","L1 ilman vaihtoa"],
 question:"Rantapäivä vai suklaamuseo ja kävely?",
 plans:[
 ["Pari tuntia vanhassakaupungissa","Kävele ensin puistoon Amadoriojoen varteen. Jatka kohti merta ja etsi rantakadulta Passeig Sant Pere. Käänny hiekan puolelta katsomaan taloja. Lyhyellä retkellä säästäisin museon toiseen kertaan."],
 ["Koko päivä ja suklaamuseo","Valitse ensin Valorin kierros espanjaksi tai englanniksi. Aamukierroksen jälkeen ehdit jokipuistoon ja lounaalle rantaan. Jos saat vasta iltapäivävuoron, käy rannalla ensin ja jätä aikaa kävelyyn takaisin sisämaahan."]
 ],
 routeTitle:"Villajoyosan nähtävyydet kävellen",
 stops:[
 ["Casas sobre la Muralla","Aloita jokipuiston puolelta. Aivan muurin juurella katse osuu kiviin. Siirry puistossa vähän kauemmas, niin saat samaan kuvaan sekä muurin että sen päällä kohoavat eriväriset talot.","Casas Colgantes, Río Amadorio, Villajoyosa"],
 ["Passeig Sant Pere","Rantakadulla värikkäät talot ovat vastapäätä Playa Centroa. Espanjankielisellä kartalla kadun nimi voi olla Paseo de San Pedro. Costera de la Mar yhdistää rannan ja vanhankaupungin kujat.","Passeig de Sant Pere, La Vila Joiosa"],
 ["Playa Centro","Keskustan hiekkarantaa riittää yli kilometrin verran. Jos tarvitset esteettömiä rantapalveluja, suuntaa venekerhon lähelle Basseta l’Olin kohdalle. Varmista palvelun ajankohdat kaupungilta ennen matkaa.","Playa Centro, Villajoyosa"]
 ],
 highlight:"Kannattaako Valorin suklaamuseoon mennä?",
 prose:`<p>Jos haluat nähdä, miten suklaata on eri aikoina valmistettu, varaa aikaa opastetulle kierrokselle. Museossa on vanhoja koneita, ja kierrokseen kuuluu tehdasvierailu ja maistiaisia. Pelkkiä tuliaisia varten riittää käynti myymälässä.</p>
 <p><strong>Kaupan aukioloaika ja kierroksen lähtöaika ovat eri asioita.</strong> Kaupungin mukaan englanninkielisiä kierroksia on harvemmin kuin espanjankielisiä. Sunnuntaisin kierroksia ei normaalisti ole. Tarkista <a href="${vila}chocolates-valor/">kierroksen kieli ja kellonaika</a> ennen kuin valitset retkipäivän.</p>`,
 beach:["Suklaamuseo kartalla","Museo del Chocolate Valor, Villajoyosa"],
 transit:"Alicantesta Villajoyosaan ilman autoa",
 ride:`Villajoyosa ja La Vila Joiosa ovat sama kaupunki. Ota <a href="/kohteet/alicante/">Alicanten</a> Luceros-asemalta TRAM-linja L1 kohti Benidormia. Jos tähtäät keskustaan, jää pois Creuetassa. Alicantesta tullessa sitä edeltävä pysäkki on nimeltään La Vila Joiosa.`,
 tip:`<a href="/kohteet/benidorm/">Benidormista</a> tullessa valitse L1 Lucerosin suuntaan. Paluumatkalla tarkista laiturilta määränpää. Alicante ja Benidorm ovat vastakkaisissa suunnissa.`,
 stay:"Päiväretki vai yö Villajoyosassa?",
 sleep:"Alicantesta ehtii hyvin päiväretkelle. Yöpyisin Playa Centron tuntumassa, jos haluaisin aamu-uinnille ennen aamiaista. Etsi kartalta rannan nimi ennen varaamista. La Vila Joiosan kunnan alueelle mahtuu muitakin rantoja, ja majapaikka voi olla kaukana värikkäistä taloista.",
 sources:[['casas-sobre-la-muralla','Muurin talot'],['paseo-de-san-pedro','Rantakatu'],['playa-centro','Playa Centro'],['chocolates-valor','Valorin kierrokset']].map(([path,label])=>[vila+path+'/',label])
}
];
function photo([file,height,alt,caption,author,title,version]){
 const src="/assets/"+file;
 return {src:src+".jpg",srcset:src+"-500.jpg 500w, "+src+".jpg 1280w",width:1280,height,alt,caption,
  credit:{display:author+" · Wikimedia Commons",sourceUrl:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(title),license:"CC BY-SA "+version,licenseUrl:"https://creativecommons.org/licenses/by-sa/"+version+"/",modification:"Wikimedia Commonsin pienennetty kuva."}};
}

function booking(g){
 const destination=encodeURIComponent(g.name+", Alicante, Espanja");
 const target="https://www.expedia.fi/Hotel-Search?destination="+destination+"&regionId="+g.region;
 const hotel="https://www.jdoqocy.com/click-101957555-16953863?sid=eo-trip-"+g.code+"&amp;url="+encodeURIComponent(target);
 const flight="https://tp.media/r?campaign_id=111&amp;marker=770258&amp;p=4136&amp;sub_id=eo_"+g.code+"_alc&amp;trs=617588&amp;u=https%3A%2F%2Fwww.kiwi.com%2Ffi%2Fcheap-flights%2Fhelsinki-finland%2Falicante-spain%2F";
 return `<section class="cb-stay" id="majoitus"><h2>${g.stay}</h2><p>${g.sleep}</p>
 <p>Tarkista hotellin sijainti kartalta ja vertaa koko matkan hintaa samoilla päivillä. Voimme saada varauksesta palkkion.</p>
 <div class="cb-ads"><a href="${hotel}" target="_blank" rel="sponsored">Mainoslinkki · Expedia<br>Hotellit – ${g.name} ↗</a>
 <a href="${flight}" target="_blank" rel="sponsored">Mainoslinkki · Kiwi.com<br>Lennot Helsinki–Alicante ↗</a></div>
 <p><a href="/budjetti/">Laske lomabudjetti omilla hinnoilla</a></p></section>`;
}
export function coastalGuides({renderHead,renderHeader,renderBreadcrumbs,renderImage,renderFooter,canonicalOrigin}){
 // Commons supplies two JPEG sizes for these photos.
 const image=(item,eager=false)=>renderImage(photo(item),{eager}).replace(/<source\b[^>]*>/g,"");
 return guides.map((g,i)=>{
 const route="/artikkelit/"+g.slug+"/";
 const breadcrumb=[["Etusivu","/"],["Oppaat","/artikkelit/"],[g.name,route]].map(([name,url])=>({name,url:canonicalOrigin+url}));
 const mapStyles='<link rel="stylesheet" href="/assets/costa-retket.css">';
 return [g.slug,`${renderHead({photo:photo(g.hero),route,title:g.title,description:g.description,breadcrumb,mapStyles})}
 <body>${renderHeader("/artikkelit/")}
 <main id="sisalto" class="article-shell article-shell-wide cb-trip">
 ${renderBreadcrumbs(g.name,'<a href="/artikkelit/">Oppaat</a><span aria-hidden="true">/</span>')}
 <div class="editorial-hero page-hero"><header class="page-heading"><p class="eyebrow">Costa Blanca · Päiväretki</p>
 <h1>${g.heading}</h1><p class="lede">${g.lead}</p>
 <nav aria-label="Oppaan sisältö"><a href="#reitti">Reitti</a><a href="#tram">TRAM</a><a href="#majoitus">Majoitus</a></nav></header>${image(g.hero,true)}</div>
 <dl>${[0,2,4].map(n=>`<div><dt>${g.quick[n]}</dt><dd>${g.quick[n+1]}</dd></div>`).join("")}</dl>
 <section class="cb-plan"><h2>${g.question}</h2>${g.plans.map(([title,text],j)=>`<details${j?"":" open"}><summary>${title}</summary><p>${text}</p></details>`).join("")}</section>
 <div class="cb-pair"><section id="reitti"><h2>${g.routeTitle}</h2><ol>${g.stops.map(([name,body,place])=>`<li><h3>${name}</h3><p>${body}</p>${map("Kartalla · "+name,place)}</li>`).join("")}</ol></section>
 <div class="cb-side">${image(g.detail)}<section><h2>${g.highlight}</h2>${g.prose}${map(...g.beach)}</section></div></div>
 <div class="cb-pair"><section id="tram"><h2>${g.transit}</h2><p>${g.ride}</p><p>${g.tip}</p>
 <p><a href="${tr}">Tarkista TRAMin aikataulut ja liikennetiedotteet</a> ennen lähtöä. Jos tulet lentäen, katso ensin <a href="/artikkelit/alicanten-lentokentalta-keskustaan/">reitti Alicanten lentoasemalta keskustaan</a>.</p></section>
 ${booking(g)}</div>
 <section class="cb-next"><h2>Altea vai Villajoyosa?</h2>
 ${i?'<p>Jos uiminen jää väliin ja haluat nähdä rannikon ylhäältä, valitse <a href="/artikkelit/altea/">Altean vanhakaupunki ja kirkonaukio</a>. Varaa Alicantesta lähtiessä aikaa myös junanvaihtoon Benidormissa.</p>':'<p>Alteaan lähtisin näköalojen vuoksi. Jos haluat suoraan Alicantesta hiekkarannalle ilman junanvaihtoa, valitse <a href="/artikkelit/villajoyosa/">Villajoyosa ja sen värikäs rantakatu</a>.</p>'}
 <a href="/artikkelit/costa-blanca/">Vertaa Costa Blancan lomakohteita</a></section>
 <section class="cb-sources"><h2>Lähteet</h2><p>Tarkistettu 29.12.2026. Reitit ja ajankäyttö ovat toimituksen ehdotuksia.</p>
 ${[...g.sources,[tr,"TRAM d’Alacant · reitit ja aikataulut"]].map(([href,name])=>`<a href="${href}">${name}</a>`).join(" · ")}</section>
 </main>${renderFooter()}</body></html>`];
 });
}
