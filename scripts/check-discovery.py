"""Read the site's public HTML and sitemaps. No JavaScript, partner requests or analytics."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from collections import defaultdict, deque
from xml.etree import ElementTree
import json, sys, re
from datetime import datetime, timezone, date
from bs4 import BeautifulSoup
import requests

base="https://espanjaopas.fi"
root=Path(__file__).resolve().parents[1]/"public"
live="--live" in sys.argv

def read(path):
    if not live:
        return (root/path.strip("/")/("index.html" if path.endswith("/") else "")).read_bytes()
    response=requests.get(base+path,timeout=25,allow_redirects=False)
    assert response.status_code==200,(path,response.status_code)
    assert "noindex" not in response.headers.get("X-Robots-Tag","").lower(),path
    expected="application/xml" if path.endswith(".xml") else "text/plain" if path.endswith(".txt") else "text/html"
    assert response.headers.get("Content-Type","").split(";")[0]==expected,path
    return response.content

def page(path):
    doc=BeautifulSoup(read(path),"html.parser")
    assert [a.get("href") for a in doc.select("link[rel~=canonical]")]==[base+path],path
    assert not any("noindex" in meta.get("content","").lower() for meta in doc.select('meta[name=robots],meta[name=googlebot]')),path
    assert doc.main and len(doc.select("h1"))==1,path
    assert doc.title and doc.title.get_text(strip=True),path
    assert doc.select_one('meta[name=description][content]'),path
    # Verify the source HTML even when the interactive tools never start.
    schema=[json.loads(t.string) for t in doc.select('script[type="application/ld+json"]')]
    editorial=[v for v in schema if isinstance(v,dict) and v.get("@id")==base+path+"#webpage"]
    assert len(editorial)==1 and editorial[0]["url"]==base+path and editorial[0]["dateModified"]==paths[path],path
    assert date.fromisoformat(paths[path])<=datetime.now(timezone.utc).date(),path
    for a in doc.select("a[data-trip-preset]"):
        target=urlsplit(a["href"])
        assert not target.query and not target.netloc and target.path in paths,(path,a)
        preset=a["data-trip-preset"]
        if preset.startswith("kohde="):
            assert target.path=="/budjetti/" and "/kohteet/"+preset[6:]+"/" in paths,(path,a)
        else:
            assert target.path.startswith("/kohteet/") and re.fullmatch("kuukausi=([1-9]|1[0-2])",preset),(path,a)
    links=set()
    inline=set()
    for a in doc.main.select("a[href]"):
        if a.find_parent(["template","noscript"]) or not (a.get_text(strip=True) or a.get("aria-label") or a.select_one("img[alt]")):continue
        url=urlsplit(urljoin(base+path,a["href"]))
        if url.scheme=="https" and url.netloc=="espanjaopas.fi" and url.path in paths and url.path!=path and not url.query and "nofollow" not in a.get("rel",[]):
            links.add(url.path)
            if (a.find_parent(["p","li","td","th"]) and not a.find_parent(["nav","details","aside"])
                    and not a.find_parent(attrs={"hidden":True}) and not a.has_attr("hidden")):
                inline.add(url.path)
    return path,(links,inline)

if "--legacy" in sys.argv:
    assert live, "Use --legacy with --live"
    for path in ["/", "/elinkustannukset/", "/kohteet/alicante/", "/artikkelit/espanja-huhtikuussa/", "/sitemap.xml"]:
        response=requests.get("https://espanjan-talvi.netlify.app"+path,timeout=25,allow_redirects=False)
        assert response.status_code in (301,308) and response.headers.get("Location")==base+path,(path,response.status_code,response.headers.get("Location"))

if live:
    for old,new in [
        ("/artikkelit/milloin-espanjaan/?kohde=aguilas","/artikkelit/milloin-espanjaan/#saakalenteri?kohde=aguilas"),
        ("/meriveden-lampotila-espanjassa/?kuukausi=1","/meriveden-lampotila-espanjassa/#haku-1")
    ]:
        response=requests.get(base+old,timeout=25,allow_redirects=False)
        assert response.status_code==301 and response.headers.get("Location")==base+new,old
    for variant in ["/?matka=loma&yot=7","/?matka=pitka&kk=3&ala=60","/kohteet/alicante/?kuukausi=5",
                    "/budjetti/?kohde=murcia","/minne-espanjaan/?kuukausi=3","/espanja-ilman-autoa/?reitti=calp"]:
        doc=BeautifulSoup(read(variant),"html.parser")
        assert [a.get("href") for a in doc.select("link[rel~=canonical]")]==[base+urlsplit(variant).path],variant
xml=read("/sitemap.xml")
assert xml==read("/sitemap-google.xml")
assert "Sitemap: "+base+"/sitemap.xml" in read("/robots.txt").decode()
entries=ElementTree.fromstring(xml).findall("{*}url")
paths={entry.findtext("{*}loc").removeprefix(base):entry.findtext("{*}lastmod") for entry in entries}
assert len(paths)==len(entries) and all(p.startswith("/") and p.endswith("/") for p in paths)
def check_alias(path):
    alias=path[:-1]+".html"
    response=requests.get(base+alias,allow_redirects=False,timeout=25)
    assert response.status_code in (301,308) and urljoin(base+alias,response.headers.get("Location",""))==base+path,(alias,response.status_code,response.headers.get("Location"))

if live and "--aliases" in sys.argv:
    with ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(check_alias,[path for path in paths if path!="/"]))
with ThreadPoolExecutor(max_workers=5) as pool:
    crawled=dict(pool.map(page,paths))
graph={p:links for p,(links,_) in crawled.items()}
inline=defaultdict(set)
for source,(_,targets) in crawled.items():
    for target in targets:inline[target].add(source)
parents=defaultdict(set)
for p,children in graph.items():
    for child in children:parents[child].add(p)
# Links must be in visible editorial copy, not just shared navigation or hidden widgets.
for source,targets in {
    "/espanjan-halvimmat-lomakohteet/":["espanja-huhtikuussa","espanja-kesakuussa","hiihtoloma-espanjassa",
        "alicanten-lentokentalta-keskustaan","alicanten-lentokentalta-benidormiin",
        "malagan-lentokentalta-keskustaan","malagan-lentokentalta-marbellaan","autonvuokraus-espanjassa"],
    "/artikkelit/autonvuokraus-espanjassa/":["alicanten-lentokentalta-keskustaan","malagan-lentokentalta-keskustaan"],
    "/artikkelit/hiihtoloma-espanjassa/":["fuengirola-vai-benidorm"],
}.items():
    for slug in targets:
        assert source in inline["/artikkelit/"+slug+"/"],(source,slug)
assert "/artikkelit/" in inline["/lomaviikon-saa/"]
assert "/artikkelit/fuengirola-vai-benidorm/" in inline["/elinkustannukset/"]
todo=deque(["/"])
depth={"/":0}
while todo:
    node=todo.popleft()
    for target in graph[node]:
        if target not in depth:
            depth[target]=depth[node]+1
            todo.append(target)
ski="/artikkelit/hiihtoloma-espanjassa/"
for path in ["/","/artikkelit/","/artikkelit/espanja-helmikuussa/","/kohteet/fuengirola/","/artikkelit/malagan-lentokentalta-fuengirolaan/"]:
    assert path in parents[ski],path
# Pages previously unknown or discovered but not indexed, plus the coastal comparisons.
guides=["espanja-lokakuussa","espanja-marraskuussa","hiihtoloma-espanjassa","paasiainen-espanjassa","hotelli-vai-loma-asunto-espanjassa",
        "espanja-huhtikuussa","espanja-kesakuussa","malaga-vai-fuengirola","benidorm-vai-torrevieja","fuengirola-vai-benidorm","torrevieja-vai-los-alcazares",
        "alicanten-lentokentalta-keskustaan","alicanten-lentokentalta-benidormiin",
        "alicanten-lentokentalta-calpiin","malagan-lentokentalta-keskustaan","malagan-lentokentalta-marbellaan"]
for target in ["/lomaviikon-saa/"]+["/artikkelit/"+slug+"/" for slug in guides]:
    assert depth.get(target)==1,("missing homepage link",target)
    assert "/artikkelit/" in parents[target],("missing directory link",target)
    assert len(parents[target]-{"/","/artikkelit/"})>=3,("few contextual sources",target,parents[target])
# Links must be crawlable in the rendered HTML, including on mobile without scripts.
for slug, targets in {
    "espanja-syyskuussa":["torrevieja-vai-los-alcazares","benidorm-vai-torrevieja"],
    "costa-blanca-vai-aurinkorannikko":["fuengirola-vai-benidorm","autonvuokraus-espanjassa"],
    "alicante-ilman-autoa":["altea","villajoyosa"],
    "torrevieja-majoitusalueet":["torrevieja-vai-los-alcazares"],
    "costa-calida-ilman-autoa":["torrevieja-vai-los-alcazares"],
    "espanja-tammikuussa":["malaga-vai-fuengirola","malagan-lentokentalta-marbellaan"],
    "espanja-helmikuussa":["fuengirola-vai-benidorm","alicanten-lentokentalta-benidormiin"],
    "espanja-maaliskuussa":["altea","villajoyosa"],
    "espanja-toukokuussa":["benidorm-vai-torrevieja","javea-vai-denia"],
    "fuengirola-vai-torrevieja":["autonvuokraus-espanjassa","costa-calida-ilman-autoa"],
    "malagan-lentokentalta-fuengirolaan":["hotelli-vai-loma-asunto-espanjassa","fuengirola-vai-benidorm"]
}.items():
    for target in targets:
        assert "/artikkelit/"+slug+"/" in parents["/artikkelit/"+target+"/"],(slug,target)
# Keep planning routes in the article text even if navigation changes.
for slug, sources in {
    "paasiainen-espanjassa": ["/kohteet/alicante/", "/kohteet/murcia/"],
    "espanja-huhtikuussa": ["/kohteet/fuengirola/"],
    "hotelli-vai-loma-asunto-espanjassa": ["/kohteet/alicante/", "/artikkelit/fuengirola-vai-torrevieja/"],
    "autonvuokraus-espanjassa": ["/artikkelit/almeria-vai-almerimar/"],
}.items():
    target="/artikkelit/"+slug+"/"
    assert set(sources)<=parents[target],(target,set(sources)-parents[target])
# Preserve useful next steps even when a guide changes its navigation.
for destination, sources in {
    "/lomaviikon-saa/": ["fuengirola-vai-torrevieja", "malaga-vai-alicante"],
    "/artikkelit/hiihtoloma-espanjassa/": ["fuengirola-vai-torrevieja"],
    "/artikkelit/espanja-huhtikuussa/": ["almeria-vai-almerimar"],
    "/artikkelit/espanja-kesakuussa/": ["costa-blanca-vai-costa-calida"],
    "/artikkelit/torrevieja-vai-los-alcazares/": ["los-alcazares-vai-san-pedro-del-pinatar"],
}.items():
    for slug in sources:
        assert f"/artikkelit/{slug}/" in parents[destination], (slug, destination)
assert {"/", "/kohteet/vera/"} <= parents["/artikkelit/autonvuokraus-espanjassa/"]
# A related-links footer alone must not satisfy these editorial routes.
for target, places in {
    "/artikkelit/fuengirola-vai-benidorm/":["fuengirola","benidorm"],
    "/lomaviikon-saa/":["alicante","malaga","valencia"],
    "/artikkelit/hiihtoloma-espanjassa/":["alicante","malaga","fuengirola"],
    "/artikkelit/espanja-kesakuussa/":["alicante","benidorm","torrevieja","guardamar-del-segura"],
    "/artikkelit/espanja-huhtikuussa/":["denia","fuengirola"],
    "/artikkelit/autonvuokraus-espanjassa/":["denia","javea-xabia"],
    "/artikkelit/costa-calida-ilman-autoa/":["la-manga-del-mar-menor"],
}.items():
    for place in places:
        assert "/kohteet/"+place+"/" in inline[target],(target,place)
for month in ["maalis","huhti","touko","kesa"]:
    target="/artikkelit/espanja-"+month+"kuussa/"
    assert {"/","/artikkelit/","/lomaviikon-saa/"}<=parents[target],target
assert "/minne-espanjaan/" in inline["/lomaviikon-saa/"]
for target in ["/artikkelit/altea/","/artikkelit/villajoyosa/"]:
    assert "/" in inline[target] and "/kohteet/" in parents[target],target
assert max(depth.values())<=2,depth
assert set(paths)==set(depth),sorted(set(paths)-set(depth))
print(json.dumps({p:{"links":len(parents[p]),"depth":depth[p],"lastmod":date,"sources":sorted(parents[p]),"inline":sorted(inline[p])} for p,date in paths.items()},indent=2))
