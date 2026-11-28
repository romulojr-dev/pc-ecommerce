import Link from "next/link"
import { MailIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Container } from "@/components/layout/container"
import { Logo } from "@/components/layout/logo"
import { GitHubIcon, LinkedInIcon } from "@/components/layout/social-icons"
import type { MenuCategory } from "@/lib/categories"
import {
  ADMIN_DEMO_HREF,
  categoryHref,
  footerBuildLinks,
  footerDealsLink,
  type FooterLinkGroup,
  siteConfig,
} from "@/lib/site"
import { cn, focusRing } from "@/lib/utils"

const socialLink = cn(
  buttonVariants({ variant: "ghost", size: "icon-lg" }),
  focusRing,
  "[&_svg:not([class*='size-'])]:size-6"
)

type FooterViewProps = {
  categories: MenuCategory[]
  // Whether the Admin sign-in offers the demo account
  adminDemo: boolean
}

// The footer itself, pure (no database or env), so tests render it;
// site-footer.tsx loads its data
function FooterView({ categories, adminDemo }: FooterViewProps) {
  const footerLinkGroups: FooterLinkGroup[] = [
    {
      title: "Shop",
      links: [
        ...categories.map(({ name, slug }) => ({
          label: name,
          href: categoryHref(slug),
        })),
        footerDealsLink,
      ],
    },
    {
      title: "Build",
      links: adminDemo
        ? [...footerBuildLinks, { label: "Admin demo", href: ADMIN_DEMO_HREF }]
        : footerBuildLinks,
    },
  ].filter((group) => group.links.length > 0)

  return (
    <footer className="shrink-0 border-t">
      <Container>
        <div className="grid gap-x-16 gap-y-10 pt-12 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-8">
            {footerLinkGroups.map((group) => {
              const headingId = `footer-${group.title.toLowerCase()}`
              return (
                <nav key={group.title} aria-labelledby={headingId}>
                  <h2 id={headingId} className="text-sm font-semibold">
                    {group.title}
                  </h2>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={cn(
                            "rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground",
                            focusRing
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )
            })}
          </div>
        </div>

        <Separator className="mt-10" />

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5">
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} {siteConfig.name} · Built by{" "}
              {siteConfig.author}
            </p>
            <p className="text-sm text-pretty text-muted-foreground">
              PC Silicon is a demo store. Product images are for illustration.
            </p>
          </div>
          <div className="-ml-2 flex items-center gap-1 md:ml-0">
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label={`Email ${siteConfig.author}`}
              className={socialLink}
            >
              <MailIcon aria-hidden="true" />
            </a>
            <a
              href={siteConfig.githubUrl}
              aria-label="GitHub"
              className={socialLink}
            >
              <GitHubIcon />
            </a>
            <a
              href={siteConfig.linkedinUrl}
              aria-label="LinkedIn"
              className={socialLink}
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export { FooterView }
