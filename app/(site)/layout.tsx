import type React from "react"
import type { Metadata } from "next"
import SiteShell from "@/components/site-shell"

export const metadata: Metadata = {
  title: "Auto Servis Reaktor - Zvezdara",
  description: "Profesionalni auto servis u Zvezdari. Dugogodišnje iskustvo, povoljne cene i kvalitetna usluga.",
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
