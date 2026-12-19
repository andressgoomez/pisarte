const WA_NUMERO = "5492212233562";

const MEDIDAS = [
  { etiqueta: "60 × 40 cm", ancho: 60, alto: 40 },
  { etiqueta: "50 × 70 cm", ancho: 50, alto: 70 },
  { etiqueta: "90 × 60 cm", ancho: 90, alto: 60 },
  { etiqueta: "120 × 60 cm", ancho: 120, alto: 60 },
  { etiqueta: "120 × 80 cm", ancho: 120, alto: 80 },
  { etiqueta: "100 × 100 cm", ancho: 100, alto: 100 },
  { etiqueta: "150 × 100 cm", ancho: 150, alto: 100 },
  { etiqueta: "180 × 120 cm", ancho: 180, alto: 120 },
  { etiqueta: "150 × 150 cm", ancho: 150, alto: 150 },
  { etiqueta: "200 × 130 cm", ancho: 200, alto: 130 },
  { etiqueta: "220 × 145 cm", ancho: 220, alto: 145 },
  { etiqueta: "200 × 180 cm", ancho: 200, alto: 180 },
  { etiqueta: "240 × 160 cm", ancho: 240, alto: 160 },
  { etiqueta: "200 × 200 cm", ancho: 200, alto: 200 },
  { etiqueta: "250 × 200 cm", ancho: 250, alto: 200 },
  { etiqueta: "280 × 200 cm", ancho: 280, alto: 200 },
  { etiqueta: "300 × 200 cm", ancho: 300, alto: 200 },
];

let MODELOS = {};
let CATALOGO = [];

function prefiereMenosMovimiento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function medidaCargada(modelo, etiqueta) {
  return (modelo?.medidas || []).find((item) => item.etiqueta === etiqueta) || null;
}

