import Link from "next/link"
import { ChevronDownIcon } from "lucide-react"

import { HomeSection } from "@/components/home/home-section"
import type { HomeBrand } from "@/lib/home"
import { searchHref } from "@/lib/listing-params"
import { cn, focusRing } from "@/lib/utils"

// How many brands show before "All n brands": the ones with the most
// products (getTopBrandSlugs), one line at desktop width
export const BRANDS_SHOWN = 12

const brandLink = cn("rounded-sm text-sm hover:underline", focusRing)

function BrandLinks({ brands }: { brands: HomeBrand[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {brands.map(({ name, slug }) => (
        <li key={slug}>
          <Link href={searchHref("", { brand: [slug] })} className={brandLink}>
            {name}
          </Link>
        </li>
      ))}
    </ul>
  )
}

// Shop by brand (docs/specs/016-home-page): every brand with products, as
// text links to its search results. The brands with the most products
// show; the rest open from a native <details>, so the section stays one
// compact line.
export function BrandList({
  brands,
  top,
}: {
  brands: HomeBrand[]
  // The slugs to show first, from getTopBrandSlugs(BRANDS_SHOWN)
  top: readonly string[]
}) {
  if (brands.length === 0) return null
  const first = new Set(top)
  // Both lists keep the alphabetical order brands comes in
  const shown = brands.filter((brand) => first.has(brand.slug))
  const rest = brands.filter((brand) => !first.has(brand.slug))

  return (
    <HomeSection id="shop-by-brand" title="Shop by brand">
      <div className="flex flex-col gap-3 border-y py-4">
        <BrandLinks brands={shown} />
        {rest.length > 0 && (
          <details className="group">
            <summary
              className={cn(
                "inline-flex cursor-pointer list-none items-center gap-1 rounded-sm text-sm font-medium [&::-webkit-details-marker]:hidden",
                focusRing
              )}
            >
              All {brands.length} brands
              <ChevronDownIcon
                aria-hidden="true"
                className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <div className="mt-3">
              <BrandLinks brands={rest} />
            </div>
          </details>
        )}
      </div>
    </HomeSection>
  )
}
