import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

// The Studio and the webhook endpoint are not for search engines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
