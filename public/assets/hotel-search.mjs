// Expedia Finland · city-specific CJ destinations shared by the guides and budget.
const hotels = new Map([
  [
    "roquetas-de-mar",
    [
      "https://www.jdoqocy.com/click-101957555-16953863?sid=eo-roquetas&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DRoquetas%2520de%2520Mar%252C%2520Andalusia%252C%2520Espanja%26regionId%3D5769",
      "Vertaa Roquetas de Marin hotelleja"
    ]
  ],
  [
    "almeria",
    [
      "https://www.tkqlhce.com/click-101957555-16953863?sid=eo-almeria&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DAlmeria%252C%2520Andalusia%252C%2520Espanja%26regionId%3D2045",
      "Vertaa Almerían hotelleja"
    ]
  ],
  [
    "san-pedro-del-pinatar",
    [
      "https://www.kqzyfj.com/click-101957555-16953863?sid=eo-pinatar&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DSan%2520Pedro%2520del%2520Pinatar%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6049012",
      "Vertaa San Pedro del Pinatarin hotelleja"
    ]
  ],
  [
    "cartagena",
    [
      "https://www.kqzyfj.com/click-101957555-16953863?sid=eo-cartagena&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DCartagena%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D5122",
      "Vertaa Cartagenan hotelleja"
    ]
  ],
  [
    "murcia",
    [
      "https://www.kqzyfj.com/click-101957555-16953863?sid=eo-murcia&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DMurcia%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D2320",
      "Vertaa Murcian hotelleja"
    ]
  ],
  [
    "los-alcazares",
    [
      "https://www.tkqlhce.com/click-101957555-16953863?sid=eo-los&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DLos%2520Alcazares%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6048972",
      "Vertaa Los Alcázaresin hotelleja"
    ]
  ],
  [
    "vera",
    [
      "https://www.dpbolvw.net/click-101957555-16953863?sid=eo-vera&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DVera%252C%2520Andalusia%252C%2520Espanja%26regionId%3D6024012",
      "Vertaa Veran hotelleja"
    ]
  ],
  [
    "aguilas",
    [
      "https://www.dpbolvw.net/click-101957555-16953863?sid=eo-aguilas&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DAguilas%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6034697",
      "Vertaa Águilasin hotelleja"
    ]
  ],
  [
    "almerimar",
    [
      "https://www.kqzyfj.com/click-101957555-16953863?sid=eo-almerimar&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DAlmerimar%252C%2520El%2520Ejido%252C%2520Andalusia%252C%2520Espanja%26regionId%3D6047523",
      "Vertaa Almerimarin hotelleja"
    ]
  ],
  [
    "huelva",
    [
      "https://www.tkqlhce.com/click-101957555-16953863?sid=eo-huelva&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DHuelva%252C%2520Andalusia%252C%2520Espanja%26regionId%3D5132",
      "Vertaa Huelvan hotelleja"
    ]
  ],
  [
    "la-manga-del-mar-menor",
    [
      "https://www.anrdoezrs.net/click-101957555-16953863?sid=eo-manga&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DLa%2520Manga%2520del%2520Mar%2520Menor%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6050506",
      "Vertaa La Mangan hotelleja"
    ]
  ],
  [
    "puerto-de-mazarron",
    [
      "https://www.tkqlhce.com/click-101957555-16953863?sid=eo-puerto&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DPuerto%2520de%2520Mazarron%252C%2520Mazarr%25C3%25B3n%252C%2520Murcia%2520%28alue%29%252C%2520Espanja%26regionId%3D6051714",
      "Vertaa Puerto de Mazarrónin hotelleja"
    ]
  ],
  [
    "cadiz",
    [
      "https://www.dpbolvw.net/click-101957555-16953863?sid=eo-cadiz&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DC%25C3%25A1diz%252C%2520Andalusia%252C%2520Espanja%26regionId%3D5121",
      "Vertaa Cádizin hotelleja"
    ]
  ],
  [
    "valencia",
    [
      "https://www.dpbolvw.net/click-101957555-16953863?sid=eo-valencia&url=https%3A%2F%2Fwww.expedia.fi%2FHotel-Search%3Fdestination%3DValencia%252C%2520Valencian%2520itsehallintoalue%252C%2520Espanja%26regionId%3D3713",
      "Vertaa Valencian hotelleja"
    ]
  ]
]);

// Expedia destination IDs stay strings, including neighbourhood IDs beyond Number.MAX_SAFE_INTEGER.
const paired = new Map([
  ["alicante", ["356", "Alicante", "Alicanten"]],
  ["benidorm", ["181363", "Benidorm", "Benidormin"]],
  ["calp", ["6034540", "Calpe", "Calpen"]],
  ["denia", ["6023993", "Dénia", "Dénian"]],
  ["garrucha", ["6133357", "Garrucha, Andalusia", "Garruchan"]],
  ["mojacar", ["182349", "Mojácar, Andalusia", "Mojácarin"]],
  ["fuengirola", ["5775", "Fuengirola", "Fuengirolan"]],
  ["guardamar-del-segura", ["6048974", "Guardamar del Segura", "Guardamar del Seguran"]],
  ["javea-xabia", ["55335", "Jávea", "Jávean"]],
  ["malaga", ["312", "Málaga", "Málagan"]],
  ["orihuela-costa", ["553248635976929118", "Orihuela Costa", "Orihuela Costan"]],
  ["torrevieja", ["182408", "Torrevieja", "Torreviejan"]],
]);
for (const [id,[region,city,name]] of paired) {
  const target = "https://www.expedia.fi/Hotel-Search?destination="+encodeURIComponent(city+", Espanja")+"&regionId="+region;
  const href = "https://www.jdoqocy.com/click-101957555-16953863?sid=eo-"+id+"&url="+encodeURIComponent(target);
  hotels.set(id,[href,"Vertaa "+name+" hotelleja"]);
}

export function hotelSearch(id, reference) {
  const hotel = hotels.get(id);
  if (!hotel) return null;
  const [href,label] = hotel;
  return { href: reference ? href.replace(/sid=[^&]+/, "sid="+encodeURIComponent(reference)) : href, label };
}
