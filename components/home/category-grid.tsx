import Link from "next/link"

import { HomeSection } from "@/components/home/home-section"

import type { MenuCategory } from "@/lib/categories"
import { categoryHref } from "@/lib/site"
import { cn, focusRing } from "@/lib/utils"

export type CategoryTile = { label: string; href: string }

// One tile per top-level category, with the database's name and order: the
// same list as the header drawer and the footer (getMenuCategories), which is
// also the builder's slot order
export function categoryTiles(categories: MenuCategory[]): CategoryTile[] {
  return categories.map(({ name, slug }) => ({
    label: name,
    href: categoryHref(slug),
  }))
}

// Shop by category: solid, text-only tiles, each a link to its listing
export function CategoryGrid({ categories }: { categories: MenuCategory[] }) {
  const tiles = categoryTiles(categories)
  if (tiles.length === 0) return null

  return (
    <HomeSection id="shop-by-category" title="Shop by category">
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-3">
        {tiles.map(({ label, href }) => (
          <li key={href} className="flex min-w-0">
            <Link
              href={href}
              className={cn(
                // Dark mode sits the tiles a step below the image wells
                // (bg-muted), so tiles and product cards don't merge
                "flex min-h-18 w-full min-w-0 items-start rounded-lg bg-muted p-4 text-left break-words hyphens-auto transition-colors duration-150 hover:bg-border dark:bg-neutral-900 dark:ring-1 dark:ring-border dark:ring-inset dark:hover:bg-neutral-800",
                focusRing
              )}
            >
              <span className="text-lg leading-[1.15] font-semibold tracking-[-0.02em]">
                {label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </HomeSection>
  )
}
