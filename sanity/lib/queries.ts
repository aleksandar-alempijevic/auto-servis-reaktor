import { defineQuery } from "next-sanity"

export const SETTINGS_QUERY = defineQuery(`*[_id == "shopSettings"][0]{
  name, heroHeadline, heroLine, announcement, announcementUntil, phone, viber, whatsapp, email, facebook, instagram,
  openingHours[]{days, opens, closes},
  address, location, mapEmbed
}`)

export const SERVICES_QUERY = defineQuery(`*[_id == "services"][0].items[]{_key, title, description}`)

export const GALLERY_QUERY = defineQuery(`*[_id == "gallery"][0].images[defined(asset)]{_key, alt, asset, crop, hotspot}`)

export const REVIEWS_QUERY = defineQuery(`*[_id == "reviews"][0]{googleUrl, googleRating, googleReviewCount, "items": items[defined(name) && defined(text)]{_key, name, text, rating}}`)

export const PART_BRANDS_QUERY = defineQuery(`*[_id == "partBrands"][0].items[defined(@) && @ != ""]`)
