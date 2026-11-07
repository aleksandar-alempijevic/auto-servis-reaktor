import { MESSENGER_NAMES, formatAddress, formatPhone, mapsHref, messengers } from "@/lib/contact"
import { describeOpeningHours } from "@/lib/opening-hours"
import { REVIEW_COUNT_WORDS, countLabel, formatRating } from "@/lib/utils"
import { SITE_URL } from "@/lib/site"
import type { Reviews, Service, ShopSettings } from "@/sanity/lib/content"

// The shop as an llms.txt file (d31), in the format of https://llmstxt.org: an H1 with the
// name, a blockquote summary, detail paragraphs and lists without headings, then H2 lists of
// links ("Optional" for the ones an agent can skip). Serbian, like the site, with one English
// line for readers who don't read Serbian.
export function llmsTxt({
  settings,
  services,
  brands,
  reviews,
}: {
  settings: ShopSettings
  services: Service[]
  brands: string[]
  reviews: Reviews
}) {
  const { name, phone, email, address, location, facebook, instagram } = settings
  const messengerNames = messengers(settings).map((kind) => MESSENGER_NAMES[kind].name)
  const hours = describeOpeningHours(settings.openingHours)
  const place = formatAddress(address, "area")
  const { googleUrl, googleRating, googleReviewCount } = reviews

  const lines = [
    `# ${name}`,
    "",
    `> ${name} je auto servis${place ? ` (${place})` : ""}.${settings.heroLine ? ` ${settings.heroLine.trim()}` : ""}`,
    "",
    // The English place name, hard-coded: the Studio's is in Serbian ("Beograd").
    `English: ${name} is a car repair shop in ${address?.district ? `${address.district}, ` : ""}Belgrade, Serbia. The details below are in Serbian.`,
    "",
    ...(address ? [`Adresa: ${formatAddress(address, "full")}`] : []),
    `Telefon: ${formatPhone(phone)} (${phone})${messengerNames.length ? `, takođe ${messengerNames.join(" i ")}` : ""}`,
    ...(email ? [`Email: ${email}`] : []),
    "",
    ...(hours.length ? ["Radno vreme:", "", ...hours.map((row) => `- ${row.days}: ${row.hours}`), ""] : []),
    ...(services.length
      ? [
          "Usluge:",
          "",
          ...services.map((service) => `- ${service.title}${service.description ? `: ${service.description}` : ""}`),
          "",
        ]
      : []),
    ...(brands.length ? [`Koristimo proverene delove: ${brands.join(", ")}.`, ""] : []),
    ...(googleRating && googleReviewCount
      ? [`Ocena na Google-u: ${formatRating(googleRating)} od 5 (${countLabel(googleReviewCount, REVIEW_COUNT_WORDS)}).`, ""]
      : []),
    `Zakazivanje: pozovite ${formatPhone(phone)}${
      messengerNames.length ? ` ili pošaljite poruku na ${messengerNames.join(" ili ")} sa markom, modelom i godištem vozila` : ""
    }. Online zakazivanja nema.`,
    "",
    "## Sajt",
    "",
    `- [Početna](${SITE_URL}/): prva strana sa kontaktom i radnim vremenom`,
    ...(services.length ? [`- [Usluge](${SITE_URL}/#usluge)`] : []),
    ...(reviews.items.length ? [`- [Recenzije](${SITE_URL}/#recenzije)`] : []),
    `- [Galerija](${SITE_URL}/#galerija): fotografije iz radionice`,
    ...(hours.length ? [`- [Radno vreme](${SITE_URL}/#radno-vreme)`] : []),
    `- [Kontakt](${SITE_URL}/#kontakt)`,
    "",
    "## Optional",
    "",
    ...(googleUrl ? [`- [Recenzije na Google-u](${googleUrl}): Google profil servisa`] : []),
    ...(location ? [`- [Mapa](${mapsHref(location)}): lokacija na Google mapama`] : []),
    ...(instagram ? [`- [Instagram](${instagram})`] : []),
    ...(facebook ? [`- [Facebook](${facebook})`] : []),
  ]
  return `${lines.join("\n").trimEnd()}\n`
}
