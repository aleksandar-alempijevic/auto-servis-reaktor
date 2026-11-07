import Image from "next/image"
import BrandIcon from "@/components/brand-icon"
import ContactAction from "@/components/contact-action"
import OpenBadge from "@/components/open-badge"
import { MESSENGER_NAMES, formatAddress, formatPhone, messengers } from "@/lib/contact"
import { cn, container } from "@/lib/utils"
import type { ShopSettings } from "@/sanity/lib/content"
import logoArtwork from "@/public/images/logo-hero.jpg"

// Used until the hero texts are filled in the Studio (Podaci o servisu → Naslovna).
const DEFAULT_HEADLINE = "Auto servis na Zvezdari"
const DEFAULT_LINE = "Mehanika, dijagnostika, elektrika, klime, limarija i farbanje — na jednom mestu."

// The first screen: the logo artwork, with a dark band carrying the headline, the contact
// buttons and the open-now badge. On phones the band sits below the artwork and the
// contact buttons live in the bar at the bottom of the screen. The header lying over the
// artwork is rendered by the page, outside <main>, so it stays the page's banner.
export default function Hero({ settings }: { settings: ShopSettings }) {
  const { phone, openingHours: hours } = settings
  const headline = settings.heroHeadline?.trim() || DEFAULT_HEADLINE
  const line = settings.heroLine?.trim() || DEFAULT_LINE
  const addressLine = formatAddress(settings.address, "short", " · ")

  return (
    <section id="pocetna" className="relative bg-night text-white lg:h-[clamp(600px,100svh,860px)] lg:bg-band">
      <div className="relative h-[clamp(280px,92vw,560px)] lg:absolute lg:inset-0 lg:h-auto">
        <Image
          src={logoArtwork}
          alt="Reaktor auto servis — logo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_46%]"
        />
      </div>

      <div className="lg:absolute lg:inset-x-0 lg:bottom-0 lg:border-t lg:border-white/10 lg:bg-band/[.86]">
        <div className={cn(container, "flex flex-col gap-3.5 py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-[26px]")}>
          <div className="flex flex-col gap-3.5 lg:gap-1.5">
            <OpenBadge hours={hours} className="self-start lg:hidden" />
            <h1 className="text-balance font-display text-[46px] font-extrabold uppercase italic leading-[0.92] tracking-[0.2px] lg:text-[44px] lg:leading-none">
              {headline}
            </h1>
            <p className="text-base leading-normal text-white/80">{line}</p>
            {addressLine && <p className="text-sm text-white/70 lg:hidden">{addressLine}</p>}
          </div>

          <div className="hidden flex-none gap-2.5 lg:flex">
            <ContactAction kind="call" to={phone} variant="primary">
              Pozovite {formatPhone(phone)}
            </ContactAction>
            {messengers(settings).map((kind) => (
              <ContactAction key={kind} kind={kind} to={phone} variant="outline-dark">
                <BrandIcon brand={kind} tone="current" />
                {MESSENGER_NAMES[kind].name}
              </ContactAction>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
