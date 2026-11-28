import Link from "next/link"
import { CircleCheckIcon } from "lucide-react"

import { OpenInBuilder } from "@/components/builds/open-in-builder"
import { FitLabel } from "@/components/fit/fit-badge"
import { BuildCta } from "@/components/home/build-cta"
import {
  EXAMPLE_BUILD,
  EXAMPLE_CANDIDATES,
} from "@/components/home/builder-example"
import type { BuildItem } from "@/lib/builder"
import { SLOT_COPY } from "@/lib/build-state/slots"
import { formatPeso } from "@/lib/format"
import type { ExamplePart } from "@/lib/home"
import { productHref } from "@/lib/site"
import { cn, focusRing } from "@/lib/utils"

// What the builder says after Open this build: the build is complete and has
// no issues, so it says what to do with it, and where to see a check fail
export const EXAMPLE_HINT =
  "This is the example build: all eight parts fit. Add build to cart to try checkout, or change the memory to the Kingston FURY Beast DDR4 kit (turn on Show all in the picker) to see a part that doesn't fit."

// The example build as an Open in builder plan, or null when one of its parts
// is no longer active
export function examplePlan(parts: Record<string, ExamplePart>) {
  const items: BuildItem[] = []
  for (const { slot, sku } of EXAMPLE_BUILD) {
    const part = parts[sku]
    if (!part) return null
    items.push({ slot, productId: part.id, quantity: 1 })
  }
  return { items, snapshotItems: items, changes: [] }
}

// The example's total at today's prices, or null when a part is gone
export function exampleTotal(parts: Record<string, ExamplePart>) {
  let total = 0
  for (const { sku } of EXAMPLE_BUILD) {
    const part = parts[sku]
    if (!part) return null
    total += part.price
  }
  return total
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

// The complete example build: slot, part and price, then the total
function ExampleBuild({ parts }: { parts: Record<string, ExamplePart> }) {
  const total = exampleTotal(parts)
  return (
    <div className="flex w-full flex-col">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b pb-2">
        <h3 className="text-sm font-medium">The example build</h3>
        <p className="flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          <CircleCheckIcon aria-hidden="true" className="size-3.5 shrink-0" />
          All 8 parts fit
        </p>
      </div>
      <ul className="divide-y text-sm">
        {EXAMPLE_BUILD.map(({ slot, sku, name }) => {
          const part = parts[sku]
          return (
            <li
              key={sku}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 py-1.5 sm:grid-cols-[6.5rem_minmax(0,1fr)_auto]"
            >
              {/* Its own line on a phone, so the names keep their width */}
              <span className="col-span-2 text-xs text-muted-foreground sm:col-span-1">
                {SLOT_COPY[slot].name}
              </span>
              <PartName name={name} part={part} className="truncate" />
              <span className="text-right tabular-nums">
                {part ? formatPeso(part.price) : "No longer sold"}
              </span>
            </li>
          )
        })}
      </ul>
      {total !== null && (
        <p className="flex items-baseline justify-between gap-x-4 border-t pt-2 text-sm font-semibold">
          Total
          <span className="tabular-nums">{formatPeso(total)}</span>
        </p>
      )}
    </div>
  )
}

// How the PC Builder works, right under the hero: the product's one idea
// shown with a complete, priced build that opens in the builder, and three
// swaps with the builder's real verdicts (builder-example.ts). The hero stays
// type only (DESIGN.md).
export function BuilderBand({ parts }: { parts: Record<string, ExamplePart> }) {
  const plan = examplePlan(parts)
  return (
    <section
      aria-labelledby="builder-band"
      className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="flex flex-col items-start gap-4">
        <h2
          id="builder-band"
          className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance"
        >
          Pick a part, see if it fits
        </h2>
        <p className="max-w-[52ch] text-sm leading-relaxed text-pretty text-muted-foreground">
          The PC Builder compares each part with everything you have chosen:
          socket, memory type, size and power. A part that doesn&apos;t fit says
          why.
        </p>
        <ExampleBuild parts={parts} />
        <div className="flex flex-wrap items-center gap-3">
          {plan ? (
            <OpenInBuilder
              plan={plan}
              label="Open this build"
              hint={EXAMPLE_HINT}
              className="h-9 px-4"
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              A part of the example is no longer sold, so it can&apos;t be
              opened.
            </p>
          )}
          <BuildCta variant="outline" />
        </div>
      </div>

      <figure className="rounded-lg border">
        <figcaption className="border-b px-4 py-3 text-sm font-medium sm:px-5">
          What if you swapped a part?
        </figcaption>
        <ul className="divide-y">
          {EXAMPLE_CANDIDATES.map(
            ({ slot, sku, name, replaces, plain, fit }) => (
              <li key={sku} className="flex flex-col gap-1 px-4 py-4 sm:px-5">
                {/* The verdict leads: it is what the builder adds */}
                <p className="text-sm">
                  <FitLabel fit={fit} />
                </p>
                <PartName
                  name={name}
                  part={parts[sku]}
                  className="text-sm font-medium"
                />
                <p className="text-xs text-muted-foreground">
                  {SLOT_COPY[slot].name}, instead of the {replaces}
                </p>
                {plain && <p className="mt-1 text-sm text-pretty">{plain}</p>}
                {fit.kind === "errors" &&
                  fit.issues.map((issue) => (
                    <p key={issue.rule} className="mt-1 text-sm text-pretty">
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
