// Build from the directory itself so new guides appear without a second index.
const form = document.querySelector(".guide-search");
const input = form.querySelector("input");
const list = form.querySelector("ul");
const count = form.querySelector("[role=status]");
const reset = form.querySelector("button");
const normalize = text => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").trim();
const index = new Map();
for (const a of document.querySelectorAll(".guide-directory .prose a[href^='/'],.site-nav a[href='/budjetti/']")) {
  if (a.origin !== location.origin || !a.textContent.trim() || a.relList.contains("sponsored")) continue;
  const month = a.closest(".guide-year");
  const airport = a.closest(".arr-stop") || a.href.includes("lentokentalta");
  const destination = a.querySelector("strong")?.textContent;
  let title = a.textContent.trim().replace(/\s+/g," ");
  if (month) title = destination+" · "+a.querySelector("span").textContent;
  if (airport && destination) {
    const source = a.pathname.includes("/malagan-") ? "Málagan" : "Alicanten";
    title = source+" lentokentältä "+destination.replace(/^(Alicanten|Málagan) /,"");
  }
  if (a.pathname==="/artikkelit/autonvuokraus-espanjassa/") title="Autonvuokraus Espanjassa";
  if (a.pathname==="/budjetti/") title="Espanjan lomabudjetti";
  if (a.pathname==="/lomaviikon-saa/") title="Lomaviikon sää ja matkan hinta Espanjassa";
  const key = (month && a.hash) || a.search ? a.href : a.pathname;
  const topics = a.pathname==="/lomaviikon-saa/" ? " säätyökalu säävertailu säätilastot viikkosää lämpötila sade alicante valencia murcia málaga kevät lomaviikko"
    : month ? " "+destination+"n sää merivesi lämpötila"+(/espanja-(maalis|huhti|touko)kuussa/.test(a.pathname)?" kevät kevätloma":"")+(/espanja-(touko|kesa)kuussa/.test(a.pathname)?" rantakausi uiminen":"") : "";
  const words = normalize(title+topics+" "+a.pathname.replaceAll("-"," ")+(airport?" lentokenttä "+a.textContent:""));
  if (!index.has(key) || (!a.hash && !a.search && !month && index.get(key).href.includes("#"))) {
    const href=a.pathname==="/lomaviikon-saa/" ? a.origin+a.pathname : a.href;
    index.set(key,{title,href,words});
  }
}
function update() {
  const query = normalize(input.value);
  list.replaceChildren();
  reset.hidden = !query;
  count.textContent = "";
  if (!query) return;
  const terms = query.split(/\s+/);
  const hits = [...index.values()].filter(item=>terms.every(t=>item.words.includes(t)));
  count.textContent = hits.length === 0 ? "Ei osumia. Kokeile paikkakuntaa tai kuukautta." :
    hits.length === 1 ? "1 osuma" : hits.length+" osumaa";
  for (const {title,href} of hits) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = href;
    a.textContent = title;
    li.append(a);
    list.append(li);
  }
}
function clearSearch() {
  input.value = "";
  update();
  input.focus();
}
reset.addEventListener("click",clearSearch);
input.addEventListener("input",update);
form.addEventListener("keydown",event=>{
  if (event.key==="Escape") clearSearch();
  if (event.key==="Enter" && event.target===input && !event.isComposing) {
    event.preventDefault();
    list.querySelector("a")?.focus();
  }
});
form.hidden = false;
update();
