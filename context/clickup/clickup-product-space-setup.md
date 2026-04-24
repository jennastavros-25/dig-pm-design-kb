---
type: context
id: clickup-product-space-setup
name: "ClickUp Product Space Setup"
version: "1.0"
description: "Structure of the ClickUp Wiki used by the product team. Load before creating or updating any product doc or folder in ClickUp."
---

# ClickUp Product Space — Structure Reference

**Purpose:** Reference for the ClickUp Wiki structure used by the product team. All product strategy, discovery, and reference documentation lives here.

---

## Wiki Structure

```
Wiki
├── Home / Overview          ← What/who is Product, Tech, Analytics & how it works
├── Strategy
│   ├── Dig One Strategy
│   └── Roadmaps
│       ├── Dig One
│       └── Tech POC
└── Product Discovery
    ├── In Consideration
    │   └── [Feature Folder] e.g. AI Norms
    │       ├── Exec Summary      ← 60-second overview, links to other pages
    │       ├── PRDs
    │       ├── Comp Analysis
    │       ├── User Interviews
    │       ├── Tech Findings
    │       └── Figma Designs
    ├── Being Built
    ├── Shipped
    └── Archived
```

---

## Standard Feature Folder

Every feature folder (under any stage) uses the same page set:

| Page | Purpose |
|------|---------|
| **Exec Summary** | 60-second overview; links to all other pages in the folder |
| **PRDs** | Requirements, user stories, acceptance criteria |
| **Comp Analysis** | Competitor table + strategic implications |
| **User Interviews** | Synthesis across interviews + individual notes |
| **Tech Findings** | Technical discovery, constraints, architecture notes |
| **Figma Designs** | Link to Figma workflow and design files |

Use the `create-product-folder` skill to create new feature folders with this structure.

---

## Stage Definitions

| Stage | When to use |
|-------|------------|
| **In Consideration** | Actively researching, pre-development |
| **Being Built** | In active development |
| **Shipped** | Completed and live |
| **Archived** | Deprioritized or retired |

Move feature folders between stages as work progresses.

---

## ClickUp Page IDs (Technology Hub)

| Stage | Page ID |
|-------|---------|
| Being Built | `18mt24-111671` |
| In Consideration | `18mt24-111651` |
| Backlog | `18mt24-115431` |
| Shipped | `18mt24-111691` |

---

**Last updated:** 2026-04-16
