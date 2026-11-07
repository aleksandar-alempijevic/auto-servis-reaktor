import type { Metadata } from "next"
import Link from "next/link"
import SiteShell from "@/components/site-shell"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Stranica nije pronađena - Auto Servis Reaktor",
}

export default function GlobalNotFound() {
  return (
    <SiteShell>
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold mb-4">Stranica nije pronađena</h1>
        <p className="text-muted-foreground mb-8">Adresa koju ste otvorili ne postoji.</p>
        <Button asChild>
          <Link href="/">Nazad na početnu</Link>
        </Button>
      </div>
    </SiteShell>
  )
}
