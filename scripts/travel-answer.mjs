// Short comparisons next to the relevant hero. Keep prices aligned with the route tables.
const answers = {
  "espanja-toukokuussa":[
    ["Torrevieja toukokuussa","torrevieja-toukokuussa", "Päivän ylin 23,8 °C · yön alin 13,9 °C"],
    ["Merivesi","rantakausi","Toukokuu 18,3 °C · kesäkuu 21,6 °C"]
  ],
  "alicanten-lentokentalta-torreviejaan":[
    ["L40-bussi","bussilla","Noin 7 €/hlö · neljälle 28 €"],
    ["Taksi keskustaan","taksi","Arviolta 72 € päivällä, 79 € yöllä"]
  ],
  "malagan-lentokentalta-fuengirolaan":[
    ["Carvajal ja Torreblanca","liput","Noin 2,05 €/hlö"],
    ["Los Boliches ja keskusta","jaamispaikka","Noin 2,70 €/hlö"]
  ],
  "los-alcazares":[
    ["Vanha keskusta","alue-1","Pysäkiltä noin 500 m Manzanaresin rantaan"],
    ["Los Narejos","alue-2","Rantapäivän jälkeen syömään Río Nalónille"]
  ],
  "san-pedro-del-pinatar":[
    ["Lo Pagán","alue-2","Satamasta Villananitosin rantaa pitkin mutakylvyille"],
    ["Keskusta","alue-1","Bussiretkille Plaza de la Constituciónin läheltä"]
  ],
  "guardamar-del-segura":[
    ["Rantapäivä","alue-2","Playa Centre ja Reina Sofían puisto"],
    ["Dyynikävely","dyynit","Keskustasta jokisuulle ja takaisin 6,4 km"]
  ]
};

export function travelAnswer(id){
  const rows=answers[id];
  if(!rows)return "";
  return `<dl class="travel-answer">${rows.map(([label,anchor,detail])=>
    `<div><dt><a href="#${anchor}">${label}</a></dt><dd>${detail.replace(/(\d) (°C|€|km|m\b)/g,"$1&nbsp;$2")}</dd></div>`).join("")}</dl>`;
}
