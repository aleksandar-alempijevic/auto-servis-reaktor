// Project ID and dataset are public; the env vars only exist to point a
// local checkout at another dataset.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "risci43v"
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"
export const apiVersion = "2026-11-01"
