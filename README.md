# Dig PM + Design Knowledgebase

The shared agent kit for the Dig product and design team. Skills, workflows, and context that any PM or designer on the team can invoke from their agent.

This repo mirrors the company knowledgebase format (`context/`, `skills/`, `workflows/`) so anything built here can drop into the broader Dig agent core.

## What lives here

| Directory | What it contains |
|---|---|
| `context/` | Shared knowledge: Dig One voice, design system, PRD template, ClickUp preferences, writing styles |
| `skills/` | Single-purpose agents for PM and design work (PRD writer, leadership brief, journey map, UX copy, etc.) |
| `workflows/` | Multi-step processes that orchestrate skills (product discovery, etc.) |

## How to use a skill

Invoke by id. Each skill is self-contained, loads the context it needs, and writes output to the destination noted in its description (often ClickUp, sometimes a local file).

## How to add a skill

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version:

1. Create `skills/<your-skill-id>/skill.md`
2. Add the required frontmatter (`type: skill`, `id`, `name`, `version`, `description`)
3. Write the instructions below the frontmatter
4. Open a PR

The `how-to-write-skills.md` guide at the repo root has the full format spec from the company knowledgebase.

## Design system access

Designers prototyping against Dig One / Upsiide should load:

- `context/design-system/dig-one-design-system.md` — full token, component, and icon reference
- `context/design-system/references/tokens.ts` — code tokens ready to paste into a prototype
- `context/design-system/references/` — example prototypes (Dig One homepage, board deck) showing the system in use

## Format reference

- [how-to-write-context.md](how-to-write-context.md)
- [how-to-write-skills.md](how-to-write-skills.md)
- [how-to-write-workflows.md](how-to-write-workflows.md)
