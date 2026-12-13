"""Serve local files at a simulated public origin; no real form submission."""
import argparse
import json
from urllib.parse import urlsplit
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--base', default='http://127.0.0.1:8768')
parser.add_argument('--browser', required=True)
args = parser.parse_args()
requests = []
errors = []

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=args.browser, headless=True)
    page = browser.new_page()

    def route_request(route):
        url = urlsplit(route.request.url)
        if url.hostname == 'public.example.test':
            with urlopen(args.base + url.path, timeout=10) as response:
                body = response.read()
                if url.path == '/assets/empresa.js':
                    body += b"\nwindow.EMPRESA.reclamosEndpoint = 'https://receiver.example.test/reclamos';"
                route.fulfill(status=200, body=body, content_type=response.headers.get('Content-Type', 'text/plain'))
        elif url.hostname == 'receiver.example.test':
            requests.append(route.request.method)
            route.fulfill(status=500, body='synthetic receiver must not be called')
        else:
            route.abort()

    page.route('**/*', route_request)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto('https://public.example.test/reclamaciones.html', wait_until='networkidle')
    assert page.locator('#enviar').is_disabled()
    assert page.locator('#modo').is_visible()
    assert 'no está disponible' in page.locator('#modo').inner_text()
    page.locator('#rec').evaluate("form => form.dispatchEvent(new Event('submit', {bubbles:true, cancelable:true}))")
    assert not requests, requests
    assert not errors, errors
    browser.close()

print(json.dumps({'publicFormDisabled': True, 'receiverRequests': len(requests), 'pageErrors': len(errors)}))
