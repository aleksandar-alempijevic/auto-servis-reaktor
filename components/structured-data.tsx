import { autoRepairRecord } from "@/lib/structured-data"
import type { Service, ShopSettings } from "@/sanity/lib/content"

// The shop's search record as JSON-LD. "<" is escaped so text from Sanity can't close the script tag.
export default function StructuredData({ settings, services }: { settings: ShopSettings; services: Service[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(autoRepairRecord(settings, services)).replace(/</g, "\\u003c") }}
    />
  )
}
