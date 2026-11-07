// Each day's Studio title, stored value, and the name schema.org uses for it in the shop's search record.
export const DAYS = [
  { title: "Ponedeljak", value: "mon", schemaOrg: "Monday" },
  { title: "Utorak", value: "tue", schemaOrg: "Tuesday" },
  { title: "Sreda", value: "wed", schemaOrg: "Wednesday" },
  { title: "Četvrtak", value: "thu", schemaOrg: "Thursday" },
  { title: "Petak", value: "fri", schemaOrg: "Friday" },
  { title: "Subota", value: "sat", schemaOrg: "Saturday" },
  { title: "Nedelja", value: "sun", schemaOrg: "Sunday" },
]

// "otvaramo u ponedeljak", "otvaramo u sredu"
const DAY_ACCUSATIVE: Record<string, string> = {
  mon: "ponedeljak",
  tue: "utorak",
  wed: "sredu",
  thu: "četvrtak",
  fri: "petak",
  sat: "subotu",
  sun: "nedelju",
}

const DAY_ORDER = DAYS.map((d) => d.value)

export const dayTitle = (day: string) => DAYS.find((d) => d.value === day)?.title ?? day
export const schemaOrgDay = (day: string) => DAYS.find((d) => d.value === day)?.schemaOrg ?? day

// Days are stored in the order they were ticked; show them in week order.
export const sortDays = (days: string[]) => [...days].sort((a, b) => DAY_ORDER.indexOf(a) - DAY_ORDER.indexOf(b))

// Expects days in week order.
const range = (sorted: string[]) => {
  const idx = sorted.map((d) => DAY_ORDER.indexOf(d))
  const consecutive = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1)
  return consecutive && sorted.length > 2
    ? `${dayTitle(sorted[0])} – ${dayTitle(sorted[sorted.length - 1])}`
    : sorted.map(dayTitle).join(", ")
}

export type OpeningHoursRow = { days: string[]; opens: string; closes: string }

// Rows in week order, followed by the days no row covers, shown as closed.
// No rows means the hours are unknown, not that the shop never opens.
export function describeOpeningHours(rows: OpeningHoursRow[]) {
  if (rows.length === 0) return []
  const sorted = rows
    .map((r) => ({ ...r, days: sortDays(r.days) }))
    .sort((a, b) => DAY_ORDER.indexOf(a.days[0]) - DAY_ORDER.indexOf(b.days[0]))
  const covered = new Set(rows.flatMap((r) => r.days))
  const closed = DAY_ORDER.filter((d) => !covered.has(d))
  return [
    ...sorted.map((r) => ({ days: range(r.days), dayValues: r.days, hours: `${r.opens} – ${r.closes}` })),
    ...(closed.length ? [{ days: range(closed), dayValues: closed, hours: "Zatvoreno" }] : []),
  ]
}

// The shop's local time: the date ("2026-11-07"), a day value ("mon") and minutes since midnight.
export type ShopClock = { date: string; day: string; minutes: number }

const belgradeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Belgrade",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
})

export function belgradeClock(date: Date): ShopClock {
  const parts = belgradeFormat.formatToParts(date)
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  return {
    date: `${part("year")}-${part("month")}-${part("day")}`,
    day: part("weekday").toLowerCase(),
    minutes: Number(part("hour")) * 60 + Number(part("minute")),
  }
}

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}

// Whether the shop is open at that moment, as the badge text: "Otvoreno do 16:00" or
// "Zatvoreno · otvaramo sutra u 09:00".
export function describeOpenNow(rows: OpeningHoursRow[], { day, minutes }: ShopClock) {
  const rowFor = (d: string) => rows.find((r) => r.days.includes(d))

  const today = rowFor(day)
  if (today && minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes)) {
    return { open: true, text: `Otvoreno do ${today.closes}` }
  }
  if (today && minutes < toMinutes(today.opens)) {
    return { open: false, text: `Zatvoreno · otvaramo u ${today.opens}` }
  }
  const start = DAY_ORDER.indexOf(day)
  for (let offset = 1; offset <= 7; offset++) {
    const next = DAY_ORDER[(start + offset) % 7]
    const row = rowFor(next)
    if (!row) continue
    const when = offset === 1 ? "sutra" : `u ${DAY_ACCUSATIVE[next]}`
    return { open: false, text: `Zatvoreno · otvaramo ${when} u ${row.opens}` }
  }
  return { open: false, text: "Zatvoreno" }
}
