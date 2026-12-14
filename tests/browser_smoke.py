"""Serve local files at a simulated public origin; no real form submission."""
import argparse
import json
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--base')
parser.add_argument('--browser', required=True)
args = parser.parse_args()
requests = []
request_keys = []
errors = []
company_override = {'reclamosEndpoint': 'https://receiver.example.test/reclamos'}
receipt = {'codigo': {}}

@contextmanager
def local_server(base):
    if base:
        yield base
        return
    class Handler(SimpleHTTPRequestHandler):
        def __init__(self, *handler_args, **kwargs):
            super().__init__(*handler_args, directory=str(Path(__file__).resolve().parent.parent), **kwargs)
        def log_message(self, *_args):
            pass
    server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield 'http://127.0.0.1:' + str(server.server_port)
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)

with local_server(args.base) as base, sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=args.browser, headless=True)
    page = browser.new_page()

    def route_request(route):
        url = urlsplit(route.request.url)
        if url.hostname == 'public.example.test':
            with urlopen(base + url.path, timeout=10) as response:
                body = response.read()
                if url.path == '/assets/empresa.js':
                    body += ('\nObject.assign(window.EMPRESA, ' + json.dumps(company_override) + ');').encode()
                route.fulfill(status=200, body=body, content_type=response.headers.get('Content-Type', 'text/plain'))
        elif url.hostname == 'receiver.example.test':
            headers = {'Access-Control-Allow-Origin': 'https://public.example.test', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Idempotency-Key'}
            if route.request.method == 'OPTIONS':
                route.fulfill(status=204, headers=headers)
            else:
                requests.append(route.request.method)
                request_keys.append(route.request.headers.get('idempotency-key'))
                route.fulfill(status=201, headers=headers, content_type='application/json', body=json.dumps(receipt))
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

    company_override.update({'razonSocial': 'Empresa ficticia', 'ruc': '20123456789', 'domicilio': 'Dirección ficticia', 'correo': 'test@example.invalid', 'reclamosProduccionConfirmada': True})
    page.reload(wait_until='networkidle')
    for field, value in {'nombre': 'Consumidor ficticio', 'numDoc': '00000000', 'domicilio': 'Dirección ficticia', 'telefono': '000000000', 'correo': 'test@example.invalid', 'descripcion': 'Servicio ficticio', 'detalle': 'Prueba local', 'pedido': 'Respuesta de prueba'}.items():
        page.locator('[name="' + field + '"]').fill(value)
    page.locator('[name="acepta"]').check()
    page.locator('#enviar').click()
    page.wait_for_function("!document.getElementById('estado').hidden && !document.getElementById('enviar').disabled")
    assert 'confirmar' in page.locator('#estado').inner_text()
    assert page.locator('[name="nombre"]').input_value() == 'Consumidor ficticio'
    assert page.locator('#hoja').is_hidden()
    assert len(requests) == 1

    receipt = {'codigo': 'LR-2026-000001', 'recibidoEn': '2026-12-13T20:00:00.000Z', 'proveedor': {'razonSocial': 'Proveedor confirmado por servidor', 'ruc': '20999999981', 'domicilio': 'Dirección del servidor'}, 'repetido': True, 'respuesta': 'Pendiente', 'copiaCorreo': 'no_configurada'}
    page.locator('#enviar').click()
    page.wait_for_function("!document.getElementById('hoja').hidden && !document.getElementById('enviar').disabled")
    assert 'LR-2026-000001' in page.locator('#hoja').inner_text()
    assert 'Proveedor confirmado por servidor' in page.locator('#hoja').inner_text()
    assert 'No se ha enviado una copia por correo' in page.locator('#hoja').inner_text()
    assert page.locator('[name="nombre"]').input_value() == ''
    assert len(requests) == 2
    assert request_keys[0] and request_keys[0] == request_keys[1]
    assert not errors, errors
    browser.close()

print(json.dumps({'incompleteProviderBlocked': True, 'invalidReceiptPreservesInput': True, 'validSyntheticReceiptDisplayed': True, 'syntheticPosts': len(requests), 'pageErrors': len(errors)}))
