from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import threading,os
os.chdir('docs')
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 for w in (1250,390,800):
  p=b.new_page(viewport={'width':w,'height':840})
  p.set_default_timeout(8500)
  p.on('pageerror',lambda e: print('error',e))
  p.on('console',lambda m: print(m.text[:160]) if 'unavailable' in m.text else None)
  def route(r):
   u=r.request.url
   if '127.0.0.1' in u:return r.continue_()
   if w==800:return r.abort()
   prefix='https://cdn.jsdelivr.net/npm/three@0.160.1/'
   if u.startswith(prefix) and '..' not in u:
    return r.fulfill(content_type='text/javascript',path='../node_modules/three/'+u[len(prefix):])
   return r.abort()
  p.route('**/*',route)
  p.goto('http://127.0.0.1:%d/rig3d.html'%server.server_port)
  p.wait_for_selector('canvas,#rig-fallback:visible')
  print(w,p.locator('canvas').count(),p.evaluate('document.documentElement.scrollWidth'))
  if w!=800:
   c=p.locator('#rig-stage canvas')
   assert p.evaluate('document.documentElement.scrollWidth')<=w
   assert c.bounding_box()['height']>=290
   assert p.locator('#rig-reset').is_enabled()
   assert c.evaluate('c=>!!c.getContext("webgl2") || !!c.getContext("webgl")')
   box=c.bounding_box()
   for x,y in [(0.5,0.5),(0.5,0.65),(0.5,0.4),(0.49,0.6),(0.52,0.55)]:
    c.click(position={'x':box['width']*x,'y':box['height']*y})
    if p.locator('#rig-detail h3').count():break
   assert p.locator('#rig-detail h3').count()
   print('pick',p.locator('#rig-detail').inner_text()[:35])
  p.select_option('#rig-filter','rotating')
  assert p.locator('#rig-list button').count()>=1
  p.fill('#rig-search','pipe stands')
  assert p.locator('#rig-list button').count()==1
  p.click('[data-id="pipe"]')
  assert 'calc-' in p.locator('#rig-detail a').last.get_attribute('href')
  if w!=800:
   p.click('#rig-reset')
   assert not p.locator('#rig-detail h3').count()
  else: assert p.locator('#rig-fallback').is_visible()
  p.close()
