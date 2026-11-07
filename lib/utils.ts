import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Serbian counts: 1 usluga, 2–4 usluge, 5+ usluga (11–14 take the last form).
export function countLabel(n: number, [one, few, many]: [string, string, string]) {
  const lastTwo = n % 100
  const last = n % 10
  const word = lastTwo >= 11 && lastTwo <= 14 ? many : last === 1 ? one : last >= 2 && last <= 4 ? few : many
  return `${n} ${word}`
}

// The page's content column: 1200px wide on desktop, 20px side gutters on phones.
export const container = "mx-auto w-full max-w-[1264px] px-5 lg:px-8"
