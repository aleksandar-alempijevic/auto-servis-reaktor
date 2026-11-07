// The site's public address, for absolute links in metadata, the sitemap and the search record.
// Read on the server only. SITE_URL overrides it; on Vercel, VERCEL_PROJECT_PRODUCTION_URL is the
// project's shortest production custom domain (or its vercel.app domain when it has none), without
// https://, so the site follows the shop's domain once it is added in Vercel.
export const SITE_URL =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "https://v0-auto-servis-reaktor.vercel.app"
