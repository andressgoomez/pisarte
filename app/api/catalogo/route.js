import { leerCatalogo } from "../../../lib/catalogo.mjs";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const catalogo = await leerCatalogo();
    return Response.json(catalogo, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    console.error("catalogo", error);
    return Response.json({ error: "No se pudo leer el catálogo." }, { status: 500 });
  }
}
