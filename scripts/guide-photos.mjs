import { readFileSync } from "node:fs";

const photos = JSON.parse(readFileSync(new URL("./guide-photos.json", import.meta.url), "utf8"));

export function guidePhoto(route, fallback) {
  const item = photos[route];
  if (!item) {
    if (fallback) return fallback;
    throw new Error("Missing guide photo for " + route);
  }
  const base = "/assets/" + item.file;
  return {
    src: base + ".jpg",
    srcset: base + "-700.jpg 700w, " + base + ".jpg 1400w",
    width: 1400, height: 933,
    alt: item.alt, caption: item.caption,
    credit: {
      display: item.author + " · " + item.title,
      sourceUrl: item.sourceUrl, license: item.license, licenseUrl: item.licenseUrl,
      modification: item.license === "CC0"
        ? "Kuva on rajattu ja pienennetty."
        : "Kuva on rajattu ja pienennetty. Muokattua kuvaa koskee sama lisenssi."
    }
  };
}
