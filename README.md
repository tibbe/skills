# Skills

## Install

```sh
npx skills add tibbe/skills
```

In Claude Code:

```text
/plugin marketplace add tibbe/skills
/plugin install tibbe-skills@tibbe
```

In claude.ai, add `tibbe/skills` under Customize > Plugins > Add > Add
marketplace.

## Skills

- [**prior-art**](skills/prior-art/SKILL.md): Find how the problem has been
  solved before, and choose an option from it. Use before implementing a feature
  or fixing a bug, and before deciding what a product does.
- [**product-prior-art**](skills/product-prior-art/SKILL.md): Find how others
  have answered how a product behaves or how it is built, and recommend an
  answer. Use while writing a spec.
- [**spec-review**](skills/spec-review/SKILL.md): Review the changes to a
  product spec since a fixed point, or the uncommitted ones: does the changed
  text hold with the rest of the spec and follow the rules of spec-writing?
  Runs the review in a sub-agent and reports findings for a person to judge.
- [**spec-visuals**](skills/spec-visuals/SKILL.md): Generate illustrative PNG
  spec sheets for UI components (and screens) defined in a product spec so a
  reader can see how the UI looks without picturing it from prose alone.
- [**stabilize-spec**](skills/stabilize-spec/SKILL.md): Find why a product spec
  keeps needing clarification, and propose the rules and redesigns that would
  make it stable.
