"""Exercise ranking deltas and missing inspection handling without network or credentials."""
from pathlib import Path
import csv
import json
from subprocess import run
import sys
import tempfile
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
urls = [e.findtext("{*}loc") for e in ElementTree.parse(root / "public/sitemap.xml").findall("{*}url")]
rows = [[u.removeprefix("https://espanjaopas.fi"),"PASS","Indexed","2027-01-02T00:02:00Z",u] for u in urls]
period = {"total":[100,3,10],"fi":[["MOBILE",80,2,9]],"pages":[["/",50,2,7]]}
data = {"end":"2026-12-31","checked":"2027-01-02","inspection":rows,
        "periods":[dict(period,queries=[["a","MOBILE",3,1,6],["b","DESKTOP",18,0,9]]),
                   dict(period,queries=[["a","MOBILE",9,1,4],["b","DESKTOP",6,1,7],["=x","DESKTOP",2,0,88]])]}
with tempfile.TemporaryDirectory() as tmp:
    folder=Path(tmp)
    prior=folder/"previous.json"
    prior.write_text(json.dumps({"end":"2026-12-24","inspection":[["/","NEUTRAL","Unknown","",""]]}))
    source=folder/"input.json"
    cmd=[sys.executable,str(root/"scripts/ranking.py"),str(source),"--previous",str(prior),"--release","2027-01-02T00:01:00Z"]
    source.write_text(json.dumps(dict(data,inspection=rows[:-1])))
    result=run(cmd,capture_output=True)
    assert result.returncode and b"Inspection coverage differs" in result.stderr
    source.write_text(json.dumps(data))
    run(cmd,check=True)
    report=folder/"ranking-2026-12-31"
    text=(report/"raportti.md").read_text("utf8")
    assert "2 paria · 8,0 → 6,0" in text and "Unknown → Indexed" in text
    assert "'=x" in (report/"haut.csv").read_text("utf-8-sig")
    with (report/"sivut.csv").open(encoding="utf-8-sig") as src:
        items=list(csv.reader(src,delimiter=";"))
        assert len(items)==len(urls)+1 and items[1][-1]=="Kyllä"
    assert run(cmd,capture_output=True).returncode
print("Ranking tests OK")
