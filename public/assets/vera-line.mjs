// Autocares Baraza, line 2. Illustrative durations between selected stops,
// based on the 09:55 outbound and 11:00 return runs, 14 Sep–31 Dec 2026.
// Offsets in minutes since each run's own origin. Never infer live departures.
export const stops = [
  ["Vera",0,55],
  ["Rotonda Vera Natura",16,40],
  ["Parque Acuático Vera",18,37],
  ["Puerto Rey",20,35],
  ["Pueblo Laguna",25,30],
  ["Garrucha",35,25],
  ["Parque Comercial (Mojácar)",45,15],
  ["Hotel Mojácar Playa",60,0],
];

export function ride(from, to) {
  if (!stops[from] || !stops[to] || from===to) return null;
  const diff = col => Math.abs(stops[to][col]-stops[from][col]);
  return from<to ? [diff(1),diff(2)] : [diff(2),diff(1)];
}
