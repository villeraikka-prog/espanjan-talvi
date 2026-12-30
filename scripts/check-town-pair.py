"""Fuengirola vs Torrevieja and tracking. Never follow affiliate links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        assert req.method=='POST' and 'referer' not in req.headers
        (hits if req.url.endswith('linkki') else seen).append(req.post_data)
        return route.fulfill(status=204)
    if not req.url.startswith(base+'/') or '/cdn-cgi/' in req.url:return route.abort()
    if live:return route.continue_()
    resource=urlsplit(req.url).path
    if resource not in cache:
        f=(root/resource.strip('/')).resolve()
        if f.is_dir():f=f/'index.html'
        assert root in f.parents and f.is_file(),f
        typ='application/javascript' if f.suffix in ('.js','.mjs') else mimetypes.guess_type(f.name)[0]
        cache[resource]=(f.read_bytes(),typ or 'application/octet-stream')
    data,typ=cache[resource]
    return route.fulfill(body=data,content_type=typ)

def context(br,js=True):
    c=br.new_context(has_touch=True,is_mobile=webkit,java_script_enabled=js,reduced_motion='reduce',viewport={'width':390,'height':844})
    c.route('**/*',handle)
    p=c.new_page()
    p.set_default_timeout(40000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p


def run(br):
    import os
    url=base+'/artikkelit/fuengirola-vai-torrevieja/'
    c,p=context(br)
    p.goto(url)
    L=p.locator
    L('#town-choice').wait_for()
    def verdict():return L('#town-choice strong').first.inner_text()
    def cost():return ''.join(L('#town-bill .town-verdict').inner_text().split())
    L('#guide-month').select_option('8')
    L('#want-sea').check()
    assert 'Torrevieja' in verdict(),verdict()
    L('#pair-move').select_option('walk')
    assert 'Kumpikin' in verdict(),verdict()
    L('#pair-1').select_option('2')
    L('#pair-cap').fill('720,50')
    L('#pair-unit').select_option('night')
    L('#bill-stay-0').fill("100")
    assert 'samakulurivi' in cost(),cost()
    L('#bill-stay-1').fill("90")
    assert 'Vain' not in verdict()
    L('#bill-fees-0').fill("35")
    L('#bill-fees-1').fill("15")
    assert 'Vain Torrevieja' in verdict(),verdict()
    L('#pair-cap').fill('600')
    assert 'Kumpikin majoitus' in verdict()
    L('#pair-cap').fill('1 000')
    p.evaluate("""() => {
      for(const row of ['flight','ride','local','other']){
        for(const i of [0,1]){
          const f=document.getElementById('bill-'+row+'-'+i);
          f.value=row==='flight'?(i?'510':'400'):'0';
          f.dispatchEvent(new Event('input',{bubbles:true}));
        }
      }
    }""")
    assert '1135,00€' in cost() and '1155,00€' in cost() and '283,75€' in cost() and 'Fuengirola' in verdict(),cost()
    L('#bill-local-0').fill('35')
    assert '5,00€edullisempi' in cost(),cost()
    L('#bill-local-0').fill('0')
    L('#bill-flight-0').fill('420')
    assert 'ovatsamat' in cost(),cost()
    L('#bill-flight-0').fill('-1')
    assert 'Tarkista' in verdict() and '1155' not in cost()
    L('#bill-flight-0').fill('400')
    L('#pair-nights').fill('181')
    assert '180' in verdict()
    L('#pair-nights').fill('7')
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=864))
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
        assert p.evaluate("Array.from(document.querySelectorAll('.town-prices input,.pair-plan select,.pair-plan input')).every(e=>e.getBoundingClientRect().right<=innerWidth+1)")
        if os.getenv('PAIR_SNAP') and w in [320,390,1440]:
            for key in ['town-choice','town-bill','#town-bill .town-verdict','pari-haut']:
                L(key if key.startswith('#') else '#'+key).evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=os.environ['PAIR_SNAP']+str(w)+(key if not key.startswith('#') else 'total')+'.png')
    print("Comparison and seven widths OK",flush=True)
    p.set_viewport_size(dict(width=390,height=844))
    L('#bill-reset').tap()
    assert 'Lisää' in cost()
    L('#clear-wishes').tap()
    assert not L('#want-sea').is_checked()
    L('#pair-move').select_option('')
    L('#pair-1').select_option('0')
    L('#pair-nights').fill('30')
    L('#want-rent').check()
    assert 'Torrevieja' in verdict(),verdict()
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    ads=L('main [rel~=sponsored]').all()
    assert len(ads)==10
    for a in ads:
        assert 'Mainoslinkki' in a.inner_text()
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1350)
        a.tap()
    p.wait_for_timeout(450)
    stages=[h.split("|")[-1] for h in hits if "|internal|" in h]
    assert sorted(stages)==["stage-calculator","stage-preferences","stage-visit"],stages
    ads_clicked=[h for h in hits if "|internal|" not in h]
    assert len(ads_clicked)==len(set(ads_clicked))==10 and set(ads_clicked)<=set(seen),(ads_clicked,set(ads_clicked)-set(seen))
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator('#town-bill').is_hidden() and p.locator('.town-deals a[rel~=sponsored]:visible').count()==8
    assert not errors,errors
    c.close()
    print("10 distinct partner events, no JavaScript fallback OK",flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
