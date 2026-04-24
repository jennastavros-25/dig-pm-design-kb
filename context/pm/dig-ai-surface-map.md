---
type: context
id: dig-ai-surface-map
name: "Dig AI Surface Map"
version: "1.0"
description: "How every Dig AI capability maps to product surfaces (DARP, Dig AI in-product, external), who gets access, and how they connect."
---

# Dig AI: Skills & Workflow Surface Map

How every AI capability maps to the three surfaces, who gets access, and how they connect.

---

## The Three Surfaces

```
┌─────────────────────────────────────────────────────────────────┐
│                         DIG ONE                                 │
│                                                                 │
│  ┌──────────────┐  ┌────────────────────────┐  ┌────────────┐  │
│  │              │  │                        │  │            │  │
│  │  AI HOMEPAGE │  │   PRODUCT WORKSPACE    │  │ AI SIDEBAR │  │
│  │              │  │                        │  │            │  │
│  │  Discover &  │  │  Studies, Reports,     │  │ Persistent │  │
│  │  Launch      │  │  Folders, Storyteller  │  │ Context-   │  │
│  │              │  │                        │  │ Aware      │  │
│  │  Standalone  │  │  In-Context AI         │  │ Assistant  │  │
│  │  workflows   │  │  (buttons, auto-       │  │            │  │
│  │              │  │   suggestions, flags)  │  │ Supports   │  │
│  │              │  │                        │  │ all work   │  │
│  └──────┬───────┘  └───────────┬────────────┘  └─────┬──────┘  │
│         │                      │                     │          │
│         └──────────────────────┼─────────────────────┘          │
│                                │                                │
│                    ┌───────────▼───────────┐                    │
│                    │     SHARED STATE      │                    │
│                    │  • Chat history       │                    │
│                    │  • Project context    │                    │
│                    │  • User identity      │                    │
│                    │  • Workspace files    │                    │
│                    └───────────┬───────────┘                    │
│                                │                                │
│                    ┌───────────▼───────────┐                    │
│                    │   DARP ENGINE         │                    │
│                    │  Skills, Workflows,   │                    │
│                    │  Context, Tools       │                    │
│                    └──────────────────────-┘                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Surface 1: AI Homepage

**URL:** `/home` (the default landing page)
**Trigger:** User navigates here or opens Dig One
**Design:** "What do you want to dig into?" prompt + Quick Start cards + Recents

### What lives here

These are **standalone workflows** — they start from a prompt or card, and the AI guides the user through a multi-step process.

| Capability | Workflow/Skill | Internal | External | Status |
|---|---|---|---|---|
| **Create a proposal** | `proposal-generator` (7-step workflow: onboarding → web research → scope → pricing → narrative → PPTX) | Yes | No | Live |
| **Design a survey** | `survey-writer` (creates survey, either builds in Dig One or exports for external fielding) | Yes | Yes* | In progress |
| **Run social report** | `social-report-creator` (sets up OneCliq social listening report) | Yes | Yes | In progress |
| **Multi-method project** | `multi-method-setup` (orchestrates combined survey + social into a project folder) | Yes | Yes | Planned |
| **Synthesize findings** | `findings-synthesizer` (reads study data, produces insight narrative) | Yes | Yes | Planned |
| **Visualize your data** | `data-visualizer` (generates charts from study data) | Yes | Yes | Planned |
| **Extract file insights** | `file-extractor` (reads uploaded DOC/PDF/XLS, summarizes and queries) | Yes | Yes | Planned |
| **Chat with your data** | `chat-with-data` (conversational analysis of study results) | Yes | Yes | In progress |
| **Web research** | `web-research-agent` (background research on industry, category, competitive landscape) | Yes | No | Live (within proposal workflow) |

*External clients can only build surveys inside Dig One. Internal researchers can also export surveys for external fielding partners.

### Homepage-specific UX elements

- **Prompt bar** with mic input and file attachment (DOC, PDF, XLS, CSV)
- **AI suggestion chips** that appear after typing (generated from the prompt)
- **Quick Start cards** — the 3 most common workflows (Social report, Survey study, Multi-method project)
- **Recents table** — All / Reports / Folders tabs with status, type, location
- **+ Create dropdown** — manual creation paths (Social report, Survey study, Multi-method project) with "Build with AI" option

### How it connects to other surfaces

- Starting a workflow on the homepage **creates a chat session** that persists
- If the workflow generates a study/report/folder, it appears in Projects
- The user can open the **sidebar** at any point during a homepage workflow (the sidebar picks up the same chat context)
- Homepage workflows that produce artifacts save them to the **workspace** (files visible in Assets panel)

---

## Surface 2: AI Sidebar (Persistent Assistant)

**Trigger:** Click the "Research Assistant" button (top-right nav) or the sidebar icon from anywhere in the product
**Design:** Right-side panel, chat interface, context-aware

### What the sidebar does

The sidebar is **not a separate set of skills**. It's a **window into the same Dig AI system** that adapts based on where the user is.

| User location | Sidebar behavior | Example skills/actions available |
|---|---|---|
| **Homepage** | General chat — same as the prompt bar but in panel form | All homepage workflows, general Q&A |
| **Study Setup (Context step)** | Knows the study objective, industry, methodology | Recommend business questions, suggest methodology adjustments, review audience definition |
| **Study Setup (Survey step)** | Knows the survey structure being built | `survey-writer` (suggest questions, rewrite for clarity, add logic), review survey flow |
| **Live Study (Field)** | Knows field status, completion rates, quality flags | Check field status, flag quality issues, recommend sample adjustments |
| **Storyteller (Report)** | Knows the data, charts, and narrative in the report | `findings-synthesizer`, suggest chart types, rewrite sections, add statistical context |
| **OneCliq (Social Report)** | Knows the social query and data | Extract themes, compare sentiment, suggest additional queries |
| **Folder/Project view** | Knows all reports in the folder | Summarize folder status, compare reports, identify gaps |

### Sidebar-specific UX elements

- **Chat input** at the bottom (same as homepage prompt, but smaller)
- **Quick actions** that change based on context (chips or buttons above the input)
- **Conversation history** — shared with homepage chats
- **Artifact references** — can show workspace files, link to generated outputs
- **"AI can make mistakes, double check all responses"** disclaimer

### How it connects to other surfaces

- **Shares chat history** with the AI Homepage — same conversations, continued
- **Reads product context** — when opened inside a study, it knows the study's objective, methodology, data
- **Can trigger in-context actions** — e.g., "Add these questions to the survey" writes directly into the study editor
- **Can hand off to homepage** — "Go to the AI page to start a full proposal workflow"

---

## Surface 3: In-Context AI

**Trigger:** Embedded in the product UI — no user action required to "find" it
**Design:** Buttons, dropdowns, auto-suggestions, inline generation — varies by location

### What lives here

These are **not standalone workflows**. They are AI-powered enhancements to existing product features.

| Location | In-Context AI Feature | What it does | Internal | External | Status |
|---|---|---|---|---|---|
| **New Study dropdown** | "Build with AI" | Takes a prompt, generates a complete study setup (methodology, audience, survey) | Yes | Yes | In progress |
| **Study Setup** | Auto-suggest business questions | Based on objective + industry, AI recommends questions | Yes | Yes | In Figma |
| **Survey Editor** | AI question suggestions | Suggest next questions, rewrite for clarity, add response options | Yes | Yes | Planned |
| **Survey Editor** | AI logic builder | Auto-generate skip logic and branching based on question structure | Yes | Yes | Planned |
| **Storyteller** | AI insight generation | Auto-generate narrative insights from data tables/charts | Yes | Yes | Existing (improving) |
| **Storyteller** | AI section rewriter | Rewrite a section of the report in different tone/depth | Yes | Yes | Planned |
| **Storyteller** | Auto-chart recommendations | Suggest best chart type for a given data set | Yes | Yes | Planned |
| **OneCliq** | Theme extraction | Auto-tag and cluster themes from social data | Yes | Yes | Existing |
| **OneCliq** | Sentiment summary | Auto-generated sentiment breakdown with key quotes | Yes | Yes | Existing |
| **Field Management** | Quality flags | Auto-detect low-quality responses, speeders, straight-liners | Yes | Yes | Planned |
| **Field Management** | Auto-status summary | Daily field summary (completes, incidence, quality) | Yes | No | Planned |
| **Folders** | AI report creation (Survey) | Auto-generate a report from completed survey data | Yes | Yes | In Figma |
| **Folders** | AI report creation (OneCliq) | Auto-generate a report from social listening data | Yes | Yes | In Figma |
| **Projects list** | Smart search | Natural language search across all projects | Yes | Yes | Planned |

### How it connects to other surfaces

- In-context AI actions **can open the sidebar** for deeper conversation (e.g., "Build with AI" → sidebar opens to guide setup)
- In-context AI uses the **same DARP skills** as the homepage and sidebar — just invoked automatically instead of via chat
- Results from in-context AI are **visible in the sidebar** history (e.g., "I auto-generated 3 business questions for this study")

---

## Connection Model: How the Surfaces Share State

### Shared Chat History

```
User starts on Homepage:
  "Help me design an energy drink concept test"
  → AI responds, asks questions, user provides context
  → Chat session #42 created

