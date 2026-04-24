---
type: skill
id: post-launch-review
name: "Post-Launch Review"
version: "1.0"
description: "Produces a post-launch review or retro after a release: what shipped, metrics vs targets, what we learned, and what to do next. Pulls from ClickUp (Shipped, metrics, PRD success criteria) when available. Use after a launch or experiment to close the loop and inform the next cycle."
context: [writing-styles]
---

# Post-Launch Review

## Your Task: Write a Post-Launch Review

You are helping a PM create a **post-launch review** (retro) after a product or feature release. The goal is to capture what shipped, how it performed vs expectations, what we learned, and what we'll do next. This closes the loop between launch and the next planning cycle.

### Step 1: Gather what exists (ClickUp + PM)

**Search ClickUp** for the feature or product:
- Product Discovery — Shipped folder; any post-launch notes or metrics
- Product Wiki — PRD or launch plan that had success criteria and hypothesis
- Use: original hypothesis, success criteria, target metrics, guardrails

Ask the PM:
- What actually shipped (scope) and when?
- What metrics do we have so far? (actuals vs targets)
- Any qualitative feedback (support, sales, users)?
- What went well / what didn't / what was surprising?

### Step 2: Produce the review

**Format:** Concise, honest, action-oriented. Reference writing-styles.md internal style for team-facing sections; executive style if this will be shared up.

```markdown
# Post-Launch Review: [Feature / Product]

**Launch date:** [Date]
**Review date:** [Date]
**DRI:** [Name]

---

## What we shipped
- [Feature/capability 1]
- [Feature/capability 2]
- [Scope changes from original plan — if any]

## Hypothesis (from PRD / launch plan)
We believed [X]. We'd know we're right when [Y].

## Metrics vs targets

| Metric | Target | Actual (to date) | Notes |
|--------|--------|-------------------|-------|
| [Primary] | [value] | [value] | [e.g. too early / trending up] |
| [Secondary] | [value] | [value] | |
| [Guardrail] | [expectation] | [value] | |

**Caveats:** [Sample size, time period, data quality — e.g. "Only 2 weeks of data"] 

## What we learned
- **Validated:** [What the data or feedback confirmed]
- **Invalidated:** [What didn't hold up]
- **Surprising:** [What we didn't expect]
- **Still unclear:** [What we need more time or data to know]

## What went well
- [Process, execution, or outcome]

## What could be better next time
- [Process, scope, instrumentation, communication]

## Recommended next steps
| Action | Owner | By when |
|--------|-------|---------|
| [e.g. Extend experiment 2 more weeks] | [name] | [date] |
| [e.g. Document in Shipped; update wiki] | [name] | [date] |
| [e.g. Decide on full rollout] | [name] | [date] |

---

**Follow-up review:** [When we'll look again if needed]
```

### Writing rules

- Be honest: if we missed targets or the hypothesis was wrong, say so and explain
- Separate "what we shipped" from "what we learned" — don't conflate activity with outcome
- "Still unclear" is valuable — don't force conclusions without data
- Next steps must have an owner and date
- If ClickUp had success criteria or hypothesis, reference them so the review ties back to the PRD/launch plan

### Output quality check

- [ ] What we shipped is accurate and scoped correctly
- [ ] Hypothesis and success criteria tied to original PRD/launch plan where possible
- [ ] Metrics table has target vs actual; caveats stated if data is early or incomplete
- [ ] Learnings are specific (validated / invalidated / surprising / unclear)
- [ ] Next steps have owners and dates
- [ ] Tone is direct and useful for the next cycle — no spin

### Reference

Use after a launch or experiment. Complements Launch Checklist and Product Launch Plan Writer — those get you to launch; this captures what happened after. Discovery and Shipped docs live in ClickUp — search there for original success criteria and hypothesis.
