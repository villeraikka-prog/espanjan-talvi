"""Private report: python scripts/affiliate-report.py d1.json tp.json output.csv
D1 input is [clicks, link_events, link_views] with SELECT * rows for matching dates.
TP input is the EspanjaOpas helper's results array for that period (all event types).
CJ and TradeTracker website totals cannot be distributed among page placements.
"""
from pathlib import Path
import collections,csv,json,subprocess,sys
from decimal import Decimal
root=Path(__file__).resolve().parents[1]
def read(path):
    return json.loads(Path(path).read_text('utf-8-sig'))
clicks,events,views=read(sys.argv[1])
tp=read(sys.argv[2])
output=Path(sys.argv[3]).resolve()
if output.is_relative_to(root):raise ValueError("Keep the report outside the repository")
inventory=json.loads(subprocess.check_output(['node','scripts/check-partners.mjs','--inventory'],cwd=root))
def key(row):
    return (row['page'],row['partner'],row.get('placement',row.get('slot')))
def count(rows):
    c=collections.Counter()
    for r in rows:c[key(r)]+=r['hits']
    return c
seen=count(views)
opened=count([r for r in events if r['partner']!='internal'])
stages=count([r for r in events if r['partner']=='internal' and r['placement'].startswith('stage-')])
first=collections.Counter()
for r in events:
    if r['partner']=='internal' and r['placement'] in ('first-seen','first-unconfirmed'):
        first[r['page'],r['category'],r['section'],r['placement']]+=r['hits']
totals=collections.Counter()
for row in clicks:totals[row['page'],row['partner']]+=row['hits']
for (p,b,k),n in opened.items():totals[p,b]-=n
network=collections.defaultdict(list)
for row in tp:
    if str(row['traffic_source'])!='617588':raise ValueError('Wrong project')
    network[row['sub_id']].append(row)
def safe(s):
    return "'"+s if isinstance(s,str) and s.startswith(('=','+','-','@')) else s
def stats(rows):
    return [sum(r['type']=='redirect' and int(r['is_bot'])==b for r in rows) for b in [0,1]]+[sum(r['type']=='action' for r in rows)]+[str(sum(Decimal(r[k] or '0') for r in rows)).replace('.',',') for k in ['processing_profit_eur','paid_profit_eur']]
with output.open('w',encoding='utf-8-sig',newline='') as h:
    writer=csv.writer(h,delimiter=';')
    writer.writerow(['Sivu','Kumppani','Paikka','Verkostotunnus','D1-näytöt','D1-avaukset','TP-ohjaukset ilman bottimerkintää','TP-botit','TP-toiminnot','TP käsittelyssä EUR','TP maksettu EUR','Kohde','Huomio'])
    for row in inventory:
        p,b,k=key(row)
        is_tp=b not in ['Expedia','Interhome'] and row['slot'] in network
        note='Koonti eri hakuvaihtoehdoista' if k!=row['slot'] else ''
        writer.writerow(map(safe,[p,b,k,row['slot'],seen[p,b,k] if not note else '',opened[p,b,k] if not note else '',*(stats(network.pop(row['slot'])) if is_tp else ['']*5),row['dest'],note]))
    for slot,rows in network.items():
        writer.writerow(map(safe,['',rows[0]['campaign_name_en'],'',slot,'','',*stats(rows),'','Ei nykyisessä linkkiluettelossa']))
    for p,b,k in (set(seen)|set(opened))-{key(r) for r in inventory if r['slot']==key(r)[2]}:
        writer.writerow([p,b,k,'',seen[p,b,k],opened[p,b,k],'','','','','','','D1-koonti tai poistunut paikka'])
    for (p,b,k,kind),n in sorted(first.items()):
        label='näytön jälkeen' if kind=='first-seen' else 'ilman vahvistettua näyttöä'
        writer.writerow(map(safe,[p,b,k,'','','','','','','','','','Ensimmäisiä avauksia '+label+' '+str(n)]))
    for (p,b,k),n in stages.items():writer.writerow([p,b,k,'','','','','','','','','','Vaihetapahtumia '+str(n)])
print(len(inventory),'links.',sum(opened.values()),'opens.',sum(seen.values()),'views. Unassigned opens:',sum(totals.values()))
