import {
  CircleCheckIcon,
  CircleXIcon,
  type LucideIcon,
  PackageCheckIcon,
  TriangleAlertIcon,
} from "lucide-react"

import type { Fit, FitAgainst } from "@/lib/build-state/fit"
import { cn } from "@/lib/utils"

// The "Fits your build" hint (docs/specs/023-fits-your-build-hints). The
// state is text plus an icon, never color alone.

type Shown = Exclude<Fit, { kind: "none" }>

const COPY: Record<FitAgainst, Record<Shown["kind"], string>> = {
  saved: {
    "in-build": "In your build",
    fits: "Fits your build",
    warnings: "Fits, with warnings",
    errors: "Doesn't fit your build",
  },
  example: {
    "in-build": "In the example build",
    fits: "Fits the example build",
    warnings: "Fits the example build, with warnings",
    errors: "Doesn't fit the example build",
  },
}

const ICON: Record<Shown["kind"], LucideIcon> = {
  "in-build": PackageCheckIcon,
  fits: CircleCheckIcon,
  warnings: TriangleAlertIcon,
  errors: CircleXIcon,
}

const TONE: Record<Shown["kind"], string> = {
  "in-build": "text-foreground",
  fits: "text-emerald-700 dark:text-emerald-400",
  warnings: "text-amber-700 dark:text-amber-400",
  errors: "text-destructive",
}

// The label with its icon
export function FitLabel({
  fit,
  against = "saved",
}: {
  fit: Shown
  against?: FitAgainst
}) {
  const Icon = ICON[fit.kind]
  return (
    <span className={cn("flex items-center gap-1 font-medium", TONE[fit.kind])}>
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      {COPY[against][fit.kind]}
    </span>
  )
}

export const isShown = (fit: Fit | null): fit is Shown =>
  fit !== null && fit.kind !== "none"

// A card's hint, in its extra slot (Behavior 7–9). The box is there from
// the server render on, whether or not a hint ever shows, so a hint
// appearing after the build loads moves nothing. The reasons are visually
// hidden text in the card's reading order, errors first. With `showReason`
// (the home page's cards) the box is two lines, and a warning or an error
// also shows its first reason on the second, cut to fit, with the whole
// message as its title; screen readers read the full list instead.
export function FitBadge({
  fit,
  against = "saved",
  showReason = false,
}: {
  fit: Fit | null
  against?: FitAgainst
  showReason?: boolean
}) {
  const reason =
    showReason && isShown(fit) && "issues" in fit ? fit.issues[0] : undefined
  return (
    <div
      className={cn(
        showReason ? "min-h-8 min-w-0" : "min-h-4",
        "text-xs leading-4"
      )}
    >
      {isShown(fit) && (
        <>
          <FitLabel fit={fit} against={against} />
          {reason && (
            <p
              aria-hidden="true"
              title={reason.message}
              className="truncate text-muted-foreground"
            >
              {reason.message}
            </p>
          )}
          {"issues" in fit && (
            <ul className="sr-only">
              {fit.issues.map((issue) => (
                <li key={issue.rule}>
                  {issue.severity === "error" ? "Error" : "Warning"}:{" "}
                  {issue.message}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  )
}
