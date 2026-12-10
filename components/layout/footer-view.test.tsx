import { renderToStaticMarkup } from "react-dom/server"
import { expect, test } from "vitest"

import { FooterView } from "./footer-view"

const categories = [
  { name: "CPU", slug: "cpu" },
  { name: "CPU Cooler", slug: "cpu-cooler" },
]

// The footer says the photos are for illustration (docs/specs/049-product-
// images-upload, B22, E39)
test("E39: the footer says it is a demo store and the images illustrate", () => {
  const html = renderToStaticMarkup(
    <FooterView categories={categories} adminDemo />
  )
  expect(html).toContain(
    "PC Silicon is a demo store. Product images are for illustration."
  )
})

test("the Shop group is the category list, in its order and names, then Deals", () => {
  const html = renderToStaticMarkup(
    <FooterView categories={categories} adminDemo />
  )
  expect(html).toMatch(
    /href="\/cpu"[^>]*>CPU<.*href="\/cpu-cooler"[^>]*>CPU Cooler<.*>Deals<.*id="footer-build"/
  )
  expect(html).toContain('href="/admin/login"')
})

test("no Admin demo link without the demo account", () => {
  const html = renderToStaticMarkup(
    <FooterView categories={categories} adminDemo={false} />
  )
  expect(html).not.toContain("/admin/login")
})
