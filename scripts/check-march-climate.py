"""Refresh March observations using NOAA NCEI GHCN-Daily station files."""
from pathlib import Path
from statistics import mean
import json
from urllib.request import urlopen

stations = {'Alicante':'SPE00101043','Málaga (lentoasema)':'SP000006155','Murcia':'SPE00120323','Valencia':'SP000008416'}
rows=[]
for name,station in stations.items():
    source='https://www.ncei.noaa.gov/pub/data/ghcn/daily/all/'+station+'.dly'
    with urlopen(source,timeout=90) as response:
        lines=response.read().decode('ascii').splitlines()
    weeks=[[],[]]
    years=set()
    for line in lines:
        if line[15:21]!='03TMAX' or not 2002<=int(line[11:15])<=2026:
            continue
        assert line[:11]==station and line[11:15] not in years
        years.add(line[11:15])
        for group,start in enumerate((0,24)):
            for day in range(start,start+7):
                i=21+8*day
                if line[i+6]==' ' and line[i:i+5]!='-9999':
                    weeks[group].append(int(line[i:i+5]))
    assert len(years)==25 and min(map(len,weeks))>=170
    rows.append([name,station,*[[sum(t>200 for t in values),len(values),round(mean(values)/10,1)] for values in weeks]])
print(rows)
assert rows==json.loads(Path(__file__).with_name("march-stations.json").read_text(encoding="utf-8"))
