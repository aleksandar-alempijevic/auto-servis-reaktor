"use client"

import { type RefObject, useCallback, useEffect, useRef } from "react"

// Shared by the phone menu and the photo viewer. While open: Escape closes, Tab stays
// inside the dialog, the page behind doesn't scroll, and focus moves to `initialFocusRef`
// (the dialog's first control without it). Closing through `close` hands focus back to the
// control recorded in `openerRef`. Other keys go to `onKeyDown`.
export function useModal({
  open,
  onClose,
  onKeyDown,
  initialFocusRef,
}: {
  open: boolean
  onClose: () => void
  onKeyDown?: (event: KeyboardEvent) => void
  initialFocusRef?: RefObject<HTMLElement | null>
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
    const firstFocus = initialFocusRef?.current ?? controls()[0]
    firstFocus?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, close, onKeyDown, initialFocusRef])

  return { dialogRef, openerRef, close }
}
