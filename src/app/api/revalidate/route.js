/**
 * POST /api/revalidate — manual ISR cache purge, guarded by a bearer secret.
 *
 * RECOVERED from deployed module `route-KwoBdUy-.js`, rewritten clean.
 *
 * Original path: src/app/api/revalidate/route.ts
 *
 * Configure REVALIDATION_SECRET (wrangler secret or .dev.vars) and call:
 *   curl -X POST https://<your-worker>/api/revalidate \
 *        -H "Authorization: Bearer $REVALIDATION_SECRET"
 *
 * Note: on the deployment this template was recovered from, the secret was
 * never configured, so the route always answered 500 — the code is kept
 * as-recovered.
 */
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const auth = request.headers.get("Authorization");
    const secret = process.env.REVALIDATION_SECRET;

    if (!secret) {
      return NextResponse.json(
        { error: "Revalidation secret is not configured" },
        { status: 500 },
      );
    }
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    revalidatePath("/", "layout");
    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch {
    return NextResponse.json({ error: "Error revalidating" }, { status: 500 });
  }
}
