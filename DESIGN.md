---
name: PC Silicon
description: A monochrome Philippine PC-parts store built around a PC Builder that explains what fits.
colors:
  ink: "oklch(0.145 0 0)"
  graphite: "oklch(0.205 0 0)"
  paper: "oklch(1 0 0)"
  chalk: "oklch(0.985 0 0)"
  bench-grey: "oklch(0.97 0 0)"
  pencil-grey: "oklch(0.556 0 0)"
  hairline: "oklch(0.922 0 0)"
  ring-grey: "oklch(0.708 0 0)"
  hero-panel: "#0A0A0A"
  hero-dot: "#2A2A2A"
  hero-edge: "#404040"
  error-red: "oklch(0.577 0.245 27.325)"
  fit-green: "#047857"
  warning-amber: "#B45309"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  display-narrow:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.625
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  sm: "8.4px"
  md: "11.2px"
  lg: "14px"
  xl: "19.6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.chalk}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 8px"
    height: "28px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 8px"
    height: "28px"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "28px"
  button-builder:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "36px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "2px 8px"
    height: "28px"
  product-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px"
  category-tile:
    backgroundColor: "{colors.bench-grey}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: "16px"
  hero-banner:
    backgroundColor: "{colors.hero-panel}"
    textColor: "{colors.chalk}"
    typography: "{typography.display}"
    rounded: "{rounded.lg}"
    padding: "32px 48px"
---

# Design System: PC Silicon

<!-- impeccable:design-map -->
Name: PC Silicon
Colors: primary: graphite oklch(0.205 0 0); neutral: ink oklch(0.145 0 0); status: error-red oklch(0.577 0.245 27.325); neutral: paper oklch(1 0 0); neutral: chalk oklch(0.985 0 0) (+9 more in the sidecar)
Fonts: Geist (display, display-narrow, headline, title, body, label); Geist Mono (mono)
Spacing: xs 4px, sm 8px, md 12px, lg 16px, xl 24px, section 80px
Radius: sm 8.4px, md 11.2px, lg 14px, xl 19.6px
North Star: "The Quiet Workbench"
Rules:
- The Ink-Only Rule. The brand is black and white.
- The Color Means Something Rule. Red, green and amber appear only on a state the user must understand (fit, stock, error), and always together with text and an icon, never as color alone.
- The Tabular Price Rule. Every price uses `tabular-nums`, formatted with `formatPeso()`.
- The Two-Weight Hero Rule. Display type is light (300) with bold (700) words.
- The Flat Bench Rule. No `box-shadow` on cards, tiles, panels or overlays.
- The One Shimmer Rule. The PC Builder shimmer button (a light travelling around its border, with an inset highlight) is the only glowing, looping element, and it marks the product's differentiator.
Don't:
- Don't introduce an accent color, gradient or tinted brand hue anywhere, including links, charts or Admin.
- Don't add drop shadows to cards, tiles, dialogs or panels.
- Don't reuse the shimmer effect beyond the PC Builder entry point, or animate anything that ignores `prefers-reduced-motion`.
- Don't use green, amber or red for decoration or emphasis; they are reserved for fit, stock and errors.
- Don't add icons, borders or images to category tiles, or buttons and labels to the hero.
- Don't show fake trust marks (ratings, review stars, registration badges); the store has none.
Do:
- Do use the theme tokens (`bg-background`, `text-foreground`, `bg-muted`, `text-muted-foreground`, `border`) so both themes work; fixed neutrals belong only on the hero.
- Do pair every status color with text and an icon (`FitLabel`, `StockLine`).
- Do use `focusRing` from `lib/utils.ts` (a solid 2px ring with a 2px offset) on links and custom controls; the shadcn default at 30% is too faint on its own.
- (+3 more)
Map: app/globals.css
Map: components/home/builder-example.test.ts
Full: .impeccable/design-full.md (read a section when you need its detail)
