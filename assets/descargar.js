// Ventana de descarga. INSTALAR queda vacío hasta que exista la página de
// instalación en internet; mientras tanto no se descarga nada.
(() => {
  const INSTALAR = "";
  const PASOS = {
    windows: ["Windows", ["Pulsa Instalar cuando el navegador lo pregunte.", "Queda el icono en tu escritorio e inicio.", "Ábrelo e ingresa con tu usuario."]],
    android: ["Android", ["Pulsa Instalar cuando Chrome lo pregunte.", "Queda el icono en tu pantalla de inicio.", "Ábrelo e ingresa con tu usuario."]],
    iphone: ["iPhone", ["En Safari, pulsa Compartir.", "Elige «Agregar a inicio».", "Abre el icono e ingresa con tu usuario."]],
    mac: ["Mac", ["En Safari, abre Archivo y elige «Agregar al Dock»; en Chrome, pulsa Instalar.", "Queda el icono en tu Dock.", "Ábrelo e ingresa con tu usuario."]],
  };
  const ventana = document.getElementById("descargarVentana");
  const info = ventana.querySelector(".dlw__info");
  const opciones = [...ventana.querySelectorAll(".dlw__tile")];

  const elegir = (os) => {
    const [nombre, pasos] = PASOS[os];
    opciones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.os === os)));
    info.innerHTML = `<b>${nombre}</b><ol>${pasos.map((p) => `<li>${p}</li>`).join("")}</ol>` +
      (INSTALAR ? "" : '<p class="dlw__soon">La descarga se activará muy pronto.</p>');
    info.hidden = false;
    if (INSTALAR) window.open(`${INSTALAR}?equipo=${os}`, "_blank", "noopener");
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-descargar]")) {
      e.preventDefault();
      opciones.forEach((b) => b.setAttribute("aria-pressed", "false"));
      info.hidden = true;
      ventana.showModal();
    }
  });
  ventana.addEventListener("click", (e) => {
    const opcion = e.target.closest(".dlw__tile");
    if (opcion) elegir(opcion.dataset.os);
    // La × o un clic fuera de la ventana la cierran.
    else if (e.target === ventana || e.target.closest(".dlw__x")) ventana.close();
  });
})();
