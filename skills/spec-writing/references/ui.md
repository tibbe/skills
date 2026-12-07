# The UI

The spec decides how each part of the UI looks as fully as the UI's code would.
The design system's components set some of the values that the code would set.
The spec states all the other values.

Write each part as a component. The component is a component of the design
system, a component of the design system with a change, or a component of the
product's own. Build a component of the product's own from the design system's
components and tokens.

A component can have slots: parts that the component leaves for the product to
fill, such as the headline of a list item. A screen is a component too. The
layout of a screen holds the parts of the screen, and each part is a component,
down to each text and icon. So write a screen, and each part of the screen, as
a tree. The tree holds each component, and what fills each slot of the
component.

## How a part looks

The spec says how a part of the UI looks on a screen, in the shell or in a
component. In each place, use the first of these forms that fits:

1. **A component of the design system as it is.** Name the component, then give
   what fills each slot that the part uses. The design system decides the rest,
   such as the size, type and color of each slot and the space between the
   slots:

   ```md
   - **Member list item.** A Material 3 two-line list item:
     - Leading avatar: the member's profile photo.
     - Headline: the member's full name.
     - Supporting text: the member's role in the project.
   ```

2. **A component of the design system with a change.** Name the component, and
   say only what differs from the component. Then give what fills the slots of
   the component:

   ```md
   - **Member list item.** A Material 3 three-line list item, but with the
     headline on up to two lines and the supporting text on one line:
     - Leading avatar: the member's profile photo.
     - Headline: the member's full name.
     - Supporting text: the member's role in the project.
   ```

3. **A component of the product's own.** Build the component from the design
   system's components and tokens. Say how you lay out the parts of the
   component. Then give each part in these same forms:

   ```md
   - **Member card.** A Material 3 elevated card that holds two rows, 8dp
     apart:
     - First row: one run of text, on one line, cut with "…" where the text
       doesn't fit. The text is the member's full name, in `title-medium` and
       `on-surface`. Then the member's username, in `body-medium` and
       `on-surface-variant`.
     - Second row: two columns, each half of the width, 16dp apart. Each column
       holds text in `body-medium` and `on-surface-variant`, and the text wraps:
       - Left column: the member's role in the project.
       - Right column: the member's team.
   ```

A slot can hold another component. Sometimes what fills a slot differs from one
use of the component to the next. Then the component leaves the slot to each
use, and each use names the component that fills the slot. For example, a fact
row in `components.md`, and a use of the fact row on a screen:

```md
- **Fact row.** A row that holds the label at the start of the row and the
  value at the end of the row, at least 24dp apart:
  - Label: in `body-medium` and `on-surface-variant`.
  - Value: what the use gives: a text, or a component.
```

```md
- **Status.** A [fact row](components.md#fact-row):
  - Label: "Status".
  - Value: a Material 3 assist chip, with the status's icon as the chip's
    leading icon and the status's name as the chip's label.
```

Write a value as the design system's token for the value:
`surface-container-low`, not `#f7f2fa`. Where the design system has no token,
use a value on the design system's grid. For example, use 8dp on a 4dp grid.

## Screens

Write an area's screens as a table, then a section for each screen:

```md
## Screens

| Screen  | Reached from          | Purpose                  |
| ------- | --------------------- | ------------------------ |
| Inbox   | opening the app       | find and open mail       |
| Message | choosing one in Inbox | read a message and reply |

### Inbox

- **Layout.** A Material 3 list-detail layout. The list pane holds the message
  list. In the expanded window size class, the detail pane holds the Message
  screen of the open message.
- **Message list.** A Material 3 list, with a three-line list item for each
  message, newest first:
  - Headline: the sender's name.
  - Supporting text: the subject on the first line, and the message's first
    line on the second line.
  - Trailing supporting text: the time when the message arrived.
- **Compose.** A Material 3 extended FAB at the bottom right of the list pane.
  The FAB opens New message:
  - Icon: `edit`.
  - Text label: "Compose".
```

The table has a row for each screen: where the user reaches the screen from,
and what the screen is for. Anything that blocks what is behind it, such as a
dialog, is a screen. A menu, or a part of a screen that changes in place, is
part of the screen that holds the menu or the part. A complete table has a
screen for each user story that the user carries out on a screen. In a complete
table, the user can reach every screen.