function ladosDeMedida(etiqueta) {
  const hallazgo = String(etiqueta || "").match(/(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*cm/i);
  if (!hallazgo) return null;
  return [Number(hallazgo[1].replace(",", ".")), Number(hallazgo[2].replace(",", "."))];
}

function medidaEntra(etiqueta) {
  const lados = ladosDeMedida(etiqueta);
  if (!lados) return false;
  return Math.max(lados[0], lados[1]) <= 300 && Math.min(lados[0], lados[1]) <= 200;
}

function plazoPorLado(etiqueta) {
  if (!medidaEntra(etiqueta)) return null;
  const largo = Math.max(...ladosDeMedida(etiqueta));
  if (largo <= 100) return 10;
  if (largo <= 150) return 15;
  if (largo <= 200) return 20;
  return 25;
}

function plazoDeMedida(modelo, etiqueta) {
  if (!etiqueta) return "Elegí una medida para ver el plazo aproximado.";
  const plazo = medidaCargada(modelo, etiqueta)?.plazoDias || plazoPorLado(etiqueta);
  if (!plazo) return "El plazo aproximado de esta medida se confirma por WhatsApp.";
  return `Plazo aproximado: ${plazo} días, desde el inicio de elaboración. No incluye la espera hasta el turno ni el correo.`;
}

function textoPlazoWhatsApp(modelo, etiqueta) {
  const plazo = medidaCargada(modelo, etiqueta)?.plazoDias || plazoPorLado(etiqueta);
  return plazo ? `aproximado, ${plazo} días` : "aproximado, se confirma por WhatsApp";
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

function formatearPrecio(valor) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(valor);
}

function precioDesde(modelo) {
  const precios = (modelo?.medidas || []).map((medida) => medida.precio).filter((precio) => precio > 0);
  if (!precios.length) return "";
  return `Desde ${formatearPrecio(Math.min(...precios))}`;
}

function precioDeMedida(modelo, etiqueta) {
  const medida = (modelo?.medidas || []).find((item) => item.etiqueta === etiqueta);
  return medida && medida.precio ? medida.precio : null;
}

function textoPrecio(modelo, etiqueta) {
  if (!etiqueta) return "Elegí una medida para ver el precio estimativo.";
  const precio = precioDeMedida(modelo, etiqueta);
  if (!precio) return "Precio estimativo: a consulta. Lo confirmamos por WhatsApp.";
  return `Precio estimativo por transferencia: ${formatearPrecio(precio)}. Lo confirmamos por WhatsApp.`;
}

function textoWhatsApp({ modelo = "", medida = "", codigoPostal = "", destino = "", fecha = "", precio = "", plazo = "" } = {}) {
  const lineas = [
    "Hola, quiero reservar por WhatsApp.",
    `Modelo: ${modelo || "(a definir)"}`,
    `Tamaño: ${medida || ""}`,
    `Precio estimativo por transferencia: ${precio || "a consulta"}`,
  ];
  if (plazo) lineas.push(`Plazo ${plazo}`);
  if (codigoPostal) lineas.push(`Código postal: ${codigoPostal}`);
  lineas.push("Envío: se confirma por WhatsApp");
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
    precio: String(datos.get("precio") || "").trim(),
    plazo: String(datos.get("plazo") || "").trim() || textoPlazoWhatsApp(null, String(datos.get("medida") || "").trim()),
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

function medidasDeModelo(modelo) {
  const etiquetas = modelo?.medidas?.length
    ? modelo.medidas.map((medida) => medida.etiqueta)
    : MEDIDAS.map((medida) => medida.etiqueta);
  return etiquetas.filter((etiqueta) => {
    if (!medidaEntra(etiqueta)) return false;
    if (!modelo?.medidas?.length) return true;
    return Boolean(precioDeMedida(modelo, etiqueta));
  });
}

function llenarMedidas(select, preferida, modelo) {
  select.innerHTML = "";
  const vacia = document.createElement("option");
  vacia.value = "";
  vacia.textContent = "Elegí una medida";
  select.appendChild(vacia);
  medidasDeModelo(modelo).forEach((etiqueta) => {
    const opcion = document.createElement("option");
    opcion.value = etiqueta;
    opcion.textContent = etiqueta;
    select.appendChild(opcion);
  });
  const otra = document.createElement("option");
  otra.value = "Otra medida, dentro de 3 × 2 m";
  otra.textContent = "Otra medida, dentro de 3 × 2 m";
  select.appendChild(otra);
  if (preferida && [...select.options].some((opcion) => opcion.value === preferida)) {
    select.value = preferida;
  }
}

function modeloDesdeCatalogo(item) {
  return {
    id: item.id,
    nombre: item.nombre,
    medida: item.medidaReferencia || item.medidas?.[0]?.etiqueta || "",
    colores: item.colores || "",
    nota: item.nota || "",
    imagen: item.fotos?.[0] || "",
    fotos: item.fotos || [],
    medidas: item.medidas || [],
  };
}

function tarjetaCarrusel(modelo) {
  const boton = document.createElement("button");
  boton.className = "lamina";
  boton.type = "button";
  boton.dataset.abrir = modelo.id;
  boton.innerHTML = `<img alt="" width="1000" height="780" /><span class="lamina-datos"><span class="ejemplo">Estudio de ejemplo</span><strong></strong><span></span><span class="precio-card"></span></span>`;
  boton.querySelector("img").src = modelo.imagen;
  boton.querySelector("strong").textContent = modelo.nombre;
  boton.querySelector(".lamina-datos span:nth-child(3)").textContent = `${modelo.medida}${modelo.colores ? " · " + modelo.colores : ""}`;
  boton.querySelector(".precio-card").textContent = precioDesde(modelo);
  return boton;
}

function tarjetaModelo(modelo) {
  const boton = document.createElement("button");
  boton.className = "modelo";
  boton.type = "button";
  boton.dataset.abrir = modelo.id;
  boton.id = `modelo-${modelo.id}`;
  boton.innerHTML = `<span class="modelo-muestra"><img alt="" width="1000" height="780" /></span><span class="modelo-datos"><span class="estado">Por encargo</span><strong></strong><span class="meta"></span><span class="precio-card"></span><span class="ejemplo">Estudio de ejemplo</span></span>`;
  boton.querySelector("img").src = modelo.imagen;
  boton.querySelector("strong").textContent = modelo.nombre;
  boton.querySelector(".meta").textContent = `${modelo.medida}${modelo.colores ? " · " + modelo.colores : ""}`;
  boton.querySelector(".precio-card").textContent = precioDesde(modelo);
  return boton;
}

async function cargarCatalogo() {
  try {
    const respuesta = await fetch("/api/catalogo", { cache: "no-store" });
    if (!respuesta.ok) return;
    const datos = await respuesta.json();
    CATALOGO = (datos.alfombras || []).map(modeloDesdeCatalogo);
    MODELOS = Object.fromEntries(CATALOGO.map((modelo) => [modelo.id, modelo]));
    const grupo = document.querySelector("[data-grupo]");
    const grilla = document.querySelector(".modelos");
    if (grupo && CATALOGO.length) {
      grupo.innerHTML = "";
      CATALOGO.forEach((modelo) => grupo.appendChild(tarjetaCarrusel(modelo)));
    }
    if (grilla && CATALOGO.length) {
      grilla.innerHTML = "";
      CATALOGO.forEach((modelo) => grilla.appendChild(tarjetaModelo(modelo)));
    }
  } catch (error) {
    CATALOGO = [];
  }
}

function armarFicha() {
  const dialogo = document.querySelector("[data-ficha]");
  if (!dialogo) return;
  const form = dialogo.querySelector("[data-form-ficha]");
  const select = dialogo.querySelector("[data-ficha-select]");
  const plazo = dialogo.querySelector("[data-ficha-plazo]");
  const precio = dialogo.querySelector("[data-ficha-precio]");
  const precioPie = dialogo.querySelector("[data-ficha-precio-pie]");
  const precioCampo = dialogo.querySelector("[data-ficha-precio-valor]");
  const plazoCampo = dialogo.querySelector("[data-ficha-plazo-valor]");
  let abridor = null;
  let modeloAbierto = null;

  function pintarMedidasFicha() {
    const caja = dialogo.querySelector("[data-ficha-medidas]");
    if (!caja) return;
    caja.replaceChildren();
    [...select.options].forEach((opcion) => {
      if (!opcion.value) return;
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "medida-chip";
      boton.dataset.medida = opcion.value;
      boton.textContent = opcion.value.startsWith("Otra medida") ? "Otra medida" : opcion.value;
      boton.setAttribute("aria-pressed", String(select.value === opcion.value));
      boton.addEventListener("click", () => {
        select.value = opcion.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      });
      caja.appendChild(boton);
    });
  }

  function marcarMedidasFicha() {
    dialogo.querySelectorAll(".medida-chip").forEach((boton) => {
      boton.setAttribute("aria-pressed", String(boton.dataset.medida === select.value));
    });
  }

  function actualizarPlazo() {
    marcarMedidasFicha();
    plazo.textContent = plazoDeMedida(modeloAbierto, select.value);
    const texto = textoPrecio(modeloAbierto, select.value);
    if (precio) precio.textContent = texto;
    if (precioPie) precioPie.textContent = texto;
    if (precioCampo) {
      const valor = precioDeMedida(modeloAbierto, select.value);
      precioCampo.value = valor ? formatearPrecio(valor) : "a consulta";
    }
    if (plazoCampo) plazoCampo.value = select.value ? textoPlazoWhatsApp(modeloAbierto, select.value) : "";
  }

  function abrir(id, origen) {
    const modelo = MODELOS[id];
    if (!modelo) return;
    modeloAbierto = modelo;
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
    llenarMedidas(select, modelo.medida, modelo);
    pintarMedidasFicha();
    actualizarPlazo();
    form.querySelector('input[name="destino"][value="para mí"]').checked = true;
    form.querySelector('input[name="codigoPostal"]').value = "";
    sincronizarFecha(form);
    mostrarAviso(form, "");
    const scrollY = window.scrollY;
    if (typeof dialogo.showModal === "function") dialogo.showModal();
    else dialogo.setAttribute("open", "");
    document.body.classList.add("ficha-abierta");
    dialogo.scrollTop = 0;
    dialogo.querySelector(".ficha-cerrar").focus({ preventScroll: true });
    window.scrollTo(0, scrollY);
  }

  function cerrar() {
    const scrollY = window.scrollY;
    if (dialogo.open) dialogo.close();
    document.body.classList.remove("ficha-abierta");
    if (abridor) abridor.focus({ preventScroll: true });
    window.scrollTo(0, scrollY);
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

  const ventana = carrusel.querySelector(".carrusel-ventana");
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
    if (window.innerWidth < 760) return 3;
    if (window.innerWidth < 1100) return 5;
    return 6;
  }

  function profundidad() {
    const laminas = pista.querySelectorAll(".lamina");
    if (prefiereMenosMovimiento()) {
      laminas.forEach((lamina) => {
        lamina.style.removeProperty("--giro");
        lamina.style.removeProperty("--fondo");
      });
      return;
    }
    const caja = ventana.getBoundingClientRect();
    const centro = caja.left + caja.width / 2;
    laminas.forEach((lamina) => {
      const r = lamina.getBoundingClientRect();
      const desvio = (r.left + r.width / 2 - centro) / Math.max(caja.width, 1);
      const giro = Math.max(-8, Math.min(8, desvio * -12));
      const fondo = Math.max(0, 28 - Math.abs(desvio) * 64);
      lamina.style.setProperty("--giro", `${giro.toFixed(2)}deg`);
      lamina.style.setProperty("--fondo", `${fondo.toFixed(1)}px`);
    });
  }

  let seguimiento = 0;
  function seguirProfundidad(ms) {
    window.cancelAnimationFrame(seguimiento);
    if (prefiereMenosMovimiento()) {
      profundidad();
      return;
    }
    const fin = performance.now() + ms;
    const paso = () => {
      profundidad();
      if (performance.now() < fin) seguimiento = window.requestAnimationFrame(paso);
    };
    seguimiento = window.requestAnimationFrame(paso);
  }

  function medir() {
    const gap = 14;
    const cantidad = visibles();
    const ancho = (ventana.clientWidth - gap * (cantidad - 1)) / cantidad;
    pista.querySelectorAll(".lamina").forEach((lamina) => {
      lamina.style.width = `${ancho}px`;
    });
    paso = ancho + gap;
    colocar(false);
  }

  function colocar(animar, desplazamiento = 0) {
    const conMovimiento = animar && !prefiereMenosMovimiento();
    carrusel.classList.toggle("sin-transicion", !conMovimiento);
    pista.style.transform = `translateX(${-indice * paso + desplazamiento}px)`;
    if (conMovimiento) seguirProfundidad(1100);
    else profundidad();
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
    } else {
      profundidad();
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

document.addEventListener("DOMContentLoaded", async () => {
  aplicarEnlacesWhatsApp();
  armarMenu();
  await cargarCatalogo();
  armarCarrusel();
  armarFicha();
  armarFormulario(document.querySelector("[data-form-presupuesto]"));
});
