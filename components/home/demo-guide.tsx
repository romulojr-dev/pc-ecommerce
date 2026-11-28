import Link from "next/link"
import { ChevronDownIcon } from "lucide-react"

import { ADMIN_DEMO_HREF, siteConfig } from "@/lib/site"
import { cn, focusRing } from "@/lib/utils"

const link = cn(
  "rounded-sm font-medium underline underline-offset-4 hover:no-underline",
  focusRing
)

// The demo-store note under the hero, with the short walk-through a reviewer
// needs (PRODUCT.md: browse → build → checkout → paid, unaided). A native
// <details>, so it opens without JavaScript and keeps its own state.
export function DemoGuide({ adminDemo }: { adminDemo: boolean }) {
  return (
    <div className="flex flex-col gap-2 text-sm text-muted-foreground">
      <p className="text-pretty">
        {siteConfig.name} is a demo store: every flow works, payments run in
        test mode, and no orders ship.
      </p>
      <details className="group">
        <summary
          className={cn(
            "inline-flex cursor-pointer list-none items-center gap-1 rounded-sm font-medium text-foreground [&::-webkit-details-marker]:hidden",
            focusRing
          )}
        >
          How to try the demo
          <ChevronDownIcon
            aria-hidden="true"
            className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <ol className="mt-3 flex max-w-[68ch] list-decimal flex-col gap-2 pl-5 text-pretty marker:text-foreground">
          <li>
            Open the{" "}
            <Link href="/builder" className={link}>
              PC Builder
            </Link>{" "}
            and pick parts. Anything that doesn&apos;t fit is flagged with the
            reason.
          </li>
          <li>
            Add the build to your cart and check out as a guest; no account
            needed. Keep the order link: it is how you get back to the order.
          </li>
          <li>
            Pay with GCash, Maya or a card on the payment gateway&apos;s test
            page, or choose cash on delivery. No real money moves.
          </li>
          {adminDemo && (
            <li>
              See the order from the store&apos;s side: sign in to{" "}
              <Link href={ADMIN_DEMO_HREF} className={link}>
                Admin
              </Link>{" "}
              with the demo account. It can look at everything and change
              nothing.
            </li>
          )}
        </ol>
      </details>
    </div>
  )
}
