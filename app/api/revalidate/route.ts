import { revalidateTag } from "next/cache"
import type { NextRequest } from "next/server"
import { parseBody } from "next-sanity/webhook"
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
  return Response.json({ revalidated: true })
}
