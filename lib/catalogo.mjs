import { randomBytes } from "node:crypto";
import { enTransaccion, sql } from "./db.mjs";

const MEDIDA_RE = /^(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*cm$/i;
const PLAZOS = new Set([10, 15, 20, 25]);
const FOTO_ESTATICA = /^img\/[A-Za-z0-9._/-]+$/;
const FOTO_CARGADA = /^\/api\/fotos\/[a-f0-9]{16}$/;

function numeroOpcional(valor, nombre, minimo, maximo, entero = false) {
  if (valor === "" || valor == null) return null;
  const numero = entero ? Number.parseInt(valor, 10) : Number(String(valor).replace(",", "."));
  if (!Number.isFinite(numero)) throw new Error(`${nombre} tiene que ser un número.`);
  if (numero < minimo || numero > maximo) throw new Error(`${nombre} tiene que estar entre ${minimo} y ${maximo}.`);
  return numero;
}

function medidaValida(etiqueta) {
  const hallazgo = MEDIDA_RE.exec(String(etiqueta || "").trim());
  if (!hallazgo) return false;
  const ancho = Number(hallazgo[1].replace(",", "."));
  const alto = Number(hallazgo[2].replace(",", "."));
  return Math.max(ancho, alto) <= 300 && Math.min(ancho, alto) <= 200;
}

function fotoValida(ruta) {
  if (ruta.includes("..")) return false;
  return FOTO_ESTATICA.test(ruta) || FOTO_CARGADA.test(ruta);
}

export function limpiarCatalogo(datos) {
  const alfombras = [];
  const vistos = new Set();
  const lista = Array.isArray(datos?.alfombras) ? datos.alfombras : [];
  if (lista.length > 40) throw new Error("Hay demasiadas alfombras para guardar de una vez.");
  for (const item of lista) {
    const nombre = String(item?.nombre || "").trim();
    if (!nombre) throw new Error("Cada alfombra necesita un nombre.");
    const ident = String(item?.id || "").trim() || nombre.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(ident) || vistos.has(ident)) {
      throw new Error("Hay un nombre repetido o vacío.");
    }
    vistos.add(ident);
    const fotos = [];
    for (const foto of item?.fotos || []) {
      const ruta = String(foto).trim();
      if (fotoValida(ruta)) fotos.push(ruta);
    }
    if (!fotos.length) throw new Error(`${nombre} necesita al menos una foto.`);
    if (fotos.length > 8) throw new Error(`${nombre} puede tener hasta 8 fotos.`);
    const medidas = [];
    const medidasVistas = new Set();
    for (const medida of item?.medidas || []) {
      const etiqueta = String(medida?.etiqueta || "").trim();
      if (!medidaValida(etiqueta)) throw new Error(`La medida de ${nombre} tiene que entrar en 3 × 2 m.`);
      if (medidasVistas.has(etiqueta)) throw new Error(`La medida ${etiqueta} está repetida en ${nombre}.`);
      medidasVistas.add(etiqueta);
      let precio = medida?.precio;
      if (precio === "" || precio == null) precio = null;
      else {
        precio = Number.parseInt(precio, 10);
        if (!Number.isInteger(precio) || precio <= 0) throw new Error(`El precio de ${nombre} tiene que ser un número mayor a cero.`);
      }
      let plazo = medida?.plazoDias;
      if (plazo === "" || plazo == null) plazo = null;
      else {
        plazo = Number.parseInt(plazo, 10);
        if (!PLAZOS.has(plazo)) throw new Error(`El plazo de ${nombre} tiene que ser 10, 15, 20 o 25 días.`);
      }
      const peso = numeroOpcional(medida?.pesoKg, `El peso de ${nombre}`, 0.1, 50);
      const largo = numeroOpcional(medida?.largoCm, `El largo del bulto de ${nombre}`, 1, 200);
      const ancho = numeroOpcional(medida?.anchoCm, `El ancho del bulto de ${nombre}`, 1, 200);
      const alto = numeroOpcional(medida?.altoCm, `El alto del bulto de ${nombre}`, 1, 200);
      const lados = [largo, ancho, alto].filter((lado) => lado != null);
      if (lados.length === 3 && lados[0] + lados[1] + lados[2] > 300) {
        throw new Error(`El bulto de ${nombre} no puede sumar más de 300 cm.`);
      }
      medidas.push({ etiqueta, precio, plazoDias: plazo, pesoKg: peso, largoCm: largo, anchoCm: ancho, altoCm: alto });
    }
    if (medidas.length > 30) throw new Error(`${nombre} puede tener hasta 30 medidas.`);
    alfombras.push({
      id: ident,
      nombre,
      colores: String(item?.colores || "").trim(),
      nota: String(item?.nota || "").trim(),
      medidaReferencia: String(item?.medidaReferencia || medidas[0]?.etiqueta || "").trim(),
      fotos,
      medidas,
    });
  }
  return { alfombras };
}

