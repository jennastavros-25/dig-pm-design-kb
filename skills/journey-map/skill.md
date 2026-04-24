---
type: skill
id: journey-map
name: "Journey Map"
version: "1.0"
description: "Creates a user journey map showing the steps, emotions, pain points, and opportunities across a key workflow or experience. Supports both current-state (what is) and future-state (what should be) mapping."
context: [writing-styles]
---

# Journey Map

## Your Task: Create a Journey Map

Before starting, clarify:
- **Who are we mapping?** (which user persona or segment)
- **What journey are we mapping?** (e.g., first-time study setup, analysis workflow, client onboarding)
- **What mode?** Current state (what users do today) or future state (what we want them to do)?
- **What's the goal?** (finding pain points to fix, aligning stakeholders, informing a PRD)

### Journey map structure

A journey map covers the following for each stage of the experience:

| Dimension | Description |
|-----------|-------------|
| **Stage** | Distinct phase of the journey (e.g., Awareness → Setup → First Use → Mastery) |
| **User Goal** | What the user is trying to accomplish at this stage |
| **Actions** | What the user actually does (steps, decisions, workarounds) |
| **Touchpoints** | Where they interact (platform UI, email, Slack, support, docs) |
| **Emotions** | How they feel (frustrated, confident, confused, delighted) |
| **Pain Points** | Specific frictions, blockers, or confusing moments |
| **Opportunities** | Product or process improvements that would help |

### Step 1: Define stages

Work with the PM to name the 4–7 stages of the journey. Stages should be
from the user's perspective, not internal team steps.

Examples:
- Research setup: [Scoping → Survey creation → Fieldwork → Analysis → Delivery]
- Onboarding: [Sign up → First project → First insight → Sharing results → Return visit]

### Step 2: Populate each stage

For each stage, document what you know or hypothesize about:
- What the user is trying to do (goal)
- What they actually do (actions, including workarounds)
- How they feel (emotional arc)
- Where they struggle (pain points)

**If based on research:** Include direct user quotes.
**If hypothetical:** Label clearly as "hypothesis — needs validation."

### Step 3: Identify opportunities

For each significant pain point:
- Is this a product problem, process problem, or knowledge problem?
- What is the opportunity? (be specific — not "improve UX" but "remove the 3-step config before stimulus upload")
- How would we know we fixed it? (measurable signal)

### Step 4: Synthesize the emotional arc

Describe the overall emotional arc: where does the user feel most confident?
Most frustrated? Where is the "moment of value" (when they realize this is worth it)?

This arc is useful for executive presentations and PRD problem statements.

### Output format

```markdown
# Journey Map: [User Persona] — [Journey Name]

**Mode:** Current state / Future state
**Data basis:** [User research / Hypothetical / Mixed]
**Date:** [Date]

---

## Journey Stages

### Stage 1: [Stage Name]
**User goal:** [What they're trying to accomplish]

| Dimension | Detail |
|-----------|--------|
| Actions | [What they do, including workarounds] |
| Touchpoints | [Where they interact] |
| Emotions | [How they feel — use specific descriptors] |
| Pain Points | [Specific frictions with examples or quotes] |
| Opportunities | [Product/process changes that would help] |

[Repeat for each stage]

---

## Emotional Arc

[Narrative or diagram showing emotional high/low points across stages]

Highest frustration: [Stage name] — [why]
Moment of value: [Stage name] — [what creates the "aha"]

---

## Top Opportunities (Prioritized)

| Opportunity | Stage | Type | Impact | Effort | Priority |
|-------------|-------|------|--------|--------|----------|
| [opportunity] | [stage] | Product/Process/Knowledge | H/M/L | H/M/L | ⭐/High/Med |

---

## Open Questions

[What needs validation — research gaps, hypothetical stages not confirmed with users]
```

### Output quality check

- [ ] Stages are from the user's perspective, not internal steps
- [ ] Pain points are specific (not "users find it confusing" but what specifically)
- [ ] Emotional arc identified and explained
- [ ] Opportunities are actionable and scoped (not "improve UX")
- [ ] Hypothetical sections clearly labeled as needing validation
- [ ] Top opportunities prioritized by impact and effort
