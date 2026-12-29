const map=document.querySelector("#majoituskartta");
if(map){
 const target=map.querySelector("#sm-target");
 const results=Array.from(map.querySelectorAll(".sm-result"));
 const marks=Array.from(map.querySelectorAll(".sm-goal"));
 const detail=map.querySelector(".sm-detail");
 const pins=Array.from(map.querySelectorAll(".sm-pin"));
 const status=map.querySelector(".sm-status");
 function choose(i){
   const result=results[target.selectedIndex];
   const rows=result.querySelectorAll(".sm-row");
   const row=rows[i];
   const label=row.querySelector("span").firstChild.textContent;
   const near=Number(result.dataset.nearest);
   const closest=rows[near].querySelector("span").firstChild.textContent;
   const distance=row.querySelector("strong").textContent;
   for(const link of map.querySelectorAll("[data-index]")){
     link.setAttribute("aria-current",String(Number(link.dataset.index)===i));
   }
   status.textContent=label+" · "+distance+" linnuntietä"+(i===near?" (lähin)":" · Lähin: "+closest);
   detail.href=pins[i].getAttribute("href");
   detail.textContent=label+" · majoitusvinkit";
 }
 function change(){
   const selected=target.selectedIndex;
   results.forEach((result,i)=>{
     result.hidden=i!==selected;
     marks[i].hidden=i!==selected;
   });
   choose(Number(results[selected].dataset.nearest));
 }
 map.querySelector(".sm-pick").hidden=false;
 target.addEventListener("change",change);
 for(const link of map.querySelectorAll("[data-index]")){
   link.addEventListener("click",event=>{
     if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
     event.preventDefault();
     choose(Number(link.dataset.index));
   });
 }
 change();
}
