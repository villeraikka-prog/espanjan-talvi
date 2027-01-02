import { addPlanIndex } from "./guide-start.mjs";
import {DESTINATION_ASSESSMENT_METHOD, DESTINATION_CATEGORY_LABELS} from "../public/assets/destinations.mjs";
import { insertOffers } from "./guide-bookings.mjs";
import { readFileSync,writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const root = new URL("../public/",import.meta.url);
const sitemap = readFileSync(new URL("sitemap.xml",root),"utf8");
const updated = new Map([...sitemap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(m=>[m[1],m[2]]));
const base = "https://espanjaopas.fi/";
const tag = / *<!-- editorial:start -->[\s\S]*?<!-- editorial:end -->\r?\n/g;

// Keep the section address usable without scripting. A preset is applied on
// interaction only, and never replaces an explicit multi-field tool state.
export function editorialLinks(html) {
  return html.replace(/<a\b[^>]*\shref="(\/kohteet\/[a-z-]+\/|\/budjetti\/)\?(kuukausi=(?:[1-9]|1[0-2])|kohde=[a-z-]+)(#[a-z0-9-]+)?"/g,
    (tag,path,preset,hash="")=>{
      if (path==="/budjetti/" ? hash!=="#lomabudjetti" || !preset.startsWith("kohde=") : !preset.startsWith("kuukausi=")) return tag;
      return tag.replace(path+"?"+preset+hash+'"',path+hash+'" data-trip-preset="'+preset+'"');
    });
}

export function editorial(html) {
  const clean = html.replace(tag,"");
  const url = clean.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const date = updated.get(url);
  if (!date) throw new Error("Missing editorial date for " + url);
  const path = new URL(url).pathname;
  const title = clean.match(/<title>(.*?)<\/title>/)[1].replace(/ \| Espanjaopas$/, "").replaceAll("&amp;","&");
  const schema = {
    "@context":"https://schema.org",
    "@type":path==="/toimitusperiaatteet/"?"AboutPage":path==="/artikkelit/" || path==="/kohteet/"?"CollectionPage":"WebPage",
    "@id":url+"#webpage",url,name:title,inLanguage:"fi",dateModified:date,
    isPartOf:{"@type":"WebSite","@id":base+"#website",name:"Espanjaopas",url:base}
  };
  const formatted = new Date(date+"T00:00:00Z").toLocaleDateString("fi-FI",{timeZone:"UTC"});
  const destination = path.startsWith("/kohteet/") && path!=="/kohteet/";
  const method = destination ? ["#arviot","Miten kohteita arvioidaan?"] :
    /budjetti|elinkustannukset|vuokraus|talvehtiminen/.test(path) ? ["#hinnat","Mihin hinnat perustuvat?"] :
    /milloin-espanjaan|meriveden|espanja-\w+ssa|minne-espanjaan/.test(path) ? ["#saatiedot","Miten säätietoja luetaan?"] :
    ["#lahteet","Lähteet ja toimitusperiaatteet"];
  const mail = "mailto:nettisaitit@gmail.com?subject="+encodeURIComponent("Korjausehdotus · "+title)+"&amp;body="+encodeURIComponent("Sivu "+url+"\n\nKorjattava kohta ja mahdollinen lähde\n");
  const strip = `<aside class="editor-note" aria-label="Sivun tiedot">
      <span>Espanjaopas · Sisältö päivitetty <time datetime="${date}">${formatted}</time></span>
      <a href="/toimitusperiaatteet/${method[0]}">${method[1]}</a>
      <a href="${mail}">Ilmoita virheestä</a>
    </aside>`;
  const block = value => `<!-- editorial:start -->${value}<!-- editorial:end -->\n`;
  const head = block(`<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<","\\u003c")}</script>`);
  const note = ["/toimitusperiaatteet/","/tietosuoja/"].includes(path) ? "" : block(strip);
  const methods = path==="/toimitusperiaatteet/" ? clean.replace('<section id="arviot"><h2>Miten kohteita arvioidaan?</h2>', heading=>heading+block(
    `<details id="arviointiperusteet" class="rating-guide"><summary>Mistä kohteen tähdet kertovat?</summary><dl>${Object.entries(DESTINATION_ASSESSMENT_METHOD.categoryMethods).map(([key,text])=>`<dt>${DESTINATION_CATEGORY_LABELS[key]}</dt><dd>${text}</dd>`).join("")}</dl></details>`
  )) : clean;
  return editorialLinks(insertOffers(addPlanIndex(methods,path,block),path,block)).replace(/ *<\/head>/,head+"</head>").replace(/ *<footer class="site-footer">/,note+'<footer class="site-footer">');
}

// Hand-written pages use the same metadata as both sets of generated pages.
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  for (const slug of ["","budjetti/","elinkustannukset/","palvelut-ja-linkit/","vuokraus/","tietosuoja/","toimitusperiaatteet/"]) {
    const file = new URL(slug+"index.html",root);
    const previous = readFileSync(file,"utf8").replaceAll("\r\n","\n");
    const result = editorial(previous);
    if (process.argv.includes("--check")) {
      if (result !== previous) throw new Error("Stale metadata on /"+slug);
    } else writeFileSync(file,result);
  }
}
