import { llmsTxt } from "@/lib/llms-txt"
import { getPartBrands, getReviews, getServices, getSettings } from "@/sanity/lib/content"

// Built once and cached like the page; the publish webhook's "sanity" tag refreshes it too.
export const dynamic = "force-static"

export async function GET() {
  const [settings, services, brands, reviews] = await Promise.all([
    getSettings(),
    getServices(),
    getPartBrands(),
    getReviews(),
  ])
  return new Response(llmsTxt({ settings, services, brands, reviews }), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
