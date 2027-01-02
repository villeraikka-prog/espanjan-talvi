// Money is in cents for the whole party. Never encode the costs in a URL.
const key="eo:pair:v1";
const pairs=["fuengirola,torrevieja","almeria,almerimar","javea-xabia,denia","fuengirola,benidorm","torrevieja,los-alcazares","malaga,alicante","alicante,torrevieja","roquetas-de-mar,almerimar"];
const keys=["flight","stay","transfer","shop","meal","visit","car","other"];
const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;

export function makePair(lei,values,nights,adults,children,cities=pairs[Number(lei)].split(",")){
  const costs=[0,1].map(i=>{
    const row={flight:0,stay:0,transfer:0,shop:0,meal:0,visit:0,car:0,other:0};
    if(lei)return {...row,...values[i]};
    return {...row,stay:values[i]+values[2+i],flight:values[4+i],
      transfer:values[6+i]+values[8+i],other:values[10+i]};
  });
  return {cities,nights,adults,children,costs};
}
export function fits(q){
  return !!q&&Array.isArray(q.cities)&&q.cities.length===2&&pairs.includes(q.cities.join(","))&&
    int(q.nights,1,89)&&int(q.adults,1,12)&&int(q.children,0,12)&&
    Array.isArray(q.costs)&&q.costs.length===2&&q.costs.every(c=>c&&keys.every(k=>int(c[k],0,9999999)));
}
export function sendPair(q){
  if(!fits(q))return false;
  try{sessionStorage.setItem(key,JSON.stringify({...q,time:Date.now()}));return true;}catch{return false;}
}
export function receivePair(first,second){
  try{
    const q=JSON.parse(sessionStorage.getItem(key));
    if(!fits(q)||q.cities[0]!==first||q.cities[1]!==second||!int(q.time,Date.now()-600000,Date.now()))return null;
    sessionStorage.removeItem(key);
    return q;
  }catch{return null;}
}
export const asEuros=n=>(n/100).toFixed(2).replace(".",",");
