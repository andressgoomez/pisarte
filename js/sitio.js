const WA_NUMERO = "5492212233562";

const MEDIDAS = [
  { etiqueta: "60 × 40 cm", ancho: 60, alto: 40 },
  { etiqueta: "50 × 70 cm", ancho: 50, alto: 70 },
  { etiqueta: "90 × 60 cm", ancho: 90, alto: 60 },
  { etiqueta: "120 × 60 cm", ancho: 120, alto: 60 },
  { etiqueta: "120 × 80 cm", ancho: 120, alto: 80 },
  { etiqueta: "100 × 100 cm", ancho: 100, alto: 100 },
  { etiqueta: "120 × 100 cm", ancho: 120, alto: 100 },
  { etiqueta: "150 × 100 cm", ancho: 150, alto: 100 },
  { etiqueta: "160 × 100 cm", ancho: 160, alto: 100 },
  { etiqueta: "180 × 120 cm", ancho: 180, alto: 120 },
  { etiqueta: "150 × 150 cm", ancho: 150, alto: 150 },
  { etiqueta: "185 × 90 cm", ancho: 185, alto: 90 },
  { etiqueta: "200 × 130 cm", ancho: 200, alto: 130 },
  { etiqueta: "200 × 150 cm", ancho: 200, alto: 150 },
  { etiqueta: "220 × 145 cm", ancho: 220, alto: 145 },
  { etiqueta: "200 × 180 cm", ancho: 200, alto: 180 },
  { etiqueta: "240 × 160 cm", ancho: 240, alto: 160 },
];

const MODELOS = {
  tendencia: {
    nombre: "Tendencia",
    medida: "120 × 100 cm",
    colores: "Rosa y rojo",
    nota: "También hay una versión fucsia y beige roca, en 120 × 80 cm.",
    imagen: "img/ejemplos/tendencia-taller.png",
  },
  tinta: {
    nombre: "Tinta",
    medida: "160 × 100 cm",
    colores: "Blanco y negro, con manchas orgánicas",
    nota: "",
    imagen: "img/ejemplos/tinta-taller.png",
  },
  "gambito-xl": {
    nombre: "Gambito XL",
    medida: "185 × 90 cm",
    colores: "Damero",
    nota: "",
    imagen: "img/ejemplos/gambito-xl-taller.png",
  },
  acido: {
    nombre: "Ácido",
    medida: "150 × 100 cm",
    colores: "Ondas rosa y azul intenso",
    nota: "",
    imagen: "img/ejemplos/acido-taller.png",
  },
  marco: {
    nombre: "Marco",
    medida: "120 × 100 cm",
    colores: "Negro y beige",
    nota: "",
    imagen: "img/ejemplos/marco-taller.png",
  },
  chicle: {
    nombre: "Chicle",
    medida: "200 × 150 cm",
    colores: "Damero rosa con manchas",
    nota: "",
    imagen: "img/ejemplos/chicle-taller.png",
  },
};

function prefiereMenosMovimiento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function areaM2(ancho, alto) {
  return (ancho * alto) / 10000;
}

function plazoDeMedida(etiqueta) {
  const medida = MEDIDAS.find((item) => item.etiqueta === etiqueta);
  if (!medida) {
    return "El plazo se confirma según la medida: unos 10 a 15 días hasta 1,5 m² y unos 15 a 20 días si es más grande, desde el inicio de elaboración.";
  }
  const grande = areaM2(medida.ancho, medida.alto) > 1.5;
  const rango = grande ? "15 a 20 días" : "10 a 15 días";
  return `Tiempo aproximado: ${rango}, desde el inicio de elaboración. No incluye la espera hasta el turno ni el correo.`;
}

function codigoPostalValido(valor) {
  const limpio = valor.trim().toUpperCase().replace(/\s+/g, "");
  return /^\d{4}$/.test(limpio) || /^[A-Z]\d{4}[A-Z]{3}$/.test(limpio);
}

function fechaArgentina(valor) {
  if (!valor) return "";
  const [anio, mes, dia] = valor.split("-");
  if (!anio || !mes || !dia) return valor;
  return `${dia}/${mes}/${anio}`;
}

