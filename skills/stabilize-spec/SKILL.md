---
name: stabilize-spec
description:
  Find why a product spec keeps needing clarification, and propose the rules
  and redesigns that would make it stable.
disable-model-invocation: true
---

# Stabilize spec

A stable spec settles new cases without needing another edit. When the same
areas repeatedly require clarification, the root cause usually lies in how the
spec is structured or how a feature is designed, not in the individual edge
cases. Trace that history to find the underlying causes and propose changes
that eliminate them.

Start by calling the Skill tool with "spec-writing": it defines where the spec
files live, how areas are organized, and the writing and structural rules your
proposals must follow.

## Process

### 1. Gather the evidence

Collect the spec's clarification history from two sources: open and closed
issues or pull requests that asked what the spec meant or reported a gap, and
the git log of the spec files themselves. If the user specifies where
clarifications are tracked or which area to focus on, start there. Otherwise
locate them yourself: look for labels or conventions used to escalate questions
to humans, issues and pull requests that quote or link to the spec, and commits
that edited the spec to answer a question. Read each one alongside the current
spec text in the working tree.

For each clarification, record the area it touches and its outcome: whether it
changed the spec, closed without a spec change, or merely updated stale text.

Done when every clarification is mapped to an area and an outcome.

### 2. Find the causes

Group clarifications by area and by concept, then check each cluster against
these common causes:

- **A list where a rule belongs.** A section enumerates individual cases and
  grows a new branch with every clarification. Propose a general rule that
  covers them (following "State the rule, not its cases" in "spec-writing"),
  and verify that every existing case (plus the next plausible edge case)
  follows from it. A rule can also be a cross-cutting convention, such as "CLI
  flags accept durations in the same format as configuration files".
- **Duplicated rules.** A behavior decided in one area is restated in another,
  and the two copies have drifted apart (or eventually will). Propose keeping
  the rule in one authoritative place and linking to it from elsewhere.
- **A rule with no home.** Imagine the entire spec as a single document and ask
  where this decision naturally belongs. If the answer is a chapter that
  doesn't exist yet, propose a new area and test the fit: list every existing
  rule that would move into it, and surface any overlaps, gaps or conflicting
  uses of the same term that show up when you bring them together.
- **A poorly conceived feature.** Multiple clarifications keep circling the
  same concept, and each fix patches a symptom rather than the design (or bends
  one of the product's core principles). Step back to the real user need: list
  every rule that depends on the concept, isolate which ones actually require
  the troublesome property, and call the Skill tool with "prior-art" to find a
  cleaner design without it.
- **Hidden state.** The product encodes structured state into free-form fields
  never meant to carry it (such as parsing state back out of comments or
  titles). Propose deriving that state from structured fields the platform
  already provides, or changing the workflow so the extra state isn't needed.

Done when every clarification is tied to an underlying cause, or marked as a
genuine one-off product choice that rightly needed a user decision.

### 3. Walk the flows

Trace one or two end-to-end journeys through the product assuming your proposed
changes were adopted: list each step, who performs it, and the resulting state.
Flag any contradiction or unhandled gap that the walkthrough uncovers.

## Output

Report the following **without editing the spec files**:

- **Clarification summary**: clarifications grouped by area and outcome.
- **Causes and proposals**: each diagnosed cause, the clarifications that point
  to it, draft spec text for the proposed rule or redesign, and which cases the
  proposal settles.
- **Flow walkthrough**: the traced end-to-end flows and any gaps or
  contradictions they exposed.
- **Recommended order**: the sequence in which to tackle the decisions.

Once the user chooses a proposal to adopt, finalize and write it with
"spec-writing".
