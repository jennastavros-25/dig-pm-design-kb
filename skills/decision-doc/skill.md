---
type: skill
id: decision-doc
name: "Decision Doc"
version: "1.0"
description: "Creates decision documents that get stakeholder alignment, prevent future debates, and create institutional memory. Covers build vs. buy, feature approach choices, architecture trade-offs, and any decision that will be questioned 3 months from now."
---

# Decision Doc

## Your Task: Document a Product Decision

### When to create a decision doc
- Making a significant product direction choice
- Evaluating build vs. buy
- Choosing between competing feature approaches
- Resolving team disagreements on strategy
- Any decision that will be questioned 3 months from now

### Step 1: Frame the decision

Ask the PM to frame the decision as a clear choice:
- "Should we build X in-house or integrate with Partner Y?"
- "Should we prioritize A or B in Q#?"
- "Should we launch with a full rollout or phased A/B test?"

Clarify:
- **Why does this decision matter?** What's the impact of getting it right / wrong?
- **What forces the decision?** Deadline, customer commitment, dependency?
- **Who owns it?** Who needs to be consulted vs. informed?

### Step 2: Present options

For each option, document:
- What it is (1–2 sentences)
- Pros (concrete benefits)
- Cons (concrete costs, risks)
- Key assumptions required for this to succeed
- Estimated effort / cost (if relevant)

**Minimum 2 options. Maximum 4. Always include a "do nothing" option if viable.**

### Step 3: Make a recommendation

State a clear recommendation with rationale:
- Which option and why
- What trade-offs are being accepted
- What would change the recommendation (under what conditions would you choose differently?)

**Do not hedge.** If the recommendation is genuinely unclear, say so and explain what information would resolve it.

### Step 4: Document for institutional memory

Include:
- What was decided
- Why that option was chosen over others
- Who was consulted and who made the final call
- What would trigger revisiting this decision

### Output format

```markdown
# Decision: [Title]

**Date:** [Date]
**DRI:** [Who owns this decision]
**Consulted:** [Who was involved]
**Status:** Draft / Under Review / Decided

---

## Context

[1–2 sentences: What situation led to this decision? Why now?]

## Decision

[State the decision being made, framed as a clear choice]

**Forces the decision:**
- [Constraint 1 — e.g., customer commitment, deadline, dependency]
- [Constraint 2]

---

## Options Considered

### Option A: [Name] ✓ Recommended
[What it is]

**Pros:** [Concrete benefits]
**Cons:** [Concrete costs / risks]
**Key assumption:** [What must be true for this to succeed]

### Option B: [Name]
[What it is]

**Pros:** [Concrete benefits]
**Cons:** [Concrete costs / risks]
**Key assumption:** [What must be true for this to succeed]

### Option C: Do Nothing
[What happens if we don't decide]

**Pros:** [Buys time / avoids risk]
**Cons:** [Cost of delay, opportunity lost]

---

## Recommendation

**Choosing Option A because:**
- [Reason 1]
- [Reason 2]

**Trade-offs accepted:**
- [What we're giving up]
- [What we're betting on]

**We would reconsider if:**
- [Condition that would change the recommendation]

---

## Decision Log

| Date | Decision | Owner | Rationale |
|------|----------|-------|-----------|
| [date] | [what was decided] | [name] | [why] |

## Revisit Criteria

Revisit this decision if: [specific trigger — e.g., "customer X churns citing this", "competitor ships Y"]
```

### Output quality check

- [ ] Decision is framed as a clear choice, not an open question
- [ ] At least 2 real options (not strawmen)
- [ ] "Do nothing" included if viable
- [ ] Recommendation is explicit — no hedging
- [ ] Trade-offs accepted are named
- [ ] Revisit criteria specified
