// Category pages live at /<slug> (PRD clean URLs, e.g. /gpu/rtx-5070-12gb)
export function categoryHref(slug: string) {
  return `/${slug}`
}

// Product pages live under their category: /cpu/amd-ryzen-5-7600
export function productHref(categorySlug: string, productSlug: string) {
  return `${categoryHref(categorySlug)}/${productSlug}`
}

// Search results (docs/specs/014-search); the header's search box submits here
export const SEARCH_PATH = "/search"

// True on the category's page and on its products' pages (/cpu, /cpu/…)
export function isCurrentCategory(pathname: string, slug: string) {
  return pathname.split("/")[1] === slug
}

export type FooterLink = { label: string; href: string }
export type FooterLinkGroup = { title: string; links: FooterLink[] }

export const siteConfig = {
  name: "PC Silicon",
  tagline:
    "PC parts, custom builds, and a PC Builder that checks compatibility for you.",
  author: "Romulo Ramos Jr.",
  email: "romulojr.dev@gmail.com",
  githubUrl: "https://github.com/romulojr-dev",
  linkedinUrl: "https://www.linkedin.com/in/romulojr-dev/",
}

// Only pages that exist: a link is added here when its page ships (guides,
// saved builds, order tracking and the help pages are later stories). The
// footer's Shop group is the category list itself (getMenuCategories), so it
// matches the drawer and the home page's tiles.
export const footerBuildLinks: FooterLink[] = [
  { label: "PC Builder", href: "/builder" },
  { label: "Your cart", href: "/cart" },
]

// The footer's Shop group ends with Deals, after the categories.
// searchHref("", { onSale: true }); written out, since lib/listing-params
// imports this file.
export const footerDealsLink: FooterLink = {
  label: "Deals",
  href: `${SEARCH_PATH}?onSale=1`,
}

// The sign-in page, which offers the read-only demo account when
// DEMO_ACCOUNT_PASSWORD is set (spec 039); the footer and the home page's
// demo guide link to it only then
export const ADMIN_DEMO_HREF = "/admin/login"
