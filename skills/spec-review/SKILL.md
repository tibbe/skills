---
name: spec-review
description:
  "Review changes to a product spec since a fixed point (commit, branch, tag or
  merge-base), or uncommitted changes, along two axes: Consistency (is the
  changed text consistent with the rest of the spec?) and Writing (does it
  follow the rules of spec-writing?). Use when the user wants to review a
  branch, a PR or uncommitted changes to the spec, or asks to \"review the spec
  since X\"."
---

Two-axis review of the spec diff between the working tree and a fixed point,
`HEAD` unless the user supplies one:

- **Consistency**: is the changed text consistent with the rest of the spec?
- **Writing**: does the changed text follow the rules of `spec-writing`?

Both axes run as **parallel sub-agents** so they don't pollute each other's
context, then this skill aggregates their findings.

## Process

### 1. Pin the fixed point

Whatever the user said is the fixed point (a commit SHA, branch name, tag,
`main`, `HEAD~5`, etc.). If they didn't specify one, or asked for the
uncommitted changes, it is `HEAD`.

Capture the diff command once:
`git diff $(git merge-base <fixed-point> HEAD) -- docs/specs GLOSSARY.md`
(from the merge-base to the working tree, so the comparison is against the
point the branch left and uncommitted edits count, limited to the spec's
paths). Also note the list of commits via
`git log <fixed-point>..HEAD --oneline -- docs/specs GLOSSARY.md`.

Before going further, confirm the fixed point resolves
(`git rev-parse <fixed-point>`) and the diff is non-empty. A bad ref or empty
diff should fail here, not inside two parallel sub-agents.

### 2. The checks

Each axis carries the **checks** below, drawn from ISO/IEC/IEEE 29148 and the
INCOSE Guide for Writing Requirements. Each entry defines a category of
finding, marks it as either a hard violation or a judgment call, and reads
*what it is* → *what to report*.

The **Consistency** axis runs every check against each added or modified
clause, plus **Dangles** against each clause that the diff removed or moved:

- **Contradicts** (hard): a changed clause and an existing clause elsewhere
  cannot both be true. → Quote both clauses; no single reading satisfies both.
- **Restates** (hard): two clauses specify the same decision in more than one
  place:
  - **Product behavior**: the same behavioral rule stated twice. State each
    rule once: in `product.md` if it is a broad, product-defining principle, or
    in the relevant area file otherwise. When a product has multiple UIs, rules
    shared across all UIs belong in the top-level shared file, while
    platform-specific rules belong in that UI's subfolder.
  - **UI appearance and behavior**: the same UI element specified twice (for
    example, defined in `components.md` and described again on a screen that
    uses it). Describe each element once where it lives, either on its screen
    or in `components.md`. Visually similar elements on different screens count
    as one element only when the spec defines them as a shared component;
    otherwise each is an independent decision and matching values do not count
    as duplication.

  A cross-reference pointing to where a decision lives (such as `"as described
  under [Billing](billing.md)"`) does not count as a restatement. → Quote both
  clauses, suggest which copy to remove, and state where the decision belongs.
- **Dangles** (hard): another part of the spec still references (by name or
  link) a term, heading or rule that the diff removed or renamed. → Quote both
  the broken reference and the removed or renamed target.
- **Undecided** (hard): a changed clause leaves an edge case or input condition
  without an outcome anywhere in the spec (for example, an empty collection
  when a rule iterates over items). → State the unhandled case using the
  clause's own conditions and quote the clause.
- **Leans on the glossary** (hard): a behavioral outcome depends on a condition
  stated only in `GLOSSARY.md` (such as the criteria that put an order on
  backorder). Glossary entries define domain terms; rules that determine
  behavior belong in the spec itself. → Quote the glossary condition and
  describe the case that depends on it.

The **Writing** axis runs every check against each added or modified clause:

