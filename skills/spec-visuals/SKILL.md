---
name: spec-visuals
description:
  Generate illustrative PNG images for UI components (and screens) defined in a
  product spec. Use when adding, editing or verifying specced UI components or
  screens so a reader can see how the UI looks without picturing it from prose
  alone.
---

# Spec visuals

Render clean, faithful PNG spec sheets for UI components (and, when useful,
screens) defined in a product spec. Each image is an illustrative example—if an
image disagrees with the spec text, the spec text wins.

## Output

- **Format**: PNG only, rendered at `2x` pixel density so text and hairline
  borders stay crisp on HiDPI screens, cropped tightly to the spec-sheet
  canvas. Never commit temporary HTML, scripts or render harnesses.
- **Location and naming**: Save PNGs where the spec stores its visuals, using
  lowercase kebab-case matching the component or screen name (`heading.png`,
  `command-entry.png`). If a complex component needs a second image, append a
  focus suffix (`<component>-<focus>.png`).

## What to show

Show clean rendered specimens of the component across its meaningful states.

### Faithfulness

1. **Render from the spec alone.** Read the product's design system spec, the
   target component's full definition, and any nested components it references.
   Do not read application source code or templates—the spec leads, and code
   may not exist yet.
2. **Use real design tokens and icons.** Match the design system's components,
   theme variables, typography and icon set. Never substitute generic boxes or
   arbitrary colors when the spec defines them.
3. **Use realistic domain data.** Fill slots with plausible records, names,
   timestamps and counts from the product's domain—never "Lorem ipsum" or
   "Placeholder text".
4. **Quote spec copy verbatim.** Every fixed label, button text, status name
   and empty-state message must match the spec word for word.

### State coverage

Include every state below that applies to the component, and skip any that do
not:

- **Default (populated)**: all required and optional slots filled.
- **Minimal**: optional slots omitted, when omitting them noticeably changes
  the component's layout or height.
- **Variants and statuses**: each distinct visual variant or state mapping
  (such as every badge color, or collapsed / expanded / disabled states).
- **Responsive or wrapping behavior**: a constrained width showing how elements
  wrap or truncate, when the spec defines wrapping, truncation or window-size
  adaptation.
- **Empty, error or interactive states**: empty state, validation error,
  disabled controls or hover/focus highlight, when the spec specifies them.
- **Dark theme**: at least one representative specimen in the dark theme, when
  the design system defines both light and dark themes.

Keep each image focused and scannable. If a component has many states, pick the
smallest set that demonstrates every visual rule in its spec section.

### Spec-sheet chrome

Use these exact frame values on every spec sheet so images stay visually
consistent across components and runs:

- **Outer canvas**: `#ffffff` background, `880px` logical width (`440px` if
  only showing mobile-width specimens), `28px 32px 32px` padding, system
  sans-serif font stack.
- **Header**: component name on the left (`16px`, weight `700`, `#18181b`) and
  a short states summary on the right (`12px`, `#71717a`), `10px` bottom
  padding, `18px` bottom margin, `1px solid #e4e4e7` bottom border.
- **Section labels**: uppercase (`11px`, weight `600`, `0.06em` letter-spacing,
  `#71717a`), `8px` bottom margin.
- **Stages**: `12px` border-radius, `24px` padding, `20px` vertical spacing
  between stages, filled with the product's page/surface background token and a
  `1px solid` border at 10% foreground opacity so cards, shadows and dark-theme
  surfaces read accurately against the white canvas. Fill the full inner width
  of each stage unless the stage specifically demonstrates a constrained or
  compact width.
- **Grid**: place compact or narrow variants side by side in a two-column grid
  with a `20px` gap when they fit comfortably; stack wide components
  vertically.

## How to render

Use the rendering mechanism native to the target UI platform so layout,
typography and design-system styling are genuine rather than approximated. Read
the platform guide that matches the target UI before rendering:

- **Web UIs**: [references/web.md](references/web.md)
- **Native mobile and desktop UIs**: [references/native.md](references/native.md)

## Verify before finishing

Always open and visually inspect the generated PNG before presenting or
committing it. Check every item:

1. **Spec accuracy**: layout, copy, icons, colors, typography and alignment
   match the component spec and design system.
2. **Chrome consistency**: the outer canvas, header, section labels and stages
   follow the exact spec-sheet chrome values above.
3. **Visual defects**: no clipped or overlapping text, clipped shadows or
   borders, missing icons, broken styles, invisible modals, awkward whitespace
   or unreadable dark-mode contrast.
4. **Clarity**: a human reading the component's prose alongside the image can
   immediately tell how it looks and verify whether it matches intent.

If anything looks off, distinguish render bugs from spec bugs: fix mistakes in
your markup or styling and re-render, but do not silently work around contrast,
spacing or layout defects that come from the spec itself—keep the render
faithful to the spec and report those spec issues to the user. Delete any
temporary files inside the repository before finishing.
