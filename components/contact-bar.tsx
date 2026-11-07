import { MapPin, Navigation, Phone } from "lucide-react"
import AddressLines from "@/components/address-lines"
import BrandIcon from "@/components/brand-icon"
import ContactAction from "@/components/contact-action"
import PhoneMenu from "@/components/phone-menu"
import { SocialPills } from "@/components/social-links"
import { MESSENGER_NAMES, messengers } from "@/lib/contact"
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
        {(address || location) && (
          <div className="flex flex-col gap-3">
            <AddressLines address={address} />
            {location && (
              <div className="flex gap-2.5">
                <ContactAction kind="directions" to={location} variant="primary" className="flex-1 px-4">
                  <Navigation aria-hidden="true" className="size-5" />
                  Navigacija
                </ContactAction>
                <ContactAction kind="map" to={location} variant="outline" className="flex-1 px-4">
                  <MapPin aria-hidden="true" className="size-5" />
                  Mapa
                </ContactAction>
              </div>
            )}
          </div>
        )}
      </PhoneMenu>
    </nav>
  )
}
