import type React from "react"
import { cn } from "@/lib/utils"

// Slanted upper-case heading with a short slanted red stroke, echoing the logo's lean and its red K (d15).
export default function SectionHeading({
  id,
  children,
  className,
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <h2
      id={id}
      className={cn(
        "flex items-center gap-2.5 font-display text-[32px] font-extrabold uppercase italic leading-none tracking-[0.2px] lg:text-5xl",
        className,
      )}
    >
      <span aria-hidden="true" className="h-1 w-4 flex-none -skew-x-[24deg] bg-action lg:w-5" />
      {children}
    </h2>
  )
}
