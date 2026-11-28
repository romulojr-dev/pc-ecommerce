import type { Metadata } from "next"

import { BRANDS_SHOWN, BrandList } from "@/components/home/brand-list"
import { BuilderBand } from "@/components/home/builder-band"
import {
  EXAMPLE_BUILD,
  EXAMPLE_CANDIDATES,
} from "@/components/home/builder-example"
import { CategoryGrid } from "@/components/home/category-grid"
import { ClosingCta } from "@/components/home/closing-cta"
import { DemoGuide } from "@/components/home/demo-guide"
import { HeroBanner } from "@/components/home/hero-banner"
import { ProductSection } from "@/components/home/product-section"
import { Container } from "@/components/layout/container"
import { getMenuCategories } from "@/lib/categories"
import { env } from "@/lib/env"
import {
  getExampleParts,
  getHomeBrands,
  getHomeProducts,
  getTopBrandSlugs,
} from "@/lib/home"
import { searchHref } from "@/lib/listing-params"
import { socialMetadata } from "@/lib/seo/metadata"
import { siteConfig } from "@/lib/site"
import { manilaToday } from "@/lib/stock"

// Static, regenerated at most every 10 minutes (docs/specs/016-home-page,
// ADR 0003): its data is cached by tag, and prices and stock may be up to
// that old here. Product pages, listings and checkout stay per request.
// Must match HOME_REVALIDATE in lib/home.ts (a segment config must be a
// literal).
export const revalidate = 600

// Absolute through the root layout's metadataBase (docs/specs/017-seo)
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  ...socialMetadata({
    title: siteConfig.name,
    description: siteConfig.tagline,
    path: "/",
  }),
}

export default async function HomePage() {
  const exampleSkus = [...EXAMPLE_BUILD, ...EXAMPLE_CANDIDATES].map(
    (part) => part.sku
  )
  const [categories, { featured, deals }, brands, topBrands, exampleParts] =
    await Promise.all([
      getMenuCategories(),
      // Featured leaves out the example's parts, which the band shows
      getHomeProducts(exampleSkus),
      getHomeBrands(),
      getTopBrandSlugs(BRANDS_SHOWN),
      getExampleParts(exampleSkus),
    ])

  // For pre-order labels; as old as the page, at most 10 minutes
  const today = manilaToday()

  return (
    // The sections stack 80px apart. The builder band comes right after the
    // hero: it is the product's idea. Featured and Deals sit closer together,
    // as one catalog group, and the closing call back to the builder ends the
    // page with its own margin.
    <Container className="flex flex-col gap-20">
      {/* The hero and the builder band sit closer (40px), so the band's
          three verdicts reach the first screen at 1440 × 900 */}
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <HeroBanner />
          <DemoGuide adminDemo={Boolean(env.DEMO_ACCOUNT_PASSWORD)} />
        </div>
        <BuilderBand parts={exampleParts} />
      </div>
      <CategoryGrid categories={categories} />
      <div className="flex flex-col gap-14">
        <ProductSection
          id="featured-products"
          title="Featured products"
          description="Hand-picked parts from across the catalog."
          products={featured}
          today={today}
        />
        <ProductSection
          id="deals-heading"
          anchor="deals"
          title="Deals"
          description="Parts selling below their list price."
          products={deals}
          today={today}
          action={{
            label: "View all deals",
            href: searchHref("", { onSale: true }),
          }}
        />
      </div>
      <BrandList brands={brands} top={topBrands} />
      <ClosingCta parts={exampleParts} />
    </Container>
  )
}
