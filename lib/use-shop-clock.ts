"use client"

import { useSyncExternalStore } from "react"
import { belgradeClock, type ShopClock } from "@/lib/opening-hours"

// The page is cached until the next publish, so the time is read in the browser, never at build time.
// Every component using the clock shares one 30-second timer and one visibility listener,
// so it is re-checked every 30 seconds and whenever the tab comes back into view.
const listeners = new Set<() => void>()
let timer: ReturnType<typeof setInterval> | undefined

const notify = () => listeners.forEach((listener) => listener())

const subscribe = (onChange: () => void) => {
  listeners.add(onChange)
  if (listeners.size === 1) {
    timer = setInterval(notify, 30_000)
    document.addEventListener("visibilitychange", notify)
  }
  return () => {
    listeners.delete(onChange)
    if (listeners.size === 0) {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", notify)
    }
  }
}

// The same object until the minute changes, so React re-renders only then.
let last: ShopClock | null = null
const getSnapshot = () => {
  const now = belgradeClock(new Date())
  if (!last || last.date !== now.date || last.minutes !== now.minutes) last = now
  return last
}

// Nothing on the server and during hydration; the browser fills it in right after.
const getServerSnapshot = () => null

export function useShopClock(): ShopClock | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