function hoyISO() {
  const ahora = new Date();
  const mes = String(ahora.getMonth() + 1).padStart(2, "0");
  const dia = String(ahora.getDate()).padStart(2, "0");
  return `${ahora.getFullYear()}-${mes}-${dia}`;
}

function textoWhatsApp({ modelo = "", medida = "", codigoPostal = "", destino = "", fecha = "" } = {}) {
  const lineas = [
    "Hola, quiero pedir un presupuesto.",
    `Modelo: ${modelo || "(a definir)"}`,
    `Medida deseada: ${medida || ""}`,
    `Código postal: ${codigoPostal || ""}`,
  ];
  if (destino) lineas.push(`Para: ${destino}`);
  if (destino === "regalo" && fecha) lineas.push(`La necesito antes del: ${fechaArgentina(fecha)}`);
  return lineas.join("\n");
}

function urlWhatsApp(datos) {
  return `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(textoWhatsApp(datos))}`;
}

function aplicarEnlacesWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", urlWhatsApp({ modelo: el.dataset.modelo || "" }));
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
    if (evento.key === "Escape" && !document.querySelector("[data-ficha]")?.open) {
      nav.classList.remove("abierto");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

function mostrarAviso(form, texto) {
  const aviso = form.querySelector("[data-aviso]") || form.closest("[data-ficha]")?.querySelector("[data-aviso]");
  if (!aviso) return;
  aviso.hidden = !texto;
  aviso.textContent = texto || "";
}

function sincronizarFecha(form) {
  const regalo = form.querySelector('input[name="destino"][value="regalo"]');
  const campo = form.querySelector("[data-campo-fecha]");
  const fecha = form.querySelector('input[name="fecha"]');
  if (!campo || !fecha) return;
  const esRegalo = Boolean(regalo && regalo.checked);
  campo.hidden = !esRegalo;
  fecha.required = esRegalo;
  fecha.min = hoyISO();
  if (!esRegalo) fecha.value = "";
}

function datosDeFormulario(form) {
  const datos = new FormData(form);
  return {
    modelo: String(datos.get("modelo") || "").trim(),
    medida: String(datos.get("medida") || "").trim(),
    codigoPostal: String(datos.get("codigoPostal") || "").trim(),
    destino: String(datos.get("destino") || "").trim(),
    fecha: String(datos.get("fecha") || "").trim(),
  };
}

function validarPedido(form, datos) {
  if (!datos.medida) return "Elegí una medida.";
  if (!datos.codigoPostal) return "Completá el código postal.";
  if (!codigoPostalValido(datos.codigoPostal)) return "Revisá el código postal. Usá 4 números, por ejemplo 1900.";
  if (datos.destino === "regalo" && !datos.fecha) return "Si es para regalo, decinos antes de qué fecha la necesitás.";
  if (datos.destino === "regalo" && datos.fecha < hoyISO()) return "La fecha del regalo tiene que ser de hoy en adelante.";
  return "";
}

function armarFormulario(form, alEnviar) {
  if (!form) return;
  form.querySelectorAll('input[name="destino"]').forEach((radio) => {
    radio.addEventListener("change", () => sincronizarFecha(form));
  });
  sincronizarFecha(form);
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = datosDeFormulario(form);
    const error = validarPedido(form, datos);
    if (error) {
      mostrarAviso(form, error);
      return;
    }
    mostrarAviso(form, "");
    window.open(urlWhatsApp(datos), "_blank", "noopener,noreferrer");
    if (alEnviar) alEnviar();
  });
}

function llenarMedidas(select, preferida) {
  select.innerHTML = "";
  const vacia = document.createElement("option");
  vacia.value = "";
  vacia.textContent = "Elegí una medida";
  select.appendChild(vacia);
  MEDIDAS.forEach((medida) => {
    const opcion = document.createElement("option");
    opcion.value = medida.etiqueta;
    opcion.textContent = medida.etiqueta;
    select.appendChild(opcion);
  });
  const otra = document.createElement("option");
  otra.value = "Otra medida, dentro de 3 × 1,80 m";
  otra.textContent = "Otra medida, dentro de 3 × 1,80 m";
  select.appendChild(otra);
  if (preferida && [...select.options].some((opcion) => opcion.value === preferida)) {
    select.value = preferida;
  }
}

