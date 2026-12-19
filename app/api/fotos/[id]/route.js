import { leerFoto } from "../../../../lib/catalogo.mjs";

export const dynamic = "force-dynamic";

export async function GET(_request, { params }) {
  const { id } = await params;
  const foto = await leerFoto(id);
  if (!foto) return new Response("No encontrado", { status: 404 });
  return new Response(foto.bytes, {
    headers: {
      "content-type": foto.tipo,
      "cache-control": "private, max-age=3600",
      "x-content-type-options": "nosniff",
    },
  });
}
