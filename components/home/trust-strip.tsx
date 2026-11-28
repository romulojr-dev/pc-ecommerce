import { CreditCardIcon, Link2Icon, TruckIcon } from "lucide-react"

import { siteConfig } from "@/lib/site"

// Only what the store really does (PRODUCT.md, "Demo honestly"): no speed or
// warranty promises a demo store can't keep, no seals or badges, and no
// installments (Phase 2). The compatibility check has its own section.
const items = [
  {
    icon: Link2Icon,
    title: "Guest checkout",
    text: "No account needed: your order's private link keeps track of it.",
  },
  {
    icon: TruckIcon,
    title: "Delivery or pickup",
    text: "Shipping priced by region and weight, or free store pickup.",
  },
  {
    icon: CreditCardIcon,
    title: "Pay your way",
    text: "GCash, Maya, cards or cash on delivery, all in test mode.",
  },
]

// Three selling points in the page's left-aligned grid, between hairlines
// like Shop by brand, with the same line icons as the rest of the store.
// The section is named by aria-label; the item titles are plain text, since
// a heading here would skip a level.
export function TrustStrip() {
  return (
    <section
      aria-label={`Why shop with ${siteConfig.name}`}
      className="border-y py-6"
    >
      <ul className="grid gap-x-12 gap-y-6 sm:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3">
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-sm leading-normal text-pretty text-muted-foreground">
                {text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
