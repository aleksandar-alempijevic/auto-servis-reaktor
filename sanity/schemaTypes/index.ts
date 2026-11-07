import { shopSettings } from "./shopSettings"
import { services } from "./services"
import { gallery } from "./gallery"
import { partBrands } from "./partBrands"
import { reviews } from "./reviews"

export const schemaTypes = [shopSettings, services, partBrands, gallery, reviews]

// Each of these types has exactly one document, whose ID is the type name.
export const singletons = [shopSettings.name, services.name, partBrands.name, gallery.name, reviews.name]
