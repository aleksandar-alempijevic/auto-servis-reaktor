// The site's button looks, shared by contact links (ContactAction) and plain buttons and links.
const variants = {
  // Red button: the main action.
  primary:
    "inline-flex h-[52px] items-center justify-center gap-2 rounded-[10px] bg-action px-[22px] text-base font-bold text-white transition-colors hover:bg-action-hover",
  // Outlined button on a dark background.
  "outline-dark":
    "inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] border border-white/55 px-5 text-base font-semibold text-white transition-colors hover:bg-white/10",
  // Outlined button on a light background.
  outline:
    "inline-flex h-[52px] items-center justify-center gap-2 rounded-[10px] border border-edge bg-white px-5 text-base font-semibold text-ink transition-colors hover:border-ink",
  // A secondary button in the phone contact bar.
  bar: "flex flex-col items-center justify-center gap-[3px] rounded-[10px] border border-line text-xs font-semibold text-ink",
}

export type ButtonVariant = keyof typeof variants

export const buttonClass = (variant: ButtonVariant) => variants[variant]
