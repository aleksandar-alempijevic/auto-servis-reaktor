import { revalidateTag } from "next/cache"
import { after } from "next/server"
import type { NextRequest } from "next/server"
import { parseBody } from "next-sanity/webhook"
import { SITE_URL } from "@/lib/site"
import { CONTENT_TAG } from "@/sanity/lib/content"

// Called by a Sanity webhook on every publish. The secret is shared with the
// webhook and lives in SANITY_REVALIDATE_SECRET.
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return new Response("SANITY_REVALIDATE_SECRET is not set", { status: 500 })

  // No eventual-consistency wait: the site reads Sanity's main API, not its CDN.
  const { isValidSignature } = await parseBody(req, secret, false)
  if (!isValidSignature) return new Response("Invalid signature", { status: 401 })

  // Expire now, so the owner sees the change on the next visit rather than one later.
  revalidateTag(CONTENT_TAG, { expire: 0 })

  // Warm the home page once the response has gone out: the expired page is rebuilt for this
  // request rather than for the next visitor, who then gets it from the cache straight away.
  // after() keeps the webhook's 200 from waiting on it, and a failed warm-up changes nothing
  // but who pays for the rebuild.
  after(async () => {
    try {
      const res = await fetch(`${SITE_URL}/`, { cache: "no-store", signal: AbortSignal.timeout(15_000) })
      // Only the rebuild matters, not the page itself.
      await res.body?.cancel()
      if (!res.ok) console.warn(`Warming the home page after a publish got status ${res.status}`)
    } catch (error) {
      console.warn("Warming the home page after a publish failed", error)
    }
  })

  return Response.json({ revalidated: true })
}
