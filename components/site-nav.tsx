import OpenBadge from "@/components/open-badge"
import type { NavItem } from "@/lib/nav"
import type { OpeningHoursRow } from "@/lib/opening-hours"

// Section links and the open-now badge in the desktop header. Phones reach the same links
// through "Meni" in the contact bar (d28).
export default function SiteNav({ navItems, hours }: { navItems: NavItem[]; hours: OpeningHoursRow[] }) {
  return (
    <nav aria-label="Glavni meni" className="hidden items-center gap-7 text-[15px] font-semibold lg:flex">
      {navItems.map((item) => (
        <a key={item.href} href={item.href} className="py-3 text-white underline-offset-4 hover:underline">
          {item.name}
        </a>
      ))}
      <OpenBadge hours={hours} />
    </nav>
  )
}
