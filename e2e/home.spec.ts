import type { Page } from "@playwright/test"

import { expect, test } from "./test"

// The home page (docs/specs/016-home-page). Needs a seeded database: one
// featured part per category, parts on sale, and AMD among the brands
// (prisma/seed/data). Which products show is covered by the integration
// tests (lib/home.db.test.ts); here it is the sections and where they lead.

const region = (page: Page, name: string) =>
  page.getByRole("region", { name, exact: true })
const h1 = (page: Page) => page.getByRole("heading", { level: 1 })

test("home page loads with the store header", async ({ page }) => {
  const response = await page.goto("/")
  expect(response?.ok()).toBe(true)
  await expect(page).toHaveTitle("PC Silicon")

  // Scoped to the header: the footer has a second logo
  const header = page.getByRole("banner")
  const logo = header.getByRole("link", { name: "PC Silicon home" })
  await expect(logo).toBeVisible()
  await expect(logo).toHaveText("pcsilicon")
  await expect(
    header.getByRole("searchbox", { name: "Search parts" })
  ).toBeVisible()

  await page.keyboard.press("Tab")
  await expect(
    page.getByRole("link", { name: "Skip to content" })
  ).toBeFocused()
})

test("shows the sections in order", async ({ page }) => {
  await page.goto("/")
  // The space before "cart." is a no-break space; toHaveText normalizes it
  await expect(h1(page)).toHaveText(
    "Build a PC where every part is checked before it reaches your cart."
  )

  const names = [
    "Pick a part, see if it fits",
    "Shop by category",
    "Featured products",
    "Deals",
    "Shop by brand",
  ]
  const tops: number[] = []
  for (const name of names) {
    const section = region(page, name)
    await expect(section).toBeAttached()
    tops.push((await section.boundingBox())!.y)
  }
  expect(tops).toEqual(tops.toSorted((a, b) => a - b))

  await expect(region(page, "Shop by category").getByRole("link")).toHaveCount(
    8
  )
  await expect(
    region(page, "Featured products").getByRole("article")
  ).toHaveCount(4)
  await expect(region(page, "Deals").getByRole("article")).not.toHaveCount(0)
})

test("a category tile opens its listing", async ({ page }) => {
  await page.goto("/")
  await region(page, "Shop by category")
    .getByRole("link", { name: "CPU", exact: true })
    .click()
  await expect(page).toHaveURL("/cpu")
  await expect(h1(page)).toHaveText("CPU")
})

test("a featured card opens its product page", async ({ page }) => {
  await page.goto("/")
  const link = region(page, "Featured products")
    .getByRole("article")
    .first()
    .getByRole("link")
  const name = await link.textContent()
  await link.click()
  await expect(h1(page)).toHaveText(name!)
})

test("a brand opens its search results", async ({ page }) => {
  await page.goto("/")
  await region(page, "Shop by brand")
    .getByRole("link", { name: "AMD", exact: true })
    .click()
  await expect(page).toHaveURL("/search?brand=amd")
  await expect(h1(page)).toHaveText("AMD")
})

test("the demo guide shows its steps and links to the builder", async ({
  page,
}) => {
  await page.goto("/")
  // Open by default, so a reviewer sees the steps without looking for them
  await expect(page.getByText(/no real money moves/)).toBeVisible()
  await expect(
    page.getByRole("main").getByRole("link", { name: "PC Builder" })
  ).toHaveAttribute("href", "/builder")
})

test("the hero has no buttons or links", async ({ page }) => {
  await page.goto("/")
  const hero = page.getByRole("region", { name: /^Build a PC/ })
  await expect(hero).toBeVisible()
  await expect(hero.getByRole("link")).toHaveCount(0)
  await expect(hero.getByRole("button")).toHaveCount(0)
})

test("the tiles use the categories' names and order", async ({ page }) => {
  await page.goto("/")
  const tiles = region(page, "Shop by category").getByRole("link")
  await expect(tiles).toHaveText([
    "CPU",
    "Motherboard",
    "Memory",
    "Storage",
    "Graphics Card",
    "Case",
    "Power Supply",
    "CPU Cooler",
  ])
  await expect(
    region(page, "Shop by category").getByRole("link", {
      name: "Motherboard",
    })
  ).toHaveAttribute("href", "/motherboard")
})

// The header, the content and the footer
test("nothing on the page overflows at 375px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto("/")
  await expect(h1(page)).toHaveCSS("font-size", "40px")
  const overflowing = await page.evaluate(() =>
    [...document.querySelectorAll("body *")]
      // Off-screen on purpose (the skip link until focused, sr-only text),
      // or clipped decoration (the shimmer's travelling light)
      .filter((el) => el.closest(".sr-only, [aria-hidden='true']") === null)
      .filter((el) => el.getBoundingClientRect().right > window.innerWidth)
      .map((el) => el.outerHTML.slice(0, 80))
  )
  expect(overflowing).toEqual([])
})

