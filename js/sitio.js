const WA_NUMERO = "5492212233562";

function textoWhatsApp({ modelo = "", medida = "", codigoPostal = "" } = {}) {
  const lineas = [
    "Hola, quiero pedir un presupuesto.",
    `Modelo: ${modelo || "(a definir)"}`,
    `Medida deseada: ${medida || ""}`,
    `Código postal: ${codigoPostal || ""}`,
  ];
  return lineas.join("\n");
}

function urlWhatsApp(datos) {
  return `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(textoWhatsApp(datos))}`;
}

function modeloDesdePagina() {
  return document.body.dataset.modelo || "";
}

function aplicarEnlacesWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    const modelo = el.dataset.modelo || modeloDesdePagina();
    el.setAttribute("href", urlWhatsApp({ modelo }));
    el.setAttribute("rel", "noopener noreferrer");
    el.setAttribute("target", "_blank");
  });
}

function armarMenu() {
  const btn = document.querySelector("[data-menu-btn]");
  const nav = document.querySelector("[data-nav]");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    btn.setAttribute("aria-expanded", String(abierto));
  });
  nav.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      nav.classList.remove("abierto");
      btn.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      nav.classList.remove("abierto");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

function armarFiltros() {
  const chips = document.querySelectorAll("[data-filtro]");
  const tarjetas = document.querySelectorAll("[data-tipo]");
  if (!chips.length) return;
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filtro = chip.dataset.filtro;
      chips.forEach((otro) => otro.setAttribute("aria-pressed", String(otro === chip)));
      tarjetas.forEach((tarjeta) => {
        const mostrar = filtro === "todos" || tarjeta.dataset.tipo === filtro;
        tarjeta.classList.toggle("oculto", !mostrar);
      });
    });
  });
}

function armarFormulario() {
  const form = document.querySelector("[data-form-presupuesto]");
  if (!form) return;
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = new FormData(form);
    const url = urlWhatsApp({
      modelo: String(datos.get("modelo") || modeloDesdePagina()),
      medida: String(datos.get("medida") || "").trim(),
      codigoPostal: String(datos.get("codigoPostal") || "").trim(),
    });
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarEnlacesWhatsApp();
  armarMenu();
  armarFiltros();
  armarFormulario();
});
