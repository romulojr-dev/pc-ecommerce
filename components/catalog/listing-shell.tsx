"use client"

import { ChevronDownIcon, SlidersHorizontalIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import {
  createContext,
  use,
  useCallback,
  useId,
  useState,
  useTransition,
} from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Navigate = (href: string, optimistic?: () => void) => void

const NavigateContext = createContext<Navigate | null>(null)

// Goes to another state of the listing (a filter changed), and shows the
// results as loading until it arrives. `optimistic` runs in the same
// transition, so a control can show its new state at once (useOptimistic).
export function useNavigateListing(): Navigate {
  const navigate = use(NavigateContext)
  if (!navigate) {
    throw new Error("useNavigateListing needs a ListingShell around it")
  }
  return navigate
}

type ListingShellProps = {
  // The filter sidebar, rendered on the server
  sidebar: React.ReactNode
  // What the results are now, e.g. "Showing 1-24 of 61 products", read out
  // when it changes. The live region lives here because the shell stays
  // mounted whatever the results are; a region that appears together with its
  // text may not be announced.
  announcement: string
  children: React.ReactNode
}

// The listing's two columns: filters on the left, results on the right. It
// owns the navigation transition, so the results are marked busy (and dimmed)
// while a filter's new results load. Both columns stay server-rendered.
// Below lg the columns stack, and the filters fold behind a "Filters" button
// (closed at first, in the server render too), so a phone sees products
// without scrolling past every filter; the active-filter chips stay with the
// results.
export function ListingShell({
  sidebar,
  announcement,
  children,
}: ListingShellProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const filtersId = useId()

  const navigate = useCallback<Navigate>(
    (href, optimistic) => {
      startTransition(() => {
        optimistic?.()
        // The sidebar sits next to the results, so keep the scroll position
        router.push(href, { scroll: false })
      })
    },
    [router]
  )

  return (
    <NavigateContext value={navigate}>
      <div className="mt-6 grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
        <div>
          <Button
            type="button"
            variant="outline"
            className="w-full justify-between lg:hidden"
            aria-expanded={filtersOpen}
            aria-controls={filtersId}
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontalIcon aria-hidden="true" />
              Filters
            </span>
            <ChevronDownIcon
              aria-hidden="true"
              className={cn(
                "transition-transform",
                filtersOpen && "rotate-180"
              )}
            />
          </Button>
          <div
            id={filtersId}
            className={cn("mt-4 lg:mt-0 lg:block", !filtersOpen && "hidden")}
          >
            {sidebar}
          </div>
        </div>
        <div
          aria-busy={isPending}
          className={cn(
            "min-w-0 transition-opacity",
            isPending && "opacity-60"
          )}
        >
          {children}
        </div>
      </div>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </NavigateContext>
  )
}
