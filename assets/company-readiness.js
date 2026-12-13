(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DACONIX_READINESS = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  function text(value) { return typeof value === 'string' ? value.trim() : ''; }
  function complaintReadiness(company) {
    var e = company || {}, pending = [];
    ['razonSocial', 'domicilio'].forEach(function (key) { if (!text(e[key])) pending.push(key); });
    if (!/^\d{11}$/.test(text(e.ruc))) pending.push('ruc');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(e.correo))) pending.push('correo');
    if (e.reclamosProduccionConfirmada !== true) pending.push('reclamosProduccionConfirmada');
    try {
      var url = new URL(text(e.reclamosEndpoint));
      var hostname = url.hostname.toLowerCase();
      if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
          hostname === 'daconix-os.onrender.com' || hostname === 'localhost' || hostname.endsWith('.localhost') ||
          hostname.endsWith('.local') || hostname === '[::1]' || /^(0|10|127|169\.254|192\.168)\./.test(hostname) || /^172\.(1[6-9]|2\d|3[01])\./.test(hostname)) throw new Error();
    } catch (_) { pending.push('reclamosEndpoint'); }
    return { ready: pending.length === 0, pending: pending };
  }
  return { complaintReadiness: complaintReadiness };
});
