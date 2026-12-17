const types = {
  beach: ["beaches-and-outdoors", "Rannat ja ulkoilu"],
  city: ["culture-and-sights", "Kulttuuri ja nähtävyydet"],
  food: ["restaurants-and-shopping", "Ravintolat ja ostokset"],
  walk: ["walkability", "Käveltävyys"],
  evening: ["nightlife", "Iltaelämä"],
};

export function rankDestinations(data, prefs) {
  const { month, duration, air, water, car, cost, style, interests } = prefs;
  const length = Number(duration) || 1;
  const prices = data.map(d => d.rent);
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  function assess(place, start) {
    const months = Array.from({ length }, (_, i) => place.year[(start - 1 + i) % 12]);
    const minDay = Math.min(...months.map(m => m[0]));
    const minSea = Math.min(...months.map(m => m[2]));
    const maxDay = Math.max(...months.map(m => m[0]));
    const maxRain = Math.max(...months.map(m => m[3]));
    const goodHeat = !prefs.heat || maxDay <= prefs.heat;
    const goodRain = !prefs.rain || maxRain <= prefs.rain;
    const goodDay = minDay >= air;
    const goodSea = minSea >= water && (!water || place.id !== "murcia");
    const factors = [];
    function add(label, value, weight, text) {
      factors.push({ label, value, weight, text });
    }
    function score(key, label, weight) {
      const n = place.scores[key];
      add(label, n / 5, weight, n.toLocaleString("fi-FI") + "/5");
    }
    score("walkability", "Käveltävyys", (car === "no" ? 2 : 1) + (interests.includes("walk") ? 2 : 0));
    if (car === "no") score("public-transport", "Julkinen liikenne", 3);
    const weights = {};
    if (style === "quiet") {
      // Low nightlife is only a preference indicator, never a noise measurement.
      const rating = place.scores.nightlife;
      add("Vähäinen iltatarjonta", (6 - rating) / 5, 2, `Iltaelämä ${rating.toLocaleString("fi-FI")}/5`);
      weights.beach = 2;
    } else if (Object.hasOwn(types, style)) weights[style] = 3;
    else { weights.beach = 1; weights.city = 1; }
    for (const id of interests) if (id !== "walk" && Object.hasOwn(types, id)) weights[id] = (weights[id] ?? 0) + 2;
    for (const [id, weight] of Object.entries(weights)) score(...types[id], weight);
    if (water) score("beaches-and-outdoors", "Uintitoiveen rantapaino", 1);
    if (cost) {
      const value = 1 - (place.rent - low) / (high - low || 1);
      add("Vuokrataso", value, cost, place.rent.toLocaleString("fi-FI") + " €/m²/kk");
    }
    const total = factors.reduce((sum, f) => sum + f.weight, 0);
    const points = Math.round(factors.reduce((sum, f) => sum + f.value * f.weight, 0) * 100 / total);
    return { place, points, minDay, minSea, maxDay, maxRain, goodHeat, goodRain, goodDay, goodSea, factors };
  }
  const all = data.map(d => assess(d, month));
  const order = (a,b) => b.points - a.points || b.minDay - a.minDay || a.place.name.localeCompare(b.place.name, "fi");
  const eligible = r => r.goodDay && r.goodSea && r.goodHeat && r.goodRain;
  const matches = all.filter(eligible).sort(order);
  const alternatives = [];
  if (!matches.length) {
    for (let distance = 1; distance < 12; distance++) {
      const start = (month - 1 + distance) % 12 + 1;
      const next = data.map(d => assess(d, start)).filter(eligible).sort(order);
      if (next.length) { alternatives.push({ start, best:next[0], count:next.length }); break; }
    }
  }
  return {
    all, matches, alternatives,
    failHeat: all.filter(r => !r.goodHeat).length,
    failRain: all.filter(r => !r.goodRain).length,
    failAir: all.filter(r => !r.goodDay).length,
    failWater: all.filter(r => !r.goodSea).length,
  };
}
