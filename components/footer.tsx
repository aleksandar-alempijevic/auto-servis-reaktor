import Link from "next/link"
import { Facebook, Instagram, Phone } from "lucide-react"
import { formatPhone, telHref } from "@/lib/contact"
import { navItems } from "@/lib/nav"
import type { ShopSettings } from "@/sanity/lib/content"

export default function Footer({ settings }: { settings: ShopSettings }) {
  const { name, phone, email, address, facebook, instagram } = settings

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="font-bold text-xl text-white uppercase">{name}</div>
            <div className="flex space-x-4">
              {facebook && (
                <a href={facebook} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Facebook className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </a>
              )}
              {instagram && (
                <a href={instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </a>
              )}
              <a href={telHref(phone)} className="hover:text-primary transition-colors">
                <Phone className="h-5 w-5" />
                <span className="sr-only">Telefon</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Brzi linkovi</h3>
            <ul className="space-y-2">
              {navItems
                .filter((item) => item.href !== "/#pocetna")
                .map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-primary transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Kontakt info</h3>
            <address className="not-italic space-y-2 text-sm">
              {address && (
                <>
                  <p>{address.street}</p>
                  <p>{[address.district, address.city].filter(Boolean).join(", ")}</p>
                </>
              )}
              <p>Telefon: {formatPhone(phone)}</p>
              {email && <p>Email: {email}</p>}
            </address>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>
            &copy; {new Date().getFullYear()} {name}. Sva prava zadržana.
          </p>
        </div>
      </div>
    </footer>
  )
}