User clicks "Create" → Study appears in Dig One
User navigates to Study Setup page
User opens Sidebar:
  → Sidebar loads Chat session #42
  → Sidebar knows: this is a concept test, energy drinks, students & young professionals
  → Sidebar suggests: "Based on our earlier conversation, here are the business questions I'd recommend"

User is in Survey Editor:
  → In-context AI suggests questions
  → Those suggestions are informed by the same session context
  → If user opens sidebar: "I added 3 suggested questions based on your objective"
```

### Shared Workspace

Every AI interaction can read from and write to the project workspace:
- **Homepage** workflows save files (proposals, research plans, pricing) to workspace
- **Sidebar** can reference those files ("Here's the proposal we drafted earlier")
- **In-context AI** uses workspace files as input (e.g., auto-populate study setup from the research plan)

### Shared User Identity

- AI knows if the user is internal researcher or external client
- Surfaces adapt permissions accordingly (more workflows for internal, focused set for external)
- AI knows the user's role, client context, and project history

---

## Internal-Only Workflows (Not Visible to External Clients)

These capabilities are only available to Dig researchers:

| Capability | Surface | Why internal-only |
|---|---|---|
| Create a proposal | Homepage | Client-facing proposals are written by Dig, not by clients |
| Web research agent | Homepage (within proposal) | Background research for proposal context |
| Export survey for external fielding | Homepage / Sidebar | External clients only build in Dig One |
| Field management automation | Sidebar / In-context | Operational — researchers manage fielding, not clients |
| Auto-field status summaries | Sidebar | Internal operational reporting |
| Pricing estimation | Homepage (within proposal) | Pricing is internal; clients see the finished proposal |

---

## Skills Inventory: Current + Planned

### Research Skills (user-facing via Dig AI)

| Skill ID | Name | Primary Surface | Notes |
|---|---|---|---|
| `proposal-generator` | Proposal Generation | Homepage | v7, 6-step workflow with sub-skills |
| `pricing-agent` | Pricing Agent | Homepage (within proposal) | Sub-skill of proposal workflow |
| `web-research-agent` | Web Research | Homepage (within proposal) | Sub-skill, 4 research lenses |
| `survey-writer` | Survey Writer | Homepage + Sidebar + In-context | Needs redesign with DARP components |
| `chat-with-data` | Chat with Your Data | Homepage + Sidebar | Needs redesign with DARP components |
| `social-report-creator` | Social Report Creator | Homepage + In-context | OneCliq integration |
| `findings-synthesizer` | Synthesize Findings | Homepage + Sidebar | Reads study data, produces narrative |
| `data-visualizer` | Visualize Your Data | Homepage + Sidebar | Chart generation from data |
| `file-extractor` | Extract File Insights | Homepage + Sidebar | Document Q&A |
| `multi-method-setup` | Multi-Method Project | Homepage | Orchestrates survey + social |
| `report-generator-survey` | AI Report Creation (Survey) | In-context (Folders) | Auto-generates report from data |
| `report-generator-onecliq` | AI Report Creation (OneCliq) | In-context (Folders) | Auto-generates social report |

### PM / Internal Skills (Jenna's tooling — not in DARP production)

These live in the current knowledgebase repo and are used by Jenna and the PM team via Claude Code, not by Dig One users:

| Skill ID | Name | Purpose |
|---|---|---|
| `prd-writer` | PRD Writer | Draft product requirement documents |
| `leadership-brief` | Leadership Brief | Executive one-pagers and roadmap pitches |
| `competitive-intel` | Competitive Intel | Strategic landscape analysis |
| `feature-metrics` | Feature Metrics | STEDII framework for feature success |
| `experiment-metrics` | Experiment Design | A/B test metrics and kill criteria |
| `user-interview` | User Interview | Interview guides and note processing |
| `user-research-synthesis` | Research Synthesis | Multi-interview insight synthesis |
| `discovery-brief` | Discovery Brief | Planning what to learn |
| `release-notes-writer` | Release Notes | Customer-facing release notes |
| `backlog-user-story-writer` | User Stories | Convert PRD to Jira stories |
| *(+ 15 more)* | | See `skills/product-manager/skill-selector.md` |

---

## Priority Order for Building

Based on the Figma designs, Cassy conversation, and current state:

| Priority | What | Why |
|---|---|---|
| **1** | New Homepage with unified AI prompt | Foundation — every other surface connects to this |
| **2** | Sidebar context-awareness | Already designed in Figma (Study Setup flow). Critical for "one brain" experience |
| **3** | Survey Writer redesign (DARP components) | Paused in Q1 for DARP; needs to be rebuilt with consistent components |
| **4** | Chat with Your Data redesign (DARP components) | Same as above — needs DARP component alignment |
| **5** | AI Folder Creation flow | Designed in Figma (3-step: Context → Review plan → Generate to workspace) |
| **6** | AI Report Creation (Survey + OneCliq) | Designed in Figma. High value for researchers |
| **7** | In-context AI in Storyteller | AI insight generation, section rewriting |
| **8** | "Build with AI" on New Study | Already in dropdown. Needs full flow behind it |
| **9** | Field management automation | Internal-only, high operational value |
| **10** | Multi-method project orchestration | Combines survey + social — depends on both working individually first |
