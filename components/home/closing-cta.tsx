import { OpenInBuilder } from "@/components/builds/open-in-builder"
import { BuildCta } from "@/components/home/build-cta"
import { EXAMPLE_HINT, examplePlan } from "@/components/home/builder-band"
import type { ExamplePart } from "@/lib/home"

// The page's last word: what happens after a build (a share link, the whole
// build to the cart, checked again at checkout), and the two ways in: a new
// build, or the example from the builder band
export function ClosingCta({ parts }: { parts: Record<string, ExamplePart> }) {
  const plan = examplePlan(parts)
  return (
    <section
      aria-labelledby="closing-cta"
      className="mb-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-lg border px-6 py-8 md:px-12"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="closing-cta"
          className="text-xl font-semibold tracking-[-0.02em] text-balance"
        >
          Share it, or send the whole build to your cart
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          A share link opens the same build for anyone. The cart takes the whole
          build at once, and checkout checks it again.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {plan && (
          <OpenInBuilder
            plan={plan}
            label="Open the example build"
            variant="outline"
            hint={EXAMPLE_HINT}
            className="h-9"
          />
        )}
        <BuildCta />
      </div>
    </section>
  )
}
