/* Microsoft Clarity solo se carga si la persona lo acepta. La decisión queda en su navegador. */
(function () {
  var ID = 'zqwb0v49tt', CLAVE = 'daconix-analitica';
  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { v ? localStorage.setItem(CLAVE, v) : localStorage.removeItem(CLAVE); } catch (e) {} }
  function cargar() {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.clarity.ms/tag/' + ID;
    document.head.appendChild(s);
    window.clarity('consent');
  }
  function aviso() {
    var d = document.createElement('div');
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Aviso de cookies');
    d.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:200;max-width:560px;margin:0 auto;padding:16px 18px;border-radius:16px;background:var(--card,#FBFAF6);color:var(--ink,#121317);border:1px solid var(--line-2,#ccc);box-shadow:0 18px 40px -18px rgba(0,0,0,.45);font-size:.9rem';
    d.innerHTML = '<p style="margin:0 0 12px">¿Nos dejas medir cómo se usa esta web con Microsoft Clarity? Usa cookies y registra visitas, clics y desplazamientos. <a href="cookies.html" style="text-decoration:underline">Más información</a></p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn--line btn--sm" data-v="si">Aceptar</button><button type="button" class="btn btn--line btn--sm" data-v="no">Rechazar</button></div>';
    d.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      guardar(v);
      d.remove();
      if (v === 'si') cargar();
    });
    document.body.appendChild(d);
  }
  var cambiar = document.querySelector('[data-analitica-cambiar]');
  if (cambiar) cambiar.addEventListener('click', function () {
    if (window.clarity) window.clarity('consent', false);
    guardar(null);
    location.reload();
  });
  if (leer() === 'si') cargar();
  else if (leer() !== 'no') aviso();
})();
