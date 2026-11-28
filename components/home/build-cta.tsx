"use client"

import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { useBuild } from "@/hooks/use-build"
import { cn, focusRing } from "@/lib/utils"

// The home page's way into an empty builder, beside Open the example build.
// It reads "Start from scratch" in the
// server render and until the saved build has been read (useBuild, after
// mounting), then "Continue your build" when the saved build holds parts, so
// the first client render matches the server's.
export function BuildCta({
  variant = "default",
  className,
}: {
  variant?: "default" | "outline"
  className?: string
}) {
  const saved = useBuild((state) => state.hydrated && state.items.length > 0)
  return (
    <Link
      href="/builder"
      className={cn(
        buttonVariants({ size: "lg", variant }),
        "h-9 gap-2 px-4 text-sm",
        focusRing,
        className
      )}
    >
      {saved ? "Continue your build" : "Start from scratch"}
      <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
    </Link>
  )
}
