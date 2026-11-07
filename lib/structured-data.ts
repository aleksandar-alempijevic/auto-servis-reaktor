import { schemaOrgDay, sortDays } from "@/lib/opening-hours"
import { SITE_URL } from "@/lib/site"
import type { ShopSettings } from "@/sanity/lib/content"

// The shop as a schema.org AutoRepair record (d21), so search results can show its
// address, hours and phone. Built from the same Sanity settings the page shows.
export function autoRepairRecord(settings: ShopSettings) {
  const { name, phone, address, location, openingHours, facebook, instagram } = settings
  const sameAs = [facebook, instagram].filter(Boolean)

  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${SITE_URL}/#shop`,
    name,
    url: SITE_URL,
    // The logo artwork at its fixed public path, so the address doesn't change between builds.
    image: `${SITE_URL}/images/logo-hero.jpg`,
    telephone: phone,
    ...(address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: address.street,
        postalCode: address.postalCode,
        addressLocality: address.city,
        addressCountry: "RS",
      },
    }),
    ...(location && { geo: { "@type": "GeoCoordinates", latitude: location.lat, longitude: location.lng } }),
    ...(openingHours.length > 0 && {
      openingHoursSpecification: openingHours.map((row) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: sortDays(row.days).map(schemaOrgDay),
        opens: row.opens,
        closes: row.closes,
      })),
    }),
    ...(sameAs.length > 0 && { sameAs }),
  }
}
