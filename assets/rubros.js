/* Selección de demostración: reutiliza data-rc y los recorridos publicados. */
(() => {
  "use strict";
  const profiles = {
    ferreteria: {
      heading: "Que no te falte lo que más vendes",
      description: "Revisa mínimos por almacén, prepara la compra y comprueba cómo la recepción actualiza las existencias.",
      tour: "1,0", label: "Ver reposición y compras",
      message: "Hola, quiero una demo de DACONIX para mi ferretería. Me interesa revisar existencias, reposición y compras."
    },
    distribucion: {
      heading: "Sigue el pedido hasta el cobro",
      description: "Revisa la cotización, confirma el pedido y sigue la entrega, el descuento de stock y el registro del pago.",
      tour: "0,0", label: "Ver del pedido al cobro",
      message: "Hola, quiero una demo de DACONIX para mi distribuidora. Me interesa revisar pedidos, entregas y cobros."
    },
    repuestos: {
      heading: "Ubica tus productos y revisa qué reponer",
      description: "Empieza por el catálogo y las existencias por almacén. Comprueba el recorrido de reposición con los productos de ejemplo.",
      tour: "1,0", label: "Ver existencias y reposición",
      message: "Hola, quiero una demo de DACONIX para mi negocio de repuestos. Me interesa revisar catálogo, almacenes y reposición."
    }
  };
  const buttons = [...document.querySelectorAll("[data-sector]")];
  const heading = document.getElementById("sector-heading");
  const description = document.getElementById("sector-description");
  const tour = document.getElementById("sector-tour");
  const contact = document.getElementById("sector-contact");
  if (!heading || !description || !tour || !contact || !buttons.length) return;
  function choose(id, updateUrl) {
    if (!Object.prototype.hasOwnProperty.call(profiles, id)) return;
    const profile = profiles[id];
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.sector === id));
    heading.textContent = profile.heading;
    description.textContent = profile.description;
    tour.dataset.rc = profile.tour;
    tour.textContent = profile.label;
    const destination = new URL(contact.href, location.href);
    // app.js has already applied the existing business contact.
    if (destination.hostname === "wa.me") {
      destination.searchParams.set("text", profile.message);
      contact.href = destination.href;
    }
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set("rubro", id);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }
  for (const button of buttons) button.addEventListener("click", () => choose(button.dataset.sector, true));
  choose(new URL(location.href).searchParams.get("rubro") || "ferreteria", false);
  addEventListener("popstate", () => choose(new URL(location.href).searchParams.get("rubro") || "ferreteria", false));
})();
