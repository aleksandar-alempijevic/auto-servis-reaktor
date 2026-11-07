import { defineArrayMember, defineField, defineType } from "sanity"
import { WrenchIcon } from "@sanity/icons/Wrench"

export const services = defineType({
  name: "services",
  title: "Usluge",
  type: "document",
  icon: WrenchIcon,
  fields: [
    defineField({
      name: "items",
      title: "Usluge",
      type: "array",
      description: "Redosled ovde je redosled na sajtu. Prevucite red da ga pomerite.",
      of: [
        defineArrayMember({
          name: "service",
          title: "Usluga",
          type: "object",
          fields: [
            defineField({ name: "title", title: "Naziv", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Kratak opis", type: "text", rows: 3 }),
          ],
        }),
      ],
    }),
  ],
})
