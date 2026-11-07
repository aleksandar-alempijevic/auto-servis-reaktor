import { defineArrayMember, defineField, defineType } from "sanity"
import { StarIcon } from "@sanity/icons/Star"

// Good reviews copied from the shop's Google listing, with a link to all of them (d24).
export const reviews = defineType({
  name: "reviews",
  title: "Recenzije",
  type: "document",
  icon: StarIcon,
  fields: [
    defineField({
      name: "googleUrl",
      title: "Link ka Google recenzijama",
      type: "url",
      description: "Adresa stranice sa recenzijama servisa na Google-u. Ako ostane prazno, link se ne prikazuje.",
    }),
    defineField({
      name: "googleRating",
      title: "Ocena na Google-u",
      type: "number",
      description: "Prosečna ocena sa Google-a, sa tačkom, na primer 4.8. Prikazuje se uz broj recenzija kada su oba polja popunjena.",
      validation: (rule) => rule.min(1).max(5).precision(1),
    }),
    defineField({
      name: "googleReviewCount",
      title: "Broj recenzija na Google-u",
      type: "number",
      description: "Ukupan broj recenzija na Google-u, na primer 140.",
      validation: (rule) => rule.integer().min(1),
    }),
    defineField({
      name: "items",
      title: "Recenzije",
      type: "array",
      description: "Redosled ovde je redosled na sajtu. Prevucite red da ga pomerite. Bez recenzija se odeljak ne prikazuje.",
      of: [
        defineArrayMember({
          name: "review",
          title: "Recenzija",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Ime",
              type: "string",
              description: "Samo ime, na primer „Marko“.",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "text",
              title: "Tekst",
              type: "text",
              rows: 4,
              validation: (rule) => [
                rule.required(),
                rule.max(400).warning("Kraće recenzije se bolje čitaju na telefonu"),
              ],
            }),
            defineField({
              name: "rating",
              title: "Ocena (1–5)",
              type: "number",
              initialValue: 5,
              validation: (rule) => rule.required().integer().min(1).max(5),
            }),
          ],
          preview: {
            select: { name: "name", text: "text", rating: "rating" },
            prepare: ({ name, text, rating }) => ({
              title: `${name ?? "?"} · ${"★".repeat(Math.max(0, Math.min(5, Math.round(rating ?? 0))))}`,
              subtitle: text,
            }),
          },
        }),
      ],
    }),
  ],
})
