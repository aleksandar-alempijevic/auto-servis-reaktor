import { shopSettings } from "./shopSettings"
import { services } from "./services"
import { gallery } from "./gallery"

export const schemaTypes = [shopSettings, services, gallery]

// Each of these types has exactly one document, whose ID is the type name.
export const singletons = [shopSettings.name, services.name, gallery.name]
