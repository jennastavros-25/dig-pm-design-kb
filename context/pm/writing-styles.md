---
type: context
id: writing-styles
name: "PM Writing Styles"
version: "1.0"
description: "Tone and voice guidance for PM documents (PRDs, briefs, status updates, decision docs). Load when drafting written PM output."
---

# Writing Styles — Product Management

Reference when drafting PM documents. Match tone to your audience.

---

## Executive / Leadership

**Use for:** Board updates, leadership OBRs, strategy docs, investment proposals, senior stakeholder updates.

**Tone:** Strategic, concise, data-driven.

### Rules
- **Lead with the bottom line.** Recommendation first, evidence second.
- **Be concise.** 1 page > 3 pages. Bullets > paragraphs. Data > adjectives.
- **Quantify everything.** "Sales up 18% QoQ to $2.4M ARR" not "Sales are improving."
- **Focus on business impact.** Revenue, growth, market position, strategic goals, risk.
- **Provide clear options.** Option A / B / C with pros/cons and your recommendation.

### Structure
1. **Executive Summary** (3–5 bullets): situation, insight, recommendation, impact, next steps
2. **Context** (brief): why this matters now, what changed
3. **Analysis**: data, options, trade-offs
4. **Recommendation**: clear choice, rationale, expected outcomes, resources required
5. **Next Steps**: who does what by when

### Example
```
## Recommendation: Launch Concept Screen A/B Test in Q2

**Impact:** Expected +12% concept advancement rate → +$400K ARR
**Cost:** 3 eng weeks, 1 design sprint
**ROI:** ~6x in first year

**Why now:** Competitive gap with SurveyMonkey; 4 enterprise clients have requested this.

**Options:**
A. Full build (8 weeks) — highest quality, full feature set ✓ Recommended
B. Lightweight MVP (3 weeks) — faster, limited configurability
C. Partner integration — uncertain timeline, IP risk

**Risk:** Low concept differentiation if delayed past Q3.

**Next steps:**
- Engineering scoping: by [Date]
- Design kickoff: [Date]
- Decision: [Date]
```

---

## Internal / Team

**Use for:** PRDs, team updates, Slack messages, meeting notes, internal memos, planning docs.

**Tone:** Direct, collaborative, practical.

### Rules
- **Be direct.** "Let's do X because Y" not "I would like to suggest that we might consider..."
- **Assume shared context.** Your team knows the background; don't over-explain.
- **Make asks clear.** "@[Name] — can you review by [Day]?" not "It would be great if someone could look into this."
- **Use casual tone.** Contractions are fine. Short sentences. Bullets over paragraphs.
- **Link context.** Reference past discussions, docs, tickets.

### Templates

**PRD (internal)**
```
# [Feature Name]

## TL;DR
[Brief description]. [User need/evidence]. Expected to [impact metric] by [amount]. [Timeline] build.

## Why Now
- [Reason 1]
- [Reason 2]

## Approach
[Brief approach and rationale]

## Success Metrics
- [Metric 1]
- [Metric 2]

## Open Questions
- [Question 1] — @[owner]

Kickoff: [Date] | Review: @[names] by [Date]
```

**Slack update**
```
[Emoji] [Update Title]

- [Result 1]
- [Result 2]
- [Next step]

Full results: [link] | Questions: thread below
```

---

## Technical / Engineering

**Use for:** Engineering PRDs, technical specs, API docs, architecture decisions, release notes for developers.

**Tone:** Precise, detailed, unambiguous.

### Rules
- **Be precise.** "API responds in <200ms at p95" not "The API is fast."
- **Use correct technical terms.** Don't dumb down concepts. Define only when ambiguous.
- **Include specifics.** Exact version numbers, error codes, data types, system requirements.
- **Cover edge cases.** What happens when things break? What are the failure modes?
- **Structure logically.** Overview → context → examples → edge cases → references.

### Example
```
## Rollout Plan: Feature Flag "concept-screen-v2"

**Default:** OFF for all users
**Eligibility:** Workspaces with plan_tier >= "professional"
**Ramp gates:**
- Phase 1: 5% of eligible workspaces (7 days, monitor p95 latency < 300ms)
- Phase 2: 25% (7 days, monitor error rate < 0.5%)
- GA: 100%

**Kill switch:** Feature flag — disable in LaunchDarkly immediately if p95 > 500ms

**Error codes:**
- 422: Invalid stimulus configuration
- 429: Rate limit exceeded (100 concepts/min per workspace)
```

---

## Customer-Facing

**Use for:** Product marketing, help docs, release notes for customers, in-app messaging, email campaigns.

**Tone:** Friendly, helpful, clear.

### Rules
- **Use simple language.** "Connect your tools in minutes" not "Leverage our robust API infrastructure."
- **Focus on benefits, not features.** "Find exactly what you need in seconds" not "Advanced filtering with 20+ parameters."
- **Be human.** Use "you" and "we." Write like you talk.
- **Anticipate questions.** Why should I care? How does this help me? What do I do next?
- **Make it scannable.** Short paragraphs, clear headings, bold key points.

### Templates

**Product announcement**
```
## [Feature Name] is here

[Clear benefit in one line.]

Why we built it: [Customer problem in plain language.]

How to use it:
1. [Step 1]
2. [Step 2]
3. [Step 3]

[Optional: quote from beta customer]

Try it now → [Link]
```

**Help doc**
```
## How to [accomplish task]

Time: [X minutes] | Level: Beginner / Intermediate

[Brief overview of what this accomplishes]

Steps:
1. [Step 1]
2. [Step 2]
3. [Step 3]

Troubleshooting:
Problem: [Common issue] → Solution: [Fix]

Still stuck? Contact support →
```
