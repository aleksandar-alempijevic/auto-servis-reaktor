"use client"

import { describeOpeningHours, type OpeningHoursRow } from "@/lib/opening-hours"
import { useShopClock } from "@/lib/use-shop-clock"
import { cn } from "@/lib/utils"

// The week's hours, with today's row marked once the browser knows the day in Belgrade.
export default function OpeningHoursTable({ hours }: { hours: OpeningHoursRow[] }) {
  const clock = useShopClock()
  const rows = describeOpeningHours(hours)

  return (
    <dl className="flex flex-col overflow-hidden rounded-xl border border-line">
      {rows.map((row) => {
        const isToday = !!clock && row.dayValues.includes(clock.day)
        const closed = row.hours === "Zatvoreno"
        return (
          <div
            key={row.days}
            className={cn(
              "flex items-center justify-between gap-4 border-b border-line p-4 text-base last:border-b-0 lg:px-5 lg:py-[18px] lg:text-[17px]",
              // Today: a tint, bold text and a red bar on the left edge, none of which changes the row's size.
              isToday && "bg-action-soft font-bold shadow-[inset_4px_0_0_theme(colors.action.DEFAULT)]",
              closed && !isToday && "text-subtle",
            )}
          >
            <dt>
              {row.days}
              {isToday && <span className="sr-only"> (danas)</span>}
            </dt>
            <dd className={cn("whitespace-nowrap", !closed && "font-semibold", isToday && "font-bold")}>{row.hours}</dd>
          </div>
        )
      })}
    </dl>
  )
}
