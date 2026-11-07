"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMobile } from "@/hooks/use-mobile"
import { formatPhone, telHref } from "@/lib/contact"
import { navItems } from "@/lib/nav"


export default function Header({ name, addressLine, phone }: { name: string; addressLine: string; phone: string }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isMobile = useMobile()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="w-full">
      <div className="bg-primary text-white py-2 px-4 text-center">
        <p className="text-sm">{addressLine}</p>
      </div>

      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="font-bold text-xl uppercase">
            {name}
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="text-sm font-medium transition-colors hover:text-primary">
              {item.name}
            </Link>
          ))}
          <Button asChild>
            <a href={telHref(phone)}>Pozovite {formatPhone(phone)}</a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={toggleMenu} aria-label={isMenuOpen ? "Zatvori meni" : "Otvori meni"}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobile && isMenuOpen && (
        <div className="fixed inset-0 top-[88px] z-50 bg-white">
          <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-lg font-medium py-2 transition-colors hover:text-primary"
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
            <Button asChild className="w-full mt-4" onClick={closeMenu}>
              <a href={telHref(phone)}>Pozovite {formatPhone(phone)}</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