function armarFicha() {
  const dialogo = document.querySelector("[data-ficha]");
  if (!dialogo) return;
  const form = dialogo.querySelector("[data-form-ficha]");
  const select = dialogo.querySelector("[data-ficha-select]");
  const plazo = dialogo.querySelector("[data-ficha-plazo]");
  let abridor = null;

  function actualizarPlazo() {
    plazo.textContent = select.value
      ? plazoDeMedida(select.value)
      : "Elegí una medida para ver el tiempo aproximado de producción.";
  }

  function abrir(id, origen) {
    const modelo = MODELOS[id];
    if (!modelo) return;
    abridor = origen || null;
    dialogo.querySelector("[data-ficha-nombre]").textContent = modelo.nombre;
    dialogo.querySelector("[data-ficha-medida]").textContent = modelo.medida;
    dialogo.querySelector("[data-ficha-colores]").textContent = modelo.colores;
    dialogo.querySelector("[data-ficha-modelo]").value = modelo.nombre;
    const imagen = dialogo.querySelector("[data-ficha-img]");
    imagen.src = modelo.imagen;
    imagen.alt = `Estudio de ejemplo del modelo ${modelo.nombre}. No es una foto de una alfombra de PisArte.`;
    const nota = dialogo.querySelector("[data-ficha-nota]");
    nota.hidden = !modelo.nota;
    nota.textContent = modelo.nota;
    llenarMedidas(select, modelo.medida);
    actualizarPlazo();
    form.querySelector('input[name="destino"][value="para mí"]').checked = true;
    form.querySelector('input[name="codigoPostal"]').value = "";
    sincronizarFecha(form);
    mostrarAviso(form, "");
    if (typeof dialogo.showModal === "function") dialogo.showModal();
    else dialogo.setAttribute("open", "");
    document.body.classList.add("ficha-abierta");
    dialogo.scrollTop = 0;
    dialogo.querySelector(".ficha-cerrar").focus();
  }

  function cerrar() {
    if (dialogo.open) dialogo.close();
    document.body.classList.remove("ficha-abierta");
    if (abridor) abridor.focus();
  }

  select.addEventListener("change", actualizarPlazo);
  armarFormulario(form);

  document.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-abrir]");
    if (!boton) return;
    const origen = document.querySelector(`.modelos [data-abrir="${boton.dataset.abrir}"]`) || boton;
    abrir(boton.dataset.abrir, origen);
  });

  dialogo.addEventListener("close", () => {
    document.body.classList.remove("ficha-abierta");
  });

  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) cerrar();
  });

  const hash = window.location.hash.replace("#modelo-", "");
  if (MODELOS[hash]) abrir(hash);
}

