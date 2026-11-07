import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/header"
import SiteShell from "@/components/site-shell"
import { buttonClass } from "@/lib/button-classes"
import { cn, container } from "@/lib/utils"
import { getNavItems, getSettings } from "@/sanity/lib/content"

export { viewport } from "@/components/site-shell"

export const metadata: Metadata = {
  title: "Stranica nije pronađena - Auto Servis Reaktor",
}

export default async function GlobalNotFound() {
  const [settings, navItems] = await Promise.all([getSettings(), getNavItems()])

  return (
    <SiteShell>
      <Header settings={settings} navItems={navItems} />
      <main className={cn(container, "flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center")}>
        <h1 className="font-display text-5xl font-extrabold uppercase italic leading-none">Stranica nije pronađena</h1>
        <p className="text-body">Adresa koju ste otvorili ne postoji.</p>
        <Link href="/" className={cn(buttonClass("primary"), "mt-4")}>
          Nazad na početnu
        </Link>
      </main>
    </SiteShell>
  )
}