test("the builder band shows real verdicts and starts a build", async ({
  page,
}) => {
  await page.goto("/")
  const band = region(page, "Pick a part, see if it fits")
  await expect(band).toContainText("Fits the example build")
  await expect(band).toContainText("Fits the example build, with warnings")
  await expect(band).toContainText("Doesn't fit the example build")
  await expect(band).toContainText("takes DDR5")
  // The example is complete and priced
  await expect(band).toContainText("All 8 parts fit")
  await expect(band).toContainText(/Total\s*₱[\d,]+\.\d\d/)
  // Its buttons are its only actions: the part names aren't links
  await expect(band.getByRole("link")).toHaveCount(1)
  await band.getByRole("link", { name: "Start from scratch" }).click()
  await expect(page).toHaveURL("/builder")
  await expect(h1(page)).toHaveText("PC Builder")
})

test("Open the example build loads the example into the builder", async ({
  page,
}) => {
  await page.goto("/")
  const band = region(page, "Pick a part, see if it fits")
  // A click before the saved build is read waits for it, so no settling
  await band.getByRole("button", { name: "Open the example build" }).click()
  await expect(page).toHaveURL("/builder")
  const main = page.getByRole("main")
  // A one-time tip says what to try next
  await expect(main.getByText(/all eight parts fit/)).toBeVisible()
  await expect(main).toContainText("AMD Ryzen 5 7600")
  await expect(main).toContainText("ASUS ROG Strix B650-A Gaming WiFi")
  await expect(main).toContainText("Thermalright Peerless Assassin 120 SE")
  // It opens at the top, with the site header in view
  await expect(page.getByRole("banner")).toBeInViewport()
})

test("Try this swap opens the example with the part blocked", async ({
  page,
}) => {
  await page.goto("/")
  await page
    .getByRole("button", { name: "Try this swap: Kingston FURY Beast" })
    .click()
  await expect(page).toHaveURL("/builder")
  const main = page.getByRole("main")
  await expect(main.getByText(/the builder blocks it/)).toBeVisible()
  await expect(main).toContainText("takes DDR5")
  await expect(
    main.getByRole("button", { name: "Add build to cart" })
  ).toBeDisabled()
})

test("trying a second swap replaces the first without asking, and marks the slot", async ({
  page,
}) => {
  await page.goto("/")
  await page
    .getByRole("button", { name: "Try this swap: Kingston FURY Beast" })
    .click()
  await expect(page).toHaveURL("/builder")
  await expect(
    page.getByRole("heading", { name: /^Memory\W+Swapped in$/ })
  ).toBeVisible()

  await page.goto("/")
  await page
    .getByRole("button", { name: "Try this swap: ASUS Prime GeForce RTX 5070" })
    .click()
  // The saved build is the band's own, so there is no Replace dialog
  await expect(page).toHaveURL("/builder")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect(
    page.getByRole("heading", { name: /^Graphics Card\W+Swapped in$/ })
  ).toBeVisible()
  await expect(page.getByRole("main")).toContainText(
    "ASUS Prime GeForce RTX 5070 OC Edition 12GB"
  )
})

test("a build of the shopper's own still asks before a swap replaces it", async ({
  page,
}) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Open the example build" }).click()
  await expect(page).toHaveURL("/builder")
  // Change one part, so it is no longer one of the band's builds
  await page
    .getByRole("listitem", { name: "CPU Cooler" })
    .getByRole("button", { name: "Remove" })
    .click()
  await page.goto("/")
  await page
    .getByRole("button", { name: "Try this swap: Kingston FURY Beast" })
    .click()
  await expect(
    page.getByRole("dialog", { name: "Replace your current build?" })
  ).toBeVisible()
})

test("with no saved build, the cards are checked against the example", async ({
  page,
}) => {
  await page.goto("/")
  await expect(
    region(page, "Featured products").getByText(
      /Fits the example build|Doesn't fit the example build/
    )
  ).not.toHaveCount(0)
  await expect(page.getByText("Fits your build", { exact: true })).toHaveCount(
    0
  )
})

test("the footer links only to pages that exist", async ({ page }) => {
  await page.goto("/")
  const footer = page.getByRole("contentinfo")
  const hrefs = await footer
    .getByRole("link")
    .evaluateAll((links) =>
      links
        .map((link) => link.getAttribute("href")!)
        .filter((href) => href.startsWith("/"))
    )
  expect(hrefs.length).toBeGreaterThan(0)
  for (const href of hrefs) {
    const response = await page.request.get(href)
    expect(response.status(), href).toBe(200)
  }
})

test("the header's PC Builder link opens the builder", async ({ page }) => {
  await page.goto("/")
  await page
    .getByRole("banner")
    .getByRole("link", { name: "PC Builder", exact: true })
    .click()
  await expect(page).toHaveURL("/builder")
  await expect(h1(page)).toHaveText("PC Builder")
})

test("View all deals lists only products on sale", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "View all deals" }).click()
  await expect(page).toHaveURL("/search?onSale=1")
  await expect(h1(page)).toHaveText("Deals")
  await expect(page).toHaveTitle("Deals | PC Silicon")

  const cards = page.getByRole("main").getByRole("article")
  await expect(cards.first()).toBeVisible()
  for (const card of await cards.all()) {
    await expect(card).toContainText("Was")
  }
})

test("product cards show a spec summary line", async ({ page }) => {
  await page.goto("/cpu")
  // e.g. "AM5 · 6 cores · 5.1 GHz boost"
  await expect(
    page.getByRole("main").getByRole("article").first()
  ).toContainText(/ · \d+ cores · /)
})
