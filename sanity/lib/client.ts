import { createClient } from "next-sanity"
import { apiVersion, dataset, projectId } from "../env"

// No API CDN: Next caches every result until the publish webhook expires it, and the
// CDN could hand the rebuild a stale answer that would then stick.
export const client = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" })
