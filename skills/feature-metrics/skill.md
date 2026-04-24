---
type: skill
id: feature-metrics
name: "Feature Metrics"
version: "1.0"
description: "Selects trustworthy success metrics for a product feature using the STEDII framework. Produces a primary metric, guardrail metrics, kill criteria, and measurement plan. Ensures metrics ladder up to the North Star."
context: [prd-template]
---

# Feature Metrics

## Your Task: Define Feature Metrics

Use the STEDII framework to select trustworthy metrics.

### STEDII Framework

Every good metric should pass all 6 criteria:

| Criterion | Question to ask |
|-----------|----------------|
| **S — Sensitive** | Will this metric detect changes from our feature given expected sample size? |
| **T — Timely** | Can we measure this within our experiment window? (days/weeks, not months) |
| **E — Easy to understand** | Can stakeholders interpret movement without a statistics degree? |
| **D — Directional** | Is "up = good" or "down = good" unambiguous? |
| **I — Implementable** | Does the data exist or can we collect it with reasonable engineering effort? |
| **I — Independent** | Is it isolated from seasonal effects and other concurrent experiments? |

### Step 1: Understand the feature

Before selecting metrics, clarify:
- What user behavior does this feature change?
- What business outcome do we expect? (engagement / retention / revenue / efficiency)
- What's the experiment timeline? (determines which metrics are timely enough)
- What are the baselines? (current metric values — do not guess)

### Step 2: Select metrics

**Primary Metric (1 only):**
- Directly tied to the feature goal
- Must pass all STEDII criteria
- Single source of truth for go / no-go

**Guardrail Metrics (2–4):**
- Metrics that must NOT get worse
- Protect against unintended harm
- Set acceptable ranges, not improvement targets

**Kill Criteria:**
- Specific thresholds that trigger automatic rollback or pause
- Must be realistic — the team should actually act on these

### Common metric pairs by feature type

| Feature Type | Primary Metric | Common Guardrails |
|--------------|----------------|-------------------|
| Concept testing flow | Concept advancement rate | Session abandonment, support tickets |
| Survey builder | Survey completion rate | Time-to-create, error rate |
| Dashboard / reporting | Report generation success | Load time (p95), data accuracy |
| AI-powered feature | Task completion rate | Latency (p95), correction rate |
| Onboarding | Time-to-first-value | Drop-off at step X, support contacts |
| Pricing / packaging | Conversion rate | Churn rate, NPS |

### Step 3: Verify North Star alignment

Show how the primary metric connects upward:
```
[Feature metric] → [Product metric] → [North Star metric]
e.g., Concept advancement rate → Workspace retention → Annual contract renewal rate
```

### Output format

```markdown
## Feature Metrics: [Feature Name]

### Primary Metric
**Metric:** [Name]
**Definition:** [Exactly how it's calculated]
**Baseline:** [Current value]
**Target:** [Goal] ([+/- Z%])
**Timeline:** [When we expect to see impact]

**STEDII Check:**
- [✅/❌] Sensitive — [reasoning]
- [✅/❌] Timely — [reasoning]
- [✅/❌] Easy to understand — [reasoning]
- [✅/❌] Directional — [up/down = good because...]
- [✅/❌] Implementable — [data source]
- [✅/❌] Independent — [controls for]

### Guardrail Metrics
| Metric | Acceptable Range | Protects Against |
|--------|------------------|-----------------|
| [Metric 1] | [range] | [risk] |
| [Metric 2] | [range] | [risk] |

### Kill Criteria
Roll back immediately if:
- [Metric] drops below [threshold] within [timeframe]
- [Metric] exceeds [threshold]

### North Star Alignment
[Feature metric] → [Product metric] → [North Star]

### Measurement Plan
- **Data source:** [where data comes from]
- **Tracking event:** [event name / query]
- **Dashboard:** [where to monitor]
- **Review cadence:** [how often to check]
```

### Output quality check

- [ ] Primary metric has current baseline (not estimated) and a specific target
- [ ] All STEDII dimensions addressed with reasoning for each
- [ ] At least 2 guardrail metrics defined with acceptable ranges
- [ ] Kill criteria are specific, measurable thresholds
- [ ] North Star alignment shown explicitly
- [ ] Data source identified for every metric
