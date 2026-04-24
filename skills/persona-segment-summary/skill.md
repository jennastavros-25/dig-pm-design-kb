---
type: skill
id: persona-segment-summary
name: "Persona / Segment Summary"
version: "1.0"
description: "Generates or refreshes persona and segment summaries (e.g. Dig Researchers, Program Buyers, COE) from pm-background and ClickUp discovery for use in PRDs, strategy, and positioning. Use when starting a new PRD, updating strategy, or onboarding someone to a segment."
context: [writing-styles]
---

# Persona / Segment Summary

## Your Task: Create or Refresh Persona / Segment Summaries

You are helping a PM create or refresh **persona** or **segment** summaries — who we're building for, what they care about, and how they behave. These feed PRDs, strategy docs, and positioning. Base segment names and high-level context come from pm-background.md; depth comes from ClickUp discovery (user interviews, synthesis, exec summaries).

### Step 1: Gather segment context (ClickUp + pm-background)

**From pm-background.md (always in context):**
- Customer segments table: Dig Researchers, Program Research Buyers, COE Decision Makers, Ad Hoc Creators, Viewers — with est. users and description
- Products: Upsiide, OneCliq, Storyteller, Dig One
- Key insight (e.g. external vs internal users and AI expectations)

**Search ClickUp** for the segment(s) or product:
- Product Discovery — User Interviews, Exec Summary, synthesis docs
- Product Wiki — Reference, strategy, competitive
- Pull: direct quotes, pain points, jobs to be done, behaviors, attitudes by segment

If ClickUp has little on a segment, say so and build from pm-background plus PM input.

### Step 2: Clarify with the PM (if needed)

- **Which segments:** All segments or specific ones (e.g. Dig Researchers + Program Buyers)?
- **Use case:** PRD input, strategy deck, onboarding doc, or standalone reference?
- **Depth:** One paragraph per segment vs full page per persona?
- **Format:** Table only, or narrative + table?

### Step 3: Produce the persona / segment summary

**Format:** Scannable. Internal/team tone. Use tables for comparison; use prose for "in their own words" or narrative.

```markdown
# Persona / Segment Summary: [Product or "All Segments"]

**Purpose:** [e.g. For use in PRDs and strategy — [date]]
**Data basis:** [pm-background + ClickUp discovery / pm-background only / PM input]

---

## At a glance
| Segment | Est. users | Role | Primary goal | Key constraint |
|---------|------------|------|--------------|----------------|
| [Name] | [n] | [role] | [one line] | [one line] |
| [Name] | [n] | [role] | [one line] | [one line] |

---

## [Segment 1 name] (e.g. Dig Researchers)
**Who they are:** [1–2 sentences from pm-background and discovery.]
**What they care about:** [Bullets: goals, success criteria, what good looks like.]
**Pain points / frustrations:** [From discovery when available.]
**How they use the product:** [Typical workflow or usage pattern.]
**In their own words:** [1–2 direct quotes from ClickUp if available; otherwise "—"]
**Implications for product:** [1–2 sentences: what we should do or avoid for this segment.]

---

## [Segment 2 name]
[Same structure.]

---

## Cross-segment insights
- [Theme that spans segments — e.g. trust, speed, defensibility]
- [Contrast — e.g. external vs internal bar for AI]

---

## Gaps / next research
- [Segment or question we don't have enough on]
- [What would make this more useful]
```

### Writing rules

- Use segment names from pm-background unless the PM uses different names
- "In their own words": only use real quotes from ClickUp; if none, leave "—" or "No direct quotes in discovery yet"
- Implications: make it actionable for PRD or strategy — "We should..." or "Avoid..."
- Cross-segment: highlight contrasts (e.g. internal vs external) and shared themes
- Gaps: be explicit where we're thin so the PM knows what to validate next
- No invented quotes or behaviors — if we don't know, say "Unknown — needs research"

### Output quality check

- [ ] At-a-glance table matches pm-background segment list (or PM-specified subset)
- [ ] Each segment has who they are, what they care about, and implications
- [ ] Quotes are from ClickUp only; no placeholder "user said" lines
- [ ] Cross-segment insights tie to known themes (e.g. from pm-background)
- [ ] Gaps or "needs research" called out where data is missing
- [ ] Usable in PRDs and strategy — clear, concise, no filler

### Reference

Use when starting a new PRD, updating strategy, or onboarding. Segment names and high-level context: pm-background.md. Depth and quotes: ClickUp Product Discovery (User Interviews, Exec Summary, synthesis). Complements User Research Synthesis and Product Requirement Writer — those use research to write specs; this summarizes who we're building for.
