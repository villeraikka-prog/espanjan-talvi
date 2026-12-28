const los="los-alcazares", pinatar="san-pedro-del-pinatar";
const regional="https://www.turismoregiondemurcia.es/es/playa/";
const losOffice="https://turismo.losalcazares.es/puntos-de-interes/";
const pinatarOffice="https://www.sanpedrodelpinatar.es/concejalias/turismo/playas/";
const towns={
  30016:"Cartagena",30035:"San Javier",30902:"Los Alcázares",30036:"San Pedro del Pinatar"
};
// Search names follow the 2026 Murcia public-health sampling register, not tourism marketing names.
export const beaches=[
  ["cala-del-pino","Cala del Pino",30016,"CALA DEL PINO",regional+"cala-del-pino-577/"],
  ["galua","Galúa",30016,"GALUA",regional+"playa-galua-591/",true],
  ["mistral","Mistral",30035,"MISTRAL",regional+"playa%20mistral-696/"],
  ["estacio","El Estacio",30035,"EL ESTACIO",regional+"playa-del-estacio-536/",true],
  ["manzanares","Manzanares",30902,"PASEO DE MANZANARES",losOffice+"playa-manzanares/"],
  ["palmeras","Las Palmeras",30902,"LAS PALMERAS",losOffice+"playa-de-las-palmeras/"],
  ["narejos","Los Narejos",30902,"LOS NAREJOS",losOffice+"playa-de-los-narejos/"],
  ["villananitos","Villananitos",30036,"VILLANANITOS",pinatarOffice+"playa-de-villananitos/"],
  ["puntica","La Puntica",30036,"LA PUNTICA",pinatarOffice+"playa-de-la-puntica/"],
  ["derribada","Torre Derribada",30036,"TORRE DERRIBADA",pinatarOffice+"playa-de-torre-derribada/",true]
];
export function beachCheck(id){
  const area=id===los?30902:id===pinatar?30036:null;
  const list=beaches.filter(b=>!area || b[2]===area);
  const title=area===30902?"Los Alcázaresin uimavesi":area===30036?"Lo Pagánin ja Torre Derribadan uimavesi":"Miten tarkistan Mar Menorin uimaveden laadun?";
  return `<section class="lm-water" id="uimavesi" aria-labelledby="lm-water-title">
    <h2 id="lm-water-title">${title}</h2>
    <p>${area===30902?"Manzanaresin ranta löytyy raportista nimellä Playa Paseo de Manzanares.":area===30036?"Villananitos ja La Puntica ovat laguunin puolella. Torre Derribada avautuu Välimerelle.":"La Mangan rannat kuuluvat kahteen kuntaan. Sama raportti voi kattaa sekä laguunin että avomeren rantoja."} Tarkista aina oman rantasi näyte ja sen päivämäärä.</p>
    <div class="lm-check">
      <div><label hidden for="lm-beach">Valitse ranta<select id="lm-beach">${list.map(([,name],i)=>`<option value="${i}">${name}</option>`).join("")}</select></label>
      <div aria-live="polite" aria-atomic="true">${list.map(([key,name,code,point,url,med])=>`<p data-lm-point id="vesi-${key}"><a href="${url}">${name} · ${med?"Välimeri":"Mar Menor"} ↗</a><br>Kunta <strong>${towns[code]}</strong><br>Hae raportista <strong lang="es">PLAYA ${point}</strong><br><a class="lm-nayade" href="https://nayadeciudadano.sanidad.gob.es/Splayas/ciudadano/ciudadanoZonaAction.do?codCCAA=14&amp;codProvincia=30&amp;codMunicipio=${code}">NÁYADE · ${towns[code]} ↗</a></p>`).join("")}</div></div>
      <ol><li>Avaa <a href="https://www.murciasalud.es/en/web/sanidad-ambiental/aguas-de-bano-y-playas-de-la-region-de-murcia">MurciaSaludin uimavesiraportit</a>. Etsi kunta ja uusin näytteenottoraportti (<i lang="es">Muestreo</i>). Vaihtoehtoisesti avaa NÁYADE ja paina <i lang="es">Buscar</i>.</li>
      <li>Etsi rannan nimi. Katso näytepäivä (<i lang="es">Fecha de muestreo</i>) ja arvio (<i lang="es">Valoración provisional</i>). Vuosiluokitus voi koskea edellistä kautta.</li>
      <li>Vanha näyte ei kerro tämän päivän tilanteesta. Noudata rannalla olevia varoituksia, lippuja ja uimavalvojien ohjeita.</li></ol>
    </div>
    <p class="small-note"><a href="https://www.murciasalud.es/documents/d/sanidad-ambiental/zonas-bano-2026">Rantojen nimet ja kunnat (PDF)</a> tarkistettu 28.12.2026. <a href="https://canalmarmenor.carm.es/laguna/calidad-de-las-aguas-de-bano/">Murcian aluehallinnon raportit</a>. ${area?`<a href="/kohteet/la-manga-del-mar-menor/#ranta-${id===los?"los-alcazares":"lo-pagan"}">Vertaa Mar Menorin rantoja kartalla</a>.`:'Oppaan <a href="#kuukausivertailu">merilämpötilat</a> kuvaavat Välimerta. Laguunin vesi voi olla eri lämpöistä.'}</p>
  </section>`;
}
