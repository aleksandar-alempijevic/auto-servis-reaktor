import Image from "next/image"
import Link from "next/link"
import Announcement from "@/components/announcement"
import ContactAction from "@/components/contact-action"
import SiteNav from "@/components/site-nav"
import { formatAddress } from "@/lib/contact"
import type { NavItem } from "@/lib/nav"
import { cn, container } from "@/lib/utils"
import type { ShopSettings } from "@/sanity/lib/content"
import wordmark from "@/public/images/wordmark.jpg"

// The page's banner. On the home page it lies over the logo artwork at the top of the hero
// (which shows the logo itself), with the address on the left; elsewhere it is a dark bar
// with the wordmark on the left. The owner's announcement runs across its top, so on the
// home page it covers the top of the artwork rather than pushing the hero's band down.
export default function Header({
  settings,
  navItems,
  overHero = false,
}: {
  settings: ShopSettings
  navItems: NavItem[]
  overHero?: boolean
}) {
  const addressLine = formatAddress(settings.address, "short", " · ")
  // Desktop only. The padding, offset by the negative margin, gives a focus outline room
  // around the text without moving it.
  const addressClass =
    "-mx-2 hidden min-h-11 items-center rounded px-2 text-xs font-bold uppercase tracking-[2px] text-white/80 underline-offset-4 lg:flex"

  return (
    <header className={cn("text-white", overHero ? "absolute inset-x-0 top-0 z-10" : "bg-night")}>
      <Announcement text={settings.announcement} until={settings.announcementUntil} />
      <div
        className={cn(
          container,
          "flex h-[60px] items-center justify-between lg:h-[84px] lg:px-8",
          // The wordmark image carries its own dark margin, so it sits closer to the edge.
          !overHero && "pl-[max(0.25rem,env(safe-area-inset-left))]",
        )}
      >
        {overHero ? (
          addressLine &&
          (settings.location ? (
            <ContactAction
              kind="map"
              to={settings.location}
              label={`${addressLine} — otvori na mapi`}
              className={cn(addressClass, "hover:text-white hover:underline")}
            >
              {addressLine}
            </ContactAction>
          ) : (
            <p className={addressClass}>{addressLine}</p>
          ))
        ) : (
          <Link href="/" className="flex h-full items-center">
            <Image src={wordmark} alt={`${settings.name} — početna`} sizes="230px" priority className="h-[46px] w-auto lg:h-16" />
          </Link>
        )}
        <SiteNav navItems={navItems} hours={settings.openingHours} />
      </div>
    </header>
  )
}
