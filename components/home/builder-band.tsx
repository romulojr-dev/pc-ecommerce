import Link from "next/link"

import { OpenInBuilder } from "@/components/builds/open-in-builder"
import { FitLabel } from "@/components/fit/fit-badge"
import { BuildCta } from "@/components/home/build-cta"
import {
  EXAMPLE_BUILD,
  EXAMPLE_CANDIDATES,
} from "@/components/home/builder-example"
import type { BuildItem } from "@/lib/builder"
import { SLOT_COPY } from "@/lib/build-state/slots"
import type { ExamplePart } from "@/lib/home"
import { productHref } from "@/lib/site"
import { cn, focusRing } from "@/lib/utils"

// What the builder says after Open this build: the build alone has no
// issues, so it points at the part that brings one back
export const EXAMPLE_HINT =
  "This is the example build. Next, choose memory: the Kingston FURY Beast DDR4 kit won't fit this board. Turn on Show all in the picker to see why."

// The example build as an Open in builder plan, or null when one of its parts
// is no longer active (the button then just doesn't show)
export function examplePlan(parts: Record<string, ExamplePart>) {
  const items: BuildItem[] = []
  for (const { slot, sku } of EXAMPLE_BUILD) {
    const part = parts[sku]
    if (!part) return null
    items.push({ slot, productId: part.id, quantity: 1 })
  }
  return { items, snapshotItems: items, changes: [] }
}

// A part's name, linked to its product page while it is active
function PartName({
  name,
  part,
  className,
}: {
  name: string
  part: ExamplePart | undefined
  className?: string
}) {
  if (!part) return <span className={className}>{name}</span>
  return (
    <Link
      href={productHref(part.categorySlug, part.slug)}
      className={cn(
        "rounded-sm underline-offset-4 hover:underline",
        focusRing,
        className
      )}
    >
      {name}
    </Link>
  )
}

// How the PC Builder works, right under the hero: the product's one idea
// shown with real verdicts (builder-example.ts), the example itself openable
// in the builder, and one way in. The hero stays type only (DESIGN.md).
export function BuilderBand({ parts }: { parts: Record<string, ExamplePart> }) {
  const plan = examplePlan(parts)
  return (
    <section
      aria-labelledby="builder-band"
      className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="flex flex-col items-start gap-4 lg:pt-4">
        <h2
          id="builder-band"
          className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance"
        >
          Pick a part, see if it fits
        </h2>
        <p className="max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
          The PC Builder compares each part with everything you have chosen:
          socket, memory type, size and power. A part that doesn&apos;t fit says
          why, and a build with errors can&apos;t go to the cart.
        </p>
        <BuildCta className="mt-2" />
      </div>

      <figure className="rounded-lg border">
        <figcaption className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b px-4 py-3 text-sm sm:px-5 sm:py-4">
          <span className="min-w-0">
            <span className="block text-xs text-muted-foreground">
              Example build
            </span>
            {EXAMPLE_BUILD.map((part, index) => (
              <span key={part.sku} className="font-medium">
                {index > 0 && " + "}
                <PartName name={part.name} part={parts[part.sku]} />
              </span>
            ))}
          </span>
          {plan && (
            <OpenInBuilder
              plan={plan}
              label="Open this build"
              variant="outline"
              hint={EXAMPLE_HINT}
              className="h-8"
            />
          )}
        </figcaption>
        <ul className="divide-y">
          {EXAMPLE_CANDIDATES.map(
            ({ slot, sku, name, replaces, plain, fit }) => (
              // The verdict sits right under the part's name, so the two
              // read together at any width
              <li key={sku} className="flex flex-col gap-1 px-4 py-3 sm:px-5">
                <p className="text-xs text-muted-foreground">
                  {SLOT_COPY[slot].name}
                  {replaces && <>, instead of the {replaces}</>}
                </p>
                <PartName
                  name={name}
                  part={parts[sku]}
                  className="text-sm font-medium"
                />
                <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
                  <FitLabel fit={fit} />
                  {plain && (
                    <span className="text-sm text-foreground">{plain}</span>
                  )}
                </div>
                {"issues" in fit &&
                  fit.issues.map((issue) => (
                    <p
                      key={issue.rule}
                      className="text-xs leading-relaxed text-pretty text-muted-foreground"
                    >
                      <span className="sr-only">The builder says: </span>
                      {issue.message}
                    </p>
                  ))}
              </li>
            )
          )}
        </ul>
      </figure>
    </section>
  )
}
