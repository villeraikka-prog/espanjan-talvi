export function overlap(start,end){
  if(!start||!end) return "Valitse molemmat päivät.";
  if(end<start) return "Lähtöpäivä ei voi olla ennen saapumista.";
  if(start<"2027-01-01"||end>"2027-12-31") return "Valitse päivät vuodelta 2027.";
  const covers=d=>start<=d&&end>=d;
  const from=Math.max(Date.parse(start),Date.UTC(2027,2,21));
  const until=Math.min(Date.parse(end),Date.UTC(2027,2,28));
  const days=(until-from)/86400000+1;
  const lines=[days>0?"Semana Santaan osuu "+days+(days===1?" matkapäivä.":" matkapäivää."):"Matkasi jää Semana Santan (21.–28.3.) ulkopuolelle."];
  if(start<"2027-03-21"&&end>="2027-03-19") lines.push("Cartagenassa ja Murciassa kulkueita voi nähdä jo 19.3. alkaen.");
  if(covers("2027-03-24")) lines.push("Ke 24.3. Alicanten Santa Cruzin kujilla voi olla tungosta.");
  if(covers("2027-03-25")||covers("2027-03-26")) lines.push("Málagassa 25.–26.3. ovat pyhäpäiviä. Tarkista aukioloajat.");
  if(covers("2027-03-26")) lines.push("Pe 26.3. Murciassa Salzillon kulkue on perinteisesti aamulla.");
  if(covers("2027-03-28")) lines.push("Su 28.3. kelloja siirretään yöllä tunti eteenpäin. Tarkista herätys ja kenttäkyyti.");
  if(days>0&&lines.length===1) lines.push("Kysy majoittajalta, pääseekö ovelle kulkueen aikana.");
  return lines.join("\n");
}
if(typeof document!=="undefined"){
  const form=document.querySelector("#easter-check");
  const [start,end]=form.querySelectorAll("input");
  const update=()=>{
    const parts=overlap(start.value,end.value).split("\n");
    form.querySelector("output").replaceChildren(...parts.map((text,i)=>{
      const row=document.createElement(i?"span":"strong");
      row.textContent=text;
      return row;
    }));
  };
  form.addEventListener("input",update);
  form.addEventListener("submit",e=>e.preventDefault());
  update();
  form.hidden=false;
}
