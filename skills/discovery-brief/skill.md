---
type: skill
id: discovery-brief
name: "Discovery Brief / Research Plan"
version: "1.0"
description: "Creates a discovery brief or research plan before running user research: what we need to learn, hypotheses to test, interview guide outline, and success criteria for the research. Pulls from ClickUp (open questions, existing discovery, PRD) when available. Use when planning a new round of user interviews or a discovery sprint."
context: [writing-styles]
---

# Discovery Brief / Research Plan

## Your Task: Write a Discovery Brief / Research Plan

You are helping a PM plan **user research** before running interviews or a discovery sprint. The output is a brief that defines what we need to learn, what we're testing, how we'll ask, and how we'll know the research succeeded. This sets up User Interview and User Research Synthesis skills for execution and synthesis.

### Step 1: Gather context from ClickUp

**Search ClickUp** for the product, feature, or problem area:
- Product Discovery — In Consideration, Being Built; Exec Summary, User Interviews, Open Questions
- Product Wiki — strategy, competitive, reference
- Pull: open questions, existing hypotheses, prior interview themes, known gaps

Use what you find to ground the research plan. If nothing relevant is found, say so and work from PM input.

### Step 2: Clarify with the PM

- **Focus:** What product/feature/problem is this research for?
- **Goal:** What decision will this research inform? (e.g. "Do we build X?" "How do we position Y?")
- **Audience:** Who are we talking to? (personas, segments, recruitment criteria)
- **Constraints:** Timeline, number of interviews, budget, access (internal vs external users)?
- **Existing unknowns:** What do we already know we don't know? (from ClickUp Open Questions or PM)

### Step 3: Produce the discovery brief

**Format:** Clear, scannable. Internal/team tone per writing-styles.md.

```markdown
# Discovery Brief: [Feature / Problem Area]

**Owner:** [Name]
**Timeline:** [e.g. 2-week sprint, interviews by date]
**Decision this informs:** [What we'll do with the learning]

---

## What we need to learn
- [Learning question 1]
- [Learning question 2]
- [Learning question 3]

## Hypotheses we're testing
| Hypothesis | How we'll test it |
|------------|--------------------|
| We believe [X] | [Question or observation in interview] |
| We believe [Y] | [Question or observation] |

## What we already know (from prior discovery)
- [Theme or finding from ClickUp / prior research]
- [Gap we're explicitly filling]

## Interview guide outline
### Opening (5 min)
- [Intro, consent, how we'll use the time]
### Context & current behavior (10 min)
- [Questions about current workflow, tools, pain points]
### Concept / problem focus (15 min)
- [Questions that map to learning questions and hypotheses]
### Wrap-up (5 min)
- [Anything we didn't cover? How would they prioritize X vs Y?]

## Recruitment criteria
- [Persona or segment]
- [Must-have vs nice-to-have]
- [Exclusions]
- [Target n]

## Success criteria for this research
- [ ] We can answer [learning question 1]
- [ ] We have evidence for or against [key hypothesis]
- [ ] We've heard from [segment] in their own words
- [ ] Open questions updated in ClickUp with findings

## Outputs
- [e.g. Synthesis doc in ClickUp, updated Exec Summary, themes for PRD]
- [Who does what by when]

## Open questions (to revisit after research)
- [Question we might not fully answer but will probe]
```

### Writing rules

- Learning questions should be answerable from interviews (not "do they like us?" but "what do they do when X happens?")
- Hypotheses must be testable — we can design questions or tasks that would support or contradict them
- Interview guide: enough structure to be consistent across interviews; not a script
- Success criteria: what "done" looks like for this round of research
- Tie back to ClickUp: reference Open Questions, prior Exec Summary, or PRD so the brief connects to existing discovery

### Output quality check

- [ ] Learning questions are specific and researchable
- [ ] Hypotheses are testable and linked to how we'll test them
- [ ] Interview guide has clear sections and maps to learning questions
- [ ] Recruitment criteria are clear (persona, n, exclusions)
- [ ] Success criteria are checkable (we'll know when we're done)
- [ ] ClickUp open questions or prior discovery referenced where relevant

### Reference

Use when planning user interviews or a discovery sprint. Complements User Interview (running) and User Research Synthesis (after). Discovery and open questions live in ClickUp — search there first.
