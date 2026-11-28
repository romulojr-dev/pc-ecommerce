import type { Fit } from "@/lib/build-state/fit"
import type { Slot } from "@/lib/builder"

// The home page's worked example of the PC Builder (BuilderBand): a build of
// two seed parts and three candidates, one per verdict. Written out, so the
// static home page needs no rules engine or seed data at runtime, but
// builder-example.test.ts recomputes every verdict and message with
// checkCandidate on the seed parts, so a rule or data change that alters what
// the builder would say breaks a test instead of leaving this out of date.

export type ExampleCandidate = {
  slot: Slot
  // The seed part's SKU, which the test resolves
  sku: string
  name: string
  // The build's part this one would take the place of (one-part slots)
  replaces?: string
  // A plain-language reading of the verdict, for a first-time builder; the
  // builder's own message follows it
  plain?: string
  fit: Exclude<Fit, { kind: "none" | "in-build" }>
}

export const EXAMPLE_BUILD: readonly {
  slot: Slot
  sku: string
  name: string
}[] = [
  { slot: "cpu", sku: "100-100001015BOX", name: "AMD Ryzen 5 7600" },
  {
    slot: "motherboard",
    sku: "90MB1BP0-M0AAY0",
    name: "ASUS ROG Strix B650-A Gaming WiFi",
  },
]

export const EXAMPLE_CANDIDATES: readonly ExampleCandidate[] = [
  {
    slot: "memory",
    sku: "CMK32GX5M2B6000C30",
    name: "Corsair Vengeance DDR5-6000 32 GB (2×16 GB) CL30",
    plain: "DDR5, the memory type this board takes.",
    fit: { kind: "fits" },
  },
  {
    slot: "cpu",
    sku: "100-100001084WOF",
    name: "AMD Ryzen 7 9800X3D",
    replaces: "AMD Ryzen 5 7600",
    plain:
      "It fits the socket, but the board may need a firmware update first.",
    fit: {
      kind: "warnings",
      issues: [
        {
          rule: "bios-update",
          severity: "warning",
          parts: [
            { slot: "cpu", id: "100-100001084WOF" },
            { slot: "motherboard", id: "90MB1BP0-M0AAY0" },
          ],
          message:
            "The ASUS ROG Strix B650-A Gaming WiFi may need a BIOS update to run the AMD Ryzen 7 9800X3D: its launch BIOS supports Zen 4 (Ryzen 7000), not Zen 5 (Ryzen 9000).",
        },
      ],
    },
  },
  {
    slot: "memory",
    sku: "KF432C16BBK2/16",
    name: "Kingston FURY Beast DDR4-3200 16 GB (2×8 GB) CL16",
    plain: "Wrong memory type: it won't go in this board.",
    fit: {
      kind: "errors",
      issues: [
        {
          rule: "memory-type",
          severity: "error",
          parts: [
            { slot: "memory", id: "KF432C16BBK2/16" },
            { slot: "motherboard", id: "90MB1BP0-M0AAY0" },
          ],
          message:
            "The Kingston FURY Beast DDR4-3200 16 GB (2×8 GB) CL16 is DDR4 memory, but the ASUS ROG Strix B650-A Gaming WiFi takes DDR5.",
        },
      ],
    },
  },
]
