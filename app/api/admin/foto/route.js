import { requireIdentity } from "../../../../cursor/identity.js";
import { guardarFoto } from "../../../../lib/catalogo.mjs";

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
    return Response.json({ error: "La foto tiene que salir de la administración." }, { status: 403 });
  }
  try {
    const form = await request.formData();
    const archivo = form.get("foto");
    if (!archivo || typeof archivo.arrayBuffer !== "function") {
      return Response.json({ error: "No llegó ninguna foto." }, { status: 400 });
    }
    const bytes = new Uint8Array(await archivo.arrayBuffer());
    const guardada = await guardarFoto(bytes);
    return Response.json(guardada, { headers: { "cache-control": "private, no-store" } });
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : "No se pudo guardar la foto.";
    const conocido = /foto|archivo|grande/i.test(mensaje);
    if (!conocido) console.error("guardar foto", error);
    return Response.json({ error: conocido ? mensaje : "No se pudo guardar la foto." }, { status: conocido ? 400 : 500 });
  }
}
