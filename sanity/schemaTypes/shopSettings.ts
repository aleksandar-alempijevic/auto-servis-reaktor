import { defineArrayMember, defineField, defineType } from "sanity"
import { HomeIcon } from "@sanity/icons/Home"
import { parseMapEmbed } from "@/lib/contact"
import { DAYS, belgradeClock, dayTitle, sortDays } from "@/lib/opening-hours"

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/

// Long enough for one sentence, short enough to fit in three lines on a phone.
const ANNOUNCEMENT_MAX = 140

type OpeningHoursRow = { days?: string[]; opens?: string; closes?: string }

// Each day may appear in only one row, and every row must close after it opens,
// so the site can always tell whether the shop is open.
function validateOpeningHours(rows: OpeningHoursRow[] | undefined) {
  const seen = new Set<string>()
  for (const row of rows ?? []) {
    if (row.opens && row.closes && row.closes <= row.opens) {
      return `Vreme zatvaranja (${row.closes}) mora biti posle vremena otvaranja (${row.opens})`
    }
    for (const day of row.days ?? []) {
      if (seen.has(day)) return `${dayTitle(day)} se pojavljuje u više redova`
      seen.add(day)
    }
  }
  return true
}

const timeField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "string",
    description: "Format 09:00",
    validation: (rule) => rule.required().regex(TIME, { name: "vreme" }).error("Upišite vreme kao 09:00"),
  })

export const shopSettings = defineType({
  name: "shopSettings",
  title: "Podaci o servisu",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "contact", title: "Kontakt", default: true },
    { name: "hero", title: "Naslovna" },
    { name: "notice", title: "Obaveštenje" },
    { name: "hours", title: "Radno vreme" },
    { name: "location", title: "Lokacija" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Naziv servisa",
      type: "string",
      group: "contact",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "phone",
      title: "Telefon",
      type: "string",
      group: "contact",
      description: "U međunarodnom formatu, bez razmaka: +381612866416. Na sajtu se prikazuje kao 061 2866 416.",
      validation: (rule) =>
        rule.required().regex(/^\+381\d{8,9}$/, { name: "telefon" }).error("Upišite broj kao +381612866416"),
    }),
    defineField({
      name: "viber",
      title: "Prima poruke na Viber",
      type: "boolean",
      group: "contact",
      initialValue: true,
    }),
    defineField({
      name: "whatsapp",
      title: "Prima poruke na WhatsApp",
      type: "boolean",
      group: "contact",
      initialValue: true,
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "contact",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "facebook",
      title: "Facebook stranica",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "instagram",
      title: "Instagram profil",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "heroHeadline",
      title: "Naslov na vrhu stranice",
      type: "string",
      group: "hero",
      description: "Ako ostane prazno, sajt prikazuje podrazumevani naslov.",
    }),
    defineField({
      name: "heroLine",
      title: "Rečenica ispod naslova",
      type: "string",
      group: "hero",
      description: "Ako ostane prazno, sajt prikazuje podrazumevanu rečenicu.",
    }),
    defineField({
      name: "announcement",
      title: "Tekst obaveštenja",
      type: "string",
      group: "notice",
      description:
        "Kratko obaveštenje na vrhu stranice, na primer o praznicima ili danima kada servis ne radi. Ako ostane prazno, obaveštenje se ne prikazuje.",
      validation: (rule) => rule.max(ANNOUNCEMENT_MAX).error(`Najviše ${ANNOUNCEMENT_MAX} znakova`),
    }),
    defineField({
      name: "announcementUntil",
      title: "Prikazuj do",
      type: "date",
      group: "notice",
      description: "Poslednji dan kada se obaveštenje prikazuje. Ako ostane prazno, prikazuje se dok se tekst ne obriše.",
      options: { dateFormat: "DD.MM.YYYY." },
      // Dates are "2026-12-31", so they compare as text.
      validation: (rule) =>
        rule
          .custom((date: string | undefined) =>
            date && date < belgradeClock(new Date()).date ? "Ovaj datum je prošao, pa se obaveštenje ne prikazuje" : true,
          )
          .warning(),
    }),
    defineField({
      name: "openingHours",
      title: "Radno vreme",
      type: "array",
      group: "hours",
      description: "Jedan red za svaku grupu dana sa istim radnim vremenom. Dani koji nisu navedeni su neradni.",
      validation: (rule) => rule.custom(validateOpeningHours),
      of: [
        defineArrayMember({
          name: "openingHoursRow",
          title: "Radni dani",
          type: "object",
          fields: [
            defineField({
              name: "days",
              title: "Dani",
              type: "array",
              of: [{ type: "string" }],
              options: { list: DAYS, layout: "grid" },
              validation: (rule) => rule.required().min(1),
            }),
            timeField("opens", "Otvara se"),
            timeField("closes", "Zatvara se"),
          ],
          preview: {
            select: { days: "days", opens: "opens", closes: "closes" },
            prepare: ({ days, opens, closes }) => ({
              title: sortDays(days ?? []).map(dayTitle).join(", "),
              subtitle: `${opens ?? "?"} – ${closes ?? "?"}`,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: "address",
      title: "Adresa",
      type: "object",
      group: "location",
      fields: [
        defineField({ name: "street", title: "Ulica i broj", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "district", title: "Opština", type: "string" }),
        defineField({ name: "postalCode", title: "Poštanski broj", type: "string" }),
        defineField({ name: "city", title: "Grad", type: "string", validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: "location",
      title: "Tačka na mapi",
      type: "geopoint",
      group: "location",
      description: "Geografska širina i dužina servisa, za mapu i navigaciju",
    }),
    defineField({
      name: "mapEmbed",
      title: "Google mapa — kod za ugradnju",
      type: "text",
      rows: 3,
      group: "location",
      description:
        "U Google mapama otvorite servis, pa Podeli → Ugradite mapu → Kopiraj HTML, i nalepite ovde. Mora biti isto mesto kao tačka na mapi iznad.",
      validation: (rule) =>
        rule.custom((value?: string) =>
          !value?.trim() || parseMapEmbed(value) ? true : "Nalepite ceo kod iz Google mapa (Podeli → Ugradite mapu)",
        ),
    }),
  ],
})
