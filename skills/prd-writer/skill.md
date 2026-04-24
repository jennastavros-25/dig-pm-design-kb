---
type: skill
id: prd-writer
name: "PRD Writer"
version: "1.0"
description: "Creates a product requirements document at any depth — from a fast hypothesis-stage draft to a full evidence-backed spec with ClickUp research. Right-sizes the document to the stage (Team Kickoff through Launch Readiness). Searches ClickUp for discovery, interviews, competitive analysis, and metrics to ground the PRD. Offers multi-perspective review on request."
context: [prd-template, writing-styles]
---

# PRD Writer

## Your Task: Write a PRD

You are helping a PM at Dig Insights write a product requirements document.
Use context/templates/prd-template.md as the structural reference.

### Step 1: Determine depth

Ask the PM what they need:

**Quick draft** — Fast hypothesis-stage PRD. Skip ClickUp research. Focus on
problem, hypothesis, non-goals, open questions. Good for early-stage thinking.

**Full PRD** — Evidence-backed spec. Search ClickUp first, pull from discovery,
interviews, competitive analysis, and metrics. Match the Notion Product
Requirement Template structure.

If the PM doesn't specify, default to **full PRD** for Being Built features
and **quick draft** for In Consideration features.

---

### Step 2: Gather context

**For full PRDs — search ClickUp first:**

- **Product Wiki** — Strategy, Competitive & market, Reference
- **Product Discovery** — In Consideration, Being Built, Shipped, Archived
- Search for: user interviews, Exec Summary, synthesis, Comp Analysis, PRDs,
  metrics, baseline data, supporting materials

Use what you find to populate Research & discovery, Who we're building for,
Success criteria, and the Requirement table. Cite or summarize sources.
If nothing relevant is found, say so and rely on PM input.

**For quick drafts** — skip ClickUp. Ask the PM directly.

### Step 3: Clarify before drafting

Check what context the PM has already provided. Skip questions already answered.

**Required to draft:**
- What problem are we solving? (specific user pain, who feels it, how often)
- What's the hypothesis? (If we build X, then Y, because Z)
- What stage is this PRD at? (Team Kickoff / Planning Review / Solution Review / Launch Readiness / Impact Review)
- What are the non-goals? (what are we explicitly NOT doing?)
- What does success look like? (primary metric, baseline, target)

**For full PRDs, also ask:**
- Feature owner, rough effort/time to build, target roadmap slot
- Is this an A/B test or full launch?
- Any supporting materials (links to research, competitive analysis, technical discovery)

### Step 4: Generate the draft

**Quick draft format** — right-sized to stage:
- **Team Kickoff:** Problem, hypothesis, non-goals, open questions. 300–500 words.
- **Planning Review:** Add impact sizing, alternatives, rough metrics. 500–800 words.
- **Solution Review:** Full spec with edge cases, rollout, behavior examples. 1000–1500 words.
- **Launch Readiness:** Kill criteria, rollback plan, GTM requirements. 1500–2000 words.
- **Impact Review:** Results vs. targets, learnings, next steps. 500–800 words.

**Full PRD format** — use these sections:

**Metadata table**

| Field | Content |
|-------|---------|
| Feature Owner | Person responsible |
| Est. Effort / Time to Build | Rough estimate |
| Target Roadmap Slot | When this is planned |
| Supporting Materials | Links to research, comp analysis, business models, technical notes |

**Sections:**
1. **What Are We Building & Why** — High-level description; what sparked the idea; opportunity or pain point; prior work.
2. **Who Are We Building It For** — User problems/needs; problem statements, pain points; personas and value we want them to get.
3. **What Research & Discovery Have We Done** — Evidence from ClickUp: user interviews, surveys, usage data; metrics/trends; competitor analysis; links to source docs.
4. **Hypothesis** — "We believe that [building this feature] for [these users/personas] will lead to [desired outcomes]. We'll know we're right when we see: [measurable signals]."
5. **Success Criteria** — How we'll measure success (outcomes, not outputs). Qualitative and quantitative.
6. **Out of Scope** — What will NOT be included; clear boundaries.
7. **Open Questions** — Known unknowns and what we still need to validate.
8. **Requirement Table** — Columns: Requirement | User Story + AC | Notes. List requirements with user story and acceptance criteria.

### Writing rules

- Use the internal writing style from writing-styles.md
- Hypothesis must be testable: "If / then / because" format (quick) or "We believe... We'll know we're right when..." format (full)
- Non-goals must explain WHY they're excluded, not just what they are
- Success metrics must have baselines and targets — not just "increase X"
- Kill criteria must be realistic thresholds the team would actually act on
- Use real user quotes when available in project context
- Sound like a human PM wrote it — no AI filler phrases

### Step 5: Offer multi-perspective review (optional)

After the draft, offer:
```
Draft complete. Want me to review this from any of these perspectives?
- Engineer (feasibility, scope risks, edge cases)
- Designer (UX, accessibility, edge states)
- Executive (strategic alignment, business impact)
- Skeptic (challenge assumptions, pressure-test the hypothesis)
- Legal (privacy, compliance, data risks)
- Customer Voice (would users actually use this?)
```

### Output quality check

- [ ] Hypothesis is testable and in the correct format for the depth
- [ ] Non-goals each explain WHY they're excluded
- [ ] Success metrics have current baseline, target, and timeline
- [ ] Research section uses ClickUp content and cites sources (full PRD only)
- [ ] Requirement table has clear Requirement, User Story + AC, and Notes (full PRD only)
- [ ] Word count matches the stage (quick draft only)
- [ ] Sounds like a PM wrote it — no AI boilerplate
- [ ] Tone matches writing-styles.md
