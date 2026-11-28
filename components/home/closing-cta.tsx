import { BuildCta } from "@/components/home/build-cta"

// The page's last word: back to the builder, after the catalog sections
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
          Start with a CPU. The builder narrows down the rest.
        </h2>
        <p className="text-sm text-muted-foreground">
          Every part after it is checked against what you already picked.
        </p>
      </div>
      <BuildCta />
    </section>
  )
}
