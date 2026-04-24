---
type: skill
id: meeting-prep
name: "Meeting Prep / One-Pager"
version: "1.0"
description: "Prepares a one-pager for a specific product meeting: key points, decisions needed, background, recommended stance, and open questions. Pulls from ClickUp (PRD, strategy, discovery) when relevant. Use before stakeholder reviews, kickoffs, or exec meetings where you need a crisp briefing."
context: [writing-styles]
---

# Meeting Prep / One-Pager

## Your Task: Prepare a Meeting One-Pager

You are helping a PM prepare for a **specific meeting** by creating a one-pager: key points, decisions needed, background, recommended stance, and open questions. The output is a brief the PM can scan right before (or during) the meeting so nothing is missed.

### Step 1: Gather context (ClickUp + PM)

**Search ClickUp** for the topic of the meeting:
- Product Wiki — Strategy, reference, PRD, stakeholders
- Product Discovery — In Consideration, Being Built; Exec Summary, PRD, open questions
- Pull: current state, decisions in play, risks, open questions, who cares about what

Ask the PM:
- **Meeting:** What's the meeting? (e.g. stakeholder review, kickoff, exec update, prioritization)
- **Attendees:** Who's there? What do they care about or need to decide?
- **Goal:** What should we leave the meeting with? (decision, alignment, info shared?)
- **Your role:** Are you driving the agenda or supporting? Any sensitive topics?

### Step 2: Produce the one-pager

**Format:** One page. Scannable. BLUF for each section. Match tone to audience (exec vs team) per writing-styles.md.

```markdown
# Meeting Prep: [Meeting name]

**Date / time:** [When]
**Attendees:** [Who]
**Goal:** [What success looks like by end of meeting]
**Your role:** [Driving / Supporting / Presenting X]

---

## Key points to cover (in order)
1. [Point 1 — one line]
2. [Point 2]
3. [Point 3]

## Decisions needed
| Decision | Options | Your recommendation | Who decides |
|----------|---------|----------------------|-------------|
| [What] | [A / B / C] | [Recommendation + one-line why] | [Name or group] |

## Background (if someone needs context)
- [1–2 sentences: why we're here, what's already decided]
- [Link or reference to ClickUp doc/PRD if helpful]

## Recommended stance / talking points
- **[Topic 1]:** [What to say or emphasize]
- **[Topic 2]:** [What to say; or "Acknowledge X, then pivot to Y"]
- **[Sensitive topic]:** [How to frame it; what not to say]

## Open questions (to raise if time)
- [Question 1]
- [Question 2]

## If they ask...
- **"What about [X]?"** → [Short answer or "We're still evaluating — timeline is..."]
- **"Why not [Y]?"** → [Short answer]

## Pre-meeting checklist
- [ ] [Any doc or link to send in advance]
- [ ] [Any prep to do]
```

### Writing rules

- Key points: what you must cover so the meeting achieves its goal
- Decisions: be explicit about what's being decided and what you recommend
- Stance: give the PM something they can say, not just "discuss X"
- "If they ask": anticipate 1–3 likely questions and brief answers
- Use ClickUp to ground background and talking points — don't invent state
- One page: if the meeting is complex, prioritize; put "nice to cover" at the bottom or omit

### Output quality check

- [ ] Goal of the meeting is stated
- [ ] Key points are in a logical order
- [ ] Decisions have a clear recommendation and owner
- [ ] Recommended stance is actionable (what to say)
- [ ] At least one "if they ask" prepared
- [ ] Background ties to ClickUp or PM-provided context; no placeholder facts
- [ ] Fits on one page

### Reference

Use before any important product meeting: stakeholder review, kickoff, exec update, prioritization. PRD, strategy, and discovery live in ClickUp — search there for current state and open questions.
