"use client"

import type React from "react"
import { useCallback, useState } from "react"
import { Image } from "next-sanity/image"
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react"
import SectionHeading from "@/components/section-heading"
import { useModal } from "@/lib/use-modal"
import { bleedRight, cn, container, countLabel, gutterRight } from "@/lib/utils"
import type { GalleryImage } from "@/sanity/lib/content"

// The photo viewer's round icon buttons on the dark overlay.
const viewerButton =
  "flex size-11 items-center justify-center rounded-[10px] text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

const FALLBACK_ALT = "Fotografija iz Auto Servisa Reaktor"

// The desktop preview: one tall photo, then a mosaic around it. Each tile's image size
// follows its share of the 4-column width.
const MOSAIC = [
  { className: "row-span-2", sizes: "50vw" },
  { className: "", sizes: "25vw" },
  { className: "", sizes: "25vw" },
  { className: "", sizes: "25vw" },
  { className: "col-span-2", sizes: "50vw" },
  { className: "", sizes: "25vw" },
]

// Crop thumbnails around the hotspot the editor set in the Studio.
const objectPosition = (image: GalleryImage) =>
  image.hotspot ? `${image.hotspot.x * 100}% ${image.hotspot.y * 100}%` : undefined

// `socialCard` (rendered on the server) closes the band, inside its dark background.
export default function Gallery({ images, socialCard }: { images: GalleryImage[]; socialCard?: React.ReactNode }) {
  const [showAll, setShowAll] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const goToPrevious = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
  }, [images.length])

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
  }, [images.length])

  // The arrow keys move between photos while the viewer is open.
  const onKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goToPrevious()
      else if (event.key === "ArrowRight") goToNext()
    },
    [goToPrevious, goToNext],
  )

  const onClose = useCallback(() => setLightboxOpen(false), [])
  const { dialogRef, openerRef, close: closeLightbox } = useModal({ open: lightboxOpen, onClose, onKeyDown })

  if (images.length === 0) return null

  const current = images[currentImageIndex]

  const openLightbox = (index: number, opener: HTMLElement) => {
    openerRef.current = opener
    setCurrentImageIndex(index)
    setLightboxOpen(true)
  }

  const thumbnail = (image: GalleryImage, index: number, className: string, sizes: string) => (
    <button
      type="button"
      className={cn("group relative block overflow-hidden rounded-[10px] bg-white/5 lg:rounded-xl", className)}
      onClick={(event) => openLightbox(index, event.currentTarget)}
      aria-label={`Otvori sliku: ${image.alt ?? FALLBACK_ALT}`}
    >
      <Image
        src={image.url}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        style={{ objectPosition: objectPosition(image) }}
      />
    </button>
  )

  const toggleLabel = showAll ? "Prikaži manje" : `Sve fotografije (${images.length})`
  const toggle = (className: string) => (
    <button
      type="button"
      aria-expanded={showAll}
      aria-controls="galerija-slike"
      onClick={() => setShowAll((value) => !value)}
      className={cn(
        "inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/60 px-[18px] text-[15px] font-semibold text-white transition-colors hover:bg-white/10",
        className,
      )}
    >
      {toggleLabel}
      <ArrowRight aria-hidden="true" className={cn("size-[18px] transition-transform", showAll && "-rotate-90")} />
    </button>
  )

  return (
    <section id="galerija" className="scroll-mt-4 bg-ink text-white">
      <div className={cn(container, "flex flex-col gap-4 py-10 lg:gap-6 lg:py-[72px]")}>
        <div className="flex items-baseline justify-between gap-4">
          <SectionHeading>Iz radionice</SectionHeading>
          <span className="text-[13px] text-dark-subtle lg:hidden">
            {countLabel(images.length, ["fotografija", "fotografije", "fotografija"])}
          </span>
          {toggle("hidden lg:inline-flex")}
        </div>

        <div id="galerija-slike">
          {showAll ? (
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-3">
              {images.map((image, index) => (
                <li key={image._key}>
                  {thumbnail(image, index, "aspect-square w-full", "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw")}
                </li>
              ))}
            </ul>
          ) : (
            <>
              {/* Phones: a row of photos with captions to swipe through. */}
              <ul className={cn(bleedRight, gutterRight, "flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 lg:hidden")}>
                {images.map((image, index) => (
                  <li key={image._key} className="flex w-[250px] flex-none snap-start flex-col gap-2">
                    {thumbnail(image, index, "h-80 w-full", "250px")}
                    {image.alt && <p className="text-[13px] text-dark-text">{image.alt}</p>}
                  </li>
                ))}
              </ul>

              {/* Desktop: the first six photos as a mosaic. */}
              <ul className="hidden grid-cols-4 grid-rows-[204px_204px] gap-3 lg:grid">
                {images.slice(0, MOSAIC.length).map((image, index) => (
                  <li key={image._key} className={MOSAIC[index].className}>
                    {thumbnail(image, index, "h-full w-full", MOSAIC[index].sizes)}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {toggle("self-start lg:hidden")}
        {socialCard}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Galerija"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
        >
          <div className="relative mx-auto w-full max-w-4xl px-4">
            <button
              type="button"
              className={cn(viewerButton, "absolute right-4 top-4 z-10")}
              onClick={closeLightbox}
              aria-label="Zatvori"
            >
              <X aria-hidden="true" className="size-6" />
            </button>

            <div className="relative h-[70vh]">
              <Image src={current.url} alt={current.alt ?? FALLBACK_ALT} fill sizes="(min-width: 896px) 896px, 100vw" className="object-contain" />
            </div>

            <div className="absolute inset-y-0 left-4 flex items-center">
              <button type="button" className={viewerButton} onClick={goToPrevious} aria-label="Prethodna slika">
                <ChevronLeft aria-hidden="true" className="size-8" />
              </button>
            </div>

            <div className="absolute inset-y-0 right-4 flex items-center">
              <button type="button" className={viewerButton} onClick={goToNext} aria-label="Sledeća slika">
                <ChevronRight aria-hidden="true" className="size-8" />
              </button>
            </div>

            <div className="absolute bottom-4 left-0 right-0 px-4 text-center text-white">
              <p className="text-base">{current.alt}</p>
              <p className="text-sm text-dark-text">
                {currentImageIndex + 1} / {images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
