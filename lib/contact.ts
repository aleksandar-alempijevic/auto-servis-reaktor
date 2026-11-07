// Phone numbers are stored as +381XXXXXXXX(X); links need that form, people read the local one.
const national = (phone: string) => `0${phone.replace(/^\+381/, "")}`

export const formatPhone = (phone: string) => national(phone).replace(/^(\d{3})(\d{3,4})(\d{3})$/, "$1 $2 $3")

export const telHref = (phone: string) => `tel:${phone}`
export const viberHref = (phone: string) => `viber://chat?number=${encodeURIComponent(phone)}`
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/^\+/, "")}`

export type LatLng = { lat: number; lng: number }

export const mapsHref = ({ lat, lng }: LatLng) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
export const mapsEmbedSrc = ({ lat, lng }: LatLng) =>
  `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`
