# Rendering web visuals

Follow this guide when the target UI is a web application. Keep all temporary
HTML and capture scripts in a scratch or temp directory outside the repository.

## Setup

Create a standalone HTML file wrapping the entire spec sheet in `#canvas`.

- **Styles and tokens.** Prefer CDN `<link>`/`<script>` tags for the design
  system (avoid `npm install` unless no CDN exists) and apply the exact theme
  variables (colors, radii, typography) specified in the design system spec. Do
  not read application source code or templates.
- **Icons.** Inline SVGs from the icon set named in the design system spec;
  fetch the needed SVGs in a single batched command rather than installing an
  icon package.
- **Themes.** Scope light and dark theme attributes or classes (such as
  `data-theme="light"` / `data-theme="dark"`) to each `.spec-stage` so both
  themes render on the same sheet.
- **Overlays and modals.** Components that default to hidden or render in a top
  layer (such as `<dialog>` modals, drawers or tooltips) must be forced into
  their visible open state inside a relative `.spec-stage` container. Ensure
  the forced-open overlay wrapper allows `overflow: visible` (with enough
  surrounding padding inside `.spec-stage`) so elevation shadows and focus
  rings are not clipped to the overlay's bounding box.

## Chrome stylesheet

Copy this CSS verbatim so the frame around every web spec sheet stays identical:

```css
body {
  margin: 0;
  background: #ffffff;
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.spec-canvas {
  display: inline-block;
  width: 880px;
  padding: 28px 32px 32px;
  background: #ffffff;
  color: #18181b;
}

.spec-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 18px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e4e4e7;
}

.spec-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #18181b;
}

.spec-subtitle {
  font-size: 12px;
  color: #71717a;
}

.spec-section-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #71717a;
  margin: 0 0 8px 0;
}

.spec-stage {
  position: relative;
  border-radius: 12px;
  padding: 24px;
}
```

Set each `.spec-stage` background to the product's surface/page background
token and its border to `1px solid` at 10% foreground opacity.

## Capture

Run the bundled zero-dependency capture script (requires Node.js and a local
Chromium/Chrome binary):

```sh
node <skill-dir>/scripts/capture-web.mjs <input.html> <output.png>
```

It waits for fonts and runtime CSS compilers, expands the viewport for tall
sheets, and writes a `2x` PNG cropped tightly to `#canvas` (with a 30s timeout).
