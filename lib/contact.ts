// Phone numbers are stored as +381XXXXXXXX(X); links need that form, people read the local one.
const national = (phone: string) => `0${phone.replace(/^\+381/, "")}`

export const formatPhone = (phone: string) => national(phone).replace(/^(\d{3})(\d{3,4})(\d{3})$/, "$1 $2 $3")

export const telHref = (phone: string) => `tel:${phone}`
export const viberHref = (phone: string) => `viber://chat?number=${encodeURIComponent(phone)}`
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/^\+/, "")}`

export type LatLng = { lat: number; lng: number }

export const mapsHref = ({ lat, lng }: LatLng) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
export const mapsDirectionsHref = ({ lat, lng }: LatLng) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
export const mapsEmbedSrc = ({ lat, lng }: LatLng) =>
  `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`
export const mailHref = (email: string) => `mailto:${email}`

export type Address = { street: string; district?: string; postalCode?: string; city: string }

// "short": the street and district ("Čingrijina 28, Zvezdara").
// "city": the line under the street ("11160 Beograd, Zvezdara").
export function formatAddress(address: Address | undefined, part: "short" | "city", separator = ", ") {
  if (!address) return ""
  const pieces =
    part === "short"
      ? [address.street, address.district]
      : [[address.postalCode, address.city].filter(Boolean).join(" "), address.district]
  return pieces.filter(Boolean).join(separator)
}

export type Messenger = "viber" | "whatsapp"

export const MESSENGER_NAMES: Record<Messenger, string> = { viber: "Viber", whatsapp: "WhatsApp" }

// The messengers the shop takes messages on, as ticked in the Studio.
export const messengers = (settings: { viber?: boolean; whatsapp?: boolean }) =>
  (["viber", "whatsapp"] as const).filter((kind) => settings[kind])
