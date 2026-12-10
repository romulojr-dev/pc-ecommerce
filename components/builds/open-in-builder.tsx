"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useBuild } from "@/hooks/use-build"
import type { SharedBuildView } from "@/lib/build-state/shared"
import { buildStore } from "@/lib/build-state/store"
import { canonicalText, type Slot } from "@/lib/builder"
import { cn } from "@/lib/utils"

// What the dialog says about the build it would replace
export function replaceBody(count: number): string {
  return `Opening this build replaces the ${count} ${count === 1 ? "part" : "parts"} in your builder.`
}

// Open in builder (docs/specs/022-share-build, Behavior 20–26). The shared
// items were already parsed and assembled on the server (`plan`); this saves
// them as the shopper's build and goes to /builder by client navigation, so
// the in-memory notice about parts left out survives. A click before the
// saved build has been read is remembered and acted on once it has (the
// button reads busy meanwhile), and its label never depends on it, so the
// server and the first client render match.
export function OpenInBuilder({
  plan,
  label = "Open in builder",
  variant = "default",
  hint,
  hintSlot,
  replaceQuietly,
  ariaLabel,
  className,
}: {
  plan: SharedBuildView["openPlan"]
  // The home page's worked example says what it opens
  label?: string
  variant?: "default" | "outline"
  // A tip the builder shows with its notice after opening (the home page's
  // example says what to try next)
  hint?: string
  // The slot the hint is about, which the builder marks (a home page swap)
  hintSlot?: Slot
  // Saved builds this may replace without asking, as canonical texts: the
  // home page's example and its swaps, so trying one swap after another
  // doesn't ask each time. Any other saved build is the shopper's own.
  replaceQuietly?: readonly string[]
  // When several buttons share one label (the home page's swaps)
  ariaLabel?: string
  className?: string
}) {
  const router = useRouter()
  // Reads the saved build after mounting; the count in the dialog follows it
  const savedCount = useBuild((state) => state.items.length)
  const button = useRef<HTMLButtonElement>(null)
  const [asking, setAsking] = useState(false)
  // A click that came before the saved build was read: it waits for the
  // store to finish reading, then opens
  const [waiting, setWaiting] = useState(false)
  const stopWaiting = useRef<(() => void) | null>(null)
  useEffect(() => () => stopWaiting.current?.(), [])

  function waitThenOpen() {
    if (stopWaiting.current) return
    setWaiting(true)
    stopWaiting.current = buildStore.subscribe((state) => {
      if (!state.hydrated) return
      stopWaiting.current?.()
      stopWaiting.current = null
      setWaiting(false)
      open()
    })
  }

  // The builder opens at the top of the page, with the site header in view:
  // a client navigation only scrolls the changed segment into view
  function go() {
    window.scrollTo({ top: 0, behavior: "instant" })
    router.push("/builder")
  }

  function open() {
    // The store as it is now: another tab may have changed it
    const { hydrated, items } = buildStore.getState()
    if (!hydrated) return waitThenOpen()
    if (items.length === 0) return replace()
    // Already the build that was shared: nothing to replace (D6). /builder
    // loads it as usual, and drops any part that is gone.
    const saved = canonicalText(items)
    if (saved === canonicalText(plan.snapshotItems)) {
      if (hint) buildStore.getState().showHint(hint, hintSlot)
      return go()
    }
    if (replaceQuietly?.includes(saved)) return replace()
    setAsking(true)
  }

  function replace() {
    buildStore.getState().load(plan.items, plan.changes)
    if (hint) buildStore.getState().showHint(hint, hintSlot)
    setAsking(false)
    go()
  }

  return (
    <>
      <Button
        ref={button}
        size="lg"
        variant={variant}
        className={cn(
          "h-10 text-sm aria-busy:cursor-progress aria-busy:opacity-70",
          className
        )}
        aria-label={ariaLabel}
        aria-busy={waiting || undefined}
        onClick={open}
      >
        {label}
      </Button>

      <Dialog open={asking} onOpenChange={setAsking}>
        <DialogContent finalFocus={button} showCloseButton={false}>
          <DialogHeader>
            <DialogTitle className="text-base">
              Replace your current build?
            </DialogTitle>
            <DialogDescription className="text-sm">
              {replaceBody(savedCount)}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" size="lg" />}>
              Cancel
            </DialogClose>
            <Button size="lg" onClick={replace}>
              Replace
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
