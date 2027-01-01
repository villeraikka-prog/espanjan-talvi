// Unit prices in cents. Review deadline is editorial, not a fare guarantee.
export const checked="2026-12-21";
export const review="2027-03-21";
export const fares={
  alicante:[
    ["C6 lentoasemalta keskustaan",470,"airport","Kertalippu yhteen suuntaan.","https://alicante.vectalia.es/bonos-y-tarifas/"],
    ["Santa Bárbaran linnan hissi",270,"visit","Kävellen linnaan pääsee maksutta.","https://castillodesantabarbara.com/"],
    ["MARQ-museo",600,"visit","Peruslippu. Sunnuntaisin ja pyhinä 3 €.","https://www.marqalicante.com/es/tarifas-34993/"]
  ],
  torrevieja:[
    ["Kaupunkibussi",150,"local","Yksi matka. Lippu ostetaan bussista. Ei koske lentoasemabussia.","https://torrevieja.es/es/noticias/2026-12-09-transporte-urbano-torrevieja-estrena-nuevos-abonos-amplia-sus-horarios-partir","2026-12-22"],
    ["Alicanten lentoasemabussi",null,"airport","Valitse lähtöpäivä ja tarkista kummankin suunnan hinta lipunmyynnistä.","https://regular.autobusing.com/venta?empresa=costa-azul&locale=es"]
  ],
  malaga:[
    ["Express-bussi lentoasemalta keskustaan",400,"airport","Kertalippu, matkatavarat mukana.","https://www.aena.es/es/malaga-costa-del-sol/como-llegar/autobus.html"],
    ["Museo Picasso Málaga",1300,"visit","Normaalihinta. Tarkista sunnuntain maksuttomat tunnit.","https://www.museopicassomalaga.org/visita"]
  ],
  fuengirola:[
    ["C1-juna, neljä vyöhykettä",270,"local","Esimerkki yhden suunnan lipusta. Tarkista asemiesi vyöhykkeet ja mahdollinen korttimaksu.","https://www.renfe.com/es/en/cercanias/cercanias-malaga/tarifas/billetes"],
    ["Bioparc Fuengirola",3050,"visit","Tarkistettu 1.1.2027. Yksi käynti normaalihinnalla. 3–9-vuotiaat 23,50 €. Verkosta ennakkoon ostettu lippu voi olla edullisempi.","https://www.bioparcfuengirola.es/entradas/","2027-01-01","2027-12-31"]
  ],
  valencia:[
    ["Metro lentoasemalta keskustaan",480,"airport","AB+ yhteen suuntaan. Lisää mahdollinen matkakortin hinta erikseen.","https://www.metrovalencia.es/es/nuestras-tarifas/"],
    ["La Lonja de la Seda",200,"visit","Silkkipörssin peruslippu. Sunnuntaisin ja pyhäpäivinä maksuton.","https://cultural.valencia.es/es/monument/la-lonja-y-consulado-del-mar/"]
  ],
  almeria:[
    ["Surbus-kaupunkibussi",105,"local","Tavallinen kertalippu bussista.","https://www.surbusalmeria.es/tarifas"],
    ["Alcazaban linnoitus",0,"visit","Peruskäynti EU-kansalaiselle ilman opastusta.","https://www.turismodealmeria.org/lugar/conjunto-monumental-la-alcazaba/"]
  ]
};
const date=s=>s.split("-").reverse().join(".").replace(/\b0/g,"");
export function usable([,amount,,,,from,end],today=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"})){
  return amount!=null&&today>=(from||checked)&&today<=review&&(!end||today<=end);
}
export function line([name,amount,,note,src,from,end]){
  const price=amount==null?"Hae päivän hinta":(amount/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
  return `<strong>${name} · ${price}</strong> ${from?"Alkaen "+date(from)+". ":""}${end?"Hinnaston viimeinen päivä on "+date(end)+". ":""}${note} <a href="${src.replaceAll("&","&amp;")}" target="_blank" rel="noopener">Lähde ↗</a>`;
}
export const intro="Hinnat henkilöltä. Tarkistettu "+date(checked)+". Seuraava tarkistus viimeistään "+date(review)+". Tarkista oman matkapäiväsi hinnat ennen varausta.";
export function showPrices(box,id,week){
  box.replaceChildren();
  box.hidden=!fares[id];
  if(box.hidden)return;
  const details=document.createElement("details");
  details.innerHTML="<summary>Katso lippujen hinnat ja lähteet</summary><p>"+intro+"</p>";
  for(const item of fares[id]){
    const [,price,kind]=item;
    const row=document.createElement("p");
    row.innerHTML=line(item);
    const field=week?(kind==="airport"?"wk-airport":null):(kind==="visit"?"loma-visit":kind==="airport"?"loma-transfer":null);
    if(price!=null&&!usable(item))row.append(" Tarkista ajantasainen hinta lähteestä.");
    else if(field&&price>0){
      const button=document.createElement("button");
      button.type="button";
      button.textContent=kind==="visit"?"Laske pääsyliput koko seurueelle":"Laske meno–paluu koko seurueelle";
      button.setAttribute("aria-label",button.textContent+" · "+item[0]);
      button.onclick=()=>{
        if(!usable(item))return showPrices(box,id,week);
        const value=k=>Number(document.getElementById(k).value);
        const count=week?value("wk-people"):value("loma-adults")+value("loma-children");
        const input=document.getElementById(field);
        const sum=price*count*(kind==="airport"?2:1);
        const amount=(sum/100).toFixed(2).replace(".",",");
        if(!confirm(item[0]+" · "+count+" hlö · "+amount+" €. Kaikille lasketaan normaalihinta. Korvataanko kentän ”"+input.labels[0].textContent.trim()+"” koko summa?"))return;
        input.value=amount;
        input.dispatchEvent(new Event("input",{bubbles:true}));
        input.focus();
      };
      row.append(button);
    }
    details.append(row);
  }
  details.insertAdjacentHTML("beforeend","<p>Voit muuttaa summia käsin. Huomioi lasten alennukset. Tarkista majoituksesta koko jakson hinta ja pysäköinnin vuorokausimaksu erikseen.</p>");
  box.append(details);
}
