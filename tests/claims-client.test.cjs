const test = require('node:test'), assert = require('node:assert/strict');
const { createSubmission, validReceipt } = require('../assets/claims-client.js');
test('request keys survive retries and reloads, rotate only after success and store no form data', () => {
  const values = new Map();let generated = 0;
  const options = { endpoint: 'https://synthetic.invalid/public/claims', randomId: () => 'synthetic-request-' + ++generated,
    storage: { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) } };
  const first = createSubmission(options), id = first.key();
  assert.equal(first.key(), id);assert.equal(createSubmission(options).key(), id);assert.equal(generated, 1);
  first.complete();assert.notEqual(first.key(), id);assert.equal(createSubmission(options).key(), first.key());
  assert.equal(values.size, 1);assert.equal([...values.values()][0], first.key());
});
test('a receipt requires the complete persisted server contract', () => {
  const receipt = { codigo: 'LR-2026-000001', recibidoEn: '2026-12-13T20:00:00.000Z', proveedor: { razonSocial: 'Proveedor de prueba', ruc: '20999999981', domicilio: 'Dirección de prueba' }, repetido: false, respuesta: 'Pendiente', copiaCorreo: 'no_configurada' };
  assert.equal(validReceipt(receipt), true);
  for (const change of [{ proveedor: undefined }, { recibidoEn: 'bad' }, { repetido: undefined }, { copiaCorreo: 'enviada' }, { codigo: 'arbitrary' }]) assert.equal(Boolean(validReceipt({ ...receipt, ...change })), false);
});
test('storage failure prevents preparing a submission', () => {
  assert.throws(() => createSubmission({ endpoint: 'synthetic', storage: { getItem() { throw Error('blocked'); } } }));
});
