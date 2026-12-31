// Count independent guide stages. No inferred sessions or attribution across visitors.
export function pairMetrics(from,to,detail,external) {
  const pages=[
    ["fuengirola-vai-torrevieja","Fuengirola ja Torrevieja"],
    ["almeria-vai-almerimar","Almería ja Almerimar"]
  ];
  const sum=(rows,key)=>rows.reduce((n,r)=>n+Number(r[key]),0);
  const rows=pages.map(([slug,name])=>{
    const page="/artikkelit/"+slug+"/";
    const own=detail.filter(r=>r.page===page && r.day>=from && r.day<=to && r.day>="2026-12-31");
    const stage=id=>sum(own.filter(r=>r.partner==="internal" && r.placement==="stage-"+id),"hits");
    const open=own.filter(r=>r.partner!=="internal");
    const lodging=external.filter(r=>r.page===page && r.day>=from && r.day<=to && r.day>="2026-12-31" && ["Expedia","Interhome"].includes(r.partner));
    const cells=[...["visit","preferences","calculator","plan","save","pair-budget","offer","stay"].map(stage),
      sum(open,"hits"),sum(open.filter(r=>["Expedia","Interhome"].includes(r.partner)),"hits"),
      lodging.length?sum(lodging,"openings"):"—",lodging.length?(lodging.reduce((n,r)=>n+Math.round(r.paidEUR*100),0)/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"}):"—"];
    return '<tr><th scope="row">'+name+'</th>'+cells.map(n=>'<td>'+n+'</td>').join("")+'</tr>';
  });
  return '<h2>Kohdevertailusta varaukseen</h2><p>Ensimmäinen kokonainen mittauspäivä on 31.12.2026 UTC. Vaiheet lasketaan kerran sivulatausta kohti, avaukset joka kerta. Sarakkeet eivät seuraa yksittäistä kävijää. Suosikkipainallus ei vahvista tallennusta. Verkoston luvut koskevat vain tuotuja CJ:n ja TradeTrackerin tunnistekohtaisia rivejä. Viiva tarkoittaa puuttuvaa raporttia.</p>'+
    (to<"2026-12-31"?"":'<div style="overflow:auto"><table><thead><tr>'+["Vertailu","Sivu näkyvissä","Toiveet","Laskuri","Kohde valittu","Lisäys suosikkeihin","Budjettisiirtoa painettu","Mainos nähty","Majoitus nähty","Avaukset","Majoitusavaukset","Verkoston majoitusklikit","Maksettu majoituksesta"].map(x=>'<th scope="col">'+x+'</th>').join("")+'</tr></thead><tbody>'+rows.join("")+'</tbody></table></div>');
}
