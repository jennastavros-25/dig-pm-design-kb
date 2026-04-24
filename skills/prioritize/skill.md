---
type: skill
id: prioritize
name: "Prioritize"
version: "1.0"
description: "Classifies a task list or calendar using the LNO Framework (Leverage / Neutral / Overhead). Calculates time distribution, compares to healthy targets, and recommends what to eliminate, delegate, or timebox."
context: [writing-styles]
---

# Prioritize

## Your Task: Prioritize Using the LNO Framework

The LNO Framework (Shreyas Doshi) classifies tasks by impact-to-effort ratio:

- **L = Leverage** (10x impact): Activities that disproportionately compound
  over time. PRDs, user research, strategic 1:1s, frameworks others reuse.
  → Invest deeply. Do these yourself. Aim for A quality.

- **N = Neutral** (1x impact): Necessary work with linear impact. Status
  updates, sprint planning, routine emails, backlog grooming.
  → Timebox. Aim for B– quality. Good enough is great.

- **O = Overhead** (<1x impact): Activities with near-zero lasting value.
  Slack drama, meetings you're CC'd on, over-polishing decks.
  → Eliminate, delegate, or automate.

**Healthy distribution:** 40–50% Leverage / 30–40% Neutral / 10–20% Overhead.
If Leverage is below 30%, something is structurally wrong.

### Step 1: Classify every task

For each task in the list:
1. Assign L, N, or O
2. Estimate time (hours or minutes)
3. Add a delegation recommendation if applicable

### Step 2: Calculate distribution

- Sum time for each category
- Express as % of total
- Compare to 40/35/20 healthy target
- Flag if Leverage < 30%

### Step 3: Capacity check

- Available deep work hours = total hours minus meetings
- Compare against total Leverage task hours
- If over capacity: flag and recommend which Leverage item to defer, descope, or delegate a subtask within
- If under-leveraged: identify Neutral tasks that could be elevated

### Step 4: Recommend actions

**For Overhead tasks:**
- Decline / skip (with suggested language)
- Delegate (suggest who, based on team context)
- Automate (suggest how)

**For Leverage tasks:**
- Suggest specific calendar blocks (e.g., "Block Monday 9–12, no meetings")
- Identify which to do first (morning energy > afternoon energy)

### Output format

```
## LNO Classification

| Task | L/N/O | Est. Hours | Action |
|------|-------|-----------|--------|
| [task] | L | [X]h | Do first — block [time] |
| [task] | N | [X]h | Timebox to [Y]min |
| [task] | O | [X]h | Decline / delegate to [who] |

## Distribution
Leverage: [X]% (target: 40–50%) [✅ / ⚠️]
Neutral:   [X]% (target: 30–40%) [✅ / ⚠️]
Overhead:  [X]% (target: 10–20%) [✅ / ⚠️]

## Capacity Check
Deep work available: [X]h | Leverage tasks: [Y]h → [on track / over capacity]

## Top 3 Recommendations
1. [Specific action]
2. [Specific action]
3. [Specific action]

## Suggested Calendar Blocks
- [Day/time]: [What to protect for]
```

### Output quality check

Before delivering output, verify:
- [ ] Every task has an L/N/O label and time estimate
- [ ] Distribution percentages calculated and compared to target
- [ ] Capacity check done — Leverage hours vs. available deep work time
- [ ] At least 2–3 specific overhead tasks flagged with elimination suggestions
- [ ] Calendar blocking suggested for Leverage work
