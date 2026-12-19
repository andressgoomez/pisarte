const lista = document.querySelector("[data-lista]");
const panel = document.querySelector("[data-panel]");
const login = document.querySelector("[data-login]");
const formAlfombra = document.querySelector("[data-form-alfombra]");
const cajaFotos = document.querySelector("[data-fotos]");
const cajaMedidas = document.querySelector("[data-medidas]");

let catalogo = { alfombras: [] };
let fotos = [];

async function pedir(url, opciones) {
  const respuesta = await fetch(url, { credentials: "same-origin", ...opciones });
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) throw new Error(datos.error || "No se pudo completar.");
  return datos;
}

function aviso(nodo, texto) {
  nodo.hidden = !texto;
  nodo.textContent = texto || "";
}

function mostrarPanel(abierto) {
  login.hidden = abierto;
  panel.hidden = !abierto;
}

function pintarLista() {
  lista.innerHTML = "";
  catalogo.alfombras.forEach((alfombra) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "admin-item";
    boton.innerHTML = `<img src="${alfombra.fotos[0]}" alt="" /><span><strong></strong><span></span></span><span class="btn btn-secundario">Editar</span>`;
    boton.querySelector("strong").textContent = alfombra.nombre;
    const conPrecio = (alfombra.medidas || []).filter((medida) => medida.precio).length;
    boton.querySelector("span span").textContent = conPrecio
      ? `${conPrecio} medida${conPrecio === 1 ? "" : "s"} con precio de venta`
      : "Sin precio cargado: la ficha queda a consulta";
    boton.addEventListener("click", () => abrirFormulario(alfombra));
    lista.appendChild(boton);
  });
}

function pintarFotos() {
  cajaFotos.innerHTML = "";
  fotos.forEach((ruta, indice) => {
    const figura = document.createElement("figure");
    figura.innerHTML = `<img alt="" /><button type="button">Quitar</button>`;
    figura.querySelector("img").src = ruta;
    figura.querySelector("button").addEventListener("click", () => {
      fotos.splice(indice, 1);
      pintarFotos();
    });
    cajaFotos.appendChild(figura);
  });
}

function filaMedida(medida = {}) {
  const fila = document.createElement("div");
  fila.className = "admin-medida";
  fila.innerHTML = `
    <input type="text" data-etiqueta placeholder="Ej: 150 × 100 cm" />
    <input type="number" data-precio min="1" step="1" placeholder="Precio por transferencia, si ya está" />
    <select data-plazo>
      <option value="">Plazo, si ya está</option>
      <option value="10">10 días</option>
      <option value="15">15 días</option>
      <option value="20">20 días</option>
      <option value="25">25 días</option>
    </select>
    <input type="number" data-peso min="0.1" step="0.1" placeholder="Peso del bulto, kg" />
    <input type="number" data-largo min="1" step="0.1" placeholder="Largo, cm" />
    <input type="number" data-ancho min="1" step="0.1" placeholder="Ancho, cm" />
    <input type="number" data-alto min="1" step="0.1" placeholder="Alto, cm" />
    <button class="btn btn-secundario" type="button">Quitar</button>
  `;
  fila.querySelector("[data-etiqueta]").value = medida.etiqueta || "";
  fila.querySelector("[data-precio]").value = medida.precio || "";
  fila.querySelector("[data-plazo]").value = medida.plazoDias || "";
  fila.querySelector("[data-peso]").value = medida.pesoKg || "";
  fila.querySelector("[data-largo]").value = medida.largoCm || "";
  fila.querySelector("[data-ancho]").value = medida.anchoCm || "";
  fila.querySelector("[data-alto]").value = medida.altoCm || "";
  fila.querySelector("button").addEventListener("click", () => fila.remove());
  cajaMedidas.appendChild(fila);
}

