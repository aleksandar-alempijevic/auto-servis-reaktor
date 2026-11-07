import type React from "react"
import { Barlow_Condensed, Inter } from "next/font/google"
import "@/app/globals.css"
import ContactBar from "@/components/contact-bar"
import Footer from "@/components/footer"
import { cn } from "@/lib/utils"
import { getSettings } from "@/sanity/lib/content"

// Body text in Inter, headings in slanted Barlow Condensed (d15).
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" })
const barlow = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
})

// The site's <html> document, shared by the site layout and the global 404 page.
// Each page renders its own header and <main>, so the header stays the page's banner.
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()

  return (
    <html lang="sr" className={cn(inter.variable, barlow.variable)}>
      {/* At least the window's height, so the footer sits at the bottom of short pages.
          Bottom padding on phones keeps the page clear of the contact bar. */}
      <body className="flex min-h-svh flex-col bg-white pb-20 font-sans text-ink antialiased lg:pb-0">
        {children}
        <Footer settings={settings} />
        <ContactBar settings={settings} />
      </body>
    </html>
  )
}