Then write a section for each screen, with the name of the screen as the
heading. Give the layout of the screen first. Then give each part that the
screen holds, in order, with notes on the behavior of the part. Write each part
in a form of [How a part looks](#how-a-part-looks). Where the layout names
regions, describe what each region holds under the name of the region.

A screen can link to sketches of the screen, as images or HTML files in
`visuals/`, such as a sketch of one state or of one window size class. Name
each file for the screen, the state and the window size class, such as
`inbox-empty-compact.png`. A sketch is an example of what the spec says. When
a sketch and the spec conflict, the spec wins.

## shell.md

The regions that every screen shares, such as the navigation, the notices for
the whole product or the product's search. Every screen fills the space that
the regions leave. Write the shell in the form of a screen:

```md
# Shell

- **Layout.** <Where each region is, and what changes in each window size
  class.>
- **<Region>.** <What the region holds, in order, with notes on the behavior of
  the region.>
```

## design_system.md

The design system that the UI follows. A design system sets the look of the UI
of any product that follows the design system. Examples are Material 3 and
Apple's Human Interface Guidelines. A design system has foundations: named
visual values, such as color, type, shape, elevation, spacing, motion and icons.
The design system holds these values as tokens. The design system also has
components, such as a button or a card, that the design system makes from the
foundations. The components hold no product's content. Some design systems also
give patterns and guidance on how to write. A product that follows the design
system also follows those patterns and that guidance.

`design_system.md` names the design system that the product follows, with a
link to the spec of the design system. The file gives only what that spec
doesn't decide:

- the choices that the design system leaves to the product, such as the
  product's colors or icon set;
- what the design system shows only in examples, such as the size of an icon in
  each component. Write these values as a table with a row for each component;
- the product's own rules over many parts.

A rule of the product's own covers a kind of part or text, wherever that part
or text is. The rule says what each such part does as exactly as the
description of the part would. For example, the rule can name the component
that the part uses. Write a rule of the product's own only when the user asks
for the rule. For example:

- "Titles, headings, labels and buttons are in sentence case."
- "A title, a tooltip or a button's label ends with no period."
- "An action that removes something removes the thing at once. Then the action
  shows a Material 3 snackbar whose action is 'Undo'."

These things are not rules of the product's own:

- An aim that no builder could check, such as "messages are short and
  friendly".
- A rule with an exception, such as "buttons are filled, but outlined on the
  Settings screen". A rule names no screen and no area. Where a part has to
  differ from a rule, ask the user whether to change the rule.
- A decision about one part, such as the text of an empty inbox. The decision
  goes where the part is.
- What the product does, such as how long the product keeps a deleted message.
  The decision goes in the area of that behavior.

The rest of the UI goes in other files. The areas hold the product's screens,
and what the screens hold, say or do. `components.md` holds the components that
screens share.

```md
# Design system

<One sentence: the design system that the UI follows, with a link to the spec
of the design system.>

## <Foundation, such as Color, Type, Shape, Layout or Icons>

- <A choice that the design system leaves to the product, and what the product
  chooses.>

## <The kind of part or text that the section's rules cover, such as Capitalization>

- <A rule of the product's own, which holds for every part of that kind.>
```

A window size class is a range of window widths in which a layout stays the
same, such as compact or expanded. A screen's layout says what changes from one
window size class to the next.

## components.md

The product's own components that more than one screen uses. Parts on more
than one screen that look alike are one of two things:

- **One component,** when the user wants a change to one part to change all the
  parts. The component is a section in `components.md`, with the name of the
  component. The section says how the component looks, in a form of
  [How a part looks](#how-a-part-looks). Then the section says how the
  component works, such as what closes a dialog.
- **Parts that only look alike.** Write each part where the part is, with
  values of its own. Do so even where the values are the same as another part's
  values. Each part can then change alone.

A component looks and works the same in each use. So the definition of a
component names nothing that uses the component. The definition names no
screen, no component that holds the component, and no case that only some uses
have. Each use names the component and fills each slot of the component. Where
uses need a component to differ, each version is a component of its own, with a
name of its own. Write a component that only one screen uses on that screen.

```md
# Components

## <Component>

<How the component looks, in a form of "How a part looks".>

<How the component works.>
```
