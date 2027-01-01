"""Mar Menor regression. No real partner navigation or production events."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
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
    p.set_default_timeout(35000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p


manga,los,pinatar,pair=["/kohteet/la-manga-del-mar-menor/","/kohteet/los-alcazares/","/kohteet/san-pedro-del-pinatar/","/artikkelit/los-alcazares-vai-san-pedro-del-pinatar/"]

aguilas="/kohteet/aguilas/"

def layout(p):
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=880))
        bad=p.evaluate("""()=>{
          const bad=[];
          if(document.documentElement.scrollWidth>innerWidth)bad.push('page');
          for(const map of document.querySelectorAll('.mm-map,.lm-map,.west-map,.lagoon-guide figure>div,.pinatar-map')){
            const boxes=[];
            const r=map.getBoundingClientRect();
            for(const a of map.querySelectorAll('a')){
              const b=a.getBoundingClientRect();
              if(b.width<43.9||b.height<43.9||b.left<r.left-.5||b.right>r.right+.5||b.top<r.top-.5||b.bottom>r.bottom+.5||
                boxes.some(t=>t.right>b.left&&t.left<b.right&&t.bottom>b.top&&t.top<b.bottom))
                bad.push([a.hash,b.width,b.height,b.left-r.left,b.top-r.top]);
              boxes.push(b)
            }
          }
          for(const e of document.querySelectorAll('.calida-picks,.calida-picks>*,.mm-card,.mm-route,.lm-check,.lm-check select,.mm select,[rel~=sponsored]')){
            if(e.clientWidth&&e.scrollWidth>e.clientWidth+1)bad.push([e.className,e.textContent.slice(0,40)])
          }
          return bad
        }""")
        assert not bad,(p.url,w,bad)
    p.set_viewport_size(dict(width=390,height=844))

def chooser(p):
    L=p.locator
    root=L('#aluevalitsin')
    pick=root.locator('select')
    pick.wait_for()
    expected=[(0,5),(2,1),(3,0),(3,0),(1,5),(4,5),(2,4),(5,0),(1,2),(0,3)]
    assert root.locator('option').count()==len(expected)
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    for n,choices in enumerate(expected):
        pick.select_option(index=n)
        for side,i in enumerate(choices):
            button=root.locator('button').nth(side)
            if side:button.click()
            assert button.get_attribute("aria-pressed")=="true"
            card=root.locator("article:visible")
            assert card.count()==1 and root.locator("article").nth(i).is_visible()
            assert card.locator("h3").inner_text()==root.locator("figcaption strong").inner_text()
            hotel=root.locator('[rel~=sponsored]:visible')
            assert hotel.count()==1 and [los,pinatar,manga][i//2][9:-1] in hotel.get_attribute("href")
            assert card.locator("a[href^='/kohteet/']").get_attribute("href").startswith([los,pinatar,manga][i//2])
    pick.select_option(index=8)
    L("#mm-prices summary").tap()
    assert L("[data-bid]:visible").count()==2
    L("#mm-stay1").press("1")
    for k,v in {"stay1":"1 000,50","rides1":"40","stay2":"990","rides2":"90"}.items():
        L("#mm-"+k).fill(v)
    assert "39,50" in L("#mm-gap").inner_text() and "Los Narejos" in L("#mm-gap").inner_text()
    pick.select_option(index=9)
    assert L("#mm-stay0").input_value()==""
    assert "hinnat" in L("#mm-gap").inner_text()
    pick.select_option(index=8)
    assert "39,50" in L("#mm-gap").inner_text()
    L("#mm-stay1").fill("-30")
    assert "Tarkista" in L("#mm-gap").inner_text()
    L("#mm-clear").tap()
    assert not L("#mm-rides2").input_value()
    assert L(".shore-other").count()==1
    if not live:
        for ev in ("calculator","preferences"):
            assert hits.count(pair+"|internal|stage-"+ev)==1,hits
    zoom=root.locator("figcaption button")
    zoom.click()
    assert zoom.get_attribute("aria-expanded")=="false"
    zoom.click()
    assert zoom.get_attribute("aria-expanded")=="true"
    for w in [320,390,768,1440]:
        p.set_viewport_size(dict(width=w,height=880))
        pick.select_option(index=2)
        assert not root.evaluate("""e=>[e,...e.querySelectorAll('button,article,figure,a,select')].some(a=>a.clientWidth && a.scrollWidth>a.clientWidth+1)""")
        if '--photos' in sys.argv:
            root.screenshot(path=f'../../outputs/mb{w}.jpg')
    p.set_viewport_size(dict(width=390,height=844))
    for n in [0,1,5]:
        pick.select_option(index=n)
        hotel=root.locator('[rel~=sponsored]:visible')
        hotel.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1450)
        hotel.tap()
    p.wait_for_timeout(400)
    if live:assert not hits and not seen
    else:assert len(set(h for h in hits if h.startswith(pair+'|Expedia|') and h in seen))==3,(hits,seen)
    print("PASS: area choices, map, 3 hotel links and measurements",flush=True)

def run(br):
    c,p=context(br,False)
    for path in [manga,aguilas]:
        p.goto(base+path)
        assert p.locator('.calida-picks > :visible').count()==(3 if path==manga else 2)
    for path in [los,pinatar]:
        p.goto(base+path)
        assert p.locator('.walk-options').is_hidden()
        assert p.locator('.walk-result:visible').count()==2
        assert p.locator('#hotellihaku [rel~=sponsored]').count()==1
    p.goto(base+manga)
    assert p.locator('.mm-card article:visible').count()==5
    assert p.locator('[data-lm-point]:visible').count()==10
    assert p.locator('#mm-pace').is_hidden() and p.locator('#lm-beach').is_hidden()
    p.goto(base+pair)
    assert p.locator('.shore article:visible').count()==6
    assert p.locator('.shore [rel~=sponsored]:visible').count()==3
    c.close()
    c,p=context(br)
    L=p.locator
    def tap(s):
        a=L(s)
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        a.tap(timeout=25000)
    p.goto(base+manga+"#mar-menor-kartta")
    # Wait for the shared navigation's dynamic import before navigating away.
    L('.trip-tools').wait_for(state="attached")
    L("#mm-pace").wait_for()
    layout(p)
    tap('.mm-map [href="#ranta-maestre"]')
    tap('.mm-return')
    assert p.url.endswith('#mar-menor-kartta')
    for key,mins,beach in [('maestre',21,'mistral'),('los-alcazares',7,'manzanares'),
                            ('narejos',15,'narejos'),('lo-pagan',6,'villananitos'),('bohemia',45,'cala-del-pino')]:
        tap('.mm-map [href="#ranta-'+key+'"]')
        assert p.url.endswith('#ranta-'+key)
        card=L('.mm-card article:visible')
        assert card.get_attribute("id")=="ranta-"+key
        assert str(mins)+" min" in card.locator('[data-mm-time]').inner_text()
        assert 'travelmode=walking' in card.locator('.mm-route a').get_attribute('href')
        tap('#ranta-'+key+' .mm-next a:first-child')
        L('#vesi-'+beach).wait_for(state='visible',timeout=6500)
        assert p.url.endswith('#vesi-'+beach)
    for speed,mins in [('3','60'),('5','36')]:
        L('#mm-pace').select_option(speed)
        assert mins+" min" in L('#ranta-bohemia [data-mm-time]').inner_text()
    p.goto(base+manga+'#ranta-maestre')
    L('#ranta-maestre').wait_for()
    tap('#ranta-maestre .mm-next a:last-child')
    L('#lm-puerto-tomas-maestre').wait_for()
    for path,selector in [(aguilas,'.west-map'),(manga,'.lm-map')]:
        p.goto(base+path)
        L('.trip-tools').wait_for(state="attached")
        layout(p)
        for width in [320,1366]:
            p.set_viewport_size(dict(width=width,height=890))
            if '--snap' in sys.argv:
                L('.calida-picks').screenshot(path=f'../../outputs/shore-{width}-{path.split("/")[2]}.png')
            for link in L(selector+' a,nav.calida-picks a').all():
                target=link.get_attribute('href')
                link.tap()
                assert p.url.endswith(target) and L(target).is_visible(), (p.url,target)
        p.set_viewport_size(dict(width=390,height=844))
        if path==aguilas:
            tap('.profile-actions a[href="#aguilas-paivassa"]')
            assert p.url.endswith('#aguilas-paivassa')
            assert L('.calida-picks article>a').count()==2
            p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
            ads=L('[rel~=sponsored]')
            assert ads.count()==2
            hits.clear()
            for a in ads.all():
                a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
                p.wait_for_timeout(1750)
                a.tap()
            p.wait_for_timeout(400)
            paid=[h for h in hits if '|internal|' not in h]
            assert (not hits and not seen if live else len(set(paid))==2 and set(paid)<=set(seen)),(hits,seen)
        else:
            tap('.profile-actions a[href="#la-manga-kartta"]')
            assert p.url.endswith('#la-manga-kartta')
        print('PASS',path,flush=True)
    for i,slug in enumerate([manga,los,pinatar,pair]):
        p.goto(base+slug)
        L('.trip-tools').wait_for(state="attached")
        assert L('link[rel=canonical]').get_attribute('href')=='https://espanjaopas.fi'+slug
        assert L('h1').count()==1
        if slug in (los,pinatar):
            L('#walk-time').wait_for()
            p.set_viewport_size(dict(width=320,height=880))
            assert L('.walk-result').all_inner_texts()==[
                f'Kävely noin {t} min. Tauoille jää {90-t} min.' for t in ([65,35] if slug==los else [45,85])]
            if '--snap' in sys.argv:
                L('.lagoon-walks').screenshot(path='../../outputs/b-'+str(i)+'.png')
            L('#walk-speed').select_option('3')
            L('#walk-time').select_option('45')
            expected_extra = 40 if slug==los else 65
            assert f'Tarvitset ainakin {expected_extra} min lisää' in L('.walk-result').nth(i-1).inner_text()
            L('#walk-speed').select_option('4')
            if slug==pinatar: assert 'Tauoille ei jää aikaa' in L('.walk-result').first.inner_text()
            L('#walk-time').select_option('180')
            L('#walk-speed').select_option('5')
            assert L('.walk-tight').count()==0
            tap('a[href="#hotellihaku"]')
            assert p.url.endswith('#hotellihaku')
        if slug==pair:
            assert L('.place-text a[href$="#rantaretki"]').count()==2
            chooser(p)
            layout(p)
            tap('main a[href$="#mar-menor-kartta"]')
            L('#mar-menor-kartta').wait_for()
            L('.trip-tools').wait_for(state="attached")
            break
        L('#lm-beach').wait_for()
        layout(p)
        codes=[30016,30016,30035,30035,30902,30902,30902,30036,30036,30036]
        chosen=codes if not i else codes[4:7] if i==1 else codes[7:]
        assert L('#lm-beach option').count()==len(chosen)
        for n,code in enumerate(chosen):
            L('#lm-beach').select_option(index=n)
            point=L('[data-lm-point]:visible')
            assert point.count()==1 and p.url.endswith('#'+point.get_attribute("id"))
            assert point.locator('.lm-nayade').get_attribute("href").endswith("="+str(code))
        p.reload()
        L('.trip-tools').wait_for(state="attached")
        L('#lm-beach').wait_for()
        assert L('#lm-beach').input_value()==str(len(chosen)-1)
        assert L('[data-lm-point]:visible').count()==1
        preset=L('a[href*="?toive="][href$="#aluevalitsin"]').first.get_attribute("href")
        expected=["bohemia","los-alcazares","lo-pagan"][i]
        assert preset==pair+"?toive="+expected+"#aluevalitsin"
        if slug==pinatar:
            tap('.pinatar-map a[href="#myllyt"]')
            assert p.url.endswith('#myllyt')
        if slug==los:
            tap('.lagoon-guide figure a[href="#alue-2"]')
            L('#alue-2').wait_for()
        p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
        ads=L('[rel~=sponsored]')
        assert ads.count()==3
        assert ads.filter(has_text='Kiwitaxi').count()==2
        hits.clear()
        for a in ads.all():
            assert 'Mainoslinkki' in a.inner_text()
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1750)
            a.tap(timeout=25000)
        p.wait_for_timeout(400)
        paid=[h for h in hits if "|internal|" not in h]
        assert (not hits and not seen if live else len(set(paid))==3 and set(paid)<=set(seen)),(hits,seen)
        if i:
            tap('.lm-water a[href*="#ranta-"]')
            L('#ranta-'+('los-alcazares' if i==1 else 'lo-pagan')).wait_for()
            L('.trip-tools').wait_for(state="attached")
    for season,first in [("kesa","narejos"),("talvi","los-alcazares")]:
        p.goto(base+pair+"?kausi="+season+"#aluevalitsin")
        L("#shore-wish").wait_for()
        assert L(".shore article:visible").get_attribute("data-shore")==first
    for key in ["bohemia","los-alcazares","lo-pagan"]:
        p.goto(base+pair+"?toive="+key+"#aluevalitsin")
        L("#shore-wish").wait_for()
        assert L(".shore article:visible").get_attribute("data-shore")==key
    assert not errors,errors
    c.close()
    print("PASS: 5 pages, 7 widths, map taps, 5 walks, pace, 16 beach choices, deep links, 14 partner placements, no JS")

with sync_playwright() as pw:
    print("Testing", "live" if live else "local", "WebKit" if webkit else "Chromium" if "--chrome" in sys.argv else "Firefox",flush=True)
    b=pw.chromium.launch(channel="msedge",headless=True) if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
