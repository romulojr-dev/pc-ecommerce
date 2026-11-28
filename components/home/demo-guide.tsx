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
// <details>, open by default so a reviewer sees the steps, and closable.
export function DemoGuide({ adminDemo }: { adminDemo: boolean }) {
  return (
    <div className="flex flex-col gap-2 text-sm text-muted-foreground">
      <p className="text-pretty">
        {siteConfig.name} is a demo store: every flow works, payments run in
        test mode, and no orders ship.
      </p>
      <details open className="group">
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
        {/* Side by side from md up, so the open steps take two or three
            lines and the builder band below still reaches the first screen */}
        <ol className="mt-3 grid list-decimal gap-x-8 gap-y-2 pl-5 text-pretty text-foreground marker:font-medium md:auto-cols-fr md:grid-flow-col md:pl-0 md:[&>li]:ml-5">
          <li>
            <span className="font-medium">Build:</span> open the{" "}
            <Link href="/builder" className={link}>
              PC Builder
            </Link>{" "}
            and pick parts, or open the example build below, then{" "}
            <span className="font-medium">Add build to cart</span>.
          </li>
          <li>
            <span className="font-medium">Check out</span> as a guest, no
            account needed: your order&apos;s private link is how you get back
            to it, so keep it.
          </li>
          <li>
            <span className="font-medium">Pay online</span> on the
            gateway&apos;s test page to see the order marked Paid; no real money
            moves.
          </li>
          {adminDemo && (
            <li>
              <span className="font-medium">See the store&apos;s side:</span>{" "}
              sign in to{" "}
              <Link href={ADMIN_DEMO_HREF} className={link}>
                Admin
              </Link>{" "}
              with the read-only demo account.
            </li>
          )}
        </ol>
      </details>
    </div>
  )
}
