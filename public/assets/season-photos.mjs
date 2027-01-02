// Existing licensed photos from scripts/guide-photos.json, checked in check-season.mjs.
const photos = {
  "fuengirola-kavely": {"alt": "Palmujen reunustama kävelytie meren rannalla Fuengirolassa", "author": "Partonez", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Palm_Avenue,_Fuengirola.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"},
  "torrevieja-talvi": {"alt": "Torreviejan rantatalot heijastuvat veteen Playa del Curalla", "author": "Ximonic (Simo Räsänen)", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Playa_del_Cura_in_Torrevieja,_Alicante,_Valencia,_Spain,_2019_December_-_4.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"},
  "torrevieja-syys": {"alt": "Hiekkaranta ja rantatalot Torreviejassa", "author": "Phillip Capper", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Torrevieja,_Costa_Blanca,_Spain,_16_Sept._2011_-_Flickr_-_PhillipC.jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"},
  "denia-kevat": {"alt": "Les Rotesin kallioranta ja kirkas vesi Déniassa", "author": "Joanbanjo", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Platja_de_les_Arenetes,_les_Rotes,_D%C3%A9nia.JPG", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"},
  "denia-helmi": {"alt": "Kukkiva oksa ja Dénian kattoja vuoren juurella", "author": "Gbeltranp", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Denia_febrero_2025_45.jpg", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"},
  "calp-kevat": {"alt": "Calpin ranta ja kallioinen niemi kirkkaana päivänä", "author": "Carmen Sanz Cabedo", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Penyal_d%27Ifac_06.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"},
  "xabia-meri": {"alt": "Kallioita ja sinistä vettä Jávean Cala del Tangóssa", "author": "Joanbanjo", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Roca_a_la_cala_del_Tang%C3%B3_de_X%C3%A0bia.JPG", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"},
  "malagueta-kevat": {"alt": "Málagan La Malaguetan hiekkaranta ja palmut", "author": "Jeff Hitchcock", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Playa_de_la_Malagueta_(52862083599).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"},
  "malaga-kesa": {"alt": "Málagan sataman valot heijastuvat veteen iltahämärässä", "author": "NationalMac", "sourceUrl": "https://commons.wikimedia.org/wiki/File:View_Malaga_From_Muelle_1_(cropped).jpg", "license": "CC BY-SA 3.0 es", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/es/"},
  "alicante-talvi": {"alt": "Alicanten keskusta ja satama Ereta-puistosta nähtynä", "author": "Joanbanjo", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vista_cap_a_la_casa_Carbonell_des_del_parc_de_l%27Ereta,_Alacant.JPG", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"},
  "cartagena-kavely": {"alt": "Cartagenan kävelykatu ja koristeelliset parvekkeet", "author": "Øyvind Holmstad", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Street_interior_of_Cartagena.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"},
  "poniente": {"alt": "Benidormin Ponienten pitkä hiekkaranta ja kaupunkisiluetti", "author": "Diego Delso", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Playa_de_Poniente,_Benidorm,_Espa%C3%B1a,_2014-07-02,_DD_08.JPG", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"},
};

export function season(month) {
  return month <= 3 || month >= 11 ? "winter" : month <= 6 ? "spring" : month <= 9 ? "summer" : "autumn";
}

const calendar = {
  winter: {torrevieja:"torrevieja-talvi",fuengirola:"fuengirola-kavely",alicante:"alicante-talvi",denia:"denia-helmi",calp:"calp-kevat",cartagena:"cartagena-kavely"},
  spring: {torrevieja:"torrevieja-talvi",denia:"denia-kevat",malaga:"malagueta-kevat",calp:"calp-kevat","javea-xabia":"xabia-meri"},
  summer: {benidorm:"poniente",malaga:"malaga-kesa","javea-xabia":"xabia-meri"},
  autumn: {torrevieja:"torrevieja-syys",cartagena:"cartagena-kavely",fuengirola:"fuengirola-kavely"}
};

export function scene(key) {
  if (!key) return null;
  const src = "/assets/opas-" + key;
  return {...photos[key], key, image:src+".jpg", srcset:src+"-700.jpg 700w, "+src+".jpg 1400w", imageWidth:1400, imageHeight:933};
}

export function seasonalPhoto(id,month) {
  return scene(calendar[season(month)][id]);
}

function anchor(text, href) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = text;
  return a;
}

export function credit(photo) {
  const line = document.createElement("span");
  line.append(anchor(photo.author,photo.sourceUrl), " · ", anchor(photo.license,photo.licenseUrl),
    " · Rajattu ja pienennetty. Muokattua kuvaa koskee sama lisenssi.");
  return line;
}

// Keep the original picture and attribution together for the return to a neutral view.
const originals = new WeakMap();
export function setFigure(figure, id, month) {
  if (!figure) return;
  const photo = seasonalPhoto(id,month);
  const original = originals.get(figure);
  if (!photo && !original) return;
  const picture = figure.querySelector("picture");
  const caption = figure.querySelector("figcaption p,figcaption:not(:has(details))");
  if (!picture || !caption || picture.dataset.scene === photo?.key && photo) return;
  if (!photo) {
    picture.replaceWith(original.picture);
    caption.replaceWith(original.caption);
    originals.delete(figure);
    return;
  }
  if (!original) originals.set(figure,{picture,caption});
  const next = picture.cloneNode(true);
  next.dataset.scene = photo.key;
  for (const source of next.querySelectorAll("source")) {
    source.srcset = photo.srcset.replaceAll(".jpg","."+source.type.split("/")[1]);
  }
  const img = next.querySelector("img");
  Object.assign(img,{alt:photo.alt,width:1400,height:933,srcset:photo.srcset,src:photo.image});
  const note = caption.cloneNode(false);
  note.append(credit(photo));
  picture.replaceWith(next);
  caption.replaceWith(note);
}
