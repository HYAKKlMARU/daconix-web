# Preparación comercial — 13/12/2026

Los datos del proveedor están pendientes por indicación del titular. No se han inventado razón social, RUC, domicilio, correo legal ni inscripción de banco de datos. La web puede seguir mostrando las demos; este estado no acredita una operación comercial lista.

Pruebas: `node --test tests/company-readiness.test.cjs`. Configuración: `node scripts/check-readiness.cjs`. Antes del lanzamiento comercial: `node scripts/check-readiness.cjs --commercial`; debe salir 0 y revisarse además la documentación con el responsable legal. El chequeo solo comprueba formato y configuración; no verifica SUNAT, registros, vigencia o cumplimiento legal.

El formulario solo habilita la recogida si hay identidad básica completa, receptor HTTPS y confirmación explícita de producción en `assets/empresa.js`. Rechaza el ERP público de demostración como receptor. La confirmación es una guarda operativa, no una validación del servidor. Nunca colocar tokens en esta configuración pública.

Pendiente C5 de Claude: leer su `CONTRATO_RECLAMACIONES.md`, integrar idempotencia/recibo/estado de copia exactamente según la API y probar contra un receptor desechable. No activar el formulario hasta comprobar aislamiento del almacenamiento productivo, permisos, entrega de copia y atención. El indicador permanece en `false`.

Ensayo adicional de navegador: `tests/browser_smoke.py` requiere Playwright Python y un Chromium local (`--browser <ruta>`). Con un servidor estático en 127.0.0.1:8768, simula el origen público usando exclusivamente los archivos locales, añade un endpoint ficticio con proveedor incompleto y comprueba botón bloqueado, aviso visible, cero solicitudes al receptor y cero errores de página. Resultado local en Brave sin sesión de usuario: los cuatro controles pasaron. Los recursos externos se bloquean y no se envía información real. El CI de la web ejecuta las cuatro pruebas Node; este ensayo de navegador es evidencia local separada.

Antes de subir valores reales, revisar también los textos de privacidad, términos, bajas y reclamaciones. No sustituir una obligación o registro con un dato ficticio para conseguir verde. La prueba del formulario actual reproduce que una URL por sí sola permitía enviar datos con el proveedor incompleto; después de la guarda no hace ninguna solicitud.
