import { CircleCheckIcon } from "lucide-react"

import { OpenInBuilder } from "@/components/builds/open-in-builder"
import { FitLabel } from "@/components/fit/fit-badge"
import { BuildCta } from "@/components/home/build-cta"
import {
  EXAMPLE_BUILD,
  EXAMPLE_CANDIDATES,
  type ExampleCandidate,
} from "@/components/home/builder-example"
import { type BuildItem, canonicalText } from "@/lib/builder"
import type { FitPart } from "@/lib/build-state/fit"
import { SLOT_COPY } from "@/lib/build-state/slots"
import { formatPeso } from "@/lib/format"
import type { ExamplePart } from "@/lib/home"

// What the builder says after Open the example build: the build is complete
// and has no issues, so it says what to do with it. Each swap opens with its
// own hint (builder-example.ts), so this one needn't teach the picker.
export const EXAMPLE_HINT =
  "This is the example build: all eight parts fit. Add build to cart to try checkout."

// The example build as an Open in builder plan, with one slot's part swapped
// for a candidate's, or null when a part it needs is no longer active
export function examplePlan(
  parts: Record<string, ExamplePart>,
  swap?: Pick<ExampleCandidate, "slot" | "sku">
) {
  const items: BuildItem[] = []
  for (const { slot, sku } of EXAMPLE_BUILD) {
    const part = parts[slot === swap?.slot ? swap.sku : sku]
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

// The example build's parts as the rules see them, for the home page's
// cards, or null when one is gone or can't be checked
export function exampleFitParts(
  parts: Record<string, ExamplePart>
): FitPart[] | null {
  const fits: FitPart[] = []
  for (const { sku } of EXAMPLE_BUILD) {
    const fit = parts[sku]?.fit
    if (!fit) return null
    fits.push(fit)
  }
  return fits
}

// The complete example build: slot, part and price, then the total. Names
// are plain text: the builder links every part, and the band's buttons are
// its only actions.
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
              <span className="truncate" title={name}>
                {name}
              </span>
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

// One swap: the verdict, the part, what it replaces, why, and Try this swap,
// which opens the example with this part in place so the builder shows the
// verdict itself
function Swap({
  candidate,
  parts,
  replaceQuietly,
}: {
  candidate: ExampleCandidate
  parts: Record<string, ExamplePart>
  replaceQuietly: readonly string[]
}) {
  const { slot, name, replaces, plain, hint, fit } = candidate
  const plan = examplePlan(parts, candidate)
  return (
    <li className="flex flex-col items-start gap-1 px-4 py-3 sm:px-5">
      {/* The verdict leads: it is what the builder adds */}
      <p className="text-sm">
        <FitLabel fit={fit} against="example" />
      </p>
      <p className="text-sm font-medium text-pretty">{name}</p>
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
      {plan && (
        <OpenInBuilder
          plan={plan}
          label="Try this swap"
          ariaLabel={`Try this swap: ${name}`}
          hint={hint}
          hintSlot={slot}
          replaceQuietly={replaceQuietly}
          variant="outline"
          className="mt-1.5 h-8 px-3"
        />
      )}
    </li>
  )
}

// How the PC Builder works, right under the hero: the product's one idea
// shown with a complete, priced build that opens in the builder, and three
// swaps with the builder's real verdicts (builder-example.ts), each of which
// opens in the builder too, so a reviewer can see a part blocked there in
// one click. The buttons come before the table, so they reach the first
// screen. The hero stays type only (DESIGN.md).
export function BuilderBand({ parts }: { parts: Record<string, ExamplePart> }) {
  const plan = examplePlan(parts)
  // The builds this band puts in the builder, which another of its buttons
  // may replace without asking: trying swaps one after another is play, not
  // the shopper's own work
  const replaceQuietly = [
    plan,
    ...EXAMPLE_CANDIDATES.map((c) => examplePlan(parts, c)),
  ].flatMap((each) => (each ? [canonicalText(each.items)] : []))
  return (
    <section
      aria-labelledby="builder-band"
      className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-2"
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
          why. Open the example below, or start with an empty builder.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {plan ? (
            <OpenInBuilder
              plan={plan}
              label="Open the example build"
              hint={EXAMPLE_HINT}
              replaceQuietly={replaceQuietly}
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
        <ExampleBuild parts={parts} />
      </div>

      <figure className="rounded-lg border">
        <figcaption className="border-b px-4 py-3 text-sm font-medium sm:px-5">
          What if you swapped a part?
        </figcaption>
        <ul className="divide-y">
          {EXAMPLE_CANDIDATES.map((candidate) => (
            <Swap
              key={candidate.sku}
              candidate={candidate}
              parts={parts}
              replaceQuietly={replaceQuietly}
            />
          ))}
        </ul>
      </figure>
    </section>
  )
}
