import { ChevronRight, MapPin, Phone } from "lucide-react"
import AddressLines from "@/components/address-lines"
import BrandIcon from "@/components/brand-icon"
import ContactAction from "@/components/contact-action"
import PhoneMenu from "@/components/phone-menu"
import { SocialPills } from "@/components/social-links"
import { MESSENGER_NAMES, formatAddress, messengers } from "@/lib/contact"
import type { NavItem } from "@/lib/nav"
import { cn, gutterXTight } from "@/lib/utils"
import type { ShopSettings } from "@/sanity/lib/content"

// Always at the bottom of the screen on phones (d14): Pozovi · Viber · WhatsApp · Meni (d28).
// Its height is --bar-h (globals.css), which also pads the body so nothing on the page hides
// behind it, and it clears the home indicator or gesture bar. Pozovi takes 1.4 shares of the width and
// every other button one, however many of them the shop has.
export default function ContactBar({ settings, navItems }: { settings: ShopSettings; navItems: NavItem[] }) {
  const { phone, address, location } = settings

  return (
    <nav
      aria-label="Brzi kontakt"
      className={cn(
        gutterXTight,
        "fixed inset-x-0 bottom-0 z-40 flex h-[var(--bar-h)] gap-2 border-t border-line bg-white pb-[calc(0.875rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-6px_18px_rgba(0,0,0,0.06)] lg:hidden",
      )}
    >
      <ContactAction
        kind="call"
        to={phone}
        className="flex flex-[1.4_1_0%] items-center justify-center gap-2 rounded-[10px] bg-action text-[15px] font-bold text-white"
      >
        <Phone aria-hidden="true" className="size-5" />
        Pozovi
      </ContactAction>
      {messengers(settings).map((kind) => (
        <ContactAction key={kind} kind={kind} to={phone} variant="bar" className="flex-1">
          <BrandIcon brand={kind} />
          {MESSENGER_NAMES[kind].name}
        </ContactAction>
      ))}
      <PhoneMenu
        navItems={navItems}
        hours={settings.openingHours}
        social={<SocialPills facebook={settings.facebook} instagram={settings.instagram} />}
      >
        {/* The address is itself the way to the map: one row that opens the shop's pin. */}
        {location ? (
          <ContactAction
            kind="map"
            to={location}
            label={address ? `${formatAddress(address, "full")} — otvori na mapi` : undefined}
            className="flex min-h-16 items-center gap-3.5 rounded-xl border border-line px-4 py-3 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:bg-paper"
          >
            <MapPin aria-hidden="true" className="size-5 flex-none" />
            <div className="min-w-0 flex-1">
              {address ? <AddressLines address={address} /> : <span className="font-semibold">Otvori na mapi</span>}
            </div>
            <ChevronRight aria-hidden="true" className="size-5 flex-none text-subtle" />
          </ContactAction>
        ) : (
          <AddressLines address={address} />
        )}
      </PhoneMenu>
    </nav>
  )
}
