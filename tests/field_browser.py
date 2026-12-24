"""Exercise both field renderers in Chrome without contacting remote services."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory='docs'))
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/#field-tour'
with sync_playwright() as pw:
    for software, width in [(True, 390), (False, 1360)]:
        args = ['--disable-webgl'] if software else ['--enable-unsafe-swiftshader']
        browser = pw.chromium.launch(channel='chrome', args=args)
        page = browser.new_page(viewport={'width':width,'height':860}, reduced_motion='reduce')
        page.set_default_timeout(20000)
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url.split('#')[0]) else r.abort())
        page.on('console', lambda m: print(m.text[:500]) if 'field unavailable' in m.text else None)
        errors = []
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(url)
        status = page.locator('#field-view-status')
        page.wait_for_function("document.querySelector('#field-view-status')?.textContent.includes('3D active')")
        print(width, status.inner_text())
        assert ('Lightweight' if software else 'WebGL') in status.inner_text()
        canvas = page.locator('#field-3d-host canvas')
        assert canvas.is_visible()
        assert canvas.bounding_box()['width'] > 150
        first = canvas.screenshot()
        page.locator('#field-rotate-right').click()
        assert canvas.screenshot() != first
        page.locator('#field-zoom-in').click()
        page.locator('#field-reset').click()
        page.locator('#field-view-art').click()
        assert page.locator('#field-illustration').is_visible()
        page.locator('#field-view-3d').click()
        assert canvas.is_visible()
        assert page.locator('#field-3d-motion').inner_text().startswith('Play')
        page.goto(url.split('#')[0]+'methodology.html#reproduce')
        assert page.locator('#example-count').inner_text().startswith('22 of 22')
        assert page.locator('#example-checks details').count() == 22
        print('Page errors',errors)
        assert not errors
        browser.close()
server.shutdown()
