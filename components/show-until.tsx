"use client"

import type React from "react"
import { useShopClock } from "@/lib/use-shop-clock"

// Shows its children through the given day ("2026-12-31"), judged by the date in Belgrade, or
// always when there is no end date (then rendered on the server like any other markup).
// The date is checked in the browser: the page stays cached until the next publish, so a check
// at build time would keep showing an expired notice. With an end date, nothing shows until
// the date is known.
export default function ShowUntil({ until, children }: { until?: string; children: React.ReactNode }) {
  const clock = useShopClock()
  if (!until) return children
  return clock && clock.date <= until ? children : null
}
