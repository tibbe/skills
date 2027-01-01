# The UI

The spec defines the appearance of every UI element as completely as the code
that renders it. Where a design-system component already fixes visual
properties, lean on the design system; state every remaining value explicitly
in the spec.

Describe every piece of UI as a component: either a standard design-system
component, a modified design-system component, or a custom product component
built out of the design system's primitives and tokens.

Components can expose **slots** for the caller to fill, such as the headline of
a list item. A screen is just a top-level component: its layout arranges child
components, all the way down to individual strings and icons. Write every
screen and composite element as a component tree showing each component and
what fills its slots.

## Describing UI elements

Whether an element lives on a screen, in the shell or inside another component,
describe how it looks using the first of these forms that fits:

1. **An unmodified design-system component.** Name the component and specify
   what fills each slot you use. The design system settles everything else
   (sizing, typography, color and internal spacing):

   ```md
   - **Member list item.** A Material 3 two-line list item:
     - Leading avatar: the member's profile photo.
     - Headline: the member's full name.
     - Supporting text: the member's role in the project.
   ```

2. **A design-system component with overrides.** Name the component, state only
   what differs from its standard definition, and specify what fills its slots:

   ```md
   - **Member list item.** A Material 3 three-line list item, modified so the
     headline wraps to at most two lines and supporting text stays on one line:
     - Leading avatar: the member's profile photo.
     - Headline: the member's full name.
     - Supporting text: the member's role in the project.
   ```

3. **A custom product component.** Compose it from the design system's
   components and tokens. Describe how its children are laid out, then specify
   each child using these same three forms:

   ```md
   - **Member card.** A Material 3 elevated card containing two rows, 8dp
     apart:
     - First row: a single line of text truncated with "…" on overflow,
       showing the member's full name in `title-medium` and `on-surface`,
       followed by their username in `body-medium` and `on-surface-variant`.
     - Second row: two equal-width columns, 16dp apart, with wrapping text in
       `body-medium` and `on-surface-variant`:
       - Left column: the member's role in the project.
       - Right column: the member's team.
   ```

A slot can hold another component. When different call sites put different
content into a slot, leave the slot open in the component's definition and let
each call site specify what fills it. Here is a `Fact row` defined in
`components.md`, followed by a screen using it:

```md
- **Fact row.** A horizontal row with the label at the start and the value at
  the end, separated by at least 24dp:
  - Label: in `body-medium` and `on-surface-variant`.
  - Value: supplied by each use (text or a component).
```

```md
- **Status.** A [fact row](components.md#fact-row):
  - Label: "Status".
  - Value: a Material 3 assist chip using the status icon as its leading icon
    and the status name as its label.
```

Always reference design-system tokens rather than raw values: write
`surface-container-low`, not `#f7f2fa`. When the design system has no token for
a measurement, pick a value on its spacing grid (such as 8dp on a 4dp grid).

## Screens

Open an area's `Screens` section with a summary table, followed by a subsection
for each screen:

```md
## Screens

| Screen  | Reached from          | Purpose                  |
| ------- | --------------------- | ------------------------ |
| Inbox   | opening the app       | find and open mail       |
| Message | choosing one in Inbox | read a message and reply |

### Inbox

- **Layout.** A Material 3 list-detail layout. The list pane shows the message
  list. In the expanded window size class, the detail pane shows the Message
  screen for the selected message.
- **Message list.** A Material 3 list with a three-line list item per message,
  newest first:
  - Headline: the sender's name.
  - Supporting text: the subject on the first line, and a preview of the
    opening line on the second.
  - Trailing supporting text: when the message arrived.
- **Compose.** A Material 3 extended FAB at the bottom right of the list pane
  that opens New message:
  - Icon: `edit`.
  - Text label: "Compose".
```

Include a row in the table for every screen, showing how the user reaches it
and its purpose. Anything modal that blocks the view behind it (such as a
dialog) counts as its own screen, whereas menus and regions that update in
place belong to the screen containing them. When the table is complete, every
UI-driven user story has a screen and every screen is reachable.

