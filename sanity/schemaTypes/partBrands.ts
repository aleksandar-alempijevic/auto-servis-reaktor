import { defineArrayMember, defineField, defineType } from "sanity"
import { TagsIcon } from "@sanity/icons/Tags"

// The parts brands the shop uses, shown as a strip near the services (d25).
export const partBrands = defineType({
  name: "partBrands",
  title: "Proverene marke delova",
  type: "document",
  icon: TagsIcon,
  fields: [
    defineField({
      name: "items",
      title: "Marke",
      type: "array",
      description:
        "Nazivi marki delova koje servis koristi, na primer „Bosch“. Redosled ovde je redosled na sajtu. Bez marki se traka ne prikazuje.",
      validation: (rule) => rule.unique().error("Svaka marka može biti navedena samo jednom"),
      of: [
        defineArrayMember({
          type: "string",
          validation: (rule) =>
            rule.custom((value: string | undefined) => (value?.trim() ? true : "Upišite naziv marke")),
        }),
      ],
    }),
  ],
})
