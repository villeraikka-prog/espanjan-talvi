// Labels are positioned on the unmodified IGN maps. See IMAGE-SOURCES.md for the bounds.
const maps = {
  wms: ["Alicanten keskusta ja Postiguet ovat vierekkäin. San Juan on niemen toisella puolella koillisessa.", [
    ["Keskusta",13,66,"up",1], ["Postiguet",22,66,"down",2], ["San Juan",81,29,"up",3],
  ]],
  city: ["Luceros on keskustan länsipuolella. Satamasta pääsee Postiguetin rantaan Puerta del Marin kautta. Linna kohoaa rannan yläpuolella.", [
    ["Luceros",14,43,"up"], ["Linna",64,21,"up"], ["Postiguet",72,45,"down"],
    ["Explanada",38,69,"up"], ["Puerta del Mar",60,56,"low"],
  ]],
  san: ["Playa de San Juanin hiekka alkaa Avenida de Nizan vierestä. Holanda-pysäkiltä pääsee rannalle Avenida de Holandaa pitkin.", [
    ["Holanda",5,64,"right"], ["Av. de Niza",44,32,"up"], ["San Juan",47,68,"right"],
  ]],
};
function map(id) {
  const [alt,labels]=maps[id];
  return `<div class="alc-map-frame">
    <img src="/assets/alicante-${id}.jpg" width="1400" height="976" alt="${alt}" loading="lazy" decoding="async">
    ${labels.map(([label,x,y,side,area])=>{
      const tag=area?"a":"span";
      return `<span class="alc-pin is-${side}" style="--x:${x}%;--y:${y}%"><${tag}${area?` href="#majoitus-${area}"`:""}>${label}</${tag}></span>`;
    }).join("")}
  </div>`;
}
const choices = [
  ["Yleiskartta","alicante-rannat","wms","Keskusta, Postiguet vai San Juan?",`
    <ul class="alc-key">
      <li><a href="#majoitus-1">Keskusta</a>Illalliselle kävellen ja aamulla ratikalla retkelle.</li>
      <li><a href="#majoitus-2">Postiguet</a>Aamu-uinti ja iltapäivä vanhassakaupungissa.</li>
      <li><a href="#majoitus-3">Playa de San Juan</a>Pitkä hiekkaranta ja lounas rantakadulla.</li>
    </ul>`],
  ["Keskusta","majoitus-1","city","Keskusta ja vanhakaupunki",`
    <p>Raatihuoneen läheltä kävelet illalliselle ja Explanadan palmujen alle. Jos aiot käydä usealla päiväretkellä, etsi huone lähempää Lucerosin aukiota.</p>
    <p><strong>Rannalle.</strong> Kävele Explanadaa sataman suuntaan ja jatka Puerta del Marin kautta Postiguetille. Lucerosilta pääset L4-ratikalla San Juaniin.</p>
    <p><strong>Kentältä.</strong> Jää C6-bussista Lucerosilla tai vanhaankaupunkiin mennessä Puerta del Marissa. Tarkista Santa Cruzin kujien portaat ennen varausta.</p>`],
  ["Postiguet","majoitus-2","city","Postiguet ja satama",`
    <p>Jos haluat vaihtaa uinnin jälkeen vaatteet omassa huoneessa, katso majoitusta rannan länsipäästä Puerta del Marin tuntumasta. Tarkista, onko ovi rantakadulla vai ylempänä rinteessä.</p>
    <p><strong>Keskustaan.</strong> Kävele Puerta del Marista raatihuoneen aukiolle. Jos käyt ensin linnassa, hissin sisäänkäynti on rantatien vastakkaisella puolella.</p>
    <p><strong>Kentältä.</strong> Jää C6-bussista Puerta del Marissa. Satama on laaja, joten tarkista kävelymatka hotellin ovelle asti.</p>`],
  ["San Juan","majoitus-3","san","Playa de San Juan",`
    <p>Etsi asuntoa Avenida de Nizan tuntumasta, jos vietät suurimman osan lomasta rannalla. Tarkista osoitteesta, että majoitus on rannikon Playa de San Juanissa eikä sisämaassa Sant Joan d’Alacantin kunnassa.</p>
    <p><strong>Keskustaan.</strong> L4 vie Lucerosille ja L5 satamaan Porta del Marille. Tarkista viimeinen paluuvuoro ennen illallista.</p>
    <p><strong>Kentältä.</strong> Vaihda C6-bussista Puerta del Marissa L5-ratikkaan. Jos majoitus on Avenida de Holandan varrella, tarkista matka Holanda-pysäkiltä ovelle.</p>`],
];
export const areaGuide=`<div class="alc-atlas" id="alicante-rannat">
  <nav aria-label="Valitse Alicanten alue kartalta">${choices.map(([name,id])=>`<a href="#${id}" aria-controls="alc-place-${id}">${name}</a>`).join("")}</nav>
  ${choices.map(([,id,base,title,copy],i)=>`<article ${i?`id="${id}"`:""} aria-labelledby="alc-place-${id}">
    ${map(base)}
    <div><h3 id="alc-place-${id}">${title}</h3>${copy}${i?'<p class="alc-forward"><a href="#aluehaut">Hae majoitusta Alicantesta ↓</a> <a href="#aluehinta">Vertaa hintoja ↓</a></p>':""}</div>
  </article>`).join("")}
  <p class="small-note">Kartat © <a href="https://www.ign.es/wms-inspire/ign-base?service=WMS&amp;request=GetCapabilities">IGN / Sistema Cartográfico Nacional</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Paikkamerkinnät on lisännyt Espanjaopas.</p>
</div>`;

