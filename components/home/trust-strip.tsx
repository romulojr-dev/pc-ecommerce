import { FastDeliveryIcon } from "@/components/icons/fast-delivery-icon"
import { GenuineSealIcon } from "@/components/icons/genuine-seal-icon"
import { PaymentCardsIcon } from "@/components/icons/payment-cards-icon"
import { siteConfig } from "@/lib/site"

// Only what the store really does (PRODUCT.md, "Demo honestly"): no speed or
// warranty promises a demo store can't keep, and no installments (Phase 2)
const items = [
  {
    icon: GenuineSealIcon,
    title: "Compatibility checked",
    text: "Every build is checked part by part before it reaches the cart.",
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
    <section
      aria-label={`Why shop with ${siteConfig.name}`}
      className="mb-16 py-2"
    >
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
