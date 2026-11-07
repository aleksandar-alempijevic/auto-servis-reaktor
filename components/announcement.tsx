import ShowUntil from "@/components/show-until"
import { cn, gutterX } from "@/lib/utils"

// The owner's notice from the Studio (d23), such as a holiday closure, across the top of the page.
export default function Announcement({ text, until }: { text?: string; until?: string }) {
  const message = text?.trim()
  if (!message) return null

  return (
    <ShowUntil until={until}>
      <p role="status" className={cn(gutterX, "bg-paper py-2 text-center text-[13px] font-semibold leading-snug text-ink lg:text-sm")}>
        {message}
      </p>
    </ShowUntil>
  )
}
