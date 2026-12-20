import { days } from "./outing-data.mjs";
import { trips } from "../public/assets/trip-data.mjs";

// Editorial pairs. Weather values come from the same series as the destination pages.
const choices = {
  1: [
    ["alicante","cadiz","Alicantessa saat hieman lämpimämmät päivät, Cádizissa leudommat yöt. Jos lähdet ulos jo aamuvarhain, katso myös yön alinta lämpötilaa."],
    ["fuengirola","alicante","Kummassakin meri on talvikylmä. Jos haluat uida joka päivä, kysy majoittajalta altaan lämpötila ja talviaukiolo ennen varausta."],
    ["valencia","malaga","Valenciassa sadepäivän voi viettää akvaariossa. Málagassa museokäyntiä on helppo lyhentää, jos aurinko tulee esiin."],
  ],
  2: [
    ["murcia","fuengirola","Sisämaan Murciassa voit viettää lämpimän iltapäivän vanhankaupungin aukioilla. Fuengirolassa voit kävellä rantaa pitkin ja palata junalla."],
    ["fuengirola","valencia","Hiihtolomalla merivesi on viileää molemmissa. Varmista, pääsevätkö lapset hotellin lämmitettyyn altaaseen ja millä kellonajoilla."],
    ["fuengirola","valencia","Fuengirolassa yhdistä Bioparc ja leikkitauko rannalla. Valenciassa varaa akvaariolle oma päivä ja jätä tiedemuseo seuraavaan aamuun."],
  ],
  3: [
    ["murcia","malaga","Murcian keskimääräinen päivän ylin ylittää 20 astetta. Málagassa pääset lähelle samaa lämpöä meren äärellä."],
    ["alicante","malaga","Kevätaurinko lämmittää rantaa ennen merivettä. Jos haluat uida pitkään, katso myös <a href=\"/artikkelit/espanja-kesakuussa/\">kesäkuun rantakohteet</a>."],
    ["valencia","alicante","Valenciassa voi pyöräillä Turian puistossa. Alicantessa yhdistä lyhyt kävely satamassa ja evästauko Postiguetin rannalla."],
  ],
  4: [
    ["almeria","cadiz","Almeríassa päivät ovat lämpimämpiä. Cádizissa iltakävelylle voi silti lähteä leudommassa säässä."],
    ["cadiz","alicante","Cádizin edustalla meri on hieman lämpimämpää. Jos 18 astetta on oma rajasi, katso saman rannan lukemat myös toukokuulta."],
    ["malaga","fuengirola","Málagassa vuorottele museoita ja puistoja. Fuengirolassa voit palata rannalta päiväunille, kun valitset majapaikan läheltä rantakatua."],
  ],
  5: [
    ["murcia","valencia","Murciassa päivät ovat jo kesäisiä. Jos vietät päivän mieluummin kävellen kuin varjossa istuen, valitse viileämpi Valencia."],
    ["torrevieja","fuengirola","Torrevieja on näistä kahdesta hieman lämpimämpi uimapaikka. Jos toivot yli 20-asteista merivettä, siirrä matka kesäkuulle."],
    ["alicante","benidorm","Alicantessa voit vaihtaa rannalta vanhaankaupunkiin kesken päivän. Benidormissa valitse majoitus samalta rannalta, jolla aiotte viettää eniten aikaa."],
  ],
  6: [
    ["cadiz","murcia","Cádiz sopii pitkään kävelypäivään. Murciassa ajoita torikierros aamuun ja jätä iltapäiväksi aikaa pitkälle lounaalle."],
    ["alicante","malaga","Päivälämpö on lähes sama. Alicanten edustalla merivesi on kuitenkin keskimäärin kaksi astetta lämpimämpää."],
    ["torrevieja","valencia","Torreviejassa valitse kävelymatkan päässä oleva ranta, jotta pääsette helposti sisälle keskipäiväksi. Valenciassa voit viettää rantapäivien välissä päivän akvaariossa."],
  ],
  9: [
    ["almeria","cadiz","Almeríassa päivät ovat lämpimämpiä ja sadetta kertyy yleensä vähemmän. Cádiz sopii sinulle, jos haluat kävellä myös iltapäivällä."],
    ["alicante","fuengirola","Alicantessa meri on vielä lähes 25-asteista. Jos matkustat syyskuun lopulla, vilkaise myös lokakuun lukemia."],
    ["valencia","torrevieja","Valenciassa akvaario sopii sadepäivään. Torreviejassa vaihda yksi rantapäivä kävelyyn La Matan luontopoluilla."],
  ],
};
const headings = ["Lämpöä päivään", "Uimaan mereen", "Lasten kanssa", "Ilman autoa", "Pienellä budjetilla"];
const fmt = value => String(value).replace(".", ",");
export function wishes(month) {
  const winter = month < 4;
  const pairs = [...choices[month],
    month === 2 || month === 4 || month === 9
      ? ["fuengirola","malaga","Málagassa vanhankaupungin nähtävyyksille pääsee kävellen. Fuengirolassa etsi majoitus C1-junan aseman ja rannan välistä."]
      : ["alicante","valencia","Alicantessa ranta on keskustan vieressä. Valenciassa valitse majapaikka sen mukaan, teetkö useammin matkan rannalle vai vanhaankaupunkiin."],
    winter
      ? ["almeria","fuengirola","Pyydä kuukauden tarjous, jossa lämmitys, sähkö ja loppusiivous on eritelty. Lisää lentokenttämatkat molempiin suuntiin ennen kuin vertaat hintoja."]
      : ["alicante","torrevieja","Vertaa samojen öiden kokonaishintaa. Lisää Torreviejan tarjoukseen matkat lentoasemalta ja takaisin. Alicantessa keskustamajoitus voi säästää päivittäiset rantakyydit."],
  ];
  return `<section class="trip-wishes" aria-labelledby="wish-title" id="lomatoive">
    <div><p class="eyebrow">Kohdevinkit</p><h2 id="wish-title">Mitä toivot lomaltasi?</h2>
    <p>Valitse toive ja vertaa kahta kohdetta. Luvut ovat pitkän ajan keskiarvoja.</p>
    <a href="/artikkelit/milloin-espanjaan/?kohde=kaikki&amp;kk=${month}#saakalenteri">Vertaa koko vuoden säätä →</a></div>
    <div>${pairs.map(([a,b,copy],i)=>{
      const action = i===4 ? '<a href="/budjetti/">Laske matkan hinta →</a>' : i===3 ? '<a href="/espanja-ilman-autoa/">Vertaa kulkuyhteyksiä →</a>' : `<a href="/?kuukausi=${month}&amp;kohteet=${a},${b}#comparison-results">Vertaa näitä kohteita →</a>`;
      return `<details name="lomatoive"><summary>${headings[i]}</summary>
        <div class="wish-content">${[a,b].map(id=>{
          const place = trips.find(t=>t.id===id);
          const [high,low,sea] = place.year[month-1];
          const family = i===2 && days[id];
          return `<div><a href="/kohteet/${id}/?kuukausi=${month}${family?"#retki-1":""}">${place.name}${family?" lasten kanssa":""}</a><span>Päivä ${fmt(high)} °C · ${i===1?"meri "+fmt(sea):"yö "+fmt(low)} °C</span></div>`;
        }).join("")}<p>${copy}</p>${action}</div></details>`;
    }).join("")}</div></section>`;
}
