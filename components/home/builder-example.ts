import type { Fit } from "@/lib/build-state/fit"
import type { Slot } from "@/lib/builder"

// The home page's worked example of the PC Builder (BuilderBand): a complete
// build of eight seed parts with no issues (spec 001's build A), and three
// swaps, one per verdict, the blocked one first: it is the product's claim.
// Written out, so the static home page needs no rules engine or seed data at
// runtime, but builder-example.test.ts checks the
// build with checkBuild and recomputes every verdict and message with
// checkCandidate on the seed parts, so a rule or data change that alters what
// the builder would say breaks a test instead of leaving this out of date.

export type ExampleCandidate = {
  slot: Slot
  // The seed part's SKU, which the test resolves
  sku: string
  name: string
  // The build's part this one would take the place of
  replaces: string
  // A plain-language reading of the verdict, for a first-time builder. An
  // error shows the builder's own message instead, which already says why.
  plain?: string
  // What the builder says after Try this swap opens the example with this
  // part in place
  hint: string
  fit: Exclude<Fit, { kind: "none" | "in-build" }>
}

// In the builder's slot order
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
  {
    slot: "memory",
    sku: "CMK32GX5M2B6000C30",
    name: "Corsair Vengeance DDR5-6000 32 GB (2×16 GB) CL30",
  },
  { slot: "storage", sku: "MZ-V9P1T0BW", name: "Samsung 990 PRO 1TB NVMe SSD" },
  {
    slot: "gpu",
    sku: "DUAL-RTX4060-O8G",
    name: "ASUS Dual GeForce RTX 4060 OC Edition 8GB",
  },
  { slot: "case", sku: "LAN216X", name: "Lian Li LANCOOL 216 Black" },
  {
    slot: "psu",
    sku: "MPE-5501-ACAAB",
    name: "Cooler Master MWE 550 Bronze V2",
  },
  {
    slot: "cpu-cooler",
    sku: "PA120 SE",
    name: "Thermalright Peerless Assassin 120 SE",
  },
]

export const EXAMPLE_CANDIDATES: readonly ExampleCandidate[] = [
  {
    slot: "memory",
    sku: "KF432C16BBK2/16",
    name: "Kingston FURY Beast DDR4-3200 16 GB (2×8 GB) CL16",
    replaces: "Corsair Vengeance DDR5-6000 32 GB (2×16 GB) CL30",
    hint: "This is the example build with the Kingston DDR4 kit in place of the DDR5 memory, and the builder blocks it: the board takes DDR5. Add build to cart stays off until you change the memory.",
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
  {
    slot: "cpu",
    sku: "100-100001084WOF",
    name: "AMD Ryzen 7 9800X3D",
    replaces: "AMD Ryzen 5 7600",
    plain:
      "It fits the socket, but the board may need a BIOS update (new firmware for the board) before it can start this processor.",
    hint: "This is the example build with the Ryzen 7 9800X3D in place of the Ryzen 5 7600. It fits, with a warning about the board's BIOS: you can still add it to the cart, and the builder asks you to confirm the warning first.",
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
    slot: "gpu",
    sku: "PRIME-RTX5070-O12G",
    name: "ASUS Prime GeForce RTX 5070 OC Edition 12GB",
    replaces: "ASUS Dual GeForce RTX 4060 OC Edition 8GB",
    plain: "A faster card, and the 550 W power supply still has room for it.",
    hint: "This is the example build with the RTX 5070 in place of the RTX 4060. It still fits: the power estimate shows the 550 W supply has room for it.",
    fit: { kind: "fits" },
  },
]
