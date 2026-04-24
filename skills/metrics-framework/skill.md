---
type: skill
id: metrics-framework
name: "Metrics Framework"
version: "1.0"
description: "Builds a full metrics hierarchy from North Star to feature-level indicators. Organizes metrics into leading vs. lagging, primary vs. guardrail, and produces a framework the team can use for roadmap decisions and reviews."
context: [prd-template]
---

# Metrics Framework

## Your Task: Build a Metrics Framework

### When to use this skill
- Setting up metrics for a new product or product area
- Quarterly planning — aligning team metrics to company OKRs
- Auditing existing metrics for gaps or redundancy
- Creating a dashboard structure

### Metrics hierarchy

A good metrics framework has 4 layers:

```
Layer 1: North Star Metric
    ↕
Layer 2: Primary Product Metrics (3–5)
    ↕
Layer 3: Feature / Initiative Metrics (leading indicators)
    ↕
Layer 4: Guardrail Metrics (must not harm)
```

### Step 1: Anchor to the North Star

Start from the North Star (use define-north-star skill if not yet defined).
Everything else in the framework should have a clear path to this metric.

### Step 2: Define primary product metrics

Primary metrics are the 3–5 metrics the team tracks every week. They should:
- Represent distinct dimensions of health (engagement, retention, quality, growth)
- Each have a clear owner
- Each have a weekly or monthly cadence (not daily noise, not quarterly lag)

**Common primary metric dimensions for Dig Insights products:**
- **Adoption:** % of eligible users who complete a key action in the period
- **Retention:** % of users / workspaces active after 30 / 90 days
- **Quality:** Error rate, data accuracy, or output acceptance rate
- **Time-to-value:** Time from signup / project start to first key outcome
- **Engagement depth:** Actions per session, features per project, exports per study

### Step 3: Map feature / initiative metrics as leading indicators

For each feature or initiative on the roadmap:
- Identify which primary metric it is designed to move
- Define the specific leading indicator (moves faster, detects impact earlier)
- Show the assumed causal path: feature metric → primary metric → North Star

### Step 4: Define guardrail metrics

Guardrails protect quality and user trust. They don't need to improve — they
just must not regress. Common guardrails:
- Page load time (p95)
- Error / exception rate
- Support ticket volume
- Churn rate (for major changes)
- NPS or CSAT

### Step 5: Structure for decision-making

The framework should answer:
- **Is the product healthy this week?** → Primary metrics
- **Are our bets working?** → Feature / initiative metrics
- **Are we breaking anything?** → Guardrail metrics
- **Are we on track for the year?** → North Star

### Output format

```markdown
# Metrics Framework: [Product / Product Area]

**Date:** [Date]
**North Star:** [Metric name and definition]

---

## Framework Overview

| Layer | Metric | Owner | Cadence | Target |
|-------|--------|-------|---------|--------|
| North Star | [name] | [owner] | Quarterly | [target] |
| Primary | [name] | [owner] | Weekly | [target] |
| Primary | [name] | [owner] | Weekly | [target] |
| Feature / Initiative | [name] | [owner] | Per-sprint | [target] |
| Guardrail | [name] | [owner] | Daily / weekly | < [threshold] |

---

## Primary Metrics (Weekly Review)

### [Metric 1]: [Name]
**Definition:** [How it's calculated]
**Baseline:** [Current value] | **Target:** [Goal]
**Leading indicators:** [What predicts movement in this metric]
**Owner:** [Name]
**Data source:** [Where it lives]

[Repeat for each primary metric]

---

## Feature / Initiative Metrics

| Feature / Initiative | Metric | Moves Primary | Causal Path |
|---------------------|--------|---------------|-------------|
| [Feature A] | [metric] | [primary metric] | [feature metric] → [primary metric] → North Star |

---

## Guardrail Metrics

| Metric | Threshold | Alert Owner | Check Frequency |
|--------|-----------|-------------|-----------------|
| [name] | < [value] | [name] | [cadence] |

---

## Gaps and Recommendations

[What's not yet measurable? What data infrastructure is needed? What metrics are missing?]
```

### Output quality check

- [ ] North Star clearly defined with measurement method
- [ ] Primary metrics are distinct dimensions (no overlap)
- [ ] Each feature metric has a named causal path to a primary metric
- [ ] Guardrail metrics have specific thresholds (not just "don't regress")
- [ ] Every metric has an owner and cadence
- [ ] Framework answers: healthy this week? Bets working? Breaking anything?