function armarCarrusel() {
  const carrusel = document.querySelector("[data-carrusel]");
  const pista = document.querySelector("[data-pista]");
  const marco = carrusel?.querySelector(".carrusel-ventana");
  const grupo = pista?.querySelector("[data-grupo]");
  if (!carrusel || !pista || !marco || !grupo) return;

  const copia = grupo.cloneNode(true);
  copia.setAttribute("aria-hidden", "true");
  copia.removeAttribute("data-grupo");
  copia.querySelectorAll("button").forEach((boton) => {
    boton.tabIndex = -1;
  });
  pista.appendChild(copia);

  const total = grupo.querySelectorAll(".lamina").length;
  const espera = 1600;
  let indice = 0;
  let paso = 0;
  let timer = 0;
  let pausado = false;
  let arrastrando = false;
  let inicioX = 0;
  let ultimoX = 0;
  let huboArrastre = false;

  function visibles() {
    if (window.innerWidth < 760) return 1;
    if (window.innerWidth < 1100) return 2;
    return 4;
  }

  function medir() {
    const gap = 14;
    const cantidad = visibles();
    const ancho = (marco.clientWidth - gap * (cantidad - 1)) / cantidad;
    pista.querySelectorAll(".lamina").forEach((lamina) => {
      lamina.style.width = `${ancho}px`;
    });
    paso = ancho + gap;
    colocar(false);
  }

  function colocar(animar, desplazamiento = 0) {
    carrusel.classList.toggle("sin-transicion", !animar || prefiereMenosMovimiento());
    pista.style.transform = `translateX(${-indice * paso + desplazamiento}px)`;
  }

  function normalizar() {
    if (indice >= total) indice -= total;
    if (indice < 0) indice += total;
  }

  function avanzar(direccion) {
    if (direccion < 0 && indice === 0) {
      indice = total;
      colocar(false);
      window.requestAnimationFrame(() => {
        indice = total - 1;
        colocar(true);
      });
      return;
    }
    indice += direccion;
    colocar(true);
  }

  pista.addEventListener("transitionend", (evento) => {
    if (evento.target !== pista || evento.propertyName !== "transform") return;
    if (indice >= total || indice < 0) {
      normalizar();
      colocar(false);
    }
  });

  function programar() {
    window.clearTimeout(timer);
    if (prefiereMenosMovimiento()) return;
    timer = window.setTimeout(() => {
      if (!pausado && !arrastrando && !document.body.classList.contains("ficha-abierta") && !document.hidden) {
        avanzar(1);
      }
      programar();
    }, indice === 0 && pista.dataset.arranque !== "1" ? 900 : espera + 1050);
    pista.dataset.arranque = "1";
  }

  function pausarUnRato() {
    pausado = true;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      pausado = false;
      programar();
    }, 4200);
  }

  carrusel.querySelector("[data-carrusel-prev]")?.addEventListener("click", () => {
    pausarUnRato();
    avanzar(-1);
  });
  carrusel.querySelector("[data-carrusel-next]")?.addEventListener("click", () => {
    pausarUnRato();
    avanzar(1);
  });

  carrusel.addEventListener("mouseenter", () => {
    pausado = true;
  });
  carrusel.addEventListener("mouseleave", () => {
    if (!arrastrando) {
      pausado = false;
      programar();
    }
  });
  carrusel.addEventListener("focusin", () => {
    pausado = true;
  });
  carrusel.addEventListener("focusout", (evento) => {
    if (!carrusel.contains(evento.relatedTarget)) {
      pausado = false;
      programar();
    }
  });

  marco.addEventListener("dragstart", (evento) => evento.preventDefault());
  marco.addEventListener("pointerdown", (evento) => {
    if (evento.pointerType === "mouse" && evento.button !== 0) return;
    arrastrando = true;
    huboArrastre = false;
    inicioX = evento.clientX;
    ultimoX = evento.clientX;
    pausado = true;
    normalizar();
    carrusel.classList.add("arrastrando");
    marco.setPointerCapture?.(evento.pointerId);
    colocar(false);
  });

  marco.addEventListener("pointermove", (evento) => {
    if (!arrastrando) return;
    ultimoX = evento.clientX;
    const delta = ultimoX - inicioX;
    if (Math.abs(delta) > 6) huboArrastre = true;
    colocar(false, delta);
  });

  function soltar(evento) {
    if (!arrastrando) return;
    const delta = (evento.clientX || ultimoX) - inicioX;
    arrastrando = false;
    carrusel.classList.remove("arrastrando");
    if (Math.abs(delta) < 36) {
      colocar(true);
    } else if (delta < 0) {
      avanzar(1);
    } else {
      avanzar(-1);
    }
    pausarUnRato();
  }

  marco.addEventListener("pointerup", soltar);
  marco.addEventListener("pointercancel", soltar);

  carrusel.addEventListener("click", (evento) => {
    if (!huboArrastre) return;
    evento.preventDefault();
    evento.stopPropagation();
    huboArrastre = false;
  }, true);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) programar();
  });

  window.addEventListener("resize", medir);
  medir();
  programar();
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarEnlacesWhatsApp();
  armarMenu();
  armarCarrusel();
  armarFicha();
  armarFormulario(document.querySelector("[data-form-presupuesto]"));
});
