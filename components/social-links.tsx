import type React from "react"
import BrandIcon from "@/components/brand-icon"
import { instagramHandle } from "@/lib/contact"
import { cn } from "@/lib/utils"

// The shop's Facebook and Instagram, as set in the Studio (d29). Each link shows only when its
// address is filled in.
type Links = { facebook?: string; instagram?: string }

// One social link: the brand's icon, then its label, opening in a new tab.
export function SocialLink({
  brand,
  href,
  iconTone,
  iconClassName,
  className,
  children,
}: {
  brand: "facebook" | "instagram"
  href: string
  iconTone?: "brand" | "current"
  iconClassName?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <BrandIcon brand={brand} tone={iconTone} className={iconClassName} />
      {children}
    </a>
  )
}

// A "PRATITE NAS" row of pill links, at the top of the phone menu. Nothing when neither is set.
export function SocialPills({ facebook, instagram }: Links) {
  if (!facebook && !instagram) return null
  const pill = "flex h-11 items-center gap-2 rounded-full border border-line px-3.5 text-sm font-semibold"

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line pb-3.5">
      <span className="text-[13px] font-bold tracking-[1.4px] text-subtle">PRATITE NAS</span>
      <div className="flex gap-2.5">
        {facebook && (
          <SocialLink brand="facebook" href={facebook} iconClassName="size-5" className={pill}>
            Facebook
          </SocialLink>
        )}
        {instagram && (
          <SocialLink brand="instagram" href={instagram} iconClassName="size-5" className={pill}>
            Instagram
          </SocialLink>
        )}
      </div>
    </div>
  )
}

// A card at the end of the gallery band, pointing to more photos on Instagram. It is about
// Instagram, so it shows only when that link is set; Facebook joins it then.
export function SocialCard({ facebook, instagram }: Links) {
  if (!instagram) return null
  const button = "flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] px-5 text-[15px]"

  return (
    <section
      aria-labelledby="pratite-nas"
      className="flex flex-col gap-3.5 rounded-[14px] border border-white/10 bg-night p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-7"
    >
      <div className="flex flex-col gap-1">
        <h3 id="pratite-nas" className="font-display text-2xl font-extrabold uppercase italic leading-none">
          Još fotografija na Instagramu
        </h3>
        <p className="text-sm text-dark-subtle">Novi radovi, delovi i vozila iz radionice.</p>
      </div>
      {/* Stacked on narrow phones, so the Instagram handle fits on its button. */}
      <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-none">
        <SocialLink
          brand="instagram"
          href={instagram}
          className={cn(button, "bg-white font-bold text-ink sm:flex-[1.3] lg:flex-none")}
        >
          {instagramHandle(instagram)}
        </SocialLink>
        {facebook && (
          <SocialLink
            brand="facebook"
            href={facebook}
            iconTone="current"
            className={cn(button, "border border-dark-line font-semibold text-white hover:bg-white/10 sm:flex-1 lg:flex-none")}
          >
            Facebook
          </SocialLink>
        )}
      </div>
    </section>
  )
}
