import {fares,usable} from "./trip-prices.mjs";
export const routes = {
  alicante: ["ALC","Alicante, keskusta","alicanten-lentokentalta-keskustaan","C6-bussi",usable(fares.alicante[0])?fares.alicante[0][1]:null,"Vectalian kertalippu. Lucerosilla voit vaihtaa ratikkaan.","https://alicante.vectalia.es/linea/linea-c-6alicante-aeropuerto/"],
  benidorm: ["ALC","Benidorm","alicanten-lentokentalta-benidormiin","Alsa",null,"Katso päivän hinta ja valitse hotellia lähin pysäkki.","https://www.alsa.es/"],
  calp: ["ALC","Calp (Calpe)","alicanten-lentokentalta-calpiin","Alsa",null,"Hae nimellä Calpe. Tarkista, vaatiiko vuoro vaihtoa.","https://www.alsa.es/"],
  torrevieja: ["ALC","Torrevieja","alicanten-lentokentalta-torreviejaan","L40-bussi",700,"Lipun esimerkkihinta. Tarkista oman vuorosi hinta.","https://regular.autobusing.com/venta?empresa=costa-azul&locale=es"],
  malaga: ["AGP","Málaga, keskusta","malagan-lentokentalta-keskustaan","C1-juna",null,"Centro Alameda on keskustan asema. Tarkista lipun hinta Renfeltä.","https://horarioscercanias.renfe.com/"],
  fuengirola: ["AGP","Fuengirola","malagan-lentokentalta-fuengirolaan","C1-juna",null,"Valitse ensin oikea asema. Kertalipun hinta riippuu vyöhykkeistä.","https://horarioscercanias.renfe.com/"],
  marbella: ["AGP","Marbella","malagan-lentokentalta-marbellaan","Avanza",648,"Lähtöhinta. Korvaa se oman lähtösi hinnalla ja lisää tarvittaessa jatkokyyti asemalta.","https://malaga.avanzagrupo.com/es/destinos/aeropuerto"],
};
export const express = ["AGP","Málaga, keskusta","malagan-lentokentalta-keskustaan","Express-bussi",usable(fares.malaga[0])?fares.malaga[0][1]:null,"Aenan ilmoittama kertalippu. Matkatavarat sisältyvät hintaan.","https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html"];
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

export function journeyPrices(people, out, back, trip, group) {
  const leg = ([ticket, last, ...rides]) => compare(people,ticket,last,rides,group);
  const outbound=leg(out);
  const inbound=trip==="same" ? outbound : trip==="different" ? leg(back) : null;
  const totals=outbound.map((n,i)=>!inbound ? n : n===null || inbound[i]===null ? null : n+inbound[i]);
  return {outbound,inbound,totals};
}

const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
export function transferMargin(landing, delay, departure, nextDay) {
  if (!ready(landing,delay) || !ready(departure,0)) return null;
  return minutes(departure)+(nextDay?1440:0)-minutes(landing)-delay;
}

export function connection(landing, delay, departure, nextDay, travel, walk) {
  const atStop=ready(landing,delay);
  if (!atStop) return "Anna laskeutumisaika. Näet arvion siitä, milloin olet pysäkillä tai asemalla.";
  const prefix="Olet pysäkillä arviolta klo "+atStop.replace(":",".")+". ";
  if (!ready(departure,0)) return prefix+"Lisää vuoron lähtöaika, niin näet, paljonko vaihtoaikaa jää.";
  const gap=transferMargin(landing,delay,departure,nextDay);
  if (!nextDay && minutes(departure)<minutes(landing)) return prefix+"Vuoro lähtee ennen kuin lento laskeutuu. Jos lähtö on keskiyön jälkeen, valitse seuraava päivä.";
  if (gap<=0) return prefix+(gap===0?"Vuoro lähtee samalla minuutilla.":"Vuoro lähtee "+(-gap)+" min ennen kuin ehdit pysäkille.")+
    " Valitse myöhempi yhteys tai tarkista lähtöpäivä.";
  let message=prefix+"Aikaa lähtöön jää "+(gap>=60?Math.floor(gap/60)+" h ":"")+gap%60+" min.";
  if (gap<15) message+=" Vaihtoaika on tiukka. Tarkista varayhteys.";
  if (travel || walk) {
    if (!/^[1-9]\d{0,2}$/.test(travel)||!/^\d{1,3}$/.test(walk)) return message+" Anna molemmat kestot kokonaisina minuutteina. Käytä viimeiselle osuudelle tarvittaessa nollaa.";
    const arrival=minutes(departure)+(nextDay?1440:0)+Number(travel)+Number(walk);
    const days=Math.floor(arrival/1440);
    message+=" Majoituksessa arviolta klo "+ready(departure,(Number(travel)+Number(walk))%1440).slice(0,5).replace(":",".")+
      (days===0?"":days===1?" seuraavana päivänä":" "+days+" päivän kuluttua")+".";
  }
  return message;
}

export function leaveAt(time,minutes,margin){
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||![minutes,margin].every(n=>Number.isInteger(n)&&n>=0)||minutes>720||margin>180)return null;
  const [h,m]=time.split(":").map(Number);
  const raw=h*60+m-minutes-margin;
  const at=(raw+1440)%1440;
  return (raw<0?"edellisenä päivänä ":"")+"klo "+String(Math.floor(at/60)).padStart(2,"0")+"."+String(at%60).padStart(2,"0");
}
