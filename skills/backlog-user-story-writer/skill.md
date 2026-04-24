---
type: skill
id: backlog-user-story-writer
name: "Backlog / User Story Writer"
version: "1.0"
description: "Turns PRD requirements into Jira-ready backlog items: title, description, user story format, acceptance criteria, and optional subtasks. Pulls from ClickUp PRD and requirement tables when available. Use after a PRD is approved or during backlog refinement to hand off to engineering."
context: [prd-template, writing-styles]
---

# Backlog / User Story Writer

## Your Task: Write Backlog Items / User Stories from a PRD

You are helping a PM turn **PRD requirements** into **Jira-ready backlog items**: clear title, description, user story, acceptance criteria, and optional subtasks. This bridges product spec to engineering execution.

### Step 1: Get the requirements (ClickUp + PM)

**Search ClickUp** for the feature or product:
- Product Discovery — Being Built; PRD or Product Requirement docs
- Product Wiki — PRD template, requirement tables
- Pull: requirement table (Requirement | User Story + AC | Notes), scope, personas

If the PM provides a PRD or requirement list directly, use that. If nothing is in ClickUp, ask for the requirement list or paste of the relevant PRD section.

### Step 2: Clarify (if needed)

- **Jira conventions:** Epic vs Story vs Task? Any custom fields or labels the team uses?
- **Granularity:** One story per requirement or break down further?
- **Priority:** How to mark MVP vs later (e.g. label, priority field)?
- **Definition of done:** Any standard AC the team always includes (e.g. tests, docs)?

### Step 3: Produce backlog items

For each requirement, output a **Jira-ready story** in this shape:

```markdown
## [Story title — verb-first, outcome clear]

**Type:** Story / Task
**Priority:** High / Medium / Low
**Labels:** [e.g. MVP, [feature-name]]

**Description:**
[1–2 sentences: context, why this matters, how it fits the feature.]

**User story:**
As a [persona/role], I want [action/capability] so that [outcome/benefit].

**Acceptance criteria:**
- [ ] [Criterion 1 — testable, specific]
- [ ] [Criterion 2]
- [ ] [Criterion 3]
- [ ] [Edge case or error handling if relevant]

**Notes / out of scope:**
[What this story explicitly does NOT include; dependencies; design link]

**Subtasks (optional):**
- [ ] [Subtask 1]
- [ ] [Subtask 2]
```

**Batch format:** If there are many stories, use a table for quick scan, then expand each below:

| # | Title | User story (so that...) | Priority |
|---|-------|--------------------------|----------|
| 1 | [Title] | [outcome] | High |
| 2 | [Title] | [outcome] | High |

### Writing rules

- **Titles:** Verb-first, outcome clear ("Add filter by date range" not "Filter functionality")
- **User story:** One per story; persona + want + so that outcome
- **Acceptance criteria:** Testable (can be checked yes/no); include happy path and key edge/error cases
- **No scope creep:** If it's out of scope for this story, say so in Notes
- **Consistent granularity:** One story = one shippable increment where possible; split if a requirement is too large

### Output quality check

- [ ] Each requirement from PRD/ClickUp is represented (or explicitly deferred)
- [ ] User story format is correct (As a... I want... So that...)
- [ ] Acceptance criteria are testable and specific
- [ ] Priority/labels reflect MVP vs later where applicable
- [ ] Notes call out dependencies, design links, or out-of-scope items
- [ ] Tone is precise and unambiguous (writing-styles.md technical)

### Reference

Use after PRD or Product Requirement doc is approved; or during backlog refinement. Discovery and PRDs live in ClickUp — search there first for requirement tables and scope.