const districts=["Keskusta","Postiguet","Playa de San Juan"];
export const areaBill=`
<details id="aluehinta" class="alc-bill">
  <summary>Kannattaako rannasta maksaa enemmän?</summary>
  <p>Jos Postiguetilla huone maksaa 12 € enemmän yöltä kuin keskustassa, viiden yön lisähinta on 60 €. Jos säästät samalla 40 € matkoissa, maksat rannasta lopulta 4 € lisää yöltä.</p>
  <div hidden id="alc-quote">
    <p>Vertaa kahta tarjousta samalle seurueelle ja samoille päiville. Lisää siivous ja muut pakolliset maksut vain, jos ne puuttuvat majoitushinnasta. Laske kyyteihin kenttämatkat ja kaikki retket koko seurueelta. Tyhjä lisäkulu on 0 €.</p>
    <p>Jos käyt San Juanista kolmesti keskustassa kahdestaan, tarvitsette 3 × 2 suuntaa × 2 henkeä eli 12 kertalippua. Vertaa hintaa sarjalippuun. <a href="#tekemista">Valitse ensin matkaohjelma</a>.</p>
    <div class="alc-bar"><label for="alc-nights">Öitä <input id="alc-nights" inputmode="numeric" value="5" autocomplete="off"></label>
    <button type="button" id="alc-example">Kokeile esimerkkiä</button><button type="button" id="alc-reset">Tyhjennä</button></div>
    <div class="alc-offers">${["A","B"].map((letter,i)=>`<fieldset><legend>Majoitus ${letter}</legend>
      <label for="alc-${letter}-area">Alue<select id="alc-${letter}-area">${districts.map((name,j)=>`<option value="${j+1}"${i===j?" selected":""}>${name}</option>`).join("")}</select></label>
      ${["Hinta / yö","Lisämaksut yhteensä","Kyydit yhteensä"].map((label,j)=>`<label for="alc-${letter}-${j}">${label} (€)<input id="alc-${letter}-${j}" inputmode="decimal" autocomplete="off" placeholder="${j?"0":"€"}"></label>`).join("")}
    </fieldset>`).join("")}</div>
    <div role="status" aria-atomic="true" id="alc-answer"></div>
    <p><a href="#aluehaut">Tarkista majoitusten hinnat omille päivillesi</a> · <a href="/budjetti/?kohde=alicante#lomabudjetti">Lisää lennot ja ruoka lomabudjettiin</a></p>
  </div>
  <p><a href="/artikkelit/hotelli-vai-loma-asunto-espanjassa/#laskuri">Milloin asunto tulee hotellia halvemmaksi?</a> · <a href="/budjetti/?kohde=alicante#pakettimatka">Vertaa pakettimatkan hintaa</a> · <a href="/budjetti/#lomakori">Mitä viikko Alicantessa maksaa?</a></p>
</details>`;
