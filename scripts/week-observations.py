"""NOAA GHCN-Daily. Regenerate weekly comparisons from .dly files or download fresh copies."""
from datetime import date,timedelta
from pathlib import Path
from urllib.request import urlopen
import json,sys,calendar

root=Path(__file__).resolve().parents[1]
stations={'alicante':'SPE00101043','malaga':'SP000006155','murcia':'SPE00120323','valencia':'SP000008416'}
data={}
start=date(2002,1,1)
end=date(2026,12,31)
for city,station in stations.items():
    name=station+'.dly'
    raw=(Path(sys.argv[1])/name).read_bytes() if len(sys.argv)>1 else urlopen('https://www.ncei.noaa.gov/pub/data/ghcn/daily/all/'+name,timeout=90).read()
    size=(end-start).days+1
    temp=[None]*size
    rain=['?']*size
    for line in raw.decode('ascii').splitlines():
        assert line[:11]==station
        year,month,key=int(line[11:15]),int(line[15:17]),line[17:21]
        if not 2002<=year<=2026 or key not in ('TMAX','PRCP'):continue
        for day in range(calendar.monthrange(year,month)[1]):
            i=21+8*day
            value=int(line[i:i+5])
            if value==-9999 or line[i+6]!=' ':continue
            k=(date(year,month,day+1)-start).days
            if key=='TMAX':temp[k]=value
            elif value>=0:rain[k]='1' if value>=10 else '0'
    assert temp.count(None)<size*.1
    print(city,size-temp.count(None),size-rain.count('?'))
    data[city]=dict(id=station,temp=temp,rain=''.join(rain))
(root/'public/assets/week-observations.json').write_text(json.dumps(data,separators=(',',':'))+'\n',encoding='utf8')
