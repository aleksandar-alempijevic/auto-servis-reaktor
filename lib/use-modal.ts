"use client"

import { useCallback, useEffect, useRef } from "react"

// Shared by the phone menu and the photo viewer. While open: Escape closes, Tab stays
// inside the dialog, the page behind doesn't scroll, and the dialog's first control gets
// focus. Closing through `close` hands focus back to the control recorded in `openerRef`.
// Other keys go to `onKeyDown`.
export function useModal({
  open,
  onClose,
  onKeyDown,
}: {
  open: boolean
  onClose: () => void
  onKeyDown?: (event: KeyboardEvent) => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    onClose()
    openerRef.current?.focus()
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const controls = () => dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      else if (event.key === "Tab") {
        // Wrap from the last control to the first and back.
        const focusable = controls()
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      } else onKeyDown?.(event)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", handleKeyDown)
    controls()[0]?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, close, onKeyDown])

  return { dialogRef, openerRef, close }
}
