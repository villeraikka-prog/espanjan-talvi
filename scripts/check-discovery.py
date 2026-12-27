"""Read the site's public HTML and sitemaps. No JavaScript, partner requests or analytics."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from collections import defaultdict, deque
from xml.etree import ElementTree
import json, sys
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
    return response.content

def page(path):
    doc=BeautifulSoup(read(path),"html.parser")
    assert [a.get("href") for a in doc.select("link[rel~=canonical]")]==[base+path],path
    assert not any("noindex" in meta.get("content","").lower() for meta in doc.select('meta[name=robots],meta[name=googlebot]')),path
    assert doc.main,path
    links=set()
    for a in doc.main.select("a[href]"):
        url=urlsplit(urljoin(base+path,a["href"]))
        if url.hostname=="espanjaopas.fi" and url.path in paths and url.path!=path and not url.query and "nofollow" not in a.get("rel",[]):
            links.add(url.path)
    return path,links

xml=read("/sitemap.xml")
assert xml==read("/sitemap-google.xml")
assert "Sitemap: "+base+"/sitemap.xml" in read("/robots.txt").decode()
entries=ElementTree.fromstring(xml).findall("{*}url")
paths={entry.findtext("{*}loc").removeprefix(base):entry.findtext("{*}lastmod") for entry in entries}
assert len(paths)==len(entries) and all(p.startswith("/") and p.endswith("/") for p in paths)
with ThreadPoolExecutor(max_workers=5) as pool:
    graph=dict(pool.map(page,paths))
parents=defaultdict(set)
for p,children in graph.items():
    for child in children:parents[child].add(p)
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
assert set(paths)==set(depth),sorted(set(paths)-set(depth))
print(json.dumps({p:{"links":len(parents[p]),"depth":depth[p],"lastmod":date} for p,date in paths.items()},indent=2))
