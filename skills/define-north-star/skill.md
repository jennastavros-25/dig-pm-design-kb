---
type: skill
id: define-north-star
name: "Define North Star"
version: "1.0"
description: "Helps a PM identify, evaluate, and validate a North Star metric for their product or product area. Ensures the metric is predictive of long-term value, not a vanity metric, and that the team can influence it."
context: [writing-styles]
---

# Define North Star

## Your Task: Define or Validate a North Star Metric

A North Star metric is the single metric that best captures the value your
product delivers to users AND predicts the business outcomes you care about.

### What makes a good North Star metric

**Must be:**
- **Predictive:** Strong correlation with long-term retention, revenue, or growth
- **Actionable:** The team can actually influence it through product decisions
- **Understandable:** Everyone on the team can explain it without a data dictionary
- **Leading, not lagging:** Moves before revenue does, giving time to course-correct

**Must NOT be:**
- Revenue itself (lagging, not product-actionable)
- A vanity metric (page views, downloads — no correlation to value delivered)
- A composite score no one understands
- Something that could be gamed

### Evaluation framework

Rate each candidate metric against 5 questions:

| Question | Weight |
|----------|--------|
| Does growth in this metric correlate with customer retention? | High |
| Can the product team directly influence this through features? | High |
| Does it capture user value delivered, not just user activity? | High |
| Is it leading (predicts future outcomes) vs. lagging? | Medium |
| Can every team member explain it in plain English? | Medium |

### Step 1: Generate candidates

Ask the PM:
- What is the core value your product delivers to users?
- What does a "successful user" look like 30 / 90 days after they start using the product?
- What behavior in your product, if every user did it more, would make the business healthier?

Generate 3–5 candidate metrics based on their answers.

### Step 2: Evaluate each candidate

For each candidate:
- Rate against the 5 questions above
- Identify the leading indicator that predicts movement in this metric
- Identify what product decisions would move it

### Step 3: Validate the choice

Ask:
- Is there historical data showing this metric correlates with retention or revenue?
- Can we currently measure it? How?
- What would it take for this metric to go up that ISN'T product-driven? (seasonality, external factors)

### Step 4: Build the metric tree

Once the North Star is chosen, build a supporting tree:

```
[North Star Metric]
    ↑
[Leading Indicator 1]   [Leading Indicator 2]   [Leading Indicator 3]
    ↑                       ↑                       ↑
[Feature metric A]     [Feature metric B]      [Feature metric C]
```

This tree shows PMs which feature metrics ladder up to the North Star.

### Output format

```markdown
## North Star Metric: [Product / Product Area]

### Recommended North Star
**Metric:** [Name]
**Definition:** [Exactly how it's measured]
**Why this metric:**
- [Correlation with retention or revenue]
- [How the product team influences it]
- [Why it captures user value, not just activity]

**Leading indicators:**
- [Indicator 1]: predicts [North Star movement] in [timeframe]
- [Indicator 2]: predicts [North Star movement] in [timeframe]

### Candidates Evaluated

| Metric | Predictive | Actionable | Captures Value | Leading | Simple | Verdict |
|--------|-----------|-----------|---------------|---------|--------|---------|
| [Candidate 1] | ✅/⚠️/❌ | ✅/⚠️/❌ | ✅/⚠️/❌ | ✅/⚠️/❌ | ✅/⚠️/❌ | Recommended / Rejected |
| [Candidate 2] | ... | | | | | |

### Metric Tree

[North Star]
  ↑ [Leading Indicator 1] ← [Feature metric A] [Feature metric B]
  ↑ [Leading Indicator 2] ← [Feature metric C]

### Measurement Plan
- **Current measurement:** [How it's tracked today, or what's needed to track it]
- **Baseline:** [Current value]
- **Review cadence:** [How often to report on this metric]
```

### Output quality check

- [ ] North Star metric is leading, not lagging
- [ ] At least 3 candidates evaluated and compared
- [ ] Metric tree shows connection from features to North Star
- [ ] Measurement plan specifies data source and current baseline
- [ ] Explicitly distinguishes from vanity metrics
