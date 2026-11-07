import Image from "next/image"
import ContactAction from "@/components/contact-action"
import { SocialLink } from "@/components/social-links"
import { formatAddress, formatPhone } from "@/lib/contact"
import { cn, container } from "@/lib/utils"
import type { ShopSettings } from "@/sanity/lib/content"
import wordmark from "@/public/images/wordmark.jpg"

const social = "flex size-11 items-center justify-center rounded-[10px] border border-dark-line text-white hover:bg-white/10"

export default function Footer({ settings }: { settings: ShopSettings }) {
  const { name, phone, address, facebook, instagram } = settings
  const place = formatAddress(address, "short")

  return (
    <footer className="bg-footer text-dark-text">
      <div className={cn(container, "flex flex-col gap-[18px] py-8 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-4 lg:py-9")}>
        <Image src={wordmark} alt={name} sizes="160px" className="h-11 w-auto self-start lg:self-center" />
        <p className="text-[13px] lg:text-sm">
          &copy; {new Date().getFullYear()} {name}
          {place && ` · ${place}`}
          <span className="hidden lg:inline">
            {" · "}
            <ContactAction kind="call" to={phone} className="hover:underline">
              {formatPhone(phone)}
            </ContactAction>
          </span>
        </p>
        {(facebook || instagram) && (
          <div className="flex gap-2.5">
            {facebook && (
              <SocialLink brand="facebook" href={facebook} iconTone="current" iconClassName="size-5" className={social}>
                <span className="sr-only">Facebook</span>
              </SocialLink>
            )}
            {instagram && (
              <SocialLink brand="instagram" href={instagram} iconTone="current" iconClassName="size-5" className={social}>
                <span className="sr-only">Instagram</span>
              </SocialLink>
            )}
          </div>
        )}
      </div>
    </footer>
  )
}
