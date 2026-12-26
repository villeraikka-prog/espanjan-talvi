// Check destination pages, never follow affiliate tracking links.
import { execFileSync } from "node:child_process";
const rows=JSON.parse(execFileSync(process.execPath,["scripts/check-partners.mjs","--json"],{encoding:"utf8"}));
const hosts=new Set(["www.campcation.com","www.expedia.fi","www.interhome.fi","www.tiqets.com","kiwitaxi.com","radicalstorage.com","www.kiwi.com","www.autoeurope.eu","wegotrip.com","bikesbooking.com","www.economybookings.com"]);
const restricted=new Set();
const results=new Map();
const checked=new Date().toISOString();

let errors=0;
for(const dest of new Set(rows.map(r=>r.dest).filter(Boolean))){
  const url = new URL(dest);
  if (!hosts.has(url.hostname) || url.protocol!=="https:") throw Error("Unexpected destination");
  if (restricted.has(url.hostname)) {
    results.set(dest, "skipped-rate-limit");
    continue;
  }
  const pages=rows.filter(r=>r.dest===dest).map(r=>r.page).join(", ");
  try {
    const res=await fetch(url,{redirect:"manual",signal:AbortSignal.timeout(15000),headers:{"User-Agent":"Espanjaopas link check (+https://espanjaopas.fi/toimitusperiaatteet/)"}});
    results.set(dest, res.status);
    await res.body?.cancel();
    if (res.status===429) restricted.add(url.hostname);
    if (res.status!==200) {
      // Some providers respond 403/404 to automated checks only.
      console.warn("::warning::Verify in browser", res.status, dest, pages);
      if (res.status===410 || (res.status===404 && url.hostname!=="kiwitaxi.com")) errors++;
    }
  } catch { results.set(dest, "network-error"); console.warn("::warning::Network check inconclusive",dest,pages); }
  await new Promise(resolve=>setTimeout(resolve,1300));
}
for(const host of restricted) console.warn("::warning::Rate limited; remaining URLs skipped",host);
for(const row of rows.filter(r=>!r.dest)) console.log("Review in partner dashboard",row.partner,row.page);
if (process.argv.includes("--report")) {
  const { writeFileSync } = await import("node:fs");
  const report = rows.map(row => {
    const status = row.dest ? results.get(row.dest) : "dashboard-only";
    const review = status===200 ? "responded" :
      status===410 || (status===404 && new URL(row.dest).hostname!=="kiwitaxi.com") ?
      "possible-removal" : "manual-review";
    return {checked, ...row, status, review};
  });
  writeFileSync("partner-check.json", JSON.stringify(report,null,2)+"\n");
}
process.exitCode=errors ? 1 : 0;
