import {seasonalPhoto} from "./season-photos.mjs";
import {credits} from "./choice-credits.mjs";

// A destination view, never a photo of the room being offered.
export function showPlace(container,trip,month){
  const current=container.querySelector(".choice-photo");
  if(!trip){current?.remove();return}
  const photo=month && seasonalPhoto(trip.id,month);
  if(current?.dataset.place===trip.id && current.dataset.scene===(photo?.key || ""))return;
  const [alt,credit]=photo?[photo.alt,{...photo,display:photo.author,modification:"Rajattu ja pienennetty samalla lisenssillä."}]:credits[trip.id];
  const figure=document.createElement("figure");
  figure.className="choice-photo";
  figure.dataset.place=trip.id;
  figure.dataset.scene=photo?.key || "";
  const image=document.createElement("img");
  image.loading="lazy";
  image.decoding="async";
  image.src=photo?photo.image.replace(".jpg","-700.jpg"):trip.photo;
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
