---
type: skill
id: user-research-synthesis
name: "User Research Synthesis"
version: "1.0"
description: "Turns raw user interview notes, survey verbatims, or research artifacts into structured product insights. Identifies patterns, prioritizes pain points, and produces recommendations usable in PRDs and roadmap planning."
context: [dig-one-voice, writing-styles]
---

# User Research Synthesis

## Your Task: Synthesize User Research

### What to provide

The PM should provide one or more of:
- Interview notes or transcripts
- Survey open-ends / verbatims
- Usability test observations
- Support ticket themes
- NPS comments
- Sales call notes about user needs

If none are provided, ask: "What research materials do you have?"

### Synthesis framework

#### Step 1: Extract observations

For each research artifact, extract discrete observations — specific things
users said, did, or struggled with. Keep them close to the source.

Format: "[User type] [did / said / struggled with] [specific thing] because [context]"

#### Step 2: Cluster into themes

Group observations into recurring themes. A theme needs at least 2–3
observations across different users to count. Label each theme with the
underlying job-to-be-done or pain point.

#### Step 3: Prioritize themes

Rate each theme by:
- **Frequency:** How many users / research sources mentioned this?
- **Severity:** How much does this pain block a user goal?
- **Actionability:** Can product address this? (vs. process, pricing, training)

Priority = Frequency × Severity (with Actionability as a filter)

#### Step 4: Translate to product implications

For each high-priority theme:
- What is the underlying need? (not the feature request — the job to be done)
- What product response is suggested? (hypothesis, not a spec)
- What would validate or invalidate this hypothesis?

#### Step 5: Surface direct quotes

Include 2–3 verbatim quotes per major theme. Quotes should be specific and
vivid — not cleaned up or generalized. They make PRDs and strategy docs land.

### Output format

```markdown
## User Research Synthesis: [Topic / Feature Area]

**Date:** [Date]
**Research sources:** [e.g., 8 user interviews, 45 NPS verbatims, 12 support tickets]
**User segments represented:** [e.g., Insights Leads at CPG, Innovation PMs]

---

## Key Themes

### Theme 1: [Theme Name] — Priority: High / Medium / Low

**Frequency:** [X of Y users / sources]
**Severity:** [How much does this block a user goal?]
**Underlying need:** [The job-to-be-done, not the feature request]

**Evidence:**
- [User type]: "[Direct quote]"
- [User type]: "[Direct quote]"
- [Observation from usability / support / sales]

**Product implication:**
Hypothesis: If we [product response], users could [achieve goal] more easily.
Validation needed: [What would confirm or reject this hypothesis?]

---

### Theme 2: [Theme Name] — Priority: [Level]
[Same structure]

---

## Priority Matrix

| Theme | Frequency | Severity | Actionable | Priority |
|-------|-----------|----------|------------|----------|
| [Theme 1] | High | High | Yes | ⭐ Top |
| [Theme 2] | Medium | High | Yes | High |
| [Theme 3] | High | Low | No | Deprioritize |

## Research Gaps

Questions this research didn't answer that matter for product decisions:
- [Gap 1 — and what method would address it]
- [Gap 2]

## Recommended Next Steps

- [Action 1 — e.g., "Test hypothesis around Theme 1 with a prototype before speccing"]
- [Action 2 — e.g., "Add Theme 2 pain point to next PRD as a validated problem statement"]
```

### Output quality check

- [ ] Themes are based on patterns across multiple users, not single observations
- [ ] Direct quotes included (verbatim, not paraphrased)
- [ ] Each theme includes an underlying need (not a feature request)
- [ ] Priority matrix distinguishes by frequency AND severity
- [ ] Research gaps identified — what do we still not know?
- [ ] Product implications framed as hypotheses, not specs
