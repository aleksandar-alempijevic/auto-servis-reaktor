import { MessageCircle, Navigation } from "lucide-react"
import ContactAction from "@/components/contact-action"
import OpeningHoursTable from "@/components/opening-hours-table"
import SectionHeading from "@/components/section-heading"
import { BOOKING_MESSAGE, MESSENGER_NAMES, formatAddress, formatPhone, mailHref, mapsEmbedSrc, messengers } from "@/lib/contact"
import { cn, container } from "@/lib/utils"
import type { ShopSettings } from "@/sanity/lib/content"

// Hours, the map and the phone/email. Phones stack them; desktop puts hours and
// contact on the left and the map on the right.
export default function Contact({ settings }: { settings: ShopSettings }) {
  const { name, phone, email, address, location, openingHours: hours } = settings
  const messengerKinds = messengers(settings)
  const messengerNames = messengerKinds.map((kind) => MESSENGER_NAMES[kind].name).join(" ili ")

  return (
    <section className="pt-10 lg:py-[72px]">
      <div
        className={cn(
          container,
          "grid gap-10 [grid-template-areas:'hours'_'map'_'contact'] lg:grid-cols-2 lg:items-start lg:gap-x-10 lg:gap-y-6 lg:[grid-template-areas:'hours_map'_'contact_map']",
        )}
      >
        {hours.length > 0 && (
          <div id="radno-vreme" className="flex scroll-mt-4 flex-col gap-4 [grid-area:hours] lg:gap-[18px]">
            <SectionHeading>Radno vreme</SectionHeading>
            <OpeningHoursTable hours={hours} />
          </div>
        )}

        {location && (
          <div id="lokacija" className="flex scroll-mt-4 flex-col gap-4 [grid-area:map] lg:gap-[18px]">
            <SectionHeading>Gde smo</SectionHeading>
            {/* Kept as an embedded Google map for now (d18). */}
            <div className="h-[210px] overflow-hidden rounded-xl border border-line bg-map lg:h-[300px]">
              <iframe
                src={mapsEmbedSrc(location)}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title={`${name} na mapi`}
              ></iframe>
            </div>
            <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-3">
              {address && (
                <address className="flex flex-col gap-0.5 not-italic">
                  <span className="text-[17px] font-bold lg:text-lg">{address.street}</span>
                  <span className="text-[15px] text-body">
                    {formatAddress(address, "city")}
                  </span>
                </address>
              )}
              <ContactAction
                kind="directions"
                to={location}
                variant="primary"
                className="flex px-5 lg:h-12 lg:text-[15px]"
              >
                <Navigation aria-hidden="true" className="size-5" />
                Navigacija do servisa
              </ContactAction>
            </div>
          </div>
        )}

        <div
          id="kontakt"
          className="-mx-5 flex scroll-mt-4 flex-col gap-3.5 bg-paper px-5 py-10 [grid-area:contact] lg:mx-0 lg:gap-1.5 lg:bg-transparent lg:p-0"
        >
          <SectionHeading className="lg:sr-only">Kontakt</SectionHeading>
          <ContactAction
            kind="call"
            to={phone}
            className="inline-flex min-h-11 items-center self-start font-display text-[40px] font-bold leading-none text-ink hover:underline lg:text-[44px]"
          >
            {formatPhone(phone)}
          </ContactAction>
          <p className="text-[15px] text-body lg:hidden">
            {messengerNames ? `Pozovite ili pošaljite poruku na ${messengerNames}.` : "Pozovite nas."}
          </p>
          {email && (
            <a href={mailHref(email)} className="inline-flex min-h-11 items-center self-start text-base font-semibold text-ink underline underline-offset-2">
              {email}
            </a>
          )}

          {/* Booking by message (d22): the chat opens with a booking request where the app supports a
              pre-filled message (WhatsApp does; Viber may not), so the line above the buttons doesn't rely on it. */}
          {messengerKinds.length > 0 && (
            <div className="mt-4 flex flex-col gap-3 lg:mt-6">
              <h3 className="font-display text-[28px] font-extrabold uppercase italic leading-none">Zakažite termin</h3>
              <p className="text-[15px] text-body">Pišite nam i navedite marku, model i godište vozila.</p>
              <div className="flex flex-wrap gap-2.5">
                {messengerKinds.map((kind) => (
                  <ContactAction
                    key={kind}
                    kind={kind}
                    to={phone}
                    message={BOOKING_MESSAGE}
                    variant="outline"
                    label={`Zakažite termin preko ${MESSENGER_NAMES[kind].genitive}`}
                  >
                    <MessageCircle aria-hidden="true" className="size-5" />
                    {MESSENGER_NAMES[kind].name}
                  </ContactAction>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
