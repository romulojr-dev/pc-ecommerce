import Link from "next/link"
import { ChevronDownIcon } from "lucide-react"

import { HomeSection } from "@/components/home/home-section"
import type { HomeBrand } from "@/lib/home"
import { searchHref } from "@/lib/listing-params"
import { cn, focusRing } from "@/lib/utils"

// How many brands show before "All n brands": one line at desktop width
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
// text links to its search results. The first line shows; the rest open
// from a native <details>, so the section stays one compact line.
export function BrandList({ brands }: { brands: HomeBrand[] }) {
  if (brands.length === 0) return null
  const shown = brands.slice(0, BRANDS_SHOWN)
  const rest = brands.slice(BRANDS_SHOWN)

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
