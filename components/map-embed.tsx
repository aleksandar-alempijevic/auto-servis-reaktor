"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"
import { buttonClass } from "@/lib/button-classes"
import { cn } from "@/lib/utils"

// The embedded Google map, loaded only when the visitor asks for it (d32): until then a
// placeholder of the same size with the address and a "Prikaži mapu" button, so no request
// goes to Google (and none of its cookies) with the page.
export default function MapEmbed({ src, title, address }: { src: string; title: string; address?: string }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="h-[210px] overflow-hidden rounded-xl border border-line bg-map lg:h-[300px]">
      {loaded ? (
        <iframe
          // The button that was focused is gone; keep keyboard focus on the map that replaced it.
          ref={(frame) => frame?.focus()}
          src={src}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          title={title}
        ></iframe>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-5 text-center">
          <MapPin aria-hidden="true" className="size-8 text-ink" />
          {address && <p className="text-[15px] font-semibold">{address}</p>}
          <button type="button" className={cn(buttonClass("outline"), "h-11")} onClick={() => setLoaded(true)}>
            Prikaži mapu
          </button>
          <p className="text-xs text-subtle">Mapa se učitava sa Google-a.</p>
        </div>
      )}
    </div>
  )
}
