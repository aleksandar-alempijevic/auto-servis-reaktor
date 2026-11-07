import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// A rating as Serbians write it: 4.8 → "4,8".
export const formatRating = (rating: number) => rating.toFixed(1).replace(".", ",")

// "140 recenzija", "142 recenzije": the word forms for countLabel.
export const REVIEW_COUNT_WORDS: [string, string, string] = ["recenzija", "recenzije", "recenzija"]

// Serbian counts: 1 usluga, 2–4 usluge, 5+ usluga (11–14 take the last form).
export function countLabel(n: number, [one, few, many]: [string, string, string]) {
  const lastTwo = n % 100
  const last = n % 10
  const word = lastTwo >= 11 && lastTwo <= 14 ? many : last === 1 ? one : last >= 2 && last <= 4 ? few : many
  return `${n} ${word}`
}

// The 20px side gutters on phones, widened to clear a notch in landscape. The page draws edge
// to edge (viewport-fit=cover), so full-bleed backgrounds still reach the screen edges.
const gutterLeft = "pl-[max(1.25rem,env(safe-area-inset-left))]"
export const gutterRight = "pr-[max(1.25rem,env(safe-area-inset-right))]"
export const gutterX = `${gutterLeft} ${gutterRight}`
// The tighter 12px gutters of the phone contact bar and the menu's close row.
export const gutterXTight = "pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))]"
// Pulls a block out over the gutters, for a background that reaches the screen edges.
export const bleedRight = "-mr-[max(1.25rem,env(safe-area-inset-right))]"
export const bleedX = `-ml-[max(1.25rem,env(safe-area-inset-left))] ${bleedRight}`

// The page's content column: 1200px wide on desktop, phone gutters as above.
export const container = `mx-auto w-full max-w-[1264px] ${gutterX} lg:px-8`

// Tailwind's lg breakpoint, where the desktop layout takes over from the phone one.
export const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)"