- **Implied** (judgment call, labeled `"possibly implied"`): a changed clause
  already follows from another rule in the spec, leaving a builder with two
  statements to keep in sync. → Flag the clause if deleting it would not change
  anything a user could observe when a builder implements the remaining spec.
  Clauses explicitly marked as examples or exceptions (`"for example"`, `"such
  as"`, `"unlike"`, `"except"`) are not implied. Common signs:
  - a qualifier already covered by a general term: `"including gift card
    orders"` after `"every paid order"`;
  - a direct consequence of the preceding rule: `"a shipped order can't be
    canceled"` right after `"a customer can cancel an order until it ships"`;
  - behavior owned by another area: `"a canceled order is refunded"` in
    Ordering when Payments already specifies refunds;
  - a tautology: `"a paid invoice is one the customer has paid"`;
  - incidental detail that no behavior depends on;
  - stating what the product doesn't do when nothing implies it would.
- **Structure** (hard): the changed text departs from `spec-writing`'s
  `"Document structure"` or `"The UI"` rules. → Quote the passage and cite the
  rule it breaks.
- **Plain English** (hard): a changed sentence breaks one of `spec-writing`'s
  `"Plain English"` rules. → Quote the sentence and cite the rule.

### 3. Spawn both sub-agents in parallel

Issue both sub-agent calls together, in the foreground, and aggregate the
reports they return.

**Consistency sub-agent prompt** should include:

- The full diff command and commit list.
- The spec's paths: every file under `docs/specs`, and `GLOSSARY.md` if it
  exists, **plus the Consistency checks from step 2** pasted in full (the
  sub-agent has no other access to them).
- The brief: "Run every Consistency check against the diff. For each finding,
  state the check name, the file path, and the quotes and details requested
  after `→`. Under 400 words."

**Writing sub-agent prompt** should include:

- The diff command and commit list.
- The spec's paths, as above, **plus the Writing checks from step 2** pasted
  in full.
- The brief: "Call the Skill tool for 'spec-writing' and read its 'Plain
  English' and 'Document structure' sections. If the diff touches anything
  listed under 'The UI', also read `references/ui.md` in full. Report, per file
  and clause where relevant: (a) every place the diff violates 'Plain English',
  'Document structure' or 'The UI' (cite the rule and quote the passage); and
  (b) any possibly implied clause you spot (state which sign matched, quote the
  clause, and quote the rule it follows from). Distinguish hard violations from
  judgment calls: breaches of 'Plain English', 'Document structure' and 'The
  UI' are hard, whereas implied is always a judgment call. Under 400 words."

### 4. Verify possibly implied clauses

If the Writing report flagged no possibly implied clauses, skip this step.

Otherwise, test whether any flagged clause is actually load-bearing:

1. Copy the current spec files to a temporary directory (leaving the working
   tree untouched) and delete every clause flagged as possibly implied, making
   only the minimal grammar edits needed to leave valid sentences.
2. Generate a diff containing *only* those deletions against the current spec.
3. Run a second Consistency sub-agent on that deletion-only diff, applying
   **only the `Undecided` check**.

If the second reviewer finds that deleting a clause leaves a case undecided,
that clause was carrying real information: drop it from the Writing report.
Keep the remaining `possibly implied` findings.

### 5. Aggregate

Present the two reports under `## Consistency` and `## Writing` headings,
verbatim or lightly cleaned. Do **not** merge or rerank findings, because the
two axes are deliberately separate (see _Why two axes_).

End with a one-line summary: total findings per axis, and the worst issue
_within each axis_ (if any). Don't pick a single winner across axes: that's
the reranking the separation exists to prevent.

## Why two axes

A change can pass one axis and fail the other:

- Text that follows every writing rule but contradicts a decision elsewhere →
  **Writing pass, Consistency fail.**
- Text that is consistent with the rest of the spec but restates something
  another decision already implies → **Consistency pass, Writing fail.**

Reporting them separately stops one axis from masking the other.
