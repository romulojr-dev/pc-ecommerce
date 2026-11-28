import { FitLabel } from "@/components/fit/fit-badge"
import {
  EXAMPLE_BUILD,
  EXAMPLE_CANDIDATES,
} from "@/components/home/builder-example"
import { BuildCta } from "@/components/home/build-cta"
import { SLOT_COPY } from "@/lib/build-state/slots"

// How the PC Builder works, right under the hero: the product's one idea
// shown with real verdicts (builder-example.ts) and one way in. The hero
// itself stays type only (DESIGN.md, Hero Banner).
export function BuilderBand() {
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
        <figcaption className="border-b px-4 py-3 text-sm sm:px-5 sm:py-4">
          <span className="block text-xs text-muted-foreground">
            Example: a build with
          </span>
          <span className="font-medium">
            {EXAMPLE_BUILD.map((part) => part.name).join(" + ")}
          </span>
        </figcaption>
        <ul className="divide-y">
          {EXAMPLE_CANDIDATES.map(
            ({ slot, sku, name, replaces, plain, fit }) => (
              <li
                key={sku}
                className="grid gap-x-6 gap-y-1.5 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:px-5 sm:py-4"
              >
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    {SLOT_COPY[slot].name}
                    {replaces && <>, instead of the {replaces}</>}
                  </p>
                  <p className="text-sm font-medium">{name}</p>
                </div>
                <div className="text-xs sm:pt-4">
                  <FitLabel fit={fit} />
                </div>
                {plain && <p className="text-sm sm:col-span-2">{plain}</p>}
                {"issues" in fit &&
                  fit.issues.map((issue) => (
                    <p
                      key={issue.rule}
                      className="text-xs leading-relaxed text-pretty text-muted-foreground sm:col-span-2"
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
