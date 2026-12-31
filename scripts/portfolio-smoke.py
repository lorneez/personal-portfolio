"""Run after npm run build with Python playwright and Chromium installed.
PORTFOLIO_BROWSER may point to a Chromium executable. PORTFOLIO_URL can test live instead of dist.
"""
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from pathlib import Path
import os, json
ROOT=Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def do_GET(self):
        if self.path.split('?')[0] in ('/career','/projects'): self.path='/index.html'
        return super().do_GET()
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT/'dist')))
Thread(target=server.serve_forever,daemon=True).start()
base=os.environ.get('PORTFOLIO_URL',f'http://127.0.0.1:{server.server_port}/')
shots=Path(os.environ.get('PORTFOLIO_SCREENSHOTS','/tmp/portfolio-v2-shots'));shots.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    opts={'headless':True}
    if os.environ.get('PORTFOLIO_BROWSER'):
        opts.update(executable_path=os.environ['PORTFOLIO_BROWSER'],args=['--no-sandbox','--disable-dev-shm-usage','--single-process','--no-zygote','--disable-gpu'])
    if os.environ.get('HTTPS_PROXY'):
        opts['proxy']={'server':os.environ['HTTPS_PROXY'],'bypass':'127.0.0.1,localhost'}
    b=p.chromium.launch(**opts)
    page=b.new_page(viewport={'width':1440,'height':900},device_scale_factor=1,ignore_https_errors=True,has_touch=True)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    for w in [320,375,390,430,768,1024,1440,1920]:
        page.set_viewport_size({'width':w,'height':900 if w>767 else 844})
        r=page.goto(base,wait_until='domcontentloaded');assert r.status==200
        page.wait_for_selector('h1');page.evaluate('document.fonts.ready');assert 'Independent Product Builder' in page.title()
        page.wait_for_timeout(500)
        # Fast scroll then back, no hidden reveal content.
        page.evaluate('window.scrollTo({top:document.body.scrollHeight,behavior:"instant"})')
        page.wait_for_timeout(80)
        for id in ['career','projects','networth-tracker','beauty-vanity','about','contact']:
            page.locator('#'+id).scroll_into_view_if_needed();page.wait_for_timeout(120)
        page.evaluate('window.scrollTo({top:0,behavior:"instant"})');page.wait_for_timeout(650)
        info=page.evaluate('''() => ({width:innerWidth,scroll:document.documentElement.scrollWidth,nav:document.querySelector('.site-header').getBoundingClientRect().height,clipped:[...document.querySelectorAll('h1,h2,h3,.hero-copy,.hero-actions,.hero-footer,.career-stop,.role-content,.system-node,.project-header,.project-story,.visit-link,.preview-bar,.view-switch,.gallery-caption,.contact-form,.contact-fields,.footer-inner')].filter(e=>e.scrollWidth>e.clientWidth+3).map(e=>[e.className||e.tagName,e.scrollWidth,e.clientWidth]),blank:[...document.querySelectorAll('[data-enter]')].filter(e=>+getComputedStyle(e).opacity<.5).length,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)})''')
        print('LAYOUT',w,json.dumps(info),flush=True)
        assert info['scroll']<=w and not info['clipped'] and not info['broken'] and not info['blank']
        assert info['nav']<=70
        if w in [320,390,768,1440,1920]:
            page.screenshot(path=str(shots/f'viewport-{w}.png'),animations='disabled',full_page=w in [390,1440])
        for name,id in [('Experience','career'),('Work','projects'),('About','about'),('Contact','contact')]:
            if w<=700:
                page.get_by_role('button',name='Menu',exact=True).click()
                page.locator('#mobile-nav').wait_for(state='visible')
                page.locator('#mobile-nav').get_by_role('link',name=name,exact=False).click()
                assert page.get_by_role('button',name='Menu',exact=True).get_attribute('aria-expanded')=='false'
            else:page.locator('.desktop-nav').get_by_role('link',name=name,exact=True).click()
            assert page.evaluate('location.hash')=='#'+id
        for company in ['Capital One','Sparrow Labs','TikTok','Meta']:
            button=page.locator('.career-stop').filter(has_text=company)
            button.click();assert button.get_attribute('aria-pressed')=='true'
            assert page.locator('.role-content').is_visible()
            if company in ['Meta','TikTok']: assert len(page.locator('.company-logo path').get_attribute('d'))>50
        for node in ['Request','Route','Process','Store']:
            button=page.get_by_role('button',name=node,exact=True);button.click();assert button.get_attribute('aria-pressed')=='true'
        for name,actual in [('networth-tracker','https://www.networthing.app'),('beauty-vanity','https://www.thingsiputonmyface.com')]:
            art=page.locator('#'+name);assert art.locator('a.visit-link').get_attribute('href')==actual
            for mode in ['Desktop','Mobile']:
                button=art.get_by_role('button',name=mode,exact=True);button.click();assert button.get_attribute('aria-pressed')=='true'
            assert art.locator('.phone-screen img').is_visible()
            dims=art.locator('.device-composition').evaluate('e=>{const r=e.getBoundingClientRect(),p=e.querySelector(".phone-device").getBoundingClientRect();return {stage:r.height,phone:p.height,inside:p.top>=r.top-2&&p.bottom<=r.bottom+2}}');assert dims['inside'],dims
        for btn in page.locator('.gallery-strips button').all():btn.click();assert btn.get_attribute('aria-pressed')=='true'
        before=page.locator('.gallery-caption span').first.inner_text()
        page.get_by_role('button',name='Next photo',exact=True).click()
        assert page.locator('.gallery-caption span').first.inner_text()!=before
        # Synthetic touch sequence verifies gesture handling.
        before=page.locator('.gallery-caption span').first.inner_text()
        page.locator('.gallery-main').evaluate("""e=>{e.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[new Touch({identifier:1,target:e,clientX:200})]}));e.dispatchEvent(new TouchEvent('touchend',{bubbles:true,changedTouches:[new Touch({identifier:1,target:e,clientX:80})]}))}""")
        assert page.locator('.gallery-caption span').first.inner_text()!=before
        page.locator('.gallery-main').click();assert page.locator('dialog').evaluate('d=>d.open')
        page.keyboard.press('ArrowRight');page.keyboard.press('Escape');assert not page.locator('dialog').evaluate('d=>d.open')
        page.get_by_role('button',name='Send message').click();assert not page.locator('form').evaluate('f=>f.checkValidity()')
        print('INTERACTIONS',w,'PASS',flush=True)
    endpoint='https://formspree.io/f/xkognqeg'
    page.route(endpoint,lambda r:r.fulfill(status=200,content_type='application/json',body='{"ok":true}'))
    page.get_by_label('Name').fill('Test user');page.get_by_label('Email').fill('test@example.com');page.get_by_label('Message').fill('Simulated test message only');page.get_by_role('button',name='Send message').click();page.get_by_text('Message sent. Thank you!').wait_for()
    page.unroute(endpoint);page.route(endpoint,lambda r:r.fulfill(status=500,content_type='application/json',body='{}'))
    page.get_by_label('Name').fill('Test user');page.get_by_label('Email').fill('test@example.com');page.get_by_label('Message').fill('Simulated test message only');page.get_by_role('button',name='Send message').click();page.get_by_text('Unable to send.',exact=False).wait_for()
    page.emulate_media(reduced_motion='reduce');page.goto(base);page.wait_for_selector('h1');assert page.locator('.orbit-spin').evaluate('e=>getComputedStyle(e).animationName')=='none'
    print('REDUCED MOTION PASS; contact mocked success/error PASS; page errors:',errors,flush=True);assert not errors
    b.close()
