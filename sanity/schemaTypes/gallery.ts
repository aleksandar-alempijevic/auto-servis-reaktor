import { defineArrayMember, defineField, defineType } from "sanity"
import { ImagesIcon } from "@sanity/icons/Images"

export const gallery = defineType({
  name: "gallery",
  title: "Galerija",
  type: "document",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "images",
      title: "Slike",
      type: "array",
      description: "Prevucite više slika odjednom da ih dodate. Redosled ovde je redosled na sajtu.",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Šta se vidi na slici",
              type: "string",
              description: "Kratko, za slepe korisnike i pretraživače, npr. „Zamena kočionih diskova na Golfu“",
              // A warning, not an error, so a bulk upload can be published before
              // every photo is described.
              validation: (rule) => rule.required().warning("Dodajte kratak opis slike"),
            }),
          ],
        }),
      ],
    }),
  ],
})
