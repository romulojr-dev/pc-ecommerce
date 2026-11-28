import { FastDeliveryIcon } from "@/components/icons/fast-delivery-icon"
import { OrderLinkIcon } from "@/components/icons/order-link-icon"
import { PaymentCardsIcon } from "@/components/icons/payment-cards-icon"
import { siteConfig } from "@/lib/site"

// Only what the store really does (PRODUCT.md, "Demo honestly"): no speed or
// warranty promises a demo store can't keep, no seals or badges, and no
// installments (Phase 2). The compatibility check has its own section.
const items = [
  {
    icon: OrderLinkIcon,
    title: "Guest checkout",
    text: "No account needed: your order's private link keeps track of it.",
  },
  {
    icon: FastDeliveryIcon,
    title: "Delivery or pickup",
    text: "Shipping priced by region and weight, or free store pickup.",
  },
  {
    icon: PaymentCardsIcon,
    title: "Pay your way",
    text: "GCash, Maya, cards or cash on delivery, all in test mode.",
  },
]

// Three selling points, centered as a group, with no borders or backgrounds.
// The section is named by aria-label; the item titles are plain text, since a
// heading here would skip a level.
export function TrustStrip() {
  return (
    <section aria-label={`Why shop with ${siteConfig.name}`} className="py-2">
      <ul className="flex flex-wrap justify-center gap-x-12 gap-y-8">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-4">
            <Icon aria-hidden="true" className="size-12 shrink-0" />
            <div className="flex w-60 max-w-full flex-col gap-1">
              <p className="text-base font-semibold tracking-[-0.01em]">
                {title}
              </p>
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
