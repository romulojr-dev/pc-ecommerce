import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { CartLink } from "@/components/layout/cart-link"
import { CategoryMenu } from "@/components/layout/category-menu"
import { Logo } from "@/components/layout/logo"
import { ShimmerLink } from "@/components/ui/shimmer-button"
import { siteConfig } from "@/lib/site"
import { cn, focusRing } from "@/lib/utils"

const iconLink = cn(
  buttonVariants({ variant: "ghost", size: "icon-lg" }),
  focusRing,
  "[&_svg:not([class*='size-'])]:size-5"
)

type SiteHeaderProps = {
  // The search box, from the store layout's @search slot (header-search.tsx)
  search: React.ReactNode
}

function SiteHeader({ search }: SiteHeaderProps) {
  return (
    // One grid, two arrangements. Desktop (md+): drawer and search | logo |
    // tools, the logo centred, inside the page container so its edges line up
    // with the content. Narrow: drawer | logo | tools, with search on its own
    // full-width row below. The left group is display: contents when narrow,
    // so the drawer and search place themselves by grid area.
    <header className="shrink-0 border-b">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-6 py-3 [grid-template-areas:'menu_logo_nav'_'search_search_search'] md:h-20 md:grid-cols-[1fr_auto_1fr] md:gap-x-6 md:py-0 md:[grid-template-areas:'left_logo_nav']">
        <div className="contents md:flex md:items-center md:gap-3 md:[grid-area:left]">
          <div className="[grid-area:menu]">
            <CategoryMenu />
          </div>
          <div className="min-w-0 [grid-area:search] md:w-full md:max-w-65">
            {search}
          </div>
        </div>

        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className={cn(
            "min-w-0 justify-self-start rounded-md [grid-area:logo] md:justify-self-center",
            focusRing
          )}
        >
          <Logo className="text-2xl md:text-3xl [&_svg]:size-7 md:[&_svg]:size-9" />
        </Link>

        <nav
          aria-label="Shop tools"
          className="flex items-center gap-1 justify-self-end [grid-area:nav] md:gap-2"
        >
          <ShimmerLink
            href="/builder"
            className={cn(
              "h-9 px-3 py-0 text-sm font-semibold md:mr-2 md:px-4",
              focusRing
            )}
          >
            PC Builder
          </ShimmerLink>
          <CartLink className={iconLink} />
        </nav>
      </div>
    </header>
  )
}

export { SiteHeader }
