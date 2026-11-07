import { type Address, formatAddress } from "@/lib/contact"

// The shop's street and the line under it, shared by the contact section and the phone menu,
// which each put their own map buttons next to it.
export default function AddressLines({ address }: { address?: Address }) {
  if (!address) return null
  return (
    <address className="flex flex-col gap-0.5 not-italic">
      <span className="text-[17px] font-bold lg:text-lg">{address.street}</span>
      <span className="text-[15px] text-body">{formatAddress(address, "city")}</span>
    </address>
  )
}
