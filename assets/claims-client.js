(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DACONIX_CLAIMS = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  function createSubmission(options) {
    var slot = 'daconix-claim-request:' + options.endpoint;
    var key = options.storage.getItem(slot);
    function valid(value) { return typeof value === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(value); }
    if (!valid(key)) {
      key = options.randomId();
      if (!valid(key)) throw new Error('No se pudo preparar el identificador de envío.');
      options.storage.setItem(slot, key);
    }
    return {
      key: function () { return key; },
      complete: function () {
        options.storage.removeItem(slot);
        var next = options.randomId();
        if (!valid(next)) throw new Error('No se pudo preparar otro envío.');
        options.storage.setItem(slot, next);
        key = next;
      }
    };
  }
  function validReceipt(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    var provider = value.proveedor;
    return typeof value.codigo === 'string' && /^LR-\d{4}-\d{6,10}$/.test(value.codigo) &&
      typeof value.recibidoEn === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value.recibidoEn) && Number.isFinite(Date.parse(value.recibidoEn)) &&
      typeof value.repetido === 'boolean' && value.respuesta === 'Pendiente' && value.copiaCorreo === 'no_configurada' &&
      provider && ['razonSocial', 'domicilio'].every(function (key) { return typeof provider[key] === 'string' && provider[key].trim().length > 0 && provider[key].length <= 1000; }) &&
      typeof provider.ruc === 'string' && /^\d{11}$/.test(provider.ruc);
  }
  return { createSubmission: createSubmission, validReceipt: validReceipt };
});
