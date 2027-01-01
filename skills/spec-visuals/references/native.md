# Rendering native visuals

Follow this guide when the target UI is a native mobile or desktop app (iOS,
Android, macOS, Windows). Keep all temporary preview harnesses, raw captures
and compositing scripts outside the repository.

## Capture and composite

1. **Capture states in the native toolkit.** Render each required state (light
   and dark appearances, compact and expanded widths, empty/error states) in
   the platform's simulator, emulator or snapshot-test host at native pixel
   density, and crop each capture to the component's frame with consistent
   surface padding.
2. **Composite onto the spec-sheet chrome.** Arrange the cropped captures onto
   a single PNG following the exact chrome values in `SKILL.md` (canvas width,
   padding, header, section labels, stage radius and spacing). Preserve native
   `2x`/`3x` sharpness—never upscale a lower-DPI capture.

## Fallback when no simulator is available

If the environment cannot run a native simulator, emulator or snapshot host:

1. Build a faithful schematic using the platform's design guidelines and the
   product's exact tokens from the design system spec, and render it via
   [references/web.md](web.md).
2. Tell the user that the image is a schematic approximation rather than a
   native render.
