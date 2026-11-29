import type { DocumentDefinition } from "sanity"
import { shopSettings } from "./shopSettings"
import { services } from "./services"
import { gallery } from "./gallery"
import { partBrands } from "./partBrands"
import { reviews } from "./reviews"

// Each of these types has exactly one document, whose ID is the type name.
const singletonTypes: DocumentDefinition[] = [shopSettings, services, partBrands, gallery, reviews]

// A singleton's heading in the Studio is its type title ("Usluge"). Without a preview, Sanity
// heads the document with a dump of its first field.
export const schemaTypes = singletonTypes.map((type) => ({ ...type, preview: { prepare: () => ({ title: type.title }) } }))

export const singletons = singletonTypes.map((type) => type.name)
