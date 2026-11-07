import { MapPin, MessageCircle, Phone } from "lucide-react"
import ContactAction from "@/components/contact-action"
import { MESSENGER_NAMES, messengers } from "@/lib/contact"
import type { ShopSettings } from "@/sanity/lib/content"

// Always at the bottom of the screen on phones (d14). The body is padded by its height
// (see SiteShell) so nothing on the page hides behind it. Pozovi takes 1.4 shares of the
// width and every other button one, however many of them the shop has.
export default function ContactBar({ settings }: { settings: ShopSettings }) {
  const { phone, location } = settings

  return (
    <nav
      aria-label="Brzi kontakt"
      className="fixed inset-x-0 bottom-0 z-40 flex h-20 gap-2 border-t border-line bg-white px-3 pb-3.5 pt-2.5 shadow-[0_-6px_18px_rgba(0,0,0,0.06)] lg:hidden"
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
          <MessageCircle aria-hidden="true" className="size-5" />
          {MESSENGER_NAMES[kind].name}
        </ContactAction>
      ))}
      {location && (
        <ContactAction kind="map" to={location} variant="bar" className="flex-1">
          <MapPin aria-hidden="true" className="size-5" />
          Mapa
        </ContactAction>
      )}
    </nav>
  )
}
