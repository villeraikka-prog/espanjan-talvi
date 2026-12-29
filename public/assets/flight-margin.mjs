const minute=s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):null;
const stamp=n=>{
  const time=(n+1440)%1440;
  return (n<0?"edellisenä päivänä ":"")+"klo "+String(Math.floor(time/60)).padStart(2,"0")+"."+String(time%60).padStart(2,"0");
};

// Local airport time throughout. Compare the timetable with the traveller's own deadline.
export function flightMargin(flight,lead,arrival,previous){
  const at=minute(flight),end=minute(arrival);
  if(at===null||!/^\d{1,3}$/.test(lead)||+lead<1||+lead>720)return null;
  const target=at-Number(lead);
  return {deadline:stamp(target),gap:end===null?null:target-end+(previous?1440:0),checkDay:end!==null&&!previous&&end>at};
}

export function mountMargin(root){
  if(!root)return;
  const input=k=>root.querySelector("#flight-"+k);
  function refresh(){
    const lead=input("lead").value;
    const invalid=lead!==""&&(!/^\d{1,3}$/.test(lead)||+lead<1||+lead>720);
    input("lead").setAttribute("aria-invalid",String(invalid));
    const r=flightMargin(input("time").value,lead,input("arrival").value,input("previous").checked);
    const result=input("result");
    const warn=r?.gap!=null&&r.gap<=0;
    input("options").hidden=!warn;
    result.classList.toggle("tight",warn);
    if(!r){
      result.textContent=invalid?"Anna 1–720 minuuttia kokonaislukuna.":"Anna lennon lähtöaika ja lentoyhtiön ohjeen mukainen aika minuutteina.";
      return;
    }
    const prefix="Ole terminaalissa viimeistään "+r.deadline+". ";
    result.textContent=prefix+(r.gap===null?"Lisää vuoron saapumisaika kentälle.":
      r.checkDay?"Vuoro saapuu lennon lähdön jälkeen. Tarkista päivä.":
      r.gap<0?"Vuoro saapuu "+(-r.gap)+" min tavoiteajan jälkeen. Etsi aikaisempi yhteys.":
      r.gap===0?"Vuoro saapuu juuri tavoiteaikaan. Kävelyyn tai viiveisiin ei jää aikaa.":
      "Aikaa jää "+(r.gap>=60?Math.floor(r.gap/60)+" h ":"")+r.gap%60+" min. Vähennä siitä vielä kävely lähtöaulaan.");
  }
  root.addEventListener("input",refresh);
  refresh();
  root.hidden=false;
}
