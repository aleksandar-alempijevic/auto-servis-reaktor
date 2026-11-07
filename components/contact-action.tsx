import type React from "react"
import {
  mapsDirectionsHref,
  mapsHref,
  telHref,
  viberHref,
  whatsappHref,
} from "@/lib/contact"
import { cn } from "@/lib/utils"

// Every way a visitor reaches the shop goes through ContactAction, so each link's address is
// built in one place and each carries data-contact="<kind>", a stable hook naming what kind
// of contact it is. WhatsApp and the maps open in a new tab; calls and Viber hand over to an app.
const kinds = {
  call: { href: telHref, newTab: false },
  viber: { href: viberHref, newTab: false },
  whatsapp: { href: whatsappHref, newTab: true },
  map: { href: mapsHref, newTab: true },
  directions: { href: mapsDirectionsHref, newTab: true },
}

type Kinds = typeof kinds
type Kind = keyof Kinds
// What each kind links to: the phone number, or the shop's map point.
type Target = { [K in Kind]: Parameters<Kinds[K]["href"]>[0] }
const table: { [K in Kind]: { href: (to: Target[K], message?: string) => string; newTab: boolean } } = kinds

const variants = {
  // Red button: the main action.
  primary:
    "inline-flex h-[52px] items-center justify-center gap-2 rounded-[10px] bg-action px-[22px] text-base font-bold text-white transition-colors hover:bg-action-hover",
  // Outlined button on a dark background.
  "outline-dark":
    "inline-flex h-[52px] items-center rounded-[10px] border border-white/55 px-5 text-base font-semibold text-white transition-colors hover:bg-white/10",
  // Outlined button on a light background.
  outline:
    "inline-flex h-[52px] items-center justify-center gap-2 rounded-[10px] border border-edge bg-white px-5 text-base font-semibold text-ink transition-colors hover:border-ink",
  // A secondary button in the phone contact bar.
  bar: "flex flex-col items-center justify-center gap-[3px] rounded-[10px] border border-line text-xs font-semibold text-ink",
}

export const buttonClass = (variant: keyof typeof variants) => variants[variant]

export default function ContactAction<K extends Kind>({
  kind,
  to,
  message,
  variant,
  label,
  className,
  children,
}: {
  kind: K
  to: Target[K]
  // A message to open the chat with (Viber and WhatsApp only).
  message?: string
  variant?: keyof typeof variants
  // The accessible name, when the visible text alone would be ambiguous.
  label?: string
  className?: string
  children: React.ReactNode
}) {
  const { href, newTab } = table[kind]
  return (
    <a
      href={href(to, message)}
      data-contact={kind}
      aria-label={label}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(variant && variants[variant], className)}
    >
      {children}
    </a>
  )
}
