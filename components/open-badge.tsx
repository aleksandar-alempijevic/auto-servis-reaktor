"use client"

import { describeOpenNow, type OpeningHoursRow } from "@/lib/opening-hours"
import { useShopClock } from "@/lib/use-shop-clock"
import { cn } from "@/lib/utils"

const badge = "inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-semibold leading-4"

// "Otvoreno do 16:00" / "Zatvoreno · otvaramo u 09:00", from the hours in Sanity and the time in Belgrade.
export default function OpenBadge({ hours, className }: { hours: OpeningHoursRow[]; className?: string }) {
  const clock = useShopClock()
  if (hours.length === 0) return null

  // Until the browser knows the time, hold the badge's place without showing a guess.
  if (!clock) return <span aria-hidden="true" className={cn(badge, "w-[141px]", className)} />

  const { open, text } = describeOpenNow(hours, clock)
  return (
    <span className={cn(badge, open ? "bg-open text-open-text" : "bg-closed text-body", className)}>
      <span aria-hidden="true" className={cn("size-2 rounded-full", open ? "bg-open-dot" : "bg-closed-dot")} />
      {text}
    </span>
  )
}