function abrirFormulario(alfombra) {
  formAlfombra.hidden = false;
  formAlfombra.querySelector("[data-form-titulo]").textContent = alfombra ? "Editar alfombra" : "Nueva alfombra";
  formAlfombra.id.value = alfombra?.id || "";
  formAlfombra.nombre.value = alfombra?.nombre || "";
  formAlfombra.colores.value = alfombra?.colores || "";
  formAlfombra.nota.value = alfombra?.nota || "";
  formAlfombra.medidaReferencia.value = alfombra?.medidaReferencia || "";
  fotos = [...(alfombra?.fotos || [])];
  pintarFotos();
  cajaMedidas.innerHTML = "";
  (alfombra?.medidas?.length ? alfombra.medidas : [{}]).forEach(filaMedida);
  aviso(formAlfombra.querySelector("[data-aviso-form]"), "");
  formAlfombra.querySelector("[data-ok]").hidden = true;
  formAlfombra.scrollIntoView({ block: "start" });
}

async function cargarCatalogo() {
  catalogo = await pedir("/api/catalogo");
  pintarLista();
}

document.querySelector("[data-form-login]").addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const form = evento.currentTarget;
  try {
    await pedir("/api/admin/entrar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clave: form.clave.value }),
    });
    form.reset();
    aviso(form.querySelector("[data-aviso-login]"), "");
    mostrarPanel(true);
    await cargarCatalogo();
  } catch (error) {
    aviso(form.querySelector("[data-aviso-login]"), error.message);
  }
});

document.querySelector("[data-salir]").addEventListener("click", async () => {
  await pedir("/api/admin/salir", { method: "POST" });
  mostrarPanel(false);
});

document.querySelector("[data-nueva]").addEventListener("click", () => abrirFormulario(null));
document.querySelector("[data-medida]").addEventListener("click", () => filaMedida());
document.querySelector("[data-cancelar]").addEventListener("click", () => {
  formAlfombra.hidden = true;
});

document.querySelector("[data-elegir-foto]").addEventListener("click", () => {
  document.querySelector("[data-foto]").click();
});

document.querySelector("[data-foto]").addEventListener("change", async (evento) => {
  const archivo = evento.target.files[0];
  if (!archivo) return;
  const cuerpo = new FormData();
  cuerpo.append("foto", archivo);
  try {
    const datos = await pedir("/api/admin/foto", { method: "POST", body: cuerpo });
    fotos.push(datos.ruta);
    pintarFotos();
    evento.target.value = "";
  } catch (error) {
    aviso(formAlfombra.querySelector("[data-aviso-form]"), error.message);
  }
});

formAlfombra.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const medidas = [...cajaMedidas.querySelectorAll(".admin-medida")].map((fila) => ({
    etiqueta: fila.querySelector("[data-etiqueta]").value.trim(),
    precio: fila.querySelector("[data-precio]").value.trim(),
    plazoDias: fila.querySelector("[data-plazo]").value.trim(),
    pesoKg: fila.querySelector("[data-peso]").value.trim(),
    largoCm: fila.querySelector("[data-largo]").value.trim(),
    anchoCm: fila.querySelector("[data-ancho]").value.trim(),
    altoCm: fila.querySelector("[data-alto]").value.trim(),
  })).filter((medida) => medida.etiqueta);
  const id = formAlfombra.id.value || formAlfombra.nombre.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const alfombra = {
    id,
    nombre: formAlfombra.nombre.value.trim(),
    colores: formAlfombra.colores.value.trim(),
    nota: formAlfombra.nota.value.trim(),
    medidaReferencia: formAlfombra.medidaReferencia.value.trim(),
    fotos,
    medidas,
  };
  const indice = catalogo.alfombras.findIndex((item) => item.id === id);
  const alfombras = [...catalogo.alfombras];
  if (indice >= 0) alfombras[indice] = alfombra;
  else alfombras.push(alfombra);
  try {
    catalogo = await pedir("/api/admin/catalogo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ alfombras }),
    });
    pintarLista();
    aviso(formAlfombra.querySelector("[data-aviso-form]"), "");
    formAlfombra.querySelector("[data-ok]").hidden = false;
  } catch (error) {
    aviso(formAlfombra.querySelector("[data-aviso-form]"), error.message);
  }
});

pedir("/api/admin/sesion").then(async (sesion) => {
  document.querySelector("[data-desarrollo]").hidden = !sesion.desarrollo;
  if (sesion.ok) {
    mostrarPanel(true);
    await cargarCatalogo();
  }
}).catch(() => {
  aviso(document.querySelector("[data-aviso-login]"), "La administración necesita el servidor de PisArte, no solo la página abierta como archivo.");
});
