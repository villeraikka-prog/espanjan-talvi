"""Join read-only GSC snapshots with check-discovery.py JSON. Keep exports outside public/.
Input: URL -> indexStatusResult, discovery JSON and optional previous semicolon CSV
(first three columns: URL, verdict, coverageState). No indexing requests or credentials.
"""
import argparse
from datetime import datetime,timezone,timedelta
import csv
import json
from pathlib import Path
from collections import Counter

def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("inspection", "discovery", "output"):
        parser.add_argument(name, type=Path)
    parser.add_argument("--previous", type=Path)
    args = parser.parse_args()
    base = "https://espanjaopas.fi"
    inspection = load(args.inspection)
    discovery = load(args.discovery)
    urls = {base + path for path in discovery}
    if not urls or urls != set(inspection):
        parser.error("Inspection and sitemap differ: " + str(urls ^ set(inspection)))
    previous = {}
    if args.previous:
        with args.previous.open(encoding="utf-8-sig", newline="") as src:
            rows = csv.reader(src, delimiter=";")
            next(rows)
            previous = {row[0]:row[2] for row in rows}
    # Compare against a conservative end-of-day cutoff, not a presumed publication time.
    # A crawl after lastmod does not prove that Google followed an individual link.
    def signals(path):
        sources = path.get("sources")
        if sources is None:
            return [""]*4
        indexed = [p for p in sources if inspection[base+p]["verdict"]=="PASS"]
        inline = sorted(set(indexed).intersection(path.get("inline",[])))
        recent = []
        for p in inline:
            crawl = inspection[base+p].get("lastCrawlTime")
            cutoff = datetime.fromisoformat(discovery[p]["lastmod"]).replace(tzinfo=timezone.utc)+timedelta(days=1)
            if crawl and datetime.fromisoformat(crawl.replace("Z","+00:00")) >= cutoff:
                recent.append(p)
        return [len(indexed),len(inline),len(recent)," | ".join(inline)]
    results = []
    for url, item in inspection.items():
        state = item.get("coverageState")
        if not state or item.get("verdict") not in {"PASS","NEUTRAL","FAIL","PARTIAL"}:
            parser.error("Incomplete inspection: " + url)
        path = discovery[url[len(base):]]
        canonical = item.get("googleCanonical", "")
        crawl = item.get("lastCrawlTime", "")
        prior = previous.get(url, "")
        change = ("Uusi seurannassa" if not prior else "Ennallaan" if prior == state else "Muuttunut")
        results.append([url,item["verdict"],state,prior,change,crawl,path["lastmod"],
                        path["links"],path["depth"],canonical,item.get("userCanonical",""),
                        item.get("pageFetchState",""),item.get("robotsTxtState",""),*signals(path)])
    with args.output.open("x", encoding="utf-8-sig", newline="") as dst:
        writer = csv.writer(dst, delimiter=";")
        writer.writerow(["Sivu","GSC","Tila","Edellinen tila","Muutos","Viimeisin Google-haku UTC",
                         "Sivukartan lastmod","Linkittäviä sisältösivuja","Etäisyys etusivulta",
                         "Googlen canonical","Sivun canonical Googlen haussa","Haku","Robots","Indeksoituja linkittäjiä",
                         "Indeksoituja tekstilinkkien lähteitä","Näistä haettu päivityspäivän jälkeen (UTC)",
                         "Tekstilinkkien lähdesivut (PASS)"])
        writer.writerows(sorted(results,key=lambda row:(row[1]=="PASS",row[7],row[0])))
    print(Counter(row[2] for row in results))
    print(Counter(row[4] for row in results))
    print("Removed since previous snapshot:",sorted(previous.keys()-urls))

if __name__ == "__main__":
    main()
