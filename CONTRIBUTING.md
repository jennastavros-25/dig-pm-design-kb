# Contributing

Any PM or designer on the team can add a skill, workflow, or context doc.

## Quick start

1. Clone the repo
2. Create a branch
3. Add your content in the right directory (see below)
4. Open a PR; once merged, the skill is live for the whole team

## Where to put things

### A new skill (one-off capability an agent can use)

```
skills/<kebab-case-id>/
├── skill.md
└── references/         # optional: example outputs, templates, lookup tables
```

Minimum `skill.md`:

```yaml
---
type: skill
id: <kebab-case-id>        # must match the directory name
name: "<Human Readable Name>"
version: "1.0"
description: "What it does and when to use it. 1 to 3 sentences."
model: claude-sonnet-4-6   # optional; omit to use the default
context: [dig-one-voice, writing-styles]   # optional; hints which context to prioritize
---

# <Human Readable Name>

## Context
[what the skill needs to know]

## Instructions
[step by step; be specific]

## Output
[exactly what the skill should produce]

## Stopping criteria
[when to stop or hand back]
```

Full spec: [how-to-write-skills.md](how-to-write-skills.md).

### A new workflow (orchestrates multiple skills)

```
workflows/<kebab-case-id>/
├── workflow.md
└── skills/              # optional: workflow-local skills that override globals
```

Full spec: [how-to-write-workflows.md](how-to-write-workflows.md).

### A new context document (shared knowledge)

```
context/<topic>/<your-doc>.md
```

Minimum frontmatter:

```yaml
---
type: context
id: <kebab-case-id>
name: "<Human Readable Name>"
version: "1.0"
description: "What this document covers."
---
```

Full spec: [how-to-write-context.md](how-to-write-context.md).

## Naming

- All ids are kebab-case
- Skill names read as verbs or noun phrases describing the output ("PRD Writer", "Journey Map")
- Context doc names read as topics ("Dig One Voice", "ClickUp Product Space Setup")

## Versioning

Bump `version` when you materially change a skill's behavior or output shape. Keep the id stable.

## Review

Before merging, have one other teammate read the skill and try invoking it once. Spot-check that:

- The description matches what the skill actually does
- It loads the right context
- The output is what a consumer of the skill would expect
