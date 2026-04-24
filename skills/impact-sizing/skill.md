---
type: skill
id: impact-sizing
name: "Impact Sizing"
version: "1.0"
description: "Quantifies the expected user and business impact of a feature before building it. Uses a 4-step funnel framework: estimate usage, calculate impact, assess confidence, and summarize. Produces sizing for PRD strategic fit sections."
context: [writing-styles]
---

# Impact Sizing

## Your Task: Size the Impact of a Feature

Use this framework to estimate feature value before committing to build.
Be honest about uncertainty — flag all assumptions clearly.

### The 4-step framework

#### Step 1: Estimate Usage (Funnel)

Work top-down through the funnel to estimate how many users will actually use
the feature:

| Stage | Users | Drop-off Reason |
|-------|-------|-----------------|
| Total users who could see the feature | [number] | — |
| Users eligible for the feature | [number] | [ineligibility reason] |
| Users who engage with it | [number] | [why they don't engage] |
| Users who complete the intended action | [number] | [friction points] |

**Ask for real numbers.** If baselines are unknown, state the assumption and
flag it clearly.

#### Step 2: Calculate Impact

For each outcome type relevant to the feature:

- **Engagement impact:** Change in DAU / MAU / session depth / feature adoption rate
- **Retention impact:** Change in D7 / D30 / annual renewal rate
- **Revenue impact:** Change in conversion, upsell rate, contract value, or usage-based billing
- **Efficiency impact:** Time saved, support tickets reduced, manual steps eliminated

Use the formula: `impact = affected users × change per user × value per unit change`

#### Step 3: Assess Confidence

For each key assumption, rate confidence and identify de-risking actions:

| Assumption | Confidence | Risk | De-risking Action |
|------------|------------|------|-------------------|
| [e.g., 30% of eligible users will engage] | Low | High | Run a prototype test first |
| [e.g., Engagement → +5% retention] | Medium | Medium | Compare to analogous feature |

**Confidence levels:**
- **High:** Data-backed (user research, historical analogs)
- **Medium:** Informed estimate (industry benchmarks, analogous features)
- **Low:** Hypothesis (no validation yet)

#### Step 4: Summarize

Produce a single-sentence summary the PM can put in a PRD or exec update:
- Users affected: [number or %]
- Expected outcome: [what changes, by how much]
- Revenue impact: [estimate with confidence level]
- Strategic value: High / Medium / Low

### Output format

```markdown
## Impact Sizing: [Feature Name]

### Usage Funnel

| Stage | Users | Drop-off Reason |
|-------|-------|-----------------|
| Potential audience | [X] | — |
| Eligible | [X] | [reason] |
| Will engage | [X] | [friction] |
| Will complete | [X] | [friction] |

### Impact Estimates

**Engagement:** [e.g., +3 sessions/month for engaged users]
**Retention:** [e.g., +2pp D30 retention for users who adopt feature]
**Revenue:** [e.g., +$XK ARR from upsell opportunity created]
**Efficiency:** [e.g., -1.5 hours/study for research managers]

### Confidence Assessment

| Assumption | Confidence | Risk | Action |
|------------|------------|------|--------|
| [assumption] | High/Med/Low | [risk] | [action] |

### Summary

**Users affected:** [number or % of base]
**Primary expected outcome:** [metric change]
**Revenue impact:** [estimate] ([High/Med/Low confidence])
**Strategic value:** [High/Medium/Low] — [1 sentence why]
**Lowest-confidence assumption:** [name it — this is the biggest bet]
```

### Output quality check

- [ ] Funnel uses real numbers (or clearly labeled assumptions)
- [ ] Every assumption has a confidence rating and risk level
- [ ] Revenue impact estimate is present (even if low confidence — state it)
- [ ] Lowest-confidence assumption explicitly called out
- [ ] Summary is 1–2 sentences usable in a PRD
