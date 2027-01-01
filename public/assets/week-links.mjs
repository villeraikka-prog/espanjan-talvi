import {guides,guideUrl,lastStart} from "./month-weeks.mjs";

// Keep the calendar month, without implying that all coastal towns have daily records.
export function weekLinks(month,name,includeGuide=false){
  const box=document.createElement("div");
  box.className="week-links";
  const label=document.createElement("strong");
  label.textContent=name+" · lomaviikon sää";
  const note=document.createElement("span");
  note.textContent="Alicante, Málaga, Murcia ja Valencia";
  const heading=document.createElement("div");
  heading.append(label,note);
  box.append(heading);
  const add=(text,href)=>{
    const a=document.createElement("a");
    a.href=href;
    a.textContent=text;
    box.append(a);
  };
  const last=lastStart(month);
  add(`1.–7.${month}.`,`/lomaviikon-saa/#kuu-${month}-alku`);
  add(`${last}.–${last+6}.${month}.`,`/lomaviikon-saa/#kuu-${month}-loppu`);
  if(includeGuide && guides[month])add(name+" · opas",guideUrl(month));
  return box;
}
