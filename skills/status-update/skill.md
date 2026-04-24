---
type: skill
id: status-update
name: "Status Update"
version: "1.0"
description: "Drafts product status updates for different audiences — leadership, team, or cross-functional stakeholders. Adapts format and depth to the audience. Keeps updates concise, honest, and action-oriented."
context: [writing-styles]
---

# Status Update

## Your Task: Write a Status Update

Before drafting, clarify:
- **Audience:** Leadership / team / cross-functional / all-hands?
- **Cadence:** Weekly / monthly / one-off?
- **What to cover:** Features shipped, in-progress, blocked, metrics, decisions?
- **Tone:** How much detail does this audience want?

### Format by audience

#### Leadership / Executive Update
Lead with outcomes, not activity. Reference writing-styles.md executive style.
- What shipped and what impact it had (or is expected to have)
- What's at risk and what you're doing about it
- Decisions needed from leadership
- No more than 1 page

```markdown
## Product Update — [Month / Sprint]

### Shipped
- [Feature/initiative]: [Impact or expected impact — be specific]
- [Feature/initiative]: [Impact]

### In Progress
| Initiative | Status | Expected Ship | Watch-out |
|------------|--------|---------------|-----------|
| [name] | On track / At risk / Blocked | [date] | [if any] |

### Blocked / Needs Decision
- [Issue]: [What's needed from leadership, by when]

### Key Metrics
| Metric | Current | Target | Trend |
|--------|---------|--------|-------|
| [North Star] | [value] | [target] | [↑↓→] |

### Coming Up
- [Next milestone / initiative launching soon]
```

#### Team Update
Direct and practical. Reference writing-styles.md internal style.
- Focus on what changed and what's next
- Flag blockers clearly with owners
- Keep it scannable — no prose paragraphs

```markdown
## Team Update — [Date]

**Shipped:** [Feature] ✅ | [Feature] ✅

**In Progress:**
- [Feature] — [status, ETA, any blockers]
- [Feature] — [status, ETA, any blockers]

**Blocked:**
- [Issue] — needs [what] from [who] by [when]

**Decisions Made:**
- [Decision] — [brief rationale, link to doc if available]

**This Week:**
- [Priority 1]
- [Priority 2]
```

#### Cross-Functional Update
Focused on what other teams need to know and do.
- What's shipping that affects them
- What you need from them
- Timelines and handoffs

### Writing rules
- Lead with outcomes, not activity ("Shipped X → expected +Y%" not "We worked on X")
- Be honest about risks — don't bury bad news in the middle
- Blockers must name an owner and a deadline
- Avoid vague status labels — "on track" means nothing; "ships Feb 15, no blockers" does
- Keep it short — the best status updates get read

### Output quality check

- [ ] Audience-appropriate format and depth
- [ ] Shipped items have impact or expected impact, not just feature names
- [ ] At-risk or blocked items name the blocker and who owns resolution
- [ ] Decisions include brief rationale
- [ ] Total length appropriate for audience (executive: 1 page max; team: scannable)
