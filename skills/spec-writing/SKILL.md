---
name: spec-writing
description:
  Write or edit a product spec. Use when deciding or changing what the product
  does or how it looks, or an architecturally significant decision, even if
  the user only asks to build or change a feature and doesn't mention the spec.
---

# Spec Writing

The spec is the source of the product. People decide what the product does
when they write the spec. Builders build the software from the spec, and change
the software to match the spec.

## File structure

```
/
├── GLOSSARY.md               ← the product's terms, if the product keeps a glossary
├── docs/
│   └── specs/
│       ├── product.md        ← the product on one page, and the list of areas
│       ├── ordering.md       ← one file per area, with the area's screens
│       ├── billing.md
│       ├── payments.md
│       ├── shell.md          ← the regions that every screen shares
│       ├── design_system.md  ← the design system that the UI follows
│       ├── components.md     ← the product's components that screens share
│       ├── architecture.md   ← architecturally significant decisions
│       └── visuals/          ← sketches of screens, as images or HTML
└── src/
```

That tree is for a product with one UI. A product with more than one UI, such
as a web app and an iOS app, gives each UI a folder of its own
([More than one UI](#more-than-one-ui)):

```
docs/specs/
├── product.md
├── ordering.md               ← the area on every UI: the area's stories and rules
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

Create a file only when you have something to write in the file.

A product may keep a glossary, `GLOSSARY.md` at the repository root. The
glossary holds the product's ubiquitous language, in the sense of domain-driven
design. The glossary defines once each term that the product gives a meaning of
its own, such as "backorder". The spec uses those terms unchanged, and a term
that the spec coins goes in the glossary.

## While deciding

### Write only what was decided

Change the spec when the user settles a behavior, and only then. The builder
builds everything in the spec and can't ask. Put an open question to the user.
If the question stays open, leave the behavior out, or list the behavior under
Out of scope.

### Start from prior art

Before you recommend how the product behaves or how to build the product, call
the Skill tool with "product-prior-art".

### Ask for the edge cases

A decision is ready when you have decided its edge cases. Ask what happens when
something is missing, repeated, late, concurrent, refused or fails halfway.
Write the answers into the decision. Propose a concrete case when the user's
statement is abstract, and ask whether the case is right.

### State the rule, not its cases

When a decision about what the product does lists cases, propose the rule that
the cases follow. Do the same when you are about to add a case to a decision.
Ask the user whether the rule is right. The rule for "a customer can cancel an
order that is placed, paid or packed" is "a customer can cancel an order until
it ships". The rule can be a convention that the product follows: "the product
writes amounts the way the customer's locale writes them".

Make the rule the most general rule from which a builder can still derive every
case. A rule is open–closed: the rule settles the next case without an edit,
where a list grows with every case. Write cases only as exceptions to the rule
or as examples of the rule.

### Challenge against existing decisions

When a new decision conflicts with a decision already in the spec, quote the
old decision and its area. For example: "billing.md says that nobody can change
a sent invoice, but the new decision lets customers correct the address on a
sent invoice. Which decision is right?" Don't let both decisions stand.

### Put each decision where it belongs

Where a decision goes depends on what the decision decides:

- **What the product does** goes in only one file, and no other file repeats
  the decision. A choice that defines the product in broad strokes is a
  principle in `product.md` ([product.md](#productmd)). Every other decision
  goes in the area that the decision concerns. A concern that several areas
  share is an area of its own, such as Currency, for how the product shows
  amounts.
- **How one part of the UI looks and works** goes where the part is: on the
  part's screen, or in the part's component
  ([components.md](references/ui.md#componentsmd)).
- **A rule over many parts of the UI**, such as "each text is in the active
  voice", goes in `design_system.md`. Write the rule only when the user asks
  for it ([design_system.md](references/ui.md#design_systemmd)).

With more than one UI, a decision that holds on every UI goes in the shared
files. A UI's folder holds only what is specific to that UI. When a UI has to
differ, keep in the shared file only the part that holds on every UI. Write the
version for each UI in the folder of that UI. A shared file decides nothing for
one UI alone. But a shared file can link to the files of each UI that add to
the shared file.

### The spec leads

The spec says what the product should do, whether or not the product already
does so. Don't copy the behavior of the existing software into the spec as if
someone had decided the behavior. Don't weaken a decision because the software
doesn't do what the decision says yet.

Once you are done, call the Skill tool with "spec-review" to review the
text.

## Plain English

Write by the writing rules of ASD-STE100 Simplified Technical English. In
particular:

- **Pronouns.** Ensure that a pronoun clearly refers to its antecedent (the
  noun that it's replacing). Only use a pronoun after you've introduced the
  noun in the same sentence, list item or table cell. A heading, a table
  header or a label doesn't introduce the noun. Place the pronoun as close as possible to the referring noun. In
  general, if more than five words separate your noun from your pronoun,
  consider repeating the noun instead of using the pronoun. If you introduce a
  second noun between your noun and your pronoun, reuse your noun instead of
  using a pronoun. In many cases, it's best to follow a demonstrative pronoun
  (like "this" and "these") with a noun: "Set this value to true", not "Set
  this to true".
- **Articles.** When applicable, use an article or a demonstrative adjective
  before a noun.
- **Helper words.** Use helper words, such as "then", "that" and "of", to
  avoid ambiguity.
- **Terms.** Do not use different technical names for the same thing. If you
  use a particular term for a concept in one place, then use that exact same
  term elsewhere, including the same capitalization. Don't use the same word
  to mean different things.
- **Active voice.** Use the active voice as much as possible in descriptive
  writing. Make clear who's performing the action.
- **"-ing" forms.** Avoid participles and gerunds (that is, verbing) when
  possible. Verbing can be less direct and ambiguous. Consider replacing
  "using" with "by using", "that use" (or "that uses"), or "you use" as
  appropriate.
- **"Only".** Place a word like "only" immediately before the word or phrase
  that it relates to: "Request only one token", not "Only request one token".
- **Sentence length.** Write short sentences: no more than 20 words in
  instructions (procedures) and 25 words in descriptive texts.

## Document structure

### Overview, then details

`product.md`, each area and `architecture.md` open with an overview, then the
details. The overview is for someone who wants to understand what the file is
about. The details are for someone who builds from the file. The overview
explains and doesn't list. The overview decides nothing that the details don't
decide. The overview may hold a diagram of the main path, such as the pipeline
end to end. In `product.md`, the details start with the principles under
Solution ([product.md](#productmd)).

### What goes in the spec

The spec decides everything that a user can observe. Given the spec alone, a
builder could write all of the product's code again, with no change that a user
would notice. The builder derives each case from the decisions in the spec.
Beyond what a user can observe, the spec holds only the architecturally
significant decisions.

What a user can observe includes each text that the product shows, such as a
label, a message or an error, and each icon. Write the text exactly, in quotes:
"No orders", not "a message that says that the list is empty". Name the icon by
its name in the icon set. The builder then chooses neither the text nor the
icon.

These things never go in the spec:

- How the code does what the spec says: modules, functions, source file paths,
  data structures.
- What other systems do on their own, except what the product relies on from
  those systems.
- The state of the work: what the builders have built and what they haven't,
  plans, priorities, task lists.
- History: what changed, when, who asked or what the change replaced. Words
  like "now", "new", "no longer", "previously" and "will" are signs of history.
- Open questions, TODOs and placeholders.

### product.md

```md
# <Product> product spec

<One sentence: what the product is and what the product does.>

## Vision

<One paragraph: the direction of the product, beyond what this spec covers.>

## Problem Statement

<The problem, from the user's point of view.>

## Solution

<One sentence: the shape of the solution.>

- **<A principle: a choice that defines the product in broad strokes>.** <One
  or two sentences.>

## <Area>

<The area, as in the area template below, with every heading one level lower.
Order areas the way a reader meets them.>

## Out of scope

- <Something that a reader would expect the product to do, but that the
  product deliberately doesn't do.>
```

A principle is a choice that defines the product in broad strokes. Without the
principle, the product would be a different product. Every area holds to each
principle, so no area repeats a principle.

Some rules hold in many areas but don't define the product, such as how the
product shows amounts or the color of a button. Such a rule goes where its
concern is
([Put each decision where it belongs](#put-each-decision-where-it-belongs)).

`product.md` holds the areas as sections until the file grows past about two
pages. Then move every area into its own file in one edit. Raise the headings
of each area one level, and replace the area sections with:

```md
## Areas

| Area                | What it covers  |
| ------------------- | --------------- |
| [<Area>](<area>.md) | <One sentence.> |
```

### Areas

An area is one part of the product's behavior. Name an area the way that users
of the product would, such as Ordering or Billing. An area holds what the
product does in that part, and the screens on which the user does those
things. When the areas have files of their own, add a new area in one edit. The
edit adds the area's file and the area's row in the Areas table.

```md
# <Area>

<Overview: why the area exists, for someone new to the area. Open with the
problem that the area solves for its users. Then say what the area lets those
users do about the problem. Then give an example: a user with that problem, the
question that the user brings, and the answer that the area gives. Leave each
term that the area gives a meaning of its own, such as "backorder", to the
topics of the area.>

## User Stories

1. As an <actor>, I want a <feature>, so that <benefit>

<user-story-example>
1. As a customer, I want to cancel an order until it ships, so that I don't pay for things I no longer need
</user-story-example>

## <Topic>

<The rule for the whole topic: "A customer can cancel an order until it
ships.">

<The rest of the topic, in the forms under Forms.>

## Screens

<The area's screens, as under Screens in references/ui.md.>

## Out of scope

- <Something that a reader would expect this area to do, but that the area
  deliberately doesn't do.>
```

Split what the product does in the area into topics. Each topic is a section,
with the name that a reader would look for, such as Cancellation or Refunds.
Order topics the way a reader meets them. Most of a topic is the detail under
the topic's rule, in the [forms](#forms): what a cancellation does to the
payment and the shipment, what the customer sees, and so on.

### Forms

How a part of the UI looks takes the forms under
[How a part looks](references/ui.md#how-a-part-looks). The other details of
the spec, such as a topic of an area or an architectural decision, take
whichever of these forms fits. A section can use more than one form.

- Write rules as bullets. Each bullet holds one rule and opens with a bold
  label that names what the rule settles:

  ```md
  - **Cancellation.** A customer can cancel an order until it ships.
  - **Refunds.** The product refunds a canceled order to the card that paid for
    the order.
  ```

- Write a sequence as numbered steps along the usual path. Then write what
  happens when a step goes another way, keyed to that step:

  ```md
  1. The customer pays.
  2. The warehouse packs the order.
  3. The order ships.

  - **1a. The card is declined.** The order waits a day for payment.
    Then the product cancels the order.
  - **2a. An item is out of stock.** The customer chooses to wait for the item
    or to get the rest of the order now.
  ```

- Write a set of things that share attributes, such as roles, labels,
  settings or outcomes, as a table with a row for each thing:

  ```md
  | Role   | Can see       | Can change          |
  | ------ | ------------- | ------------------- |
  | Viewer | every order   | nothing             |
  | Clerk  | every order   | orders not yet paid |
  ```

- Write a lifecycle as a table with a row for each transition. The builder can
  then check every state against every event:

  ```md
  | State  | Event            | Next     | Effect                          |
  | ------ | ---------------- | -------- | ------------------------------- |
  | placed | customer pays    | paid     | the product tells the warehouse |
  | paid   | customer cancels | canceled | the product refunds the payment |
  | paid   | warehouse ships  | shipped  | the product emails the customer |
  ```

### architecture.md

The decisions about how to build the product, such as the languages and
frameworks. No user can observe these decisions, and the decisions are costly
to change later.

```md
# Architecture

<Overview: the core of the architecture, for someone new to the architecture:
"an order is a log of events; each service keeps its own view of the order".>

## <Topic, such as State or Deployment>

<The rule for the whole topic: "A service reads only its own view of an
order, and updates that view from the log.">

<The decisions under the rule, in the forms under Forms.>
```

### More than one UI

A UI is one way that users reach the product, on one platform, such as the
product's web app or iOS app. A product with more than one UI gives each UI a
folder named for the platform of the UI, such as `web/` or `ios/`.

Each file but `product.md` can be in `docs/specs/`, as a shared file, and in a
UI's folder. The shared file holds what holds on every UI. The UI's file holds
only what is specific to that UI. Each file takes the format above. The title
of a UI's file names the UI, such as `# Shell on iOS`.

The shared file of an area holds the area's user stories and topics. The shared
file also holds what the area's screens show on every UI, such as the texts of
the screens. `<platform>/<area>.md` holds the area's screens on that UI, and
what the UI does differently in the area's topics.

## The UI

The spec decides how each part of the UI looks as fully as the UI's code
would, and writes each part as a tree of components. The rules for the UI are
in [references/ui.md](references/ui.md). Read all of references/ui.md before
you write or change any of these parts of the spec:

- a screen, or the Screens section of an area;
- `shell.md`, `design_system.md` or `components.md`;
- a sketch in `visuals/`;
- how a part of the UI looks, or what the part does when the user uses it, in
  any file.

A decision about what the product does, such as "a customer can cancel an
order until it ships", needs only SKILL.md, even when the user acts on a
screen. Read references/ui.md when you write how the screen shows the action,
such as the cancel button.