Follow the table with a subsection per screen, titled with the screen's name.
Start with **Layout**, including how it adapts across **window size classes**
(width ranges like `compact` or `expanded` within which the layout structure
stays constant). Then list each element in order using the formats under
[Describing UI elements](#describing-ui-elements), along with its interaction behavior. If
the layout divides the screen into named regions, group the elements under each
region's name.

A screen can link to visual sketches (images under `visuals/`) illustrating
specific states or window size classes. Name sketch files
`<screen>-<state>-<size-class>.png`, such as `inbox-empty-compact.png`, and
call the Skill tool with "spec-visuals" to render them. Sketches are
illustrative examples only; if a sketch disagrees with the spec text, the spec
wins.

## shell.md

Describes the persistent chrome shared across every screen, such as primary
navigation, app-wide banners or global search. Individual screens render inside
whatever space the shell leaves open. Format `shell.md` just like a screen:

```md
# Shell

- **Layout.** <Where each region sits, and how it adapts across window size
  classes.>
- **<Region>.** <What the region contains, in order, along with its behavior.>
```

## design_system.md

Anchors the UI to an external design system (such as Material 3 or Apple's
Human Interface Guidelines). A design system provides **foundations** (tokens
for color, typography, shape, elevation, spacing, motion and icons), reusable
content-agnostic **components** built from those tokens (buttons, cards,
lists), and often interaction patterns and copywriting guidelines. Adopting a
design system adopts its patterns and writing guidance as well.

`design_system.md` identifies the chosen design system, links to its official
specification, and records *only* what that specification leaves open:

- **Theme and token choices** left up to the product, such as brand colors,
  typefaces or the icon set.
- **Underspecified defaults**: values the upstream spec only illustrates in
  examples rather than fixing outright (for instance, icon sizes inside each
  component, recorded as a table with one row per component).
- **Product-wide UI rules** that apply uniformly across many elements.

A product-wide UI rule governs an entire category of element or copy wherever
it appears, with the same precision an individual component description would
use (for example, specifying the exact component to use). Only add product-wide
rules when the user asks for them. Examples:

- "Titles, headings, labels and buttons use sentence case."
- "Titles, tooltips and button labels do not end with a period."
- "Destructive actions take effect immediately and show a Material 3 snackbar
  with an 'Undo' action."

Do **not** put these in `design_system.md`:

- **Vague aspirations** no builder can verify, such as "messages are short and
  friendly".
- **Rules with screen-specific exceptions**, such as "buttons are filled,
  except on Settings where they are outlined". A design-system rule never
  refers to a specific area or screen; if one place needs to differ, ask the
  user whether to revise the rule itself.
- **Single-element decisions**, such as the empty-state copy for the inbox (put
  that on the screen or component where it lives).
- **Domain behavior**, such as how long deleted messages are retained before
  permanent removal (put that in the relevant area file).

Everything else in the UI lives elsewhere: area files define screens and their
copy and behavior, while `components.md` defines custom components shared
across screens.

```md
# Design system

<One sentence identifying the design system the UI follows, with a link to its
specification.>

## <Foundation, such as Color, Type, Shape, Layout or Icons>

- <A choice the design system leaves open, and what this product chooses.>

## <Category covered by product-wide rules, such as Capitalization>

- <A product-wide rule that applies without exception across that category.>
```

## components.md

Defines custom product components reused across two or more screens. When
elements on different screens look similar, decide which case you have:

- **One shared component**, when changing one should change them all. Define it
  once as a section in `components.md`: describe its appearance using the
  formats in [Describing UI elements](#describing-ui-elements), followed by its interaction
  behavior (such as what dismisses a dialog).
- **Coincidentally similar elements**, when each should be free to evolve on
  its own. Specify each element inline on its own screen with its own values,
  even if those values currently match another screen's.

A shared component behaves and looks identical everywhere it is used, so its
definition must stay ignorant of its callers: never reference a specific
screen, a parent component, or a special case that applies to only some call
sites. Each call site references the component and fills its slots. If two
call sites genuinely need different behavior or structure, define two
separately named components. Keep single-screen components inline on that
screen rather than in `components.md`.

```md
# Components

## <Component>

![<Component>](visuals/<component>.png)

<Appearance, using the formats under "Describing UI elements".>

<Interaction behavior.>
```

When adding or changing a custom component, call the Skill tool with
"spec-visuals" to generate or update its illustrative PNG under `visuals/`
(named `<component>.png`, such as `heading.png`). Like screen sketches,
component visuals are illustrative examples only; if an image disagrees with the
spec text, the spec wins.
