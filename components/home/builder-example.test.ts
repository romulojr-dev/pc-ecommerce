import { expect, test } from "vitest"

import {
  EXAMPLE_BUILD,
  EXAMPLE_CANDIDATES,
} from "@/components/home/builder-example"
import {
  type AnyBuildPart,
  checkBuild,
  checkCandidate,
  SLOTS,
} from "@/lib/builder"
import { buildOf, seedPart } from "@/test-support/seed-parts"

// The home page's example says what the builder really says
const build = buildOf(
  ...EXAMPLE_BUILD.map((p) => seedPart(p.slot, p.sku) as AnyBuildPart)
)

test("the example build is complete, in slot order, with no issues", () => {
  expect(EXAMPLE_BUILD.map((part) => part.slot)).toEqual([...SLOTS])
  expect(checkBuild(build)).toEqual([])
})

test("the example build's names are the seed parts'", () => {
  for (const part of EXAMPLE_BUILD) {
    expect(seedPart(part.slot, part.sku).name).toBe(part.name)
  }
})

test.each(EXAMPLE_CANDIDATES)("$name: $fit.kind", (candidate) => {
  const part = seedPart(candidate.slot, candidate.sku)
  expect(part.name).toBe(candidate.name)
  // A swap: it names the build's part in its slot
  const replaced = EXAMPLE_BUILD.find((p) => p.slot === candidate.slot)
  expect(replaced?.name).toBe(candidate.replaces)
  const issues = checkCandidate(build, candidate.slot, part)
  const kind = issues.some((issue) => issue.severity === "error")
    ? "errors"
    : issues.length > 0
      ? "warnings"
      : "fits"
  expect(kind).toBe(candidate.fit.kind)
  expect("issues" in candidate.fit ? candidate.fit.issues : []).toEqual(issues)
})

test("the example shows each verdict once, the blocked part first", () => {
  expect(EXAMPLE_CANDIDATES.map((c) => c.fit.kind)).toEqual([
    "errors",
    "warnings",
    "fits",
  ])
})

test("an error shows the builder's message, not a plain line", () => {
  for (const candidate of EXAMPLE_CANDIDATES) {
    expect(candidate.plain === undefined).toBe(candidate.fit.kind === "errors")
  }
})
