import { renderToStaticMarkup } from "react-dom/server"
import { expect, test } from "vitest"

import { CategoryGrid, categoryTiles } from "@/components/home/category-grid"
import { HeroBanner } from "@/components/home/hero-banner"
import { builderCategories } from "@/lib/specs/registry"

// The seeded categories, in their database order (sortOrder)
const seeded = Object.entries(builderCategories)
  .toSorted(([, a], [, b]) => a.sortOrder - b.sortOrder)
  .map(([slug, { name }]) => ({ slug, name }))

test("the tiles keep the categories' names, order and slugs", () => {
  expect(categoryTiles(seeded)).toEqual([
    { label: "CPU", href: "/cpu" },
    { label: "Motherboard", href: "/motherboard" },
    { label: "Memory", href: "/memory" },
    { label: "Storage", href: "/storage" },
    { label: "Graphics Card", href: "/gpu" },
    { label: "Case", href: "/case" },
    { label: "Power Supply", href: "/psu" },
    { label: "CPU Cooler", href: "/cpu-cooler" },
  ])
})

test("no categories render no section", () => {
  expect(renderToStaticMarkup(<CategoryGrid categories={[]} />)).toBe("")
})

test("the hero is one h1 with light and bold words and no links", () => {
  const html = renderToStaticMarkup(<HeroBanner />)
  expect(html.match(/<h1/g)).toHaveLength(1)
  expect(html).toContain('aria-labelledby="hero-title"')
  expect(html).toContain("font-light")
  expect(html.match(/<strong class="font-bold">/g)).toHaveLength(3)
  // A no-break space keeps "your" with "cart."
  expect(html).toContain("your <strong")
  expect(html).not.toMatch(/<a |<button/)
})
