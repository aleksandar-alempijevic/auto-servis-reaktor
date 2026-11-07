import type React from "react"
import type { Viewport } from "next"
import { Barlow_Condensed, Inter } from "next/font/google"
import "@/app/globals.css"
import { BrandIconSprite } from "@/components/brand-icon"
import ContactBar from "@/components/contact-bar"
import Footer from "@/components/footer"
import { cn } from "@/lib/utils"
import { getNavItems, getSettings } from "@/sanity/lib/content"

// Body text in Inter, headings in slanted Barlow Condensed (d15). Barlow is loaded as the two
// faces the page uses, rather than every weight and style combination, which preloaded four
// font files nothing used: 800 italic for headings, 700 upright for the phone number and the
// parts brands.
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" })
const barlow = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: "800",
  style: "italic",
  variable: "--font-barlow",
})
const barlowUpright = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: "700",
  variable: "--font-barlow-upright",
})

// Draw under the home indicator and gesture bar too, so env(safe-area-inset-*) reports them
// and the contact bar can pad itself clear of them.
export const viewport: Viewport = { viewportFit: "cover" }

// The site's <html> document, shared by the site layout and the global 404 page.
// Each page renders its own header and <main>, so the header stays the page's banner.
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const [settings, navItems] = await Promise.all([getSettings(), getNavItems()])

  return (
    <html lang="sr" className={cn(inter.variable, barlow.variable, barlowUpright.variable)}>
      {/* At least the window's height, so the footer sits at the bottom of short pages.
          Bottom padding on phones keeps the page clear of the contact bar. */}
      <body className="flex min-h-svh flex-col bg-white pb-[var(--bar-h)] font-sans text-ink antialiased lg:pb-0">
        {/* Points AI assistants at the plain-text summary of the shop (llms.txt). React moves
            the <link> into <head>. */}
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <BrandIconSprite />
        {children}
        <Footer settings={settings} />
        <ContactBar settings={settings} navItems={navItems} />
      </body>
    </html>
  )
}
