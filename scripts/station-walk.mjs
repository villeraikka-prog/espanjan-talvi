const stations = {
  alicante: ["Alicante-Terminal", "Estación de Alicante-Terminal"],
  malaga: ["Centro Alameda", "Estación de Málaga Centro Alameda"],
  fuengirola: ["Fuengirolan pääteasema", "Estación de tren Fuengirola"],
};
const boliches = ["Los Boliches", "Estación de tren Los Boliches"];
const stays = {
  alicante: [
    [1,"Vanhastakaupungista pääset kävellen sekä taidemuseoihin että rantakadulle."],
    [2,"Jos käyt rannalla useasti päivässä, etsi huone Postiguetin läheltä."],
    [2,"Postiguetin puolella olet jo aamulla lähellä linnahissiä."],
    [1,"Keskustasta voit pistäytyä museoiden välillä hotellilla."],
  ],
  fuengirola: [
    [1,"Keskustassa sekä satama että juna-asema ovat kävelymatkan päässä."],
    [2,"Jos haluat asua lähellä sekä rantaa että junaa, valitse Los Boliches."],
    [1,"Keskustasta voit kävellä aamulla suoraan Bioparciin."],
  ],
  malaga: [
    [1,"Vanhassakaupungissa voit palata illalliselle teatterin lähikaduille."],
    [2,"La Malaguetassa rantapäivään ei tarvita bussimatkaa."],
    [1,"Keskustasta pääset aamun ensimmäiselle museokierrokselle kävellen."],
    [1,"Jos yövyt Alcazaban lähellä, voit jättää nousun linnalle seuraavaan aamuun."],
  ],
};

export function stationWalk(id,d,i,stops) {
  if (!stations[id]) return "";
  const beach = id==="fuengirola" && i===1;
  const start = beach ? boliches : stations[id];
  const end = beach && stops.length===2 ? boliches : stations[id];
  const [area,reason]=stays[id][i];
  const point=s=>s[1]+", "+d.city+", España";
  const walk=(origin,destination,label)=>{
    const params=new URLSearchParams({api:1,origin,destination,travelmode:"walking"});
    return `<a href="https://www.google.com/maps/dir/?${params.toString().replaceAll("&","&amp;")}">${label} ↗</a>`;
  };
  const beginsAtStation=id==="fuengirola" && i!==0;
  return `<div class="station-walk">
    <strong>${id==="alicante"?"Junalla Alicanteen":"Kävely ja C1-juna"}</strong>
    ${beginsAtStation?`<span>Lähtöpaikka · ${start[0]}</span>`:walk(start[1]+", España",point(stops[0]),start[0]+" → "+stops[0][0])}
    ${walk(point(stops.at(-1)),end[1]+", España",stops.at(-1)[0]+" → "+end[0])}
    ${id==="malaga"?'<span>Jos jatkat kaukojunalla, mene María Zambranon asemalle.</span>':""}
  </div>
  <p class="outing-stay">${reason} <a href="#majoitus-${area}">Katso majoitusalue</a> <a href="#stay-pair-title">Vertaa majoitushintoja</a></p>`;
}
