// The same calendar start in every year. Dates and observed day offsets are UTC.
const day=86400000;
export const towns={alicante:"Alicante",malaga:"Málaga",murcia:"Murcia",valencia:"Valencia"};
export const stamp=(month,date)=>Date.UTC(2027,month-1,date);
const fmt=t=>new Date(t).getUTCDate()+"."+(new Date(t).getUTCMonth()+1)+".";
export const period=(time,length)=>fmt(time)+"–"+fmt(time+day*(length-1));
export function score(data,time,{length,need,low,high,rain},years=null){
  const d=new Date(time);
  let count=0,hits=0,days=0;
  for(let y=2002;y<=2026;y++){
    const start=(Date.UTC(y,d.getUTCMonth(),d.getUTCDate())-Date.UTC(2002,0,1))/day;
    let good=0;
    for(let i=start;i<start+length;i++){
      const temperature=data.temp[i];
      if(temperature==null || (rain && data.rain[i]==="?")){good=-1;break}
      if(temperature>=low*10 && temperature<=high*10 && (!rain||data.rain[i]==="0"))good++;
    }
    if(good<0)continue;
    if(years)years.set(y,good);
    count++; days+=good;
    if(good>=need)hits++;
  }
  return {count,hits,average:count?days/count:0,ratio:count>=15?hits/count:null};
}
export function findDates(data,start,range,settings){
  const results=[];
  for(let delta=-range;delta<=range;delta++){
    const time=start+delta*day;
    const result=score(data,time,settings);
    if(result.ratio!==null)results.push({...result,time,delta});
  }
  results.sort((a,b)=>b.ratio-a.ratio||b.average-a.average||Math.abs(a.delta)-Math.abs(b.delta)||a.delta-b.delta);
  const picks=[];
  for(const item of results){
    if(picks.every(p=>Math.abs(p.delta-item.delta)>=settings.length))picks.push(item);
    if(picks.length===3)break;
  }
  return picks;
}

export function paired(trips,prefs){
  const years=trips.map(({data,time})=>{
    const found=new Map();
    score(data,time,prefs,found);
    return found;
  });
  const shared=[...years[0].keys()].filter(y=>years[1].has(y));
  if(shared.length<15)return null;
  return years.map(map=>({
    count:shared.length,
    hits:shared.filter(y=>map.get(y)>=prefs.need).length,
    days:shared.reduce((sum,y)=>sum+map.get(y),0)
  }));
}
