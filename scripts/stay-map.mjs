// WGS84 bounds match the original IGNBaseTodo images. Each example is
// placed on a street near the named landmark, not at a particular rental.
export const cities={
 malaga:{
  name:"Málaga", bounds:[-4.439,36.706,-4.402,36.728], size:[1440,1066],
  title:"Missä majoittua Málagassa? Kolme aluetta kartalla",
  description:"Alcazaba vai Gibralfaron linna? Valitse 3 tai 6 tunnin kävely Málagassa, laske lippujen hinta ja katso paluureitti C1-junalle. Vertaa majoitusalueita kartalla.",
  intro:"Valitsetko hotellin museokäyntien, aamu-uinnin vai aikaisen junan mukaan? Centro Alameda ja María Zambrano ovat eri asemia. Kaukojunat lähtevät María Zambranosta.",
  places:[
   ["Keskusta","Calle Larios", -4.4215,36.7193],
   ["La Malagueta","Calle Arenal", -4.4098,36.7191],
   ["Asemanseutu","Calle Mendívil", -4.4322,36.7127]
  ],
  targets:[
   ["Nähtävyydet · Alcazaba",-4.4169,36.7212,"Majoitu Calle Lariosin lähelle, jos palaat museoiden välillä hotellille. La Malaguetasta kävellessäsi voit yhdistää kaupunkipäivään Paseo del Parquen."],
   ["Uimaan · La Malagueta",-4.4098,36.7172,"La Malaguetan puolelta pääset rannalle kiertämättä satamaa. Aseman suunnasta kävelymatka on selvästi pidempi kuin kartan suora etäisyys, sillä satama jää väliin."],
   ["Junalle · María Zambrano",-4.4331,36.7114,"Aikaiselle kaukojunalle valitsisin aseman pohjoispuolen. Jos tarvitset vain yhteyden lentoasemalle, tarkista myös keskustaa lähempänä oleva Centro Alameda."]
  ],
  next:["/artikkelit/malagan-lentokentalta-keskustaan/","C1-junalla lentoasemalta oikealle pysäkille"]
 },
 torrevieja:{
  name:"Torrevieja",bounds:[-0.692,37.969,-0.630,38.031],size:[1200,1522],
  title:"Missä majoittua Torreviejassa? Kolme ranta-aluetta kartalla",
  description:"Torreviejan suolajärvi, pienoisjunan liput ja La Matan luontopolut. Vertaa kartalla Playa del Curaa, Los Locosia ja La Mataa ennen varaamista.",
  intro:"Playa del Curalta pääset keskustaan rantaa pitkin. Jos vietät enemmän aikaa dyyneillä kuin keskustassa, vertaa matkaa myös La Matan suunnasta.",
  places:[
   ["Playa del Cura","Avenida de la Purísima",-0.6683,37.9789],
   ["Los Locos","Los Locosin rantakatu",-0.6617,37.9822],
   ["La Mata","Avenida de Alemania",-0.6545,38.0208]
  ],
  targets:[
   ["Keskustaan · Plaza de la Constitución",-0.6834,37.9779,"Jos käyt iltaisin syömässä kirkkoaukion lähellä, Playa del Curalta on sinne lyhyempi matka kuin La Matasta. La Matasta kannattaa selvittää myös viimeinen paluubussi."],
   ["Uimaan · Playa del Cura",-0.6701,37.9774,"Los Locosissa majoittuvan kannattaa uida omalla lähirannalla. Valitse Playa del Cura, jos haluat jatkaa uinnilta rantaa pitkin kohti satamaa."],
   ["Dyyneille · Molino del Agua",-0.6565,38.0145,"La Matan ranta on pitkä. Dyynikävelylle lähtisin sen eteläpäästä. Tarkista kulku puiston poluille, sillä majoituksen osoite voi olla kaukana sisäänkäynnistä."]
  ],
  next:["/artikkelit/torrevieja-majoitusalueet/","Vertaa viittä aluetta ja kahta majoitusosoitetta"]
 },
 benidorm:{
  name:"Benidorm",bounds:[-0.166,38.524,-0.095,38.562],size:[1500,1025],
  title:"Missä majoittua Benidormissa – Levante vai Poniente?",
  description:"Valitse Benidormissa rantareitti, vanhankaupungin näköalapaikat tai Terra Natura lasten kanssa. Vertaa Levanten ja Ponienten majoitusalueita kartalla.",
  intro:"Vanhakaupunki jää kahden pitkän rannan väliin. Jos käyt siellä illallisella joka ilta, hotellin sijainti rantakadulla voi ratkaista enemmän kuin se, kumman rannan valitset.",
  places:[
   ["Vanhakaupunki","Vanhankaupungin pohjoisreuna",-0.1297,38.5371],
   ["Levante","Avenida del Mediterráneo",-0.1152,38.5366],
   ["Poniente","Avenida de la Armada Española",-0.1466,38.5374]
  ],
  targets:[
   ["Näköalapaikalle · Plaza del Castillo",-0.1314,38.5338,"Vanhankaupungin kujilta on lyhyt matka aukiolle. Sieltä portaat vievät alas näköalatasanteelle. Jos et halua laskeutua, jää katselemaan merta ylhäältä."],
   ["Uimaan · Levanten itäpää",-0.1083,38.5339,"Valitse Levanten itäpää, jos vietät päiväsi Rincón de Loixin puolella. Jos hotelli on rinteessä, tarkista, kuinka jyrkkä paluumatka rannalta on."],
   ["Uimaan · Ponienten länsipää",-0.1567,38.5333,"Jos tähtäät rannalle lähelle La Calaa, rajaa haku Ponienten länsipäähän. Sataman vierestäkin pääset samalle rannalle, mutta eri kohtaan."]
  ],
  next:["/artikkelit/alicanten-lentokentalta-benidormiin/","Valitse lentoasemabussin pysäkki hotellin mukaan"]
 }
};
// Proportional placement in the unprojected EPSG:4326 WMS image.
export function position([west,south,east,north],lon,lat){
 return [(lon-west)/(east-west)*100,(north-lat)/(north-south)*100];
}
export function metres(lon,lat,x,y){
 const rad=Math.PI/180;
 const h=Math.sin((y-lat)*rad/2)**2+Math.cos(lat*rad)*Math.cos(y*rad)*Math.sin((x-lon)*rad/2)**2;
 return 12742000*Math.asin(Math.sqrt(h));
}
function style(city,x,y){
 const [left,top]=position(city.bounds,x,y);
 return `left:${left.toFixed(2)}%;top:${top.toFixed(2)}%`;
}
function distances(city,[label,lon,lat,tip],index){
 const items=city.places.map(([name,street,x,y],i)=>{
  const distance=metres(x,y,lon,lat);
  const route=`https://www.google.com/maps/dir/?api=1&amp;origin=${y},${x}&amp;destination=${lat},${lon}&amp;travelmode=walking`;
  return {distance,html:`<div class="sm-row"><a href="#sm-${i}" data-index="${i}"><b>${i+1}</b><span>${name}<small>${street}</small></span><strong>${(distance/1000).toFixed(1).replace(".",",")} km</strong></a><a href="${route}" aria-label="Kävelyreitti · ${name} → ${label}">Reitti ↗</a></div>`};
 });
 const nearest=items.reduce((best,row,i)=>row.distance<items[best].distance?i:best,0);
 return `<div class="sm-result" data-nearest="${nearest}"${index?" hidden":""}>
 <p class="sm-note">${tip}</p><p class="sm-caption">Etäisyys linnuntietä · ${label.split(" · ")[1]}</p>
 ${items.map(row=>row.html).join("")}</div>`;
}
export function stayMap(id){
 const city=cities[id];
 if(!city)return "";
 const [width,height]=city.size;
 const src="/assets/stay-"+id+".jpg";
 const anchor=id==="benidorm"?"alue":"majoitus";
 return `<div class="sm" id="majoituskartta">
 <p>${city.intro}</p>
 <div class="sm-pick" hidden><label for="sm-target">Minne haluat päästä helposti?</label>
 <select id="sm-target">${city.targets.map(([label],i)=>`<option value="${i}">${label.split(" · ")[1]}</option>`).join("")}</select></div>
 <div class="sm-grid">
 <div>
 <div class="sm-map">
 <img src="${src}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${city.name}. Alueet kartalla numerojärjestyksessä: ${city.places.map(p=>p[0]).join(", ")}.">
 ${city.places.map(([name,,x,y],i)=>`<a class="sm-pin" style="${style(city,x,y)}" data-index="${i}" id="sm-${i}" href="#${anchor}-${i+1}" aria-label="${i+1}. ${name}"><b>${i+1}</b></a>`).join("")}
 ${city.targets.map(([,x,y],i)=>`<span aria-hidden="true" class="sm-goal" style="${style(city,x,y)}"${i?" hidden":""}></span>`).join("")}
 </div>
 <div class="sm-legend" aria-hidden="true">${city.places.map(([name],i)=>`<span>${i+1} · ${name}</span>`).join("")}</div>
 <div class="sm-key"><span>◆ Määränpää</span><a href="${src}">Avaa pohjakartta ↗</a></div>
 <small>© IGN / Sistema Cartográfico Nacional · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Numerot ja kohdemerkit on lisännyt Espanjaopas.</small>
 </div>
 <div class="sm-info">
 <p class="sm-status" role="status"></p>
 ${city.targets.map((target,i)=>distances(city,target,i)).join("")}
 <p class="sm-help">Jokaiselta alueelta on valittu yksi lähtöpaikka. Avaa kävelyreitti ja vaihda lähtöpaikaksi oma osoitteesi. Kadut ja korkeuserot voivat pidentää matkaa.</p>
 <div class="sm-nav"><a class="sm-detail" href="#${anchor}-1">Lue alueesta</a><a href="#stay-pair-title">Vertaa majoitushintoja</a></div>
 </div></div>
 <a class="sm-next" href="${city.next[0]}">${city.next[1]} →</a>${id==="torrevieja"?'<a class="sm-next" href="/artikkelit/torrevieja-majoitusalueet/#sijaintikulut">Paljonko bussit ja taksit lisäävät majoituksen hintaan? Laske ero →</a>':""}
 </div>`;
}
