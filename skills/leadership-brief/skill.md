---
type: skill
id: leadership-brief
name: "Leadership Brief"
version: "1.0"
description: "Creates a one-page brief for leadership. Two modes: (1) Executive one-pager — BLUF brief for a specific decision or ask (approve, fund, unblock), or (2) Product canvas — RICE-scored pitch with OKR alignment, success metrics, and strategic fit for roadmap review. Pulls from ClickUp (strategy, PRD, discovery) when available."
context: [writing-styles]
---

# Leadership Brief

## Your Task: Write a Leadership Brief

You are helping a PM create a **one-page brief** for leadership. Ask which format:

**Executive one-pager** — For a specific decision or ask: approve, fund, prioritize,
unblock. BLUF format. Use when there's a yes/no question for leadership.

**Product canvas** — For pitching an initiative at a roadmap review. Includes RICE
scoring, OKR alignment, and strategic fit. Use when evaluating whether to build something.

If the PM doesn't specify, choose based on context:
- "Should we do this?" / "I need approval" → Executive one-pager
- "Roadmap review" / "Pitch this feature" → Product canvas

---

### Step 1: Gather context from ClickUp

**Search ClickUp** for the feature or initiative:
- Product Wiki — Strategy, Competitive & market, Reference
- Product Discovery — In Consideration, Being Built; Exec Summary, PRDs, Tech Findings, User Interviews
- Pull: problem statement, strategic rationale, evidence, metrics, risks, tech notes

Use what you find to ground the brief. If nothing is found, say so and rely on PM input.

---

## Executive One-Pager

### Clarify with the PM
- **Decision or ask:** What exactly do we want leadership to do?
- **Audience:** Board / exec team / specific leader?
- **Key evidence:** What data, research, or discovery supports this?
- **Risks or objections:** What might they push back on?

### Format

```markdown
# [Initiative / Decision] — One-Pager

**Date:** [Date]
**Ask:** [One sentence: what we want from leadership]
**DRI:** [Name]

---

## The situation
[2–3 sentences: problem or opportunity. Why this matters to the business.]

## What we're proposing
[2–3 sentences: solution or direction. What we will do.]

## Evidence
- [Data point, user finding, or metric from discovery/ClickUp]
- [Data point]
- [Data point]

## How we'll measure success
| Metric | Baseline | Target | When |
|--------|----------|--------|------|
| [Primary] | [value] | [value] | [timeline] |

## What we need from you
- [Decision or approval needed]
- [By when / for what milestone]

## Risks and mitigations
- [Risk]: [How we're addressing it]

## If we don't do this
[1–2 sentences: cost of inaction or delay]
```

---

## Product Canvas

### Clarify with the PM

Ask only what you can't determine from ClickUp:
- **Feature or initiative name**
- **Status:** Decision Ready / In Consideration / Being Built / Shipped
- **RICE inputs:** Reach, Impact, Confidence, Effort (High / Med / Low each)
- **OKR alignment:** Which current OKRs does this support?
- **Success metrics:** 1–3 metrics to know this worked
- **The offering:** What does this feature actually do, in plain language?
- **Expected return:** Revenue, retention, expansion, or cost savings
- **Strategic fit:** Why does this belong in Dig's roadmap right now?
- **Risks & mitigations**
- **Tech commentary:** Build complexity, dependencies, or approach

### Format

Output the copy directly in chat, section by section, ready to paste into the slide:

---
**SLIDE TITLE**
[Feature / Initiative Name]

**STATUS BADGE**
[Decision Ready | In Consideration | Being Built | Shipped]

**SUMMARY (blockquote / hero text)**
[One to two sentences. Lead with the problem and what changes.]

---

**RICE SCORING**
Reach: [●●●●○] High / Med / Low
Impact: [●●●●○] High / Med / Low
Confidence: [●●●●○] High / Med / Low
Effort: [●●●●○] High / Med / Low

RICE dot scale: High = ●●●●○, Med = ●●●○○, Low = ●●○○○

**OKR ALIGNMENT**
✅ [OKR 1]
✅ [OKR 2]

**SUCCESS METRICS**
• [Metric 1]
• [Metric 2]

---

**THE OFFERING** — 2–3 sentences on what the feature does
**EXPECTED RETURN** — 2–3 sentences on business outcome
**STRATEGIC FIT** — 2–3 sentences on why now
**RISKS & MITIGATIONS** — Honest risks with mitigations
**TECH COMMENTARY** — 1–2 sentences, non-jargon

---

### Writing rules (both formats)

- Lead with the ask or summary — don't bury the point
- Evidence must be concrete (numbers, quotes, sources); no filler
- Risks: name them and state mitigation; builds trust
- One page means one page — cut ruthlessly
- Tone: confident, direct, Dig voice per writing-styles.md
- Sound like a PM wrote it, not AI

### Output quality check

**Executive one-pager:**
- [ ] Ask is stated in one sentence at the top
- [ ] Evidence is from ClickUp or PM-provided; no placeholder data
- [ ] "What we need from you" is specific and time-bound
- [ ] Fits on one page; executive audience can skim in 60 seconds

**Product canvas:**
- [ ] Summary can stand alone as a one-sentence pitch
- [ ] RICE scoring has a rating for each dimension
- [ ] OKRs are named specifically (not "aligns to growth")
- [ ] Expected return names a concrete business outcome
- [ ] Tech commentary speaks to build complexity without jargon

### Reference

For a full feature spec, follow with PRD Writer. For a sales-facing brief, use
Competitive Intel. Discovery and strategy context live in ClickUp — search there first.
