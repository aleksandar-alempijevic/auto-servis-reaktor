// Phone numbers are stored as +381XXXXXXXX(X); links need that form, people read the local one.
const national = (phone: string) => `0${phone.replace(/^\+381/, "")}`

export const formatPhone = (phone: string) => national(phone).replace(/^(\d{3})(\d{3,4})(\d{3})$/, "$1 $2 $3")

export const telHref = (phone: string) => `tel:${phone}`
// A message, when given, opens the chat with it filled in. WhatsApp documents ?text= for that.
// Viber documents pre-filled text only for business accounts; draft= is the community form and
// unverified, and if Viber ignores it the chat still opens, empty.
export const viberHref = (phone: string, message?: string) =>
  `viber://chat?number=${encodeURIComponent(phone)}${message ? `&draft=${encodeURIComponent(message)}` : ""}`
export const whatsappHref = (phone: string, message?: string) =>
  `https://wa.me/${phone.replace(/^\+/, "")}${message ? `?text=${encodeURIComponent(message)}` : ""}`

// The booking message a visitor sends, completed with their car (d22).
export const BOOKING_MESSAGE = "Dobar dan! Želim da zakažem termin za servis. Vozilo (marka, model, godište): "

export type LatLng = { lat: number; lng: number }

export const mapsHref = ({ lat, lng }: LatLng) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
export const mapsDirectionsHref = ({ lat, lng }: LatLng) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`

// Google's documented keyless embed (Maps → Share → Embed a map, d18): an iframe whose src
// carries an opaque pb= code for the place. The Studio field takes the whole HTML or just the src.
const EMBED_SRC = /^https:\/\/www\.google\.com\/maps\/embed\?pb=!\S+$/
// The pb= code carries the label language of whoever copied it (!1s<lang>!2s<region>), and
// Serbian there means Cyrillic. sr-Latn keeps street names in the site's Latin script.
const EMBED_LANGUAGE = /(!1s)[A-Za-z]{2,3}(?:-[A-Za-z0-9]+)*(!2s[a-z]{2})(?=!|$)/g

// The embed's src, read between its own quotes; undefined unless it is a Google embed with its code.
// The Studio validates with this too, so a value it accepts is one the site can use.
export function parseMapEmbed(embed?: string | null) {
  const value = embed?.trim()
  if (!value) return undefined
  const src = value.match(/\bsrc=(["'])(.*?)\1/)?.[2] ?? value
  return EMBED_SRC.test(src) ? src : undefined
}

export const mapsEmbedSrc = (embed?: string | null) => parseMapEmbed(embed)?.replace(EMBED_LANGUAGE, "$1sr-Latn$2")
export const mailHref = (email: string) => `mailto:${email}`

export type Address = { street: string; district?: string; postalCode?: string; city: string }

// "short": the street and district ("Čingrijina 28, Zvezdara").
// "city": the line under the street ("11050 Beograd, Zvezdara").
// "full": both ("Čingrijina 28, 11050 Beograd, Zvezdara").
// "area": the district and city ("Zvezdara, Beograd").
export function formatAddress(address: Address | undefined, part: "short" | "city" | "full" | "area", separator = ", ") {
  if (!address) return ""
  const cityLine = [[address.postalCode, address.city].filter(Boolean).join(" "), address.district]
  const pieces = {
    short: [address.street, address.district],
    city: cityLine,
    full: [address.street, ...cityLine],
    area: [address.district, address.city],
  }[part]
  return pieces.filter(Boolean).join(separator)
}

export type Messenger = "viber" | "whatsapp"

// Each messenger's name, and its genitive for "preko Vibera" / "preko WhatsApp-a".
export const MESSENGER_NAMES: Record<Messenger, { name: string; genitive: string }> = {
  viber: { name: "Viber", genitive: "Vibera" },
  whatsapp: { name: "WhatsApp", genitive: "WhatsApp-a" },
}

// The messengers the shop takes messages on, as ticked in the Studio.
export const messengers = (settings: { viber?: boolean; whatsapp?: boolean }) =>
  (["viber", "whatsapp"] as const).filter((kind) => settings[kind])

// Instagram paths that are not profiles (posts, reels and the like).
const INSTAGRAM_NON_PROFILE = new Set(["p", "reel", "reels", "tv", "stories", "explore", "accounts"])

// "@autoservis_reaktor" from "https://www.instagram.com/autoservis_reaktor/". Anything that
// isn't a profile address, or isn't an address at all, gives "Instagram".
export function instagramHandle(url: string) {
  try {
    const name = new URL(url).pathname.split("/").filter(Boolean)[0]
    if (name && /^[A-Za-z0-9._]+$/.test(name) && !INSTAGRAM_NON_PROFILE.has(name)) return `@${name}`
  } catch {
    // Not a valid URL.
  }
  return "Instagram"
}
