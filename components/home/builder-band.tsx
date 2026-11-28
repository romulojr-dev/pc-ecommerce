import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { FitLabel } from "@/components/fit/fit-badge"
import {
  EXAMPLE_BUILD,
  EXAMPLE_CANDIDATES,
} from "@/components/home/builder-example"
import { buttonVariants } from "@/components/ui/button"
import { SLOT_COPY } from "@/lib/build-state/slots"
import { cn, focusRing } from "@/lib/utils"

// How the PC Builder works, right under the hero: the product's one idea
// shown with real verdicts (builder-example.ts) and one way in. The hero
// itself stays type only (DESIGN.md, Hero Banner).
export function BuilderBand() {
  return (
    <section
      aria-labelledby="builder-band"
      className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="flex flex-col items-start gap-4">
        <h2
          id="builder-band"
          className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance"
        >
          Every part is checked against your build before it reaches your cart
        </h2>
        <p className="max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
          Pick a part and the PC Builder compares it with everything you have
          chosen: socket, memory type, size and power. A part that doesn&apos;t
          fit says why, and a build with errors can&apos;t go to the cart.
        </p>
        <Link
          href="/builder"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-2 h-9 gap-2 px-4 text-sm",
            focusRing
          )}
        >
          Start a build
          <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
        </Link>
      </div>

      <figure className="rounded-lg border">
        <figcaption className="border-b px-5 py-4 text-sm">
          <span className="block text-xs text-muted-foreground">
            Example: a build with
          </span>
          <span className="font-medium">
            {EXAMPLE_BUILD.map((part) => part.name).join(" + ")}
          </span>
        </figcaption>
        <ul className="divide-y">
          {EXAMPLE_CANDIDATES.map(({ slot, sku, name, fit }) => (
            <li
              key={sku}
              className="grid gap-x-6 gap-y-1.5 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto]"
            >
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">
                  {SLOT_COPY[slot].name}
                </p>
                <p className="text-sm font-medium">{name}</p>
              </div>
              <div className="text-xs sm:pt-4">
                <FitLabel fit={fit} />
              </div>
              {"issues" in fit &&
                fit.issues.map((issue) => (
                  <p
                    key={issue.rule}
                    className="text-xs leading-relaxed text-muted-foreground sm:col-span-2"
                  >
                    {issue.message}
                  </p>
                ))}
            </li>
          ))}
        </ul>
      </figure>
    </section>
  )
}
