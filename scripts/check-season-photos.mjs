import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { trips } from "../public/assets/trip-data.mjs";
import { seasonalPhoto, scene } from "../public/assets/season-photos.mjs";

const registry = Object.values(JSON.parse(readFileSync(new URL("./guide-photos.json",import.meta.url))));
const photos = new Map();
for (const {id} of trips) {
  for (let month=1; month<=12; month++) {
    const photo = seasonalPhoto(id,month);
    if (photo) photos.set(photo.key,photo);
  }
}
for (const key of ["fuengirola-kavely","denia-kevat","xabia-meri"]) assert.ok(scene(key));
for (const [key,photo] of photos) {
  const original = registry.find(d=>d.file === "opas-"+key);
  assert.ok(original,key);
  for (const field of ["sourceUrl","license","licenseUrl","alt","author"]) {
    assert.ok(photo[field],field);
    assert.equal(photo[field],original[field],key+" "+field);
  }
  for (const format of ["jpg","avif","webp"]) {
    for (const size of ["","-700"]) {
      const file = new URL(`../public/assets/opas-${key}${size}.${format}`,import.meta.url);
      assert.ok(existsSync(file),file.href);
    }
  }
}
assert.equal(photos.size,12);
console.log(photos.size,"seasonal photos checked against the attribution registry");
