"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Image } from "next-sanity/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { GalleryImage } from "@/sanity/lib/content"

const FALLBACK_ALT = "Fotografija iz Auto Servisa Reaktor"

// Crop thumbnails around the hotspot the editor set in the Studio.
const objectPosition = (image: GalleryImage) =>
  image.hotspot ? `${image.hotspot.x * 100}% ${image.hotspot.y * 100}%` : undefined

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const goToPrevious = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
  }, [images.length])

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
  }, [images.length])

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
    openerRef.current?.focus()
  }, [])

  // While open: keyboard navigation, focus inside the dialog, and no page scrolling behind it.
  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox()
      else if (event.key === "ArrowLeft") goToPrevious()
      else if (event.key === "ArrowRight") goToNext()
      else if (event.key === "Tab") {
        // Keep focus inside the dialog: wrap from the last button to the first and back.
        const buttons = dialogRef.current?.querySelectorAll<HTMLElement>("button")
        if (!buttons?.length) return
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKeyDown)
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [lightboxOpen, closeLightbox, goToPrevious, goToNext])

  if (images.length === 0) return null

  const current = images[currentImageIndex]

  const openLightbox = (index: number, opener: HTMLElement) => {
    openerRef.current = opener
    setCurrentImageIndex(index)
    setLightboxOpen(true)
  }

  return (
    <section id="galerija" className="py-12 bg-gray-50 scroll-mt-4">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Galerija</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {images.map((image, index) => (
            <button
              key={image._key}
              type="button"
              className="relative aspect-square rounded-lg overflow-hidden group"
              onClick={(event) => openLightbox(index, event.currentTarget)}
              aria-label={`Otvori sliku: ${image.alt ?? FALLBACK_ALT}`}
            >
              <Image
                src={image.url}
                alt={image.alt ?? FALLBACK_ALT}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                style={{ objectPosition: objectPosition(image) }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Galerija"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
        >
          <div className="relative w-full max-w-4xl mx-auto px-4">
            <Button
              ref={closeButtonRef}
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white z-10"
              onClick={closeLightbox}
              aria-label="Zatvori"
            >
              <X className="h-6 w-6" />
            </Button>

            <div className="relative h-[70vh]">
              <Image src={current.url} alt={current.alt ?? FALLBACK_ALT} fill sizes="(min-width: 896px) 896px, 100vw" className="object-contain" />
            </div>

            <div className="absolute inset-y-0 left-4 flex items-center">
              <Button variant="ghost" size="icon" className="text-white" onClick={goToPrevious} aria-label="Prethodna slika">
                <ChevronLeft className="h-8 w-8" />
              </Button>
            </div>

            <div className="absolute inset-y-0 right-4 flex items-center">
              <Button variant="ghost" size="icon" className="text-white" onClick={goToNext} aria-label="Sledeća slika">
                <ChevronRight className="h-8 w-8" />
              </Button>
            </div>

            <div className="absolute bottom-4 left-0 right-0 text-center text-white">
              <p className="text-base">{current.alt}</p>
              <p className="text-sm text-gray-300">
                {currentImageIndex + 1} / {images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
