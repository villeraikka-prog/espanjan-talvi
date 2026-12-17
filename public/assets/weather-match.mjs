export const monthNames = "Tammi Helmi Maalis Huhti Touko Kesä Heinä Elo Syys Loka Marras Joulu".split(" ").map(n=>n+"kuu");
export const limits = {
  air:[0,15,18,20,22,24,26,28,30],
  heat:[0,18,20,22,24,25,26,28,30,32],
  water:[0,16,18,20,22,24,26],
  rain:[0,10,20,30,40,50,60,80,100],
};
export const format = n => n.toLocaleString("fi-FI",{maximumFractionDigits:1});
const mobility = d => d.scores.walkability + d.scores["public-transport"];

export function assessMonth(place, index, prefs) {
  const [day,night,sea,rain] = place.year[index];
  const misses = [];
  if (day < prefs.air) misses.push(`Päivän ylin jää alle ${prefs.air} asteen.`);
  if (prefs.heat && day > prefs.heat) misses.push(`Päivän ylin ylittää ${prefs.heat} astetta.`);
  if (prefs.water && place.id==="murcia") misses.push("Murcia on sisämaassa. Valitse uintia varten rannikkokohde.");
  else if (sea < prefs.water) misses.push(`Merivesi jää alle ${prefs.water} asteen.`);
  if (prefs.rain && rain > prefs.rain) misses.push(`Sadetta kertyy yli ${prefs.rain} mm.`);
  return {place, day, night, sea, rain, misses};
}

export function seasons(trips, prefs) {
  if (prefs.heat && prefs.air > prefs.heat) return null;
  const pool = trips.filter(d=>prefs.city==="kaikki" || d.id===prefs.city);
  const order = (a,b) => (prefs.car && mobility(b.place)-mobility(a.place)) ||
    a.place.name.localeCompare(b.place.name,"fi");
  return monthNames.map((name,index)=>{
    const rows = pool.map(d=>assessMonth(d,index,prefs));
    const matches = rows.filter(r=>!r.misses.length).sort(order);
    return {name,index,rows,matches};
  });
}
