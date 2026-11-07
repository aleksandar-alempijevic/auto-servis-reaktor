import { schemaOrgDay, sortDays } from "@/lib/opening-hours"
import { SITE_URL } from "@/lib/site"
import type { Service, ShopSettings } from "@/sanity/lib/content"

// Google asks for opening times as hh:mm:ss; the Studio stores hh:mm.
const withSeconds = (time: string) => `${time}:00`

// The shop as a schema.org AutoRepair record (d21, d31), so search results can show its
// address, hours, phone, services and the area it serves. Built from the same Sanity content
// the page shows. No ratings or reviews: Google doesn't accept a business's own.
export function autoRepairRecord(settings: ShopSettings, services: Service[]) {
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
        opens: withSeconds(row.opens),
        closes: withSeconds(row.closes),
      })),
    }),
    ...(address && {
      areaServed: [
        { "@type": "City", name: address.city },
        ...(address.district ? [{ "@type": "AdministrativeArea", name: address.district }] : []),
      ],
    }),
    ...(services.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Usluge",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            ...(service.description && { description: service.description }),
          },
        })),
      },
    }),
    ...(sameAs.length > 0 && { sameAs }),
  }
}
