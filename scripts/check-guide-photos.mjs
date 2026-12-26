import assert from "node:assert/strict";
import { readFileSync, writeFileSync, statSync } from "node:fs";
import { guidePhoto } from "./guide-photos.mjs";
import { renderImage } from "./generate-destination-pages.mjs";

const read = file => readFileSync(new URL(file, import.meta.url), "utf8").replaceAll("\r","");
const photos = JSON.parse(read("./guide-photos.json"));
const registry = read("../IMAGE-SOURCES.md");
const manual = new Set(["/budjetti/","/palvelut-ja-linkit/","/vuokraus/"]);
const unique = new Set();
const sources = new Set();
for (const [route, record] of Object.entries(photos)) {
  const img = guidePhoto(route);
  const filename = "../public" + route + "index.html";
  const figure = renderImage(img, {eager:true});
  let html = read(filename);
  if (manual.has(route) && process.argv.includes("--write")) {
    html = html.replace(/<figure class="destination-profile-photo[^"]*">[\s\S]*?<\/figure>/, () => figure)
      .replace(/(<meta property="og:image" content="https:\/\/espanjaopas.fi)[^"]+/, "$1"+img.src)
      .replace(/(<meta property="og:image:alt" content=")[^"]+/, "$1"+img.alt);
    writeFileSync(new URL(filename,import.meta.url),html);
  }
  assert.ok(html.includes(figure),route+" needs the current photo and attribution");
  assert.ok(html.includes('property="og:image" content="https://espanjaopas.fi'+img.src+'"'),route);
  assert.ok(html.includes('property="og:image:alt" content="'+img.alt+'"'),route);
  assert.ok(!unique.has(img.src) && !sources.has(record.sourceUrl),route);
  unique.add(img.src);
  sources.add(record.sourceUrl);
  assert.ok(record.alt && record.caption && record.author && record.title && record.license);
  assert.match(record.sourceUrl,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  assert.match(record.licenseUrl,/^https:\/\/creativecommons\.org\/(licenses\/by(-sa)?|publicdomain\/zero)\//);
  assert.ok(registry.includes("public"+img.src) && registry.includes(record.licenseUrl));
  for (const suffix of ["","-700"]) {
    for (const ext of ["jpg","avif","webp"]) {
      const file = new URL("../public/assets/"+record.file+suffix+"."+ext,import.meta.url);
      const bytes = statSync(file).size;
      assert.ok(bytes > 1000 && bytes < 900000,file.href);
    }
  }
}
console.log(unique.size+" unique guide photos, responsive sources, credits and social previews OK");
