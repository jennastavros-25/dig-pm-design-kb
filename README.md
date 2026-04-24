# Dig PM + Design Knowledgebase

A shared kit of AI skills, workflows, and reference material for the Dig product and design team.

## What this is

A private library any PM or designer on the team can point their AI agent at to get consistent, Dig-flavored output: PRDs that match our template, competitive analyses that pull from ClickUp, UX copy in the Dig One voice, leadership briefs in our format, journey maps, launch plans, and the monthly Dig Deploy newsletter.

Instead of every PM and designer re-prompting their agent from scratch, we write the skill once, drop it in this repo, and the whole team gets it.

It follows the same structure as the main company knowledgebase the engineering team uses for agent core, so anything we build here can be promoted into the company repo later without rework.

## What's in the box

**28 skills** across PM and design work, including:

- PRD writer, hypothesis pressure-tester, discovery brief
- Competitive intel (deep analysis + battlecard modes), user research synthesis, persona summaries
- Leadership brief (exec one-pager + product canvas), decision doc, meeting prep
- Impact sizing, feature metrics, experiment metrics, North Star definer
- Launch checklist, product launch plan, release notes, post-launch review, status update
- Roadmap narrative, journey map, UX copy writer, backlog/user-story writer
- Dig Deploy (monthly internal newsletter)

**1 workflow:** product-discovery — runs the full discovery pack (User Interviews → Comp Analysis → PRD → Exec Summary) in the right order, drops output into ClickUp.

**Context** the skills draw from: PM background, writing styles, review perspectives, Dig One voice, Dig AI strategy, PRD and presentation templates, ClickUp doc preferences, and the full Dig One / Upsiide design system.

## For designers: prototyping against Dig One

Everything you need to prototype with the real design system is in `context/design-system/`:

- `dig-one-design-system.md` — tokens, typography, colors, components, icons, radii, hover states
- `references/tokens.ts` — code tokens ready to paste into a React prototype
- `references/dig-one-homepage-example.html` — a full working example of the system in use
- `references/homepage-prototype-example.html` — second example

Any skill that touches UI or copy can load this automatically via the `context: [dig-one-design-system]` field.

## How to use it

The repo is a knowledgebase, not a runnable app. Your agent (Claude Code, or anything pointed at agent core) reads the skill and context files when you ask it to do a task.

Example: "Write a PRD for the new claims testing feature" → your agent invokes the `prd-writer` skill, which loads `context/templates/prd-template.md` and `context/pm/writing-styles.md`, and produces output matching our format.

## How to add a skill or workflow

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version:

1. Create `skills/<your-skill-id>/skill.md` (or `workflows/<id>/workflow.md`)
2. Add the required frontmatter (`type`, `id`, `name`, `version`, `description`)
3. Write the instructions
4. Open a PR

Every PM and designer on the team has write access. If you build something useful in your own agent, please ship it here so the rest of us get it too.

## Directory map

```
context/
├── pm/               # PM background, writing styles, review perspectives, Dig AI strategy
├── design-system/    # Dig One / Upsiide design tokens + prototype examples
├── clickup/          # ClickUp space setup and doc creation preferences
└── templates/        # PRD template, presentation template, .potx

skills/
└── <skill-id>/
    ├── skill.md
    └── references/   # optional: examples, lookups

workflows/
└── <workflow-id>/
    ├── workflow.md
    └── skills/       # optional: workflow-local skills
```

## Format reference

Full spec for writing files in this repo:

- [how-to-write-context.md](how-to-write-context.md)
- [how-to-write-skills.md](how-to-write-skills.md)
- [how-to-write-workflows.md](how-to-write-workflows.md)

## Owners

PM + design team. Questions: Jenna.
