"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Menu, X } from "lucide-react"
import OpenBadge from "@/components/open-badge"
import OpeningHoursTable from "@/components/opening-hours-table"
import type { NavItem } from "@/lib/nav"
import type { OpeningHoursRow } from "@/lib/opening-hours"
import { buttonClass } from "@/lib/button-classes"
import { useModal } from "@/lib/use-modal"
import { DESKTOP_MEDIA_QUERY, cn, gutterX, gutterXTight } from "@/lib/utils"

// "Meni" in the phone contact bar (d28): a panel that slides up from the bottom, within
// reach of the thumb, with the social links (`social`, d29), the section links, the open-now
// badge, the address with its map actions (`children`, rendered on the server) and the
// opening hours. It opens with focus on the first section link; the social links sit above
// it visually but come first only for Shift+Tab. Its close button sits where the bar was.
// The panel is rendered at the end of <body>, outside the bar's "Brzi kontakt" landmark.
export default function PhoneMenu({
  navItems,
  hours,
  social,
  children,
}: {
  navItems: NavItem[]
  hours: OpeningHoursRow[]
  social?: React.ReactNode
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const closeMenu = useCallback(() => setOpen(false), [])
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const { dialogRef, openerRef, close } = useModal({ open, onClose: closeMenu, initialFocusRef: firstLinkRef })

  // Widening the window to desktop closes the panel, which has no desktop layout.
  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia(DESKTOP_MEDIA_QUERY)
    desktop.addEventListener("change", closeMenu)
    return () => desktop.removeEventListener("change", closeMenu)
  }, [open, closeMenu])

  return (
    <>
      <button
        type="button"
        className={cn(buttonClass("bar"), "flex-1")}
        aria-expanded={open}
        onClick={(event) => {
          openerRef.current = event.currentTarget
          setOpen(true)
        }}
      >
        <Menu aria-hidden="true" className="size-[22px]" />
        Meni
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Tapping outside the panel closes it. */}
            <div aria-hidden="true" className="absolute inset-0 bg-black/50 motion-safe:animate-fade-in" onClick={close} />
            <div
              ref={dialogRef}
              id="meni"
              role="dialog"
              aria-modal="true"
              aria-label="Meni"
              className="absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col rounded-t-2xl bg-white text-ink shadow-[0_-6px_18px_rgba(0,0,0,0.12)] motion-safe:animate-sheet-up"
            >
              <div className={cn(gutterX, "flex flex-col gap-6 overflow-y-auto overscroll-contain pb-6 pt-5")}>
                {social}
                <nav aria-label="Glavni meni" className="flex flex-col">
                  {navItems.map((item, index) => (
                    <a
                      key={item.href}
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      className="border-b border-line py-3 font-display text-[32px] font-extrabold uppercase italic leading-none"
                      onClick={close}
                    >
                      {item.name}
                    </a>
                  ))}
                </nav>
                <OpenBadge hours={hours} className="self-start" />
                {children}
                {hours.length > 0 && <OpeningHoursTable hours={hours} />}
              </div>
              <div className={cn(gutterXTight, "border-t border-line pb-[calc(0.875rem+env(safe-area-inset-bottom))] pt-2.5")}>
                <button
                  type="button"
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-[10px] border border-line text-[15px] font-semibold"
                  onClick={close}
                >
                  <X aria-hidden="true" className="size-5" />
                  Zatvori meni
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
