# Recorridos por rubro

La página permite elegir Ferreterías, Distribuidoras o Repuestos. Cada opción explica un problema concreto, abre un recorrido existente y prepara la consulta por WhatsApp con el rubro elegido. `?rubro=ferreteria`, `distribucion` o `repuestos` conserva la elección al compartir el enlace. No se crean dominios ni instalaciones separadas.

Se mantienen las capturas reales de la empresa ficticia y se aclara que la reunión valida el alcance. SUNAT sigue excluido de la oferta publicada. Se añaden los enlaces oficiales conocidos de Facebook y LinkedIn en el pie. Los datos legales permanecen pendientes del titular; no se inventa RUC.

Validación: `node --check assets/rubros.js`, `git diff --check` y Playwright en Chromium headless (1366 y 375 px). Los tres selectores actualizan texto, recorrido y CTA; la elección persiste al recargar; no hay desbordamiento horizontal ni errores JavaScript; enlaces sociales presentes. Se rechazaron cookies analíticas en la sesión ficticia de pruebas. No se enviaron mensajes ni formularios.

Entrega para revisión independiente. No publicada en Render.
