import { requireIdentity } from "../../../../cursor/identity.js";
import { guardarCatalogo } from "../../../../lib/catalogo.mjs";

export const dynamic = "force-dynamic";

function mismoOrigen(request) {
  const sitio = request.headers.get("sec-fetch-site");
  if (sitio) return sitio === "same-origin" || sitio === "none";
  const origen = request.headers.get("origin");
  return Boolean(origen);
}

export async function POST(request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (identity.stage === "preview") {
    return Response.json({ error: "La vista previa no guarda cambios en el catálogo publicado." }, { status: 403 });
  }
  if (!mismoOrigen(request)) {
    return Response.json({ error: "El guardado tiene que salir de la administración." }, { status: 403 });
  }
  const largo = Number(request.headers.get("content-length") || 0);
  if (largo > 1_000_000) {
    return Response.json({ error: "El envío es demasiado grande." }, { status: 400 });
  }
  try {
    const datos = await request.json();
    const catalogo = await guardarCatalogo(datos);
    return Response.json(catalogo, { headers: { "cache-control": "private, no-store" } });
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : "No se pudo guardar.";
    const conocido = /nombre|medida|precio|plazo|peso|bulto|foto|alfombra/i.test(mensaje);
    if (!conocido) console.error("guardar catalogo", error);
    return Response.json({ error: conocido ? mensaje : "No se pudo guardar el catálogo." }, { status: conocido ? 400 : 500 });
  }
}
