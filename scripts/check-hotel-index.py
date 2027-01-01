"""Price ranking, quote and destination checks. No outbound tracking."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit, parse_qs
import sys,json,mimetypes
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'scripts/ine-46298.json').read_text('utf8'))
live='--live' in sys.argv
base='https://espanjaopas.fi' if live else 'https://localhost'
path='/espanjan-halvimmat-lomakohteet/'
events=[]
opens=[]
def route(r):
    u=urlsplit(r.request.url)
    if '/mittaus/' in u.path:
        events.append(r.request.post_data)
        if u.path.endswith('/linkki') and '|Expedia|' in r.request.post_data:
            opens.append(tuple(r.request.headers.get(k) for k in ('x-guide-open','x-placement-open','x-offer-seen')))
        return r.fulfill(status=204)
    if not r.request.url.startswith(base+'/') or '/cdn-cgi/' in u.path:return r.abort()
    if live:return r.continue_()
    f=root/'public'/u.path.strip('/')
    if f.is_dir():f=f/'index.html'
    return r.fulfill(body=f.read_bytes(),content_type='application/javascript' if f.suffix in ('.js','.mjs') else mimetypes.guess_type(f.name)[0])
with sync_playwright() as pw:
    b=pw.webkit.launch() if '--webkit' in sys.argv else pw.chromium.launch(channel='msedge') if '--chrome' in sys.argv else pw.firefox.launch()
    ctx=b.new_context(has_touch=True,reduced_motion='reduce')
    ctx.route('**/*',route)
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(10000)
    assert p.goto(base+path,timeout=45000).status==200
    L=p.locator
    L('#hi-result').wait_for()
    assert '216,02' in L('#hi-result').inner_text()
    for w in [320,375,430,768,1280]:
        p.set_viewport_size(dict(width=w,height=880))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),w
        assert L('.hi-photo img').evaluate('e=>e.naturalWidth>0')
        if '--snap' in sys.argv and w in [320,1280]:
            p.evaluate('window.scrollTo(0,0)')
            p.screenshot(path='../../outputs/h'+str(w)+'.png')
            if w==320:L('#vertailu').screenshot(path='../../outputs/h-table.png')
    print("screen OK",flush=True)
    if '--webkit' not in sys.argv:
        L('#hi-month').press("ArrowDown")
        assert L('#hi-month').input_value()=='5'
    for m in range(12):
        L('#hi-month').select_option(str(m))
        rows=L('#hi-list li:visible').evaluate_all("els=>els.map(e=>e.dataset.id)")
        assert rows==sorted([k for k in data if data[k][2][m]],key=lambda k:data[k][2][m])
    L('#hi-month').select_option('0')
    L('[name=city]').first.select_option('torrevieja')
    assert 'puuttuva' in L('#hi-result').inner_text()
    L('[name=stay]').first.fill('500')
    L('[name=stay]').last.fill('600')
    L('[name=travel]').first.fill('300')
    L('[name=travel]').last.fill('200')
    assert 'yhtä' in L('#hi-result').inner_text()
    L('[name=travel]').last.fill('190,50')
    assert 'Fuengirola on 9,50' in L('#hi-result').inner_text()
    L('[name=travel]').last.fill('-5')
    assert 'Tarkista' in L('#hi-result').inner_text()
    L('#hi-nights').select_option('28')
    assert not L('[name=travel]').first.input_value()
    print("math OK",flush=True)
    for id in data:
        if id=='fuengirola':continue
        L('[name=city]').first.select_option(id)
        a=L('a[rel=sponsored]').first
        assert parse_qs(urlsplit(a.get_attribute('href')).query)['sid']==['eo-hinta-'+id]
    print("links OK",flush=True)
    p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
    ad=L('a[rel=sponsored]').first
    ad.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})")
    p.wait_for_timeout(1350)
    ad.tap()
    ad.press("Enter")
    L('a[rel=sponsored]').last.press("Enter")
    p.wait_for_timeout(500)
    assert not errors,errors
    assert len(ctx.pages)==1 and p.url==base+path
    if not live:
        assert len(opens)==3 and opens[0]==('1','1','1') and opens[1]==(None,None,None) and opens[2][:2]==(None,'1'),opens
    if live:assert not events,events
    else:
        if '--webkit' not in sys.argv:assert any('stage-preferences' in e for e in events),events
        for key in ['eo-hinta-valencia','stage-visit','stage-calculator']:
            assert any(key in e for e in events),events
    print('PASS 12 months, five widths, hotel quotes, missing prices, links and privacy',flush=True)
    ctx.close()
    print("context closed",flush=True)
    b.close()
