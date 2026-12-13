# Preparación comercial — 13/12/2026

Los datos del proveedor están pendientes por indicación del titular. No se han inventado razón social, RUC, domicilio, correo legal ni inscripción de banco de datos. La web puede seguir mostrando las demos; este estado no acredita una operación comercial lista.

Pruebas: `node --test tests/company-readiness.test.cjs`. Configuración: `node scripts/check-readiness.cjs`. Antes del lanzamiento comercial: `node scripts/check-readiness.cjs --commercial`; debe salir 0 y revisarse además la documentación con el responsable legal. El chequeo solo comprueba formato y configuración; no verifica SUNAT, registros, vigencia o cumplimiento legal.

El formulario solo habilita la recogida si hay identidad básica completa, receptor HTTPS y confirmación explícita de producción en `assets/empresa.js`. Rechaza el ERP público de demostración como receptor. La confirmación es una guarda operativa, no una validación del servidor. Nunca colocar tokens en esta configuración pública.

Pendiente C5 de Claude: leer su `CONTRATO_RECLAMACIONES.md`, integrar idempotencia/recibo/estado de copia exactamente según la API y probar contra un receptor desechable. No activar el formulario hasta comprobar aislamiento del almacenamiento productivo, permisos, entrega de copia y atención. El indicador permanece en `false`.

Ensayo adicional de navegador: `tests/browser_smoke.py` requiere Playwright Python y un Chromium local (`--browser <ruta>`). Inicia y cierra su propio servidor local en un puerto libre; simula el origen público usando exclusivamente archivos locales. Comprueba bloqueo con proveedor incompleto (cero solicitudes), respuesta inválida sin borrar datos, y constancia ficticia válida con limpieza del formulario. Resultado local en Brave sin sesión de usuario: tres escenarios aprobados, dos POST interceptados de datos ficticios y cero errores de página. Los recursos externos se bloquean y no se envía información real. El CI ejecuta diez pruebas Node; este ensayo de navegador es evidencia local separada.

La respuesta requiere un código de texto no vacío de hasta 128 caracteres sin controles. El envío no sigue redirecciones ni incluye cookies; tiene plazo de 20 segundos, mantiene los campos ante fallos y no reintenta automáticamente. Cinco variantes de constancias inválidas intentaban mostrarse sobre el código anterior; ahora se rechazan. Prueba adicional: agotamiento del plazo con aborto, recuperación del botón y conservación de datos. Ante una respuesta incierta no afirma que el servidor no guardó el registro: la idempotencia y consulta de estado definitivas dependen de C5.

El ayudante de servidor utilizado inicialmente dejó un proceso huérfano en Windows, que cerraba respuestas sin servir la página. Se identificó y detuvo únicamente ese proceso de prueba, y el script ahora controla el servidor dentro del mismo proceso con cierre garantizado. El fallo del primer ensayo ampliado no se contó como aprobado.

Antes de subir valores reales, revisar también los textos de privacidad, términos, bajas y reclamaciones. No sustituir una obligación o registro con un dato ficticio para conseguir verde. La prueba del formulario actual reproduce que una URL por sí sola permitía enviar datos con el proveedor incompleto; después de la guarda no hace ninguna solicitud.
