export const routes = {
  alicante: ["ALC","Alicante, keskusta","alicanten-lentokentalta-keskustaan","C6-bussi",470,"Vectalian kertalippu. Lucerosilla voit vaihtaa ratikkaan.","https://alicante.vectalia.es/linea/linea-c-6alicante-aeropuerto/"],
  benidorm: ["ALC","Benidorm","alicanten-lentokentalta-benidormiin","Alsa",null,"Katso päivän hinta ja valitse hotellia lähin pysäkki.","https://www.alsa.es/"],
  calp: ["ALC","Calp (Calpe)","alicanten-lentokentalta-calpiin","Alsa",null,"Hae nimellä Calpe. Tarkista, vaatiiko vuoro vaihtoa.","https://www.alsa.es/"],
  torrevieja: ["ALC","Torrevieja","alicanten-lentokentalta-torreviejaan","L40-bussi",700,"Lipun esimerkkihinta. Tarkista oman vuorosi hinta.","https://regular.autobusing.com/venta?empresa=costa-azul&locale=es"],
  malaga: ["AGP","Málaga, keskusta","malagan-lentokentalta-keskustaan","C1-juna",null,"Centro Alameda on keskustan asema. Tarkista lipun hinta Renfeltä.","https://horarioscercanias.renfe.com/"],
  fuengirola: ["AGP","Fuengirola","malagan-lentokentalta-fuengirolaan","C1-juna",null,"Valitse ensin oikea asema. Kertalipun hinta riippuu vyöhykkeistä.","https://horarioscercanias.renfe.com/"],
  marbella: ["AGP","Marbella","malagan-lentokentalta-marbellaan","Avanza",648,"Lähtöhinta. Korvaa se oman lähtösi hinnalla ja lisää tarvittaessa jatkokyyti asemalta.","https://malaga.avanzagrupo.com/es/destinos/aeropuerto"],
};
export const express = ["AGP","Málaga, keskusta","malagan-lentokentalta-keskustaan","Express-bussi",400,"Aenan ilmoittama kertalippu. Matkatavarat sisältyvät hintaan.","https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html"];
export function cents(input) {
  const clean = input.trim().replace(",",".");
  if (!/^\d{1,5}(\.\d{1,2})?$/.test(clean)) return null;
  return Math.round(Number(clean)*100);
}
export function ready(time,minutes) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return "";
  const [h,m] = time.split(":").map(Number);
  const t = h*60+m+minutes;
  return [Math.floor(t/60)%24,t%60].map(x=>String(x).padStart(2,"0")).join(":")+(t>=1440?" seuraavana päivänä":"");
}
export function compare(people,ticket,onward,quotes,group=false) {
  if (!Number.isInteger(people)||people<1||people>12) throw new RangeError();
  return [ticket===null||onward===null ? null : ticket*(group?1:people)+onward,...quotes];
}
