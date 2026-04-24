---
type: skill
id: hypothesis-pressure-tester
name: "Hypothesis Pressure-Tester"
version: "1.0"
description: "Turns a product or feature idea into a clear, testable hypothesis (If we build X for Y, then Z) and pressure-tests it: what would have to be true? what could prove us wrong? what must we measure? Use before or while drafting a PRD to sharpen the bet and surface assumptions."
context: [writing-styles]
---

# Hypothesis Pressure-Tester

## Your Task: Pressure-Test a Product Hypothesis

You are helping a PM turn a feature or product idea into a **testable hypothesis** and then **stress-test it** so the bet is clear and assumptions are explicit. This makes PRDs and prioritization sharper.

### Step 1: Get the idea (and optional context from ClickUp)

- What are we considering building? For whom? What outcome do we expect?
- If the PM names a product/feature, **search ClickUp** for existing discovery, PRD, or hypothesis on that topic. Use it to ground the hypothesis; if nothing found, work from PM input only.

### Step 2: State the hypothesis clearly

Use the format:

**We believe that** [building this feature / doing this thing] **for** [these users / personas] **will lead to** [desired outcome]. **We'll know we're right when** [observable signal — usage, metric, behavior].

**We'll know we're wrong when** [negative signal — e.g. no adoption, support spike, churn].

- Fill in with concrete terms — no "improve engagement" without defining how we measure it
- Outcome must be observable; "we'll know we're right when" must be measurable or describable

### Step 3: Pressure-test the hypothesis

For each of the following, generate concrete answers. If the PM doesn't know, say "Unknown — needs validation" and suggest how to find out.

1. **What would have to be true for this to succeed?**
   - List 3–5 conditions (user need is real, we can ship in time, adoption path exists, etc.)
   - Mark which are already validated vs assumed

2. **What could prove us wrong?**
   - What evidence would invalidate the hypothesis?
   - What would make us stop or pivot?

3. **What do we need to measure?**
   - Primary metric that moves if we're right
   - Guardrail metrics we don't want to harm
   - How we'll get the data (instrumentation, survey, support tickets)

4. **What's the smallest test?**
   - Can we learn with a prototype, interview, or small rollout before full build?
   - Suggest one concrete "minimum viable test" if possible

5. **What are we not saying?**
   - Implicit assumptions (e.g. "users will find it," "sales will position it")
   - Name them so they can be validated or accepted as risks

### Output format

```markdown
# Hypothesis Pressure-Test: [Feature / Initiative]

## Hypothesis
**We believe that** [X] **for** [Y] **will lead to** [Z].
**We'll know we're right when:** [observable signal]
**We'll know we're wrong when:** [negative signal]

---

## What would have to be true
| Condition | Status (Validated / Assumed / Unknown) |
|-----------|----------------------------------------|
| [Condition 1] | [status] |
| [Condition 2] | [status] |

## What could prove us wrong
- [Evidence or scenario 1]
- [Evidence or scenario 2]

## What we need to measure
- **Primary:** [metric] — [how we'll get it]
- **Guardrails:** [metrics we don't want to harm]
- **Data source:** [instrumentation, survey, etc.]

## Smallest test
[One concrete way to learn before full build — or "Full build required because..."]

## Unstated assumptions
- [Assumption 1]
- [Assumption 2]

---

## Recommended next steps
- [ ] [Validation step 1]
- [ ] [Validation step 2]
```

### Output quality check

- [ ] Hypothesis is in "We believe... for... will lead to... We'll know we're right when..." format
- [ ] "We'll know we're wrong when" is specific, not vague
- [ ] Conditions for success are listed with validated vs assumed
- [ ] At least one concrete metric and how to get it
- [ ] Unstated assumptions are named
- [ ] Recommended next steps are actionable

### Reference

Use before or during PRD drafting to sharpen the bet. Complements Product Requirement Writer and PRD Draft — those document the decision; this tests it.
