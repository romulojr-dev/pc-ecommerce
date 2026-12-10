import { unstable_cache } from "next/cache"

import { type FitPart, fitPartOf } from "@/lib/build-state/fit"
import { db } from "@/lib/db"
import {
  type ListingProduct,
  listingSelect,
  toListingProduct,
} from "@/lib/products"

// The home page's product data (docs/specs/016-home-page). Shared and
// refreshed every 10 minutes, not queried per request (ADR 0003): the home
// page is a teaser, and the product page, listings and checkout re-read
// prices and stock. Anything that writes products or brands must
// invalidate this tag.
export const PRODUCTS_TAG = "products"

// Cards per section
export const HOME_LIMIT = 4

// How long out-of-band changes (the seed, the Neon console) can take to show
const HOME_REVALIDATE = 600

// Listing products, so the cards can show "Fits your build" against the
// saved build (docs/specs/023-fits-your-build-hints)
export type HomeProducts = {
  featured: ListingProduct[]
  deals: ListingProduct[]
}

export type HomeBrand = { name: string; slug: string }

// Featured products, then deals without them, in one snapshot so the two
// never show the same product. `excludeSkus` keeps parts the page already
// shows elsewhere (the builder example) out of Featured.
export async function loadHomeProducts(
  excludeSkus: readonly string[] = []
): Promise<HomeProducts> {
  const featured = await db.product.findMany({
    where: {
      isFeatured: true,
      status: "ACTIVE",
      sku: { notIn: [...excludeSkus] },
    },
    select: listingSelect,
    orderBy: [
      { category: { sortOrder: "asc" } },
      { name: "asc" },
      { id: "asc" },
    ],
    take: HOME_LIMIT,
  })
  const deals = await loadDeals(featured.map(({ id }) => id))
  return { featured: featured.map(toListingProduct), deals }
}

// Active products on sale (a sale price below the list price) that can be
// bought (stock left; pre-orders count), skipping `excludeIds`. Biggest
// discount first: the whole percent off, floored like discountPercent, then
// the bigger saving, then name and id. A typed orderBy can't sort by an
// expression, so one raw query picks the ids, like getRelatedProducts.
// bigint: the saving × 100 can pass the int range near the price cap.
async function loadDeals(excludeIds: string[]): Promise<ListingProduct[]> {
  const rows = await db.$queryRaw<{ id: string }[]>`
    SELECT "id" FROM "Product"
    WHERE "status" = 'ACTIVE'
      AND "salePrice" < "price"
      AND "stock" > 0
      AND "id" <> ALL(${excludeIds}::text[])
    ORDER BY (("price" - "salePrice")::bigint * 100) / "price" DESC,
             "price" - "salePrice" DESC,
             "name", "id"
    LIMIT ${HOME_LIMIT}`
  if (rows.length === 0) return []

  const position = new Map(rows.map(({ id }, index) => [id, index]))
  const products = await db.product.findMany({
    where: { id: { in: [...position.keys()] } },
    select: listingSelect,
  })
  return products
    .sort((a, b) => position.get(a.id)! - position.get(b.id)!)
    .map(toListingProduct)
}

// Brands with at least one active product, for Shop by brand. Sorted here,
// like the brand filter's options: the database orders by case, which
// would put "be quiet!" after "Western Digital".
export async function loadHomeBrands(): Promise<HomeBrand[]> {
  const brands = await db.brand.findMany({
    where: { products: { some: { status: "ACTIVE" } } },
    select: { name: true, slug: true },
  })
  return brands.sort((a, b) => a.name.localeCompare(b.name, "en"))
}

// The slugs of the `limit` brands with the most active products (ties by
// name), for Shop by brand's first line; the rest open from "All n brands"
export async function loadTopBrandSlugs(limit: number): Promise<string[]> {
  const brands = await db.brand.findMany({
    where: { products: { some: { status: "ACTIVE" } } },
    select: {
      name: true,
      slug: true,
      _count: { select: { products: { where: { status: "ACTIVE" } } } },
    },
  })
  return brands
    .sort(
      (a, b) =>
        b._count.products - a._count.products ||
        a.name.localeCompare(b.name, "en")
    )
    .slice(0, limit)
    .map(({ slug }) => slug)
}

// The cached versions the page uses. The loaders above are exported for the
// tests, since unstable_cache needs Next's request context.
export const getHomeProducts = unstable_cache(
  loadHomeProducts,
  ["home-products"],
  { tags: [PRODUCTS_TAG], revalidate: HOME_REVALIDATE }
)

export const getTopBrandSlugs = unstable_cache(
  loadTopBrandSlugs,
  ["home-top-brands"],
  { tags: [PRODUCTS_TAG], revalidate: HOME_REVALIDATE }
)

export const getHomeBrands = unstable_cache(loadHomeBrands, ["home-brands"], {
  tags: [PRODUCTS_TAG],
  revalidate: HOME_REVALIDATE,
})

// The home page's worked builder example (components/home/builder-example.ts)
// names seed parts by SKU. This finds the ones that are still active, for
// the links to their product pages, the build's prices and Open in builder.
// A part that was retired in Admin loses its link and price; the example's
// text is checked against the seed by its own test.
export type ExamplePart = {
  id: string
  slug: string
  categorySlug: string
  // effectivePrice, in centavos: what the shopper pays
  price: number
  // The part as the rules see it, so the home page's cards can be checked
  // against the example build before the shopper has one of their own
  fit: FitPart | null
}

export async function loadExampleParts(
  skus: readonly string[]
): Promise<Record<string, ExamplePart>> {
  const rows = await db.product.findMany({
    where: { sku: { in: [...skus] }, status: "ACTIVE" },
    select: {
      id: true,
      sku: true,
      name: true,
      slug: true,
      specs: true,
      effectivePrice: true,
      category: { select: { slug: true } },
    },
  })
  return Object.fromEntries(
    rows.map((row) => [
      row.sku,
      {
        id: row.id,
        slug: row.slug,
        categorySlug: row.category.slug,
        price: row.effectivePrice,
        fit: fitPartOf({
          id: row.id,
          name: row.name,
          category: row.category.slug,
          specs: row.specs,
        }),
      },
    ])
  )
}

export const getExampleParts = unstable_cache(
  loadExampleParts,
  ["home-example-parts"],
  { tags: [PRODUCTS_TAG], revalidate: HOME_REVALIDATE }
)
