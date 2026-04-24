---
type: skill
id: create-product-folder
name: "Create Product Folder"
version: "1.0"
description: "Creates a new product feature folder in the ClickUp Technology Hub with the standard page structure (Executive Summary, PRDs, Competitive Analysis, User Interviews, Tech Findings). Places the folder under the correct discovery stage (Being Built, In Consideration, Backlog, or Shipped) and optionally populates pages with content from Notion or provided notes."
context: [writing-styles]
---

# Create Product Folder

# Create Product Folder

Creates a new feature folder in the ClickUp Technology Hub (doc ID: 18mt24-507231)
with the standard page structure used across all product features.

---

## Standard Page Structure

Every product feature folder contains these sub-pages:

```
Feature Name              ← Executive Summary (home page for the feature)
├── PRDs                  ← Requirements, user stories, acceptance criteria
├── Competitive Analysis  ← Competitor table + strategic implications
├── User Interviews       ← Synthesis across interviews + individual notes
├── Tech Findings         ← Technical discovery, constraints, architecture notes
└── Figma Designs         ← Link to Figma workflow and design files
```

**All 6 sub-pages are mandatory.** Always create every sub-page, even as
stubs. Never skip pages or ask which ones to create — the standard structure
must be consistent across all feature folders.

Some features in Being Built also include a **Launch Document** — add this
if the feature is close to shipping.

---

## Step 1 — Confirm basics

Ask:
1. What is the feature name?
2. Which stage does it belong in?
   - **Being Built** — actively in development
   - **In Consideration** — actively working on this, pre-dev
   - **Backlog** — ideas not yet prioritized
   - **Shipped** — completed features

Stage parent page IDs in the Technology Hub:
- Being Built: `18mt24-111671`
- In Consideration: `18mt24-111651`
- Backlog: `18mt24-115431`
- Shipped: `18mt24-111691`

3. Is there existing content to migrate (Notion pages, notes, research)?

---

## Step 2 — Check for existing pages

Before creating anything, search ClickUp for any existing pages related to
this feature name in the Technology Hub. If found, tell the user and ask
whether to update the existing pages or create new ones.

---

## Step 3 — Create the folder structure

Always create all pages in this order — no exceptions:
1. **Feature name page** (parent, nested under the stage page) — Executive Summary
2. **PRDs** (sub-page under feature)
3. **Competitive Analysis** (sub-page under feature)
4. **User Interviews** (sub-page under feature)
5. **Tech Findings** (sub-page under feature)
6. **Figma Designs** (sub-page under feature)
7. **Launch Document** (optional, sub-page under feature — add if near shipping)

For each page created, confirm: "✓ Created [Page Name]"

---

## Step 4 — Populate pages

### Executive Summary
Write for an executive who has 60 seconds. Must include:
- **Status badge:** 🔍 Discovery · ✅ Validation · 📋 Build-Ready · 🚧 In Dev · 🚀 Shipped
- **One-liner** — What is this feature in one sentence?
- **Summary** — Three short paragraphs: the problem, what we're building, where we stand
- **What we've heard** — 2–3 sentences synthesizing research signal (not a list)
- **Section snapshot** — One-line takeaway per sub-page (table format)
- **Top risks** — 2–3 unresolved questions that could affect go/no-go
- **Last updated** — Date · Initials

### PRDs
Scale to feature stage:
- Early: User stories ("As a [user], I want [X] so that [Y]"), must-have vs. nice-to-have
- Later: Acceptance criteria, edge cases, explicitly out of scope
Include a requirements table if detailed specs exist.

### Competitive Analysis
Use this structure:
- Competitor table: Name | What it does | Strengths | Weaknesses | Pricing | Target customer
- Prose section: Landscape overview, what competitors get right, what they miss, implications for Dig
- Strategic takeaways (numbered list)

### User Interviews
- Overall synthesis (2–3 sentences on what research collectively tells us)
- Themes table: Theme | Who mentioned it | Signal strength
- Where they agree / where they disagree
- Still unclear (open questions from interviews)

### Tech Findings
- Architecture notes, constraints, dependencies
- Spike results or POC findings
- Open technical questions

### Figma Designs
- Link to the Figma workflow and design files
- Stub text: *"Link to Figma workflow and design files here."*

---

## Step 5 — Migrate from Notion (if applicable)

If the user has Notion pages to migrate:
1. Fetch each Notion page
2. Map content to the correct ClickUp sub-page:
   - Competitive tables/GTM analysis → Competitive Analysis
   - PRD / requirements tables → PRDs
   - Interview notes / synthesis → User Interviews
   - Technical discovery → Tech Findings
   - One-pager / positioning copy → Executive Summary
3. Reformat for ClickUp markdown — remove Notion-specific formatting
4. Merge with any existing ClickUp content rather than overwriting
5. Note anything that doesn't have a clear home in Open Questions

---

## Edge Cases

**Feature already partially exists in ClickUp** — Read existing pages first,
identify gaps, then create only the missing pages and populate stubs.

**No content yet** — Create all 6 pages as stubs with section headers only.
Tell the user: "All pages are created. I've left them as stubs — add content
as discovery progresses or run /pm-docs-agent to fill them in."

**Content exists across multiple Notion pages** — Consolidate into the
correct ClickUp sub-pages. If the same content belongs in multiple places,
put it in the most specific page and reference it from others.

**Unclear which stage** — Ask: "Is engineering actively working on this? If
yes → Being Built. If you're still deciding whether to build it → In
Consideration. If it's an idea not yet prioritized → Backlog."
