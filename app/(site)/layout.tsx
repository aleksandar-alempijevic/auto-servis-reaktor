import type React from "react"
import type { Metadata } from "next"
import SiteShell from "@/components/site-shell"
import { SITE_URL } from "@/lib/site"
import { getSettings } from "@/sanity/lib/content"

export { viewport } from "@/components/site-shell"

export async function generateMetadata(): Promise<Metadata> {
  const { name, address } = await getSettings()
  const place = address?.district ?? address?.city
  const title = place ? `${name} - ${place}` : name
  const description = "Profesionalni auto servis na Zvezdari. Dugogodišnje iskustvo, povoljne cene i kvalitetna usluga."
  // The share image is app/(site)/opengraph-image.jpg; X falls back to it for its large card.
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: { type: "website", locale: "sr_RS", url: "/", siteName: name, title, description },
    twitter: { card: "summary_large_image", title, description },
  }
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
