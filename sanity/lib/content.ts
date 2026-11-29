import { createImageUrlBuilder } from "@sanity/image-url"
import type { Address, LatLng } from "@/lib/contact"
import { navItemsFor } from "@/lib/nav"
import type { OpeningHoursRow } from "@/lib/opening-hours"
import { dataset, projectId } from "../env"
import { client } from "./client"
import { GALLERY_QUERY, PART_BRANDS_QUERY, REVIEWS_QUERY, SERVICES_QUERY, SETTINGS_QUERY } from "./queries"

export type ShopSettings = {
  name: string
  heroHeadline?: string
  heroLine?: string
  announcement?: string
  // The last day the announcement shows, as "2026-12-31".
  announcementUntil?: string
  phone: string
  viber?: boolean
  whatsapp?: boolean
  email?: string
  facebook?: string
  instagram?: string
  // Always a list; empty when no hours are set.
  openingHours: OpeningHoursRow[]
  address?: Address
  location?: LatLng
  // Google's embed HTML (or its src), pasted from Maps' "Embed a map".
  mapEmbed?: string
}

export type Service = { _key: string; title: string; description?: string }

export type Review = { _key: string; name: string; text: string; rating?: number }
export type Reviews = { googleUrl?: string; googleRating?: number; googleReviewCount?: number; items: Review[] }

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

export async function getSettings(): Promise<ShopSettings> {
  const data = await sanityFetch<(Omit<ShopSettings, "openingHours"> & { openingHours?: OpeningHoursRow[] | null }) | null>(
    SETTINGS_QUERY,
  )
  // Every page renders the shop's name and phone, so without this document nothing can render.
  if (!data) throw new Error(`Sanity dataset "${dataset}" has no published "Podaci o servisu" (shopSettings) document`)
  return { ...data, openingHours: data.openingHours ?? [] }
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

export async function getReviews(): Promise<Reviews> {
  const data = await sanityFetch<(Omit<Reviews, "items"> & { items?: Review[] | null }) | null>(REVIEWS_QUERY)
  return { ...data, items: data?.items ?? [] }
}

export async function getPartBrands() {
  return (await sanityFetch<string[] | null>(PART_BRANDS_QUERY)) ?? []
}

// The header's section links, leaving out sections that have nothing to show.
export async function getNavItems() {
  const [settings, services, images] = await Promise.all([getSettings(), getServices(), getGallery()])
  return navItemsFor({ services: services.length, images: images.length, hours: settings.openingHours.length })
}