export async function leerCatalogo() {
  const alfombras = await sql(
    "select id, nombre, colores, nota, medida_referencia, fotos from alfombras order by orden, id",
  );
  const medidas = await sql(
    "select alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm from medidas order by orden, etiqueta",
  );
  const porId = new Map(alfombras.map((fila) => [fila.id, {
    id: fila.id,
    nombre: fila.nombre,
    colores: fila.colores,
    nota: fila.nota,
    medidaReferencia: fila.medida_referencia,
    fotos: Array.isArray(fila.fotos) ? fila.fotos : JSON.parse(fila.fotos || "[]"),
    medidas: [],
  }]));
  for (const medida of medidas) {
    const alfombra = porId.get(medida.alfombra_id);
    if (!alfombra) continue;
    alfombra.medidas.push({
      etiqueta: medida.etiqueta,
      precio: medida.precio == null ? null : Number(medida.precio),
      plazoDias: medida.plazo_dias == null ? null : Number(medida.plazo_dias),
      pesoKg: medida.peso_kg == null ? null : Number(medida.peso_kg),
      largoCm: medida.largo_cm == null ? null : Number(medida.largo_cm),
      anchoCm: medida.ancho_cm == null ? null : Number(medida.ancho_cm),
      altoCm: medida.alto_cm == null ? null : Number(medida.alto_cm),
    });
  }
  return { alfombras: [...porId.values()] };
}

export async function guardarCatalogo(datos) {
  const limpio = limpiarCatalogo(datos);
  await enTransaccion(async (query) => {
    await query("delete from medidas");
    await query("delete from alfombras");
    for (const [orden, alfombra] of limpio.alfombras.entries()) {
      await query(
        "insert into alfombras (id, nombre, colores, nota, medida_referencia, fotos, orden) values ($1, $2, $3, $4, $5, $6::jsonb, $7)",
        [alfombra.id, alfombra.nombre, alfombra.colores, alfombra.nota, alfombra.medidaReferencia, JSON.stringify(alfombra.fotos), orden],
      );
      for (const [indice, medida] of alfombra.medidas.entries()) {
        await query(
          `insert into medidas (alfombra_id, etiqueta, precio, plazo_dias, peso_kg, largo_cm, ancho_cm, alto_cm, orden)
           values ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [alfombra.id, medida.etiqueta, medida.precio, medida.plazoDias, medida.pesoKg, medida.largoCm, medida.anchoCm, medida.altoCm, indice],
        );
      }
    }
  });
  return leerCatalogo();
}

export function tipoDeFoto(bytes) {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8) return "image/jpeg";
  if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) {
    return "image/webp";
  }
  return null;
}

export async function guardarFoto(bytes) {
  if (!bytes?.length) throw new Error("No llegó ninguna foto.");
  if (bytes.length > 3_000_000) throw new Error("La foto es demasiado grande. Usá una de hasta 3 MB.");
  const tipo = tipoDeFoto(bytes);
  if (!tipo) throw new Error("El archivo no parece una foto JPG, PNG o WEBP.");
  const id = randomBytes(8).toString("hex");
  await sql("insert into fotos (id, tipo, datos) values ($1, $2, $3)", [id, tipo, Buffer.from(bytes).toString("base64")]);
  return { ruta: `/api/fotos/${id}` };
}

export async function leerFoto(id) {
  if (!/^[a-f0-9]{16}$/.test(id)) return null;
  const filas = await sql("select tipo, datos from fotos where id = $1", [id]);
  if (!filas[0]) return null;
  return { tipo: filas[0].tipo, bytes: Buffer.from(filas[0].datos, "base64") };
}
