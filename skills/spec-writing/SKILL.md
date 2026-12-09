---
name: spec-writing
description:
  Write or edit a product spec. Use when deciding or changing what the product
  does, how it looks, or making an architecturally significant decision, even
  if the user only asks to build or change a feature and doesn't mention the
  spec.
---

# Spec Writing

The spec is the source of truth for the product: people decide what the product
does by updating the spec, and builders write and change the code to match it.

## File structure

```
/
├── GLOSSARY.md               ← domain terms, if the product keeps a glossary
├── docs/
│   └── specs/
│       ├── product.md        ← the product on one page, and the list of areas
│       ├── ordering.md       ← one file per area, including its screens
│       ├── billing.md
│       ├── payments.md
│       ├── shell.md          ← persistent regions shared across every screen
│       ├── design_system.md  ← the design system the UI follows
│       ├── components.md     ← custom components shared across screens
│       ├── architecture.md   ← architecturally significant decisions
│       └── visuals/          ← screen sketches, as images or HTML
└── src/
```

This layout is for a product with a single UI. If a product has multiple UIs
(such as a web app and an iOS app), give each one its own subfolder
(see [More than one UI](#more-than-one-ui)):

```
docs/specs/
├── product.md
├── ordering.md               ← shared across UIs: user stories and domain rules
├── architecture.md
├── web/
│   ├── ordering.md           ← the area's screens on the web
│   ├── shell.md
│   ├── design_system.md
│   ├── components.md
│   └── visuals/
└── ios/
    └── ...
```

Only create a file when you have something to put in it.

A product can keep a `GLOSSARY.md` at the repository root for its domain
vocabulary (its ubiquitous language, in domain-driven design terms). Define
each term that has a product-specific meaning, such as "backorder", once in the
glossary. Use those terms consistently throughout the spec, and add any new
ones the spec introduces.

## While deciding

### Write only what was decided

Only write a behavior into the spec once the user has decided on it. Everything
in the spec will be built as written, and the builder (an unattended coding
agent) cannot ask the user clarifying questions and shouldn't be left to guess
what was left unspecified. Put open questions to the user while writing the
spec; if a question stays unresolved, leave the behavior out or list it under
`Out of scope`.

### Start from prior art

Before recommending how the product should behave or how to build it, call the
Skill tool with "product-prior-art".

### Ask for the edge cases

A decision isn't ready until its edge cases are settled. Ask what happens when
an input or event is missing, repeated, late, concurrent or rejected, or when
an operation fails halfway through, and fold the answers into the decision.
When the user states a wish abstractly, propose a concrete scenario and ask if
you have it right.

### State the rule, not its cases

If a behavioral decision is written as a list of cases, or you're about to tack
another case onto one, step back and propose the underlying rule to the user.
Instead of "a customer can cancel an order that is placed, paid or packed",
write "a customer can cancel an order until it ships". A rule can also be a
product-wide convention, such as "the product formats amounts according to the
customer's locale".

Aim for the most general rule from which a builder can still derive every case.
A good rule settles new cases without another edit to the spec, whereas a list
has to grow every time. Mention individual cases only as exceptions or
examples.

### Challenge against existing decisions

When a new decision conflicts with something already in the spec, quote the
existing rule and name its file. For example: "`billing.md` says a sent invoice
cannot be changed, while this would let customers update the address on one.
Which should hold?" Never leave conflicting rules in place.

### Put each decision where it belongs

Place each decision according to what it covers, and state it in only one
place:

- **Product behavior**: broad, product-defining choices belong as principles in
  [product.md](#productmd). Everything else goes in the relevant area file. If
  several areas share a concern (like how currency amounts are displayed), give
  that concern an area of its own.
- **A specific piece of UI**: describe how it looks and behaves where it lives,
  either on its screen or in its shared component
  ([components.md](references/ui.md#componentsmd)).
- **Cross-cutting UI rules** (such as "all UI copy uses the active voice"): put
  these in [design_system.md](references/ui.md#design_systemmd), and only add
  them when the user asks for them.

When a product has multiple UIs, put rules that apply everywhere in the
top-level shared files, and keep each UI's folder strictly for
platform-specific details. If behavior diverges across platforms, keep only the
common core in the shared file and put each platform's variant in its own
folder. Shared files should never contain single-platform rules, though they
can link out to the per-platform files that extend them.

### The spec leads

The spec describes what the product *should* do, regardless of what the code
happens to do today. Don't transcribe existing software behavior into the spec
as if it were a deliberate product decision, and don't water down a decision
just because the implementation hasn't caught up yet.

When you finish editing the spec, call the Skill tool with "spec-review" to
check your changes.

## Plain English

Write clear, natural prose that is easy to parse on the first read:

- **Short, direct sentences.** Stick to one main idea per sentence. Don't pack
  a rule, its exception and an example into a single sentence; give the
  exception or example its own sentence. When a rule has several conditions or
  outcomes, break them into a list or table instead of chaining relative
  clauses (`"that ... from which ... which ..."`).
- **Natural word order (subject, verb, object).** Put the subject and verb
  early, and keep the direct object right after the verb rather than shifting
  it past a prepositional phrase or adverb (`"The product refunds the canceled
  order to the customer's card"`, not `"The product refunds to the customer's
  card what the order cost"`; `"re-checks every unpaid invoice"`, not `"checks
  again every invoice that is unpaid"`). Don't wedge long qualifiers or `"such
  as ..."` asides between a noun and its verb (`"Define each product-specific
  term once in the glossary, such as 'backorder'"`, not `"Each term that the
  product gives its own meaning, such as 'backorder', is defined once"`).
- **Active voice and plain verbs.** Say who does what (`"The customer cancels
  the order"`, not `"Order cancellation is performed"`). Prefer concrete verbs
  over abstract noun phrases (`"when the customer pays"`, not `"upon payment
  completion"`; `"validates"`, not `"performs validation of"`). Passive voice
  is fine when describing a state (`"when an order is paid"`) or when the actor
  genuinely doesn't matter.
- **Concrete nouns and idiomatic verbs.**
  - Use real nouns (`"the target order"`, `"the invoice total"`, `"custom
    component"`, `"UI element"`) instead of `"what ..."` clauses or basic-word
    paraphrases (`"what the request names"`, `"what the invoice adds up to"`,
    `"a component of the product's own"`, `"a part of the UI"`). Use short noun
    phrases for headings and bold rule labels too (`"**Billing address.**"`,
    not `"**What the invoice shows, not what the customer entered.**"`).
  - Avoid stiff, formal verbs like `"names"`, `"holds"` and `"gives"` where
    everyday verbs fit better: use `"specifies"`, `"references"` or `"has"`
    instead of `"names"` (`"an order with no shipping address"`, not `"an order
    that names no shipping address"`), and `"contains"` or `"applies"` instead
    of `"holds"` (`"a card with two rows"`, not `"a card that holds two rows"`;
    `"in either case"`, not `"when either of these holds"`).
  - Write complete sentences rather than clipped shorthand (`"Defaults to none
    if omitted"`, not `"Left out, none"`; `"Follows the same rules as an
    invoice"`, not `"As an invoice's"`).
- **One term per concept.** Use the exact same word and capitalization for a
  concept everywhere, and don't reuse that word to mean something else. Never
  swap in synonyms for variety (don't call an order a `"purchase"` in the next
  sentence).
- **Clear pronouns.** Use `it`, `they` and `its` normally when only one noun
  fits. Repeat the noun when two preceding nouns could both match (`"When a
  payment fails on an order, retry the payment"`, not `"...retry it"`), don't
  use `"it"` for two different nouns in the same sentence, and follow `"this"`
  or `"that"` with a noun when referring back to a whole clause (`"this
  check"`, not bare `"this"`).
- **American English.** Use American English spelling (`"behavior"`,
  `"canceled"`, `"labeled"`, `"judgment"`).

## Document structure

### Overview, then details

`product.md`, `architecture.md` and every area file open with a short prose
overview followed by the detailed rules. The overview orients a newcomer to
what the file covers; the details give a builder everything needed to implement
it. Write the overview as narrative explanation rather than a list, and don't
introduce decisions there that aren't spelled out in the details below. An
overview can include a diagram of the main flow (such as an end-to-end
pipeline). In [product.md](#productmd), the details begin with the principles
under `Solution`.

### What goes in the spec

The spec covers everything a user can observe. From the spec alone, a builder
should be able to derive every case and rewrite the product from scratch
without a user noticing any difference. Beyond user-visible behavior, include
only architecturally significant decisions.

User-visible behavior includes every piece of UI copy (labels, messages,
errors) and every icon. Quote exact strings rather than paraphrasing them:
write `"No orders"`, not "a message saying the list is empty". Reference icons
by their exact name in the icon set so the builder never has to guess at
wording or iconography.

Leave these out of the spec:

- **Implementation details**: modules, functions, file paths, data structures.
- **External systems**: how third-party or neighboring systems work internally,
  beyond the behavior the product actually depends on.
- **Project status**: what has or hasn't been built yet, roadmaps, priorities,
  task lists.
- **Change history**: what changed, when, who asked for it, or what it
  replaced. Words like "now", "new", "no longer", "previously" and "will" are
  signs that history is leaking into the spec.
- **Unfinished thinking**: open questions, TODOs, placeholders.

### product.md

```md
# <Product> product spec

<One sentence: what the product is and does.>

## Vision

<One paragraph: where the product is headed beyond what this spec covers.>

## Problem Statement

<The problem, from the user's point of view.>

## Solution

<One sentence: the shape of the solution.>

- **<A principle: a choice that defines the product in broad strokes>.** <One
  or two sentences.>

## <Area>

<The area, following the area template below with headings shifted down one
level. Order areas in the sequence a reader encounters them.>

## Out of scope

- <Something a reader might reasonably expect the product to do, but that it
  deliberately doesn't.>
```

A principle is a foundational choice that defines what kind of product this is:
change the principle, and you have a different product. Because every area
follows all of the product's principles, individual areas shouldn't repeat
them.

Not every cross-cutting rule is a principle. Decisions like how currency
amounts are formatted or what color buttons use apply broadly without defining
the product itself; put those in their own home
(see [Put each decision where it belongs](#put-each-decision-where-it-belongs)).

Keep areas inline as sections of `product.md` while the file fits in roughly
two pages. Once it outgrows that, split all areas out into their own files in a
single edit: promote each area's headings by one level, and replace the inline
sections with an index table:

```md
## Areas

| Area                | What it covers  |
| ------------------- | --------------- |
| [<Area>](<area>.md) | <One sentence.> |
```

### Areas

An area covers one slice of product behavior, named in user-facing terms (such
as Ordering or Billing). It defines both the rules for that slice and the
screens where users interact with it. Once areas live in separate files, add a
new area in a single edit that creates its file and adds its row to the `Areas`
table in `product.md`.

```md
# <Area>

<Overview for someone new to the area. Start with the user problem this area
solves and what it lets users do about it. Follow with a concrete example: a
user facing that problem, the question they arrive with, and how the area
answers it. Save specialized domain terms (like "backorder") for the topic
sections below.>

## User Stories

1. As a(n) <actor>, I want <feature>, so that <benefit>

<user-story-example>
1. As a customer, I want to cancel an order until it ships, so that I don't pay for things I no longer need
</user-story-example>

## <Topic>

<The overarching rule for the topic: "A customer can cancel an order until it
ships.">

<Supporting details, using the structures under Forms.>

## Screens

<The area's screens, formatted as described under Screens in references/ui.md.>

## Out of scope

- <Something a reader might expect this area to handle, but that it
  deliberately doesn't.>
```

Break the area's behavior into topic sections named for what a reader would
look up (such as Cancellation or Refunds), ordered in the sequence a reader
naturally encounters them. Open each topic with its overarching rule, then
spell out the details using the [forms](#forms) below: what canceling does to
payment and shipping, what the customer sees, and so on.

### Forms

Visual UI descriptions follow the formats in
[Describing UI elements](references/ui.md#describing-ui-elements). For
everything else (area topics, architectural decisions and so on), pick
whichever of the following structures best fits the material; a single section
can mix several of them.

- **Rules**: a bulleted list where each bullet states one rule, introduced by a
  short bold noun phrase for the topic:

  ```md
  - **Cancellation.** A customer can cancel an order until it ships.
  - **Refunds.** The product refunds a canceled order to the card used to pay
    for it.
  ```

- **Sequences**: numbered steps for the usual path, followed by branches keyed
  to the step where they diverge:

  ```md
  1. The customer pays.
  2. The warehouse packs the order.
  3. The order ships.

  - **1a. The card is declined.** The order stays open for 24 hours awaiting
    payment; if still unpaid, the product cancels it.
  - **2a. An item is out of stock.** The customer chooses whether to wait for
    the item or ship the rest of the order right away.
  ```

- **Parallel items** (roles, labels, settings, outcomes): a table with one row
  per item and columns for their shared attributes:

  ```md
  | Role   | Can see     | Can change          |
  | ------ | ----------- | ------------------- |
  | Viewer | every order | nothing             |
  | Clerk  | every order | orders not yet paid |
  ```

- **Lifecycles**: a transition table with one row per state change, so a
  builder can check every state against every event:

  ```md
  | State  | Event            | Next     | Effect                          |
  | ------ | ---------------- | -------- | ------------------------------- |
  | placed | customer pays    | paid     | the product tells the warehouse |
  | paid   | customer cancels | canceled | the product refunds the payment |
  | paid   | warehouse ships  | shipped  | the product emails the customer |
  ```

### architecture.md

Covers technical choices about how the product is built (languages, frameworks,
storage, service boundaries) that users can't observe directly but that would
be costly to reverse later.

```md
# Architecture

<Overview of the core architectural idea for someone new to the system, e.g.,
"An order is an append-only log of events; each service maintains its own read
view from that log.">

## <Topic, such as State or Deployment>

<The overarching rule for the topic: "A service reads only its own view of an
order, and updates that view from the event log.">

<Supporting decisions, using the structures under Forms.>
```

### More than one UI

Each distinct client surface on a platform (such as a web app or an iOS app)
counts as a UI and gets its own subfolder under `docs/specs/`, named for the
platform (`web/`, `ios/`).

Every spec file except `product.md` can exist both at the top level of
`docs/specs/` (for rules shared across all UIs) and inside a platform subfolder
(for details specific to that platform). Platform files use the same structure
as top-level files, with the platform named in the title (for example,
`# Shell on iOS`).

For an area, the shared `<area>.md` contains user stories, domain topics, and
any screen content that stays identical across platforms (such as shared UI
copy). `<platform>/<area>.md` defines the platform's screen layouts and any
platform-specific variations on those topics.

## The UI

The spec defines the UI's appearance and interaction down to the same level of
detail the UI code will need, modeling every screen and element as a tree of
components. All UI spec rules live in [references/ui.md](references/ui.md).
Read that file in full before writing or editing any of the following:

- a screen, or an area's `Screens` section;
- `shell.md`, `design_system.md` or `components.md`;
- a sketch under `visuals/`;
- any description of how a UI element looks or responds to user input.

Pure behavioral rules (like "a customer can cancel an order until it ships")
only require this `SKILL.md`, even if the user triggers the action from a
screen. Load [references/ui.md](references/ui.md) once you start specifying how
the screen presents that action, such as the cancel button itself.
