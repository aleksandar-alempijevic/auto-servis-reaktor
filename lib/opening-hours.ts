export const DAYS = [
  { title: "Ponedeljak", value: "mon" },
  { title: "Utorak", value: "tue" },
  { title: "Sreda", value: "wed" },
  { title: "Četvrtak", value: "thu" },
  { title: "Petak", value: "fri" },
  { title: "Subota", value: "sat" },
  { title: "Nedelja", value: "sun" },
]

const DAY_ORDER = DAYS.map((d) => d.value)

export const dayTitle = (day: string) => DAYS.find((d) => d.value === day)?.title ?? day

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
    ...sorted.map((r) => ({ days: range(r.days), hours: `${r.opens} – ${r.closes}` })),
    ...(closed.length ? [{ days: range(closed), hours: "Zatvoreno" }] : []),
  ]
}
