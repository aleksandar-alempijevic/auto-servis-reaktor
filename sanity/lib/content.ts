import { createImageUrlBuilder } from "@sanity/image-url"
import type { LatLng } from "@/lib/contact"
import type { OpeningHoursRow } from "@/lib/opening-hours"
import { dataset, projectId } from "../env"
import { client } from "./client"
import { GALLERY_QUERY, SERVICES_QUERY, SETTINGS_QUERY } from "./queries"

export type ShopSettings = {
  name: string
  phone: string
  viber?: boolean
  whatsapp?: boolean
  email?: string
  facebook?: string
  instagram?: string
  openingHours?: OpeningHoursRow[]
  address?: { street: string; district?: string; postalCode?: string; city: string }
  location?: LatLng
}

export type Service = { _key: string; title: string; description?: string }

type SanityImage = {
  _key: string
  alt?: string
  asset: { _ref: string }
  crop?: { top: number; bottom: number; left: number; right: number }
  hotspot?: { x: number; y: number }
}

export type GalleryImage = { _key: string; alt?: string; url: string; hotspot?: { x: number; y: number } }

const imageUrl = createImageUrlBuilder({ projectId, dataset })

// Every Sanity read carries this tag and stays cached until the publish webhook
// (app/api/revalidate) expires it.
export const CONTENT_TAG = "sanity"

const sanityFetch = <T>(query: string) => client.fetch<T>(query, {}, { next: { tags: [CONTENT_TAG], revalidate: false } })

export async function getSettings() {
  const data = await sanityFetch<ShopSettings | null>(SETTINGS_QUERY)
  // Every page renders the shop's name and phone, so without this document nothing can render.
  if (!data) throw new Error(`Sanity dataset "${dataset}" has no published "Podaci o servisu" (shopSettings) document`)
  return data
}

export async function getServices() {
  return (await sanityFetch<Service[] | null>(SERVICES_QUERY)) ?? []
}

export async function getGallery(): Promise<GalleryImage[]> {
  const images = (await sanityFetch<SanityImage[] | null>(GALLERY_QUERY)) ?? []
  // The URL carries the editor's crop; the hotspot steers object-position in the thumbnails.
  return images.map((image) => ({
    _key: image._key,
    alt: image.alt,
    url: imageUrl.image(image).url(),
    hotspot: image.hotspot,
  }))
}
