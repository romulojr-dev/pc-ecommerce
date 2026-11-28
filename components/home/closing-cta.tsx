import { BuildCta } from "@/components/home/build-cta"

// The page's last word: what happens after a build (sharing, the cart,
// checkout), with the way back into the builder
export function ClosingCta() {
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
          Share the build, or check it out in one go
        </h2>
        <p className="text-sm text-muted-foreground">
          A share link opens the same build for anyone, and the cart takes the
          whole build at once, checked again at checkout.
        </p>
      </div>
      <BuildCta />
    </section>
  )
}
