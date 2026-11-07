import type React from "react"
import { Inter } from "next/font/google"
import "@/app/globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { getSettings } from "@/sanity/lib/content"

const inter = Inter({ subsets: ["latin", "latin-ext"] })

// The site's <html> document, shared by the site layout and the global 404 page.
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  const addressLine = [settings.address?.street, settings.address?.district].filter(Boolean).join(", ")

  return (
    <html lang="sr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Header name={settings.name} addressLine={addressLine} phone={settings.phone} />
          <main>{children}</main>
          <Footer settings={settings} />
        </ThemeProvider>
      </body>
    </html>
  )
}
