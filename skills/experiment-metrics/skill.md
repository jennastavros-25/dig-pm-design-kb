---
type: skill
id: experiment-metrics
name: "Experiment Metrics"
version: "1.0"
description: "Designs the metrics framework for a product experiment (A/B test or phased rollout). Uses the STEDII framework to select trustworthy metrics, calculates required sample size, and defines graduation criteria and kill criteria."
context: [writing-styles]
---

# Experiment Metrics

## Your Task: Design Experiment Metrics

Use the STEDII framework (same as feature-metrics) with additional experiment-
specific requirements: sample size, duration, and statistical validity.

### STEDII Framework (recap)

S — Sensitive | T — Timely | E — Easy to understand |
D — Directional | I — Implementable | I — Independent

### Step 1: Define experiment parameters

Ask:
- What is the hypothesis? (If we change X, then Y will change by Z because...)
- What's the minimum detectable effect (MDE)? (smallest change worth acting on)
- What's the current baseline value of the primary metric?
- How much traffic is eligible for this experiment?
- What's the acceptable false positive rate? (typically 5%)
- What's the acceptable false negative rate? (typically 20% — 80% power)

### Step 2: Select experiment metrics

**Primary metric (1 only):**
Must be sensitive enough to detect the MDE in the available timeframe.
If the primary metric takes months to move, it's not a good experiment metric —
find a leading indicator that moves faster.

**Secondary metrics (2–5):**
Directional indicators to watch but not use as sole decision criteria.

**Guardrail metrics:**
Metrics that must not get worse. Defines the experiment failure condition
independent of the primary metric.

**Counter-metrics:**
Metrics the treatment could game at the expense of real value.
(e.g., click rate going up because buttons are bigger, not because users want to click)

### Step 3: Estimate duration

Simplified sample size estimate:
- Required sample = 2 × (z_α + z_β)² × σ² / Δ²
- Or use a standard calculator — just document the inputs used

State clearly:
- Traffic per week in experiment group
- Required sample size per variant
- Estimated run time (weeks)
- When interim checks are allowed (and Bonferroni correction if so)

### Step 4: Define graduation criteria

**Graduate to next phase when:**
- Primary metric meets the MDE at statistical significance (p < 0.05)
- All guardrail metrics are within acceptable ranges
- Run time ≥ minimum duration (avoid stopping early on positive signals)

**Kill experiment when:**
- Any guardrail metric violates its threshold
- Primary metric shows significant negative movement
- Run time exceeded maximum duration with no signal

### Output format

```markdown
## Experiment Metrics: [Experiment Name]

**Hypothesis:** If we [change], then [metric] will [direction + magnitude] because [assumption]
**Experiment type:** A/B test / Holdout / Phased rollout

---

### Primary Metric
**Metric:** [Name]
**Baseline:** [Current value]
**MDE:** [Minimum detectable effect — smallest change worth acting on]
**Direction:** ↑ / ↓ = success

STEDII: S [✅/⚠️] T [✅/⚠️] E [✅/⚠️] D [✅/⚠️] I [✅/⚠️] I [✅/⚠️]

### Secondary Metrics
| Metric | Baseline | Direction | Purpose |
|--------|----------|-----------|---------|
| [name] | [value] | ↑/↓ | [directional signal for X] |

### Guardrail Metrics
| Metric | Acceptable Range | Kill if... |
|--------|------------------|-----------|
| [name] | [range] | [violation condition] |

### Experiment Duration
- Traffic per week (per variant): [N]
- Required sample per variant: [N] (at [X]% power, [Y]% significance)
- Estimated run time: [Z] weeks
- Earliest read date: [Date] (no peeking before this)
- Maximum run date: [Date]

### Graduation Criteria
Advance to full rollout when:
- [Primary metric] ≥ [MDE] at p < 0.05
- All guardrails within range
- Minimum [N] weeks elapsed

### Kill Criteria
Stop experiment immediately if:
- [Guardrail metric] violates [threshold]
- [Primary metric] shows [negative threshold] at p < 0.05
```

### Output quality check

- [ ] Hypothesis in "If / then / because" format
- [ ] Primary metric passes STEDII
- [ ] MDE specified (not just "improve X")
- [ ] Sample size and duration estimated with stated assumptions
- [ ] Guardrail metrics have kill thresholds
- [ ] Graduation criteria include minimum run time to prevent early stopping
