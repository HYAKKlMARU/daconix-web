const test = require('node:test');
const assert = require('node:assert/strict');
const { complaintReadiness } = require('../assets/company-readiness.js');
const claims = require('../assets/claims-client.js');
function browserWindow(company) {
  const stored = new Map();
  return { EMPRESA: company, DACONIX_READINESS: { complaintReadiness }, DACONIX_CLAIMS: claims, crypto: require('node:crypto').webcrypto,
    sessionStorage: { getItem: key => stored.get(key) || null, setItem: (key, value) => stored.set(key, value), removeItem: key => stored.delete(key) } };
}
const complete = () => ({ razonSocial: 'Empresa ficticia de pruebas', ruc: '20123456789', domicilio: 'Dirección ficticia', correo: 'test@example.invalid', reclamosEndpoint: 'https://receptor.example.invalid/reclamos', reclamosProduccionConfirmada: true });

test('incomplete or malformed provider identity cannot enable collection', () => {
  for (const change of [{ razonSocial: '' }, { ruc: '123' }, { domicilio: ' ' }, { correo: 'inválido' }, { reclamosProduccionConfirmada: false }]) {
    assert.equal(complaintReadiness({ ...complete(), ...change }).ready, false);
  }
  assert.equal(complaintReadiness(complete()).ready, true);
  assert.equal(complaintReadiness(undefined).ready, false);
});

test('a demo, insecure, credential-bearing or ambiguous receiver cannot collect real complaints', () => {
  for (const endpoint of [' ', 'javascript:alert(1)', 'http://receptor.example.invalid/reclamos', '/api/reclamos', 'https://daconix-os.onrender.com/api/reclamos', 'https://user:secret@receptor.example.invalid/reclamos', 'https://receptor.example.invalid/reclamos?key=secret', 'https://receptor.example.invalid/reclamos#fragment', 'https://localhost/reclamos', 'https://127.0.0.1/reclamos']) {
    assert.equal(complaintReadiness({ ...complete(), reclamosEndpoint: endpoint }).ready, false, endpoint);
  }
});

test('validation reports field names without echoing personal or private configuration', () => {
  const result = complaintReadiness({ ...complete(), correo: 'sensitive-invalid', reclamosEndpoint: 'https://user:secret@example.invalid' });
  assert.equal(result.ready, false);
  assert.ok(result.pending.includes('correo'));
  assert.equal(JSON.stringify(result).includes('sensitive-invalid'), false);
  assert.equal(JSON.stringify(result).includes('secret'), false);
});

test('the published form cannot POST when a URL is set but the provider is incomplete', () => {
  const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '../reclamaciones.html'), 'utf8');
  const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
  let submit, requests = 0;
  const button = {}, mode = {}, state = {};
  const form = { querySelectorAll: () => [button], addEventListener: (_name, fn) => { submit = fn; } };
  vm.runInNewContext(script, {
    window: browserWindow({ reclamosEndpoint: complete().reclamosEndpoint }),
    location: { protocol: 'https:', hostname: 'daconix-web.onrender.com' },
    document: { getElementById: id => ({ rec: form, modo: mode, estado: state, enviar: button })[id] },
    FormData: class { *[Symbol.iterator]() {} },
    fetch: () => { requests++; return Promise.resolve({ ok: false }); }
  });
  submit({ preventDefault() {} });
  assert.equal(requests, 0);
  assert.equal(button.disabled, true);
  assert.equal(mode.hidden, false);
});

for (const receipt of [{ codigo: 123 }, { codigo: {} }, { codigo: ' ' }, { codigo: 'bad\ncode' }, { codigo: 'x'.repeat(129) }]) {
  test('the form preserves input and rejects an invalid receipt: ' + JSON.stringify(receipt), async () => {
    const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path');
    const html = fs.readFileSync(path.join(__dirname, '../reclamaciones.html'), 'utf8');
    const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
    let submit, resets = 0, receiptAttempts = 0, sentOptions;
    const button = {}, mode = {}, state = {};
    const form = { querySelectorAll: () => [button], addEventListener: (_name, fn) => { submit = fn; }, reset: () => { resets++; } };
    vm.runInNewContext(script, {
      window: browserWindow(complete()),
      location: { protocol: 'https:', hostname: 'daconix-web.onrender.com' },
      document: { getElementById: id => ({ rec: form, modo: mode, estado: state, enviar: button })[id], createElement: () => { receiptAttempts++; throw Error('Must not display an invalid receipt'); } },
      FormData: class { *[Symbol.iterator]() { yield ['nombre', 'synthetic']; } },
      AbortController, setTimeout, clearTimeout,
      fetch: (_url, options) => { sentOptions = options; return Promise.resolve({ status: 201, json: () => Promise.resolve(receipt) }); }
    });
    submit({ preventDefault() {} });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(receiptAttempts, 0);
    assert.equal(resets, 0);
    assert.equal(state.hidden, false);
    assert.match(state.textContent, /confirmar/);
    assert.equal(button.disabled, false);
    assert.equal(sentOptions.redirect, 'error');
    assert.equal(sentOptions.credentials, 'omit');
    assert.ok(sentOptions.signal);
  });
}

test('a timed out submission preserves input, releases the button and does not retry automatically', async () => {
  const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '../reclamaciones.html'), 'utf8');
  const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
  let submit, deadline, cleared = false, requests = 0, resets = 0;
  const button = {}, state = {};
  const form = { querySelectorAll: () => [button], addEventListener: (_name, fn) => { submit = fn; }, reset: () => { resets++; } };
  vm.runInNewContext(script, {
    window: browserWindow(complete()),
    location: { protocol: 'https:', hostname: 'public.example.test' },
    document: { getElementById: id => ({ rec: form, modo: {}, estado: state, enviar: button })[id] },
    FormData: class { *[Symbol.iterator]() { yield ['nombre', 'synthetic']; } },
    AbortController,
    setTimeout: (callback, milliseconds) => { assert.equal(milliseconds, 20000); deadline = callback; return 123; },
    clearTimeout: id => { assert.equal(id, 123); cleared = true; },
    fetch: (_url, options) => { requests++; return new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(Error('synthetic timeout')))); }
  });
  submit({ preventDefault() {} });assert.equal(button.disabled, true);deadline();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(requests, 1);assert.equal(resets, 0);assert.equal(button.disabled, false);assert.equal(state.hidden, false);assert.equal(cleared, true);
});
