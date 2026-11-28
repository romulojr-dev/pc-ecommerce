import Link from "next/link"

import { cn, focusRing } from "@/lib/utils"

type HomeSectionProps = {
  // The heading's id, which labels the section
  id: string
  title: string
  description?: string
  // A link beside the heading, e.g. "View all deals"
  action?: { label: string; href: string }
  className?: string
  children: React.ReactNode
}

// One section of the home page (docs/specs/016-home-page): a region named by
// its h2, with an optional link right after the heading and a line under it
export function HomeSection({
  id,
  title,
  description,
  action,
  className,
  children,
}: HomeSectionProps) {
  return (
    <section aria-labelledby={id} className={className}>
      <div className="mb-4">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2
            id={id}
            className="font-heading text-xl font-semibold tracking-[-0.02em]"
          >
            {title}
          </h2>
          {action && (
            <Link
              href={action.href}
              className={cn(
                "rounded-sm text-sm font-medium underline underline-offset-4 hover:no-underline",
                focusRing
              )}
            >
              {action.label}
            </Link>
          )}
        </div>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  )
}
