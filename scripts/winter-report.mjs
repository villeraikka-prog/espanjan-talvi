// Group by date and slot only. Never infer a unique visitor from a redirect.
export function winterReport(from,to,detail,views,tp){
  const within=d=>d>=from&&d<=to;
  const sum=rows=>rows.reduce((n,r)=>n+Number(r.hits),0);
  const own=detail.filter(r=>within(r.day));
  const signals=new Set(own.filter(r=>r.partner!=="internal"&&r.hits>0).map(r=>r.day+"|"+r.placement));
  const grouped=new Map();
  for(const row of tp){
    if(!within(row.date)||row.type!=="redirect"||Number(row.is_bot)!==0||!row.sub_id||
       !Number.isInteger(row.created_at_hour)||row.created_at_hour<0||row.created_at_hour>23)continue;
    const key=row.date+" "+String(row.created_at_hour).padStart(2,"0");
    if(!grouped.has(key))grouped.set(key,[]);
    grouped.get(key).push(row);
  }
  const alerts=[];
  for(const [hour,items] of grouped){
    const different=new Set(items.map(r=>r.sub_id)).size;
    const matches=items.filter(r=>signals.has(r.date+"|"+r.sub_id)).length;
    if(items.length>=10&&different>=5&&matches*10<items.length)
      alerts.push(hour+" · "+items.length+" ohjausta, "+different+" tunnistetta, "+matches+" samalla päivällä ja tunnisteella kuin oma avaus");
  }
  const rows=["tammi","helmi","maalis"].map(name=>{
    const page="/artikkelit/espanja-"+name+"kuussa/";
    const slot=r=>r.page===page&&/^eo_wm[123]_/.test(r.placement);
    const stages=["winter","wishes","destination","quote","winterbudget","winterad"].map(key=>
      sum(own.filter(r=>r.page===page&&r.partner==="internal"&&r.placement==="stage-"+key)));
    return [name+"kuu",...stages,views?sum(views.filter(r=>within(r.day)&&slot(r))):"–",sum(own.filter(slot))];
  });
  return {rows,alerts:alerts.sort()};
}
