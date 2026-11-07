import { defineQuery } from "next-sanity"

export const SETTINGS_QUERY = defineQuery(`*[_id == "shopSettings"][0]{
  name, heroHeadline, heroLine, announcement, announcementUntil, phone, viber, whatsapp, email, facebook, instagram,
  openingHours[]{days, opens, closes},
  address, location
}`)

export const SERVICES_QUERY = defineQuery(`*[_id == "services"][0].items[]{_key, title, description}`)

export const GALLERY_QUERY = defineQuery(`*[_id == "gallery"][0].images[defined(asset)]{_key, alt, asset, crop, hotspot}`)
