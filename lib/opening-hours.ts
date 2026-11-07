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
