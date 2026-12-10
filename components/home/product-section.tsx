"use client"

import { useMemo } from "react"

import { FitBadge } from "@/components/fit/fit-badge"
import { HomeSection } from "@/components/home/home-section"
import { ProductCard } from "@/components/product/product-card"
import { useFitsOrExample } from "@/hooks/use-fits"
import type { Fit, FitPart } from "@/lib/build-state/fit"
import type { ListingProduct } from "@/lib/products"

export type HomeProductSection = {
  id: string
  title: string
  description: string
  products: ListingProduct[]
  action?: { label: string; href: string }
  // An id to link to the section (Deals has #deals)
  anchor?: string
}

// Featured products and Deals (docs/specs/016-home-page): compact rows of
// product cards, two per line from md up, with a small image so names and
// prices lead. A section with no products renders nothing. Each card carries
// the "Fits your build" hint against the saved build (docs/specs/023), or,
// with no saved build, against the builder band's example build, labelled
// as such, so a first visit sees the builder's verdicts here too. One parts
// request for both sections, and the badge's one-line box is there from the
// server render on, so nothing moves when the hints arrive.
export function HomeProductSections({
  sections,
  example,
  today,
}: {
  sections: HomeProductSection[]
  // The example build's parts, or null when one of them is gone
  example: FitPart[] | null
  // Today in Manila (manilaToday()), for pre-order labels
  today: string
}) {
  const withFit = useMemo(
    () =>
      sections.flatMap(({ products }) =>
        products.flatMap((product) => (product.fit ? [product.fit] : []))
      ),
    [sections]
  )
  const { fits, against } = useFitsOrExample(withFit, example)
  const fitById = new Map<string, Fit | undefined>(
    withFit.map((part, index) => [part.id, fits?.[index]])
  )

  return (
    <div className="flex flex-col gap-14">
      {sections.map(({ id, title, description, products, action, anchor }) =>
        products.length === 0 ? null : (
          <div key={id} id={anchor} className="scroll-mt-8">
            <HomeSection
              id={id}
              title={title}
              description={description}
              action={action}
            >
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {products.map((product) => (
                  <li key={product.slug}>
                    <ProductCard
                      product={product}
                      layout="list"
                      today={today}
                      headingLevel={3}
                      loading="lazy"
                      className="h-full"
                      sizes="96px"
                      hint={
                        product.fit && (
                          <div className="mt-1">
                            <FitBadge
                              fit={fitById.get(product.fit.id) ?? null}
                              against={against}
                              showReason
                            />
                          </div>
                        )
                      }
                    />
                  </li>
                ))}
              </ul>
            </HomeSection>
          </div>
        )
      )}
    </div>
  )
}
