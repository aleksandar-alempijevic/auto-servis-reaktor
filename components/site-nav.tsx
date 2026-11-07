"use client"

import { useCallback, useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import OpenBadge from "@/components/open-badge"
import type { NavItem } from "@/lib/nav"
import type { OpeningHoursRow } from "@/lib/opening-hours"
import { useModal } from "@/lib/use-modal"

// Section links and the open-now badge on desktop; a menu button and a full-screen menu on phones.
export default function SiteNav({ navItems, hours }: { navItems: NavItem[]; hours: OpeningHoursRow[] }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const { dialogRef, openerRef, close } = useModal({ open: menuOpen, onClose: closeMenu })

  // Widening the window to desktop closes the menu, which has no desktop layout.
  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia("(min-width: 1024px)")
    desktop.addEventListener("change", closeMenu)
    return () => desktop.removeEventListener("change", closeMenu)
  }, [menuOpen, closeMenu])

  return (
    <>
      <nav aria-label="Glavni meni" className="hidden items-center gap-7 text-[15px] font-semibold lg:flex">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="py-3 text-white underline-offset-4 hover:underline">
            {item.name}
          </a>
        ))}
        <OpenBadge hours={hours} />
      </nav>

      <button
        type="button"
        className="flex size-11 items-center justify-center rounded-[10px] bg-black/45 text-white lg:hidden"
        aria-expanded={menuOpen}
        aria-controls="meni"
        onClick={(event) => {
          openerRef.current = event.currentTarget
          setMenuOpen(true)
        }}
      >
        <Menu aria-hidden="true" className="size-6" />
        <span className="sr-only">Otvori meni</span>
      </button>

      {menuOpen && (
        <div
          ref={dialogRef}
          id="meni"
          role="dialog"
          aria-modal="true"
          aria-label="Meni"
          className="fixed inset-0 z-50 flex flex-col bg-night text-white lg:hidden"
        >
          <div className="flex justify-end p-2">
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-[10px] text-white"
              onClick={close}
            >
              <X aria-hidden="true" className="size-6" />
              <span className="sr-only">Zatvori meni</span>
            </button>
          </div>
          <nav aria-label="Glavni meni" className="flex flex-col px-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-white/10 py-4 font-display text-4xl font-extrabold uppercase italic leading-none"
                onClick={closeMenu}
              >
                {item.name}
              </a>
            ))}
          </nav>
          <OpenBadge hours={hours} className="mx-5 mt-6 self-start" />
        </div>
      )}
    </>
  )
}
