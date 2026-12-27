// Illustrative spending limits in whole euros for the full party, not price quotes.
// Seven days and six nights. Transport includes both airport trips and local travel.
export const weeks = {
  1: { city:"malaga", children:0, flights:440, options:[
    ["Oma keittiö", 80, 28, 8, 40, 0],
    ["Hotelli ja museot", 125, 14, 58, 60, 60]
  ]},
  2: { city:"fuengirola", children:2, flights:1000, options:[
    ["Ranta ja juna", 115, 48, 16, 90, 0],
    ["Hotelli ja Bioparc", 165, 28, 76, 110, 110]
  ]},
  3: { city:"alicante", children:0, flights:460, options:[
    ["Linna ja ranta", 75, 24, 14, 40, 0],
    ["Hotelli ja opastus", 115, 12, 56, 55, 50]
  ]},
  4: { city:"fuengirola", children:0, flights:500, options:[
    ["Oma keittiö", 85, 26, 14, 45, 0],
    ["Hotelli ja museo", 110, 14, 52, 45, 24]
  ]},
  6: { city:"benidorm", children:0, flights:520, options:[
    ["Rantaviikko", 95, 28, 12, 65, 0],
    ["Hotelli ja retki", 125, 12, 60, 85, 0]
  ]},
  5: { city:"torrevieja", children:0, flights:480, options:[
    ["Rantaviikko", 85, 26, 14, 55, 0],
    ["Retki ja ravintolat", 115, 16, 58, 95, 20]
  ]}
};

export function weekExample(city, key) {
  const match=/^viikko-([1-6])-([12])$/.exec(key);
  if(!match) return null;
  const w=weeks[match[1]];
  if(w.city!==city) return null;
  const [name,night,shop,meal,transfer,visit]=w.options[Number(match[2])-1];
  return {name,adults:2,children:w.children,days:7,night,
    costs:{flight:w.flights,stay:night*6,shop,meal,transfer,visit,car:0,other:0,paid:0}};
}
