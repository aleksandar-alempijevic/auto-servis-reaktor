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

  return (
    <header className={cn("text-white", overHero ? "absolute inset-x-0 top-0 z-10" : "bg-night")}>
      <Announcement text={settings.announcement} until={settings.announcementUntil} />
      <div
        className={cn(
          container,
          "flex h-[60px] items-center lg:h-[84px] lg:justify-between lg:px-8",
          overHero ? "justify-end px-2" : "justify-between pl-1 pr-2",
        )}
      >
        {overHero ? (
          addressLine &&
          (settings.location ? (
            <ContactAction
              kind="map"
              to={settings.location}
              label={`${addressLine} — otvori na mapi`}
              className="hidden min-h-11 items-center text-xs font-bold uppercase tracking-[2px] text-white/80 underline-offset-4 hover:text-white hover:underline lg:flex"
            >
              {addressLine}
            </ContactAction>
          ) : (
            <p className="hidden text-xs font-bold uppercase tracking-[2px] text-white/80 lg:block">{addressLine}</p>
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
