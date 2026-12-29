"""Budget offers and tracking. Never follow affiliate links."""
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
    c,p=context(br)
    L=p.locator
    p.goto(base+'/budjetti/')
    p.wait_for_function("document.querySelector('#stay-city').options.length>20")
    p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
    L('#rent').fill('900')
    L('#budget-form button[type=submit]').click()
    L('#stay-city').wait_for()
    L('#stay-city').select_option('malaga')
    L('#stay-price').fill('840')
    assert L('#stay-difference').inner_text()
    L('#stay-city').select_option('alicante')
    assert not L('#stay-price').input_value() and L('#rent').input_value()=='900'
    assert 'Kohde vaihtui' in L('#stay-difference').inner_text()
    for area,sel,placement,refs in [('stay-links','stay-city','budjetti',['eo-bud-','budjetti-']),('loma-offers','loma-city','lomamajoitus',['eo-loma-','loma-'])]:
        total=p.evaluate("""([area,sel,refs])=>{
          const chooser=document.getElementById(sel);
          let total=0;
          for(const {value} of Array.from(chooser.options)){
            chooser.value=value;
            chooser.dispatchEvent(new Event('change',{bubbles:true}));
            const ads=document.querySelectorAll('#'+area+' a[rel~=sponsored]');
            if(!value && ads.length)throw Error('stale link');
            for(const a of ads){
              const hotel=a.textContent.includes('Expedia');
              if(!a.textContent.includes('Mainoslinkki')||!a.relList.contains('noopener')||new URL(a.href).searchParams.get(hotel?'sid':'r')!==refs[hotel?0:1]+value)throw Error(value);
              total++;
            }
          }
          return total;
        }""",[area,sel,refs])
        assert total==34,total
        L('#'+sel).select_option('torrevieja')
        for w in [320,360,390,430,768,1024,1440]:
            p.set_viewport_size({'width':w,'height':844})
            for a in L('#'+area+' a[rel~=sponsored]').all():
                box=a.bounding_box()
                assert box and box['x']>=0 and box['x']+box['width']<=w+1 and box['height']>=44,(w,box)
        for brand in ['Interhome','Expedia']:
            a=L('#'+area+' a[rel~=sponsored]').filter(has_text=brand)
            a.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1450)
            a.tap()
            p.wait_for_timeout(250)
            k='/budjetti/|'+brand+'|'+placement
            assert hits.count(k)==1 and seen.count(k)==1,(k,hits,seen)
        print(area,total,'OK',flush=True)
    assert not errors,errors
    c.close()
    print('Budget offers, attribution, city changes and seven widths OK',flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
