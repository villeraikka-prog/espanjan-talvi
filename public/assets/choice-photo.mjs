import {credits} from "./choice-credits.mjs";

// A destination view, never a photo of the room being offered.
export function showPlace(container,trip){
  const current=container.querySelector(".choice-photo");
  if(!trip){current?.remove();return}
  if(current?.dataset.place===trip.id)return;
  const [alt,credit]=credits[trip.id];
  const figure=document.createElement("figure");
  figure.className="choice-photo";
  figure.dataset.place=trip.id;
  const image=document.createElement("img");
  image.loading="lazy";
  image.decoding="async";
  image.src=trip.photo;
  image.alt=alt;
  const caption=document.createElement("figcaption");
  const source=document.createElement("details");
  const toggle=document.createElement("summary");
  toggle.textContent="Kuvatiedot";
  toggle.setAttribute("aria-label",trip.name+" · kuvan lähde ja lisenssi");
  const p=document.createElement("p");
  const link=(text,url)=>{
    const a=document.createElement("a");
    a.href=url;
    a.textContent=text;
    a.rel="noopener noreferrer";
    a.target="_blank";
    return a;
  };
  p.append(credit.display+" · ",link("Lähde",credit.sourceUrl)," · ",credit.licenseUrl?link(credit.license,credit.licenseUrl):credit.license,". "+(credit.modification??""));
  source.append(toggle,p);
  caption.append(source);
  figure.append(image,caption);
  if(current)current.replaceWith(figure);
  else container.prepend(figure);
}
