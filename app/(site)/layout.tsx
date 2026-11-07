import type React from "react"
import type { Metadata } from "next"
import SiteShell from "@/components/site-shell"
import { getSettings } from "@/sanity/lib/content"

export async function generateMetadata(): Promise<Metadata> {
  const { name, address } = await getSettings()
  const place = address?.district ?? address?.city
  return {
    title: place ? `${name} - ${place}` : name,
    description: "Profesionalni auto servis na Zvezdari. Dugogodišnje iskustvo, povoljne cene i kvalitetna usluga.",
  }
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
