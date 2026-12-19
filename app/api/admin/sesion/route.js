import { getIdentity } from "../../../../cursor/identity.js";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const identity = await getIdentity(request);
  return Response.json(
    { ok: identity.verified === true, desarrollo: false },
    { headers: { "cache-control": "private, no-store" } },
  );
}
