import Link from "next/link"
import { Facebook, Instagram, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="font-bold text-xl text-white">AUTO SERVIS REAKTOR</div>
            <p className="text-sm">
              Vaš pouzdani partner za sve auto servisne usluge. Profesionalni mehaničari, kvalitetni delovi i odlična
              usluga.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="tel:+381612866416" className="hover:text-primary transition-colors">
                <Phone className="h-5 w-5" />
                <span className="sr-only">Telefon</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Brzi linkovi</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Početna
                </Link>
              </li>
              <li>
                <Link href="/usluge" className="hover:text-primary transition-colors">
                  Usluge
                </Link>
              </li>
              <li>
                <Link href="/galerija" className="hover:text-primary transition-colors">
                  Galerija
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-primary transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Kontakt info</h3>
            <address className="not-italic space-y-2 text-sm">
              <p>Čingrijina 28</p>
              <p>Zvezdara, Beograd</p>
              <p>Telefon: 061 28 66 416</p>
              <p>Telefon: 062 87 25 411</p>
              <p>Email: info@autoservisreaktor.com</p>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Auto Servis Reaktor. Sva prava zadržana.</p>
        </div>
      </div>
    </footer>
  )
}
