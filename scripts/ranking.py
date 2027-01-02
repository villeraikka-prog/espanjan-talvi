"""Weekly private report. See docs/ranking.md for the snapshot format."""
import argparse
import csv
from collections import Counter
from datetime import date, datetime, timedelta
import json
from pathlib import Path
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
origin = "https://espanjaopas.fi"


def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def num(x):
    return str(round(x, 2)).replace(".", ",")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def table(rows):
    result = {}
    for *key, n, c, pos in rows:
        key = tuple(key)
        require(key not in result and n >= c >= 0 and n > 0 and pos >= 1, str(key))
        result[key] = (n, c, pos)
    return result


def compare(k, tables):
    row = []
    for t in tables:
        row.extend([*t[k][:2], num(t[k][2])] if k in t else [0, 0, ""])
    return row


def write(folder, name, rows):
    with (folder / name).open("x", encoding="utf-8-sig", newline="") as out:
        writer = csv.writer(out, delimiter=";")
        for row in rows:
            writer.writerow(["'"+v if isinstance(v,str) and v.lstrip().startswith(("=","+","-","@")) else v for v in row])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshot", type=Path)
    parser.add_argument("--previous", type=Path)
    parser.add_argument("--clicks", type=Path)
    parser.add_argument("--release", help="UTC time (ISO 8601) of verified deployment")
    args = parser.parse_args()
    folder = args.snapshot.resolve().parent
    require(not folder.is_relative_to(root), "Keep reports outside the repository")
    data = load(args.snapshot)
    end = date.fromisoformat(data["end"])
    check = date.fromisoformat(data["checked"])
    require(check >= end, "Check the final GSC cutoff")
    before, after = data["periods"]
    previous = load(args.previous) if args.previous else {}
    if previous:
        require(previous["end"] < data["end"], "Choose an earlier report")
    paths = {e.findtext("{*}loc").removeprefix(origin):e.findtext("{*}lastmod")
             for e in ElementTree.parse(root / "public/sitemap.xml").findall("{*}url")}
    states = {p:rest for p,*rest in data["inspection"]}
    require(len(states)==len(data["inspection"]) and states.keys()==paths.keys(), "Inspection coverage differs from sitemap")
    old = {p:state for p,_,state,*_ in previous.get("inspection", [])}
    metrics = ["# Espanjaopas · Google-haku "+str(end-timedelta(days=27))+" – "+str(end),
               "", "Kaksi 14 päivän jaksoa, vain vahvistetut tiedot. Pienempi sijaluku on parempi.",""]
    clicks = None
    if args.clicks:
        result = load(args.clicks)[0]
        require(result.get("success"), "D1 unavailable")
        clicks = {date.fromisoformat(row["day"]):row["clicks"] for row in result["results"]}
    for period, last in [(before,end-timedelta(days=14)),(after,end)]:
        start = last-timedelta(days=13)
        n,c,pos = period["total"]
        require(n>=c>=0 and n>0 and pos>=1, "Invalid property totals")
        metrics += [f"## {start} – {last}", f"{n} näyttöä, {c} klikkausta, CTR {num(100*c/n)} %, keskimääräinen sijoitus {num(pos)}."]
        for (device,), (count,hits,rank) in table(period["fi"]).items():
            metrics.append(f"- Suomi · {device} · {count} näyttöä, {hits} klikkausta, sija {num(rank)}")
        groups = Counter()
        queries = table(period["queries"])
        for _,_,rank in queries.values():
            groups["1–3" if rank<=3 else "yli 3–10" if rank<=10 else "yli 10–20" if rank<=20 else "yli 20"] += 1
        metrics.append("- Haku–laiteparit sijoittain · "+" / ".join(f"{key} ({groups[key]} kpl)" for key in ["1–3","yli 3–10","yli 10–20","yli 20"]))
        metrics.append(f"- Raportoidut haut kattavat {sum(v[0] for v in queries.values())}/{n} näyttöä.")
        if clicks is not None:
            total=sum(x for day,x in clicks.items() if start<=day<=last)
            metrics.append(f"- D1 · {total} kumppanilinkin avausta kaikista liikenteen lähteistä, {num(total*100/c) if c else '–'} avausta sataa Google-klikkausta kohti.")
        metrics.append("")
    q0,q1 = [table(period["queries"]) for period in data["periods"]]
    keys = sorted(k for k in q0.keys() & q1.keys() if min(q0[k][0],q1[k][0])>=3)
    weights = {k:min(q0[k][0],q1[k][0]) for k in keys}
    metrics += ["## Vertailukelpoiset haut", "Vähintään kolme näyttöä kummallakin jaksolla. Molemmissa painona pienemmän jakson näyttömäärä hakua ja laitetta kohti."]
    if weights:
        first,last = [sum(w*q[k][2] for k,w in weights.items())/sum(weights.values()) for q in (q0,q1)]
        metrics.append(f"{len(keys)} paria · {num(first)} → {num(last)}. Sijoitus parani {sum(q1[k][2]<q0[k][2] for k in keys)} parilla.")
    else:
        metrics.append("Yhteisiä hakuja ei vielä ole riittävästi.")
    fields = ["Näytöt 1","Klikit 1","Sija 1","Näytöt 2","Klikit 2","Sija 2"]
    queries = [["Haku","Laite",*fields,"Yhteinen paino"]]+[[*k,*compare(k,[q0,q1]),weights.get(k,"")] for k in sorted(q0.keys()|q1.keys())]
    pages = [table(period["pages"]) for period in data["periods"]]
    metrics += ["","## Indeksointi "+str(check)]
    for state,count in Counter(v[1] for v in states.values()).most_common():
        metrics.append(f"- {state} · {count}")
    rows=[["Polku",*fields,"GSC","Edellinen tila","Tilanne","Viimeisin haku UTC","Googlen canonical","Sivukartan päivä","Haettu julkaisun jälkeen"]]
    for path in sorted(set(paths)|{p for t in pages for (p,) in t}):
        verdict,state,crawl,canonical=states.get(path,["","Osoiteversio","",""])
        require(path not in paths or (verdict in {"PASS","FAIL","NEUTRAL","PARTIAL"} and state),path)
        flag="Muuttunut" if path in old and old[path]!=state else "Ennallaan" if path in old else ""
        if flag=="Muuttunut" or (canonical and canonical!=origin+path):
            metrics.append(f"- {path} · {old.get(path,'')} → {state} · {canonical}")
        recrawl=""
        if args.release and crawl:
            recrawl="Kyllä" if datetime.fromisoformat(crawl.replace("Z","+00:00"))>datetime.fromisoformat(args.release.replace("Z","+00:00")) else "Ei"
        rows.append([path,*compare((path,),pages),state,old.get(path,""),flag,crawl,canonical,paths.get(path,""),recrawl])
    metrics += ["","## Sijoilla 6–15, vähintään 30 näyttöä viime jaksolla"]
    for (p,), (n,c,pos) in sorted(pages[1].items(),key=lambda x:-x[1][0]):
        if 6<=pos<=15 and n>=30 and p in paths:
            metrics.append(f"- {p} · {n} näyttöä / {c} klikkausta / sija {num(pos)}")
    metrics+=["","Sivujen ja hakujen määriä ei lasketa yhteen sivuston kokonaisluvuiksi. D1:n UTC-päivät eroavat GSC:n Tyynenmeren ajasta. Avausten suhde Google-klikkeihin ei mittaa konversiota."]
    dest=folder/("ranking-"+str(end))
    dest.mkdir(exist_ok=False)
    write(dest,"haut.csv",queries)
    write(dest,"sivut.csv",rows)
    (dest/"raportti.md").write_text("\n".join(metrics)+"\n",encoding="utf8")
    print(dest)


if __name__=="__main__":
    main()
