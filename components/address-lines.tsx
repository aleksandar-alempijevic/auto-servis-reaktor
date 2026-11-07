import { type Address, formatAddress } from "@/lib/contact"

// The shop's street and the line under it, shared by the contact section (with the
// "Navigacija do servisa" button beside it) and the phone menu (as its map link).
export default function AddressLines({ address }: { address?: Address }) {
  if (!address) return null
  return (
    <address className="flex flex-col gap-0.5 not-italic">
      <span className="text-[17px] font-bold lg:text-lg">{address.street}</span>
      <span className="text-[15px] text-body">{formatAddress(address, "city")}</span>
    </address>
  )
}
