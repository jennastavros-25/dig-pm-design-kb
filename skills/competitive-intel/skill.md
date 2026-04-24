---
type: skill
id: competitive-intel
name: "Competitive Intel"
version: "1.0"
description: "Two modes: (1) Deep analysis — structured competitive landscape for roadmap input and strategic planning, or (2) Battlecard — one-page sales/CS enablement brief for a specific competitor. Pulls from ClickUp Comp Analysis and Product Wiki. Writes output to ClickUp."
context: [writing-styles]
---

# Competitive Intel

## Your Task: Competitive Intelligence

You are helping a PM at Dig Insights with competitive intelligence. Ask which mode:

**Deep analysis** — Full competitive landscape for roadmap input or strategic planning.
Covers multiple competitors, feature comparison matrix, differentiation analysis, and
recommendations (Defend / Close / Watch / Ignore).

**Battlecard** — One-page GTM brief for sales/CS about a specific competitor. Covers
comparison table, differentiators, objection handling, and elevator pitch.

If the PM doesn't specify, choose based on context:
- "How do we compare to X?" / "Sales needs a one-pager" → Battlecard
- "What's the competitive landscape for [feature area]?" / "Roadmap input" → Deep analysis

---

### Step 1: Gather competitive context from ClickUp

**Search ClickUp** for the competitor(s) and product:
- Product Wiki — Competitive & market, Comp Analysis pages
- Product Discovery — In Consideration, Being Built; any Comp Analysis or competitive research
- Pull: competitor positioning, strengths, weaknesses, our differentiators, pricing notes

If nothing is in ClickUp, say so and rely on PM input.

---

## Deep Analysis

### Clarify
- **Scope:** Single competitor, feature area, or full market landscape?
- **Purpose:** Roadmap input / sales enablement / strategic planning / client pitch?
- **Time horizon:** Current state, or 12-month outlook?

### Analysis framework

#### 1. Market landscape
- Who are the primary competitors? (direct, indirect, emerging)
- What is each competitor's primary positioning?
- What customer segment does each target?

#### 2. Feature / capability comparison

Build a comparison matrix:

| Capability | Dig / [Product] | Competitor A | Competitor B |
|-----------|----------------|--------------|--------------|
| [Feature] | ✅ Strong | ✅ Parity | ❌ Missing |

Use: ✅ Strong / ⚠️ Partial / ❌ Missing

#### 3. Differentiation analysis

**Where Dig wins:** Features with meaningful advantage. Flag WHY.
**Where Dig is at parity:** Note if acceptable or a risk.
**Where Dig lags:** Gaps. Assess severity: sales-blocker or nice-to-have?

#### 4. Strategic positioning
- Jobs-to-be-done each competitor primarily serves
- Growth motion (PLG, enterprise, channel)
- Pricing / packaging differences
- Where each competitor is investing (recent launches, job postings)

#### 5. Recommendations

| Priority | Action | Rationale |
|----------|--------|-----------|
| Defend | [capability] | [why it matters] |
| Close | [gap] | [why it's urgent] |
| Watch | [competitor move] | [trigger to act] |
| Ignore | [gap] | [why it's acceptable] |

---

## Battlecard

### Clarify
- **Competitor:** Which competitor is this battlecard for?
- **Product:** Which of our products (Upsiide, OneCliq, Storyteller, Dig One)?
- **Audience:** Sales only, CS only, or both? Segment (enterprise, mid-market)?
- **Use case:** General enablement vs specific deal?

### Format

```markdown
# Battlecard: Us vs [Competitor Name]

**Product:** [Our product]
**Last updated:** [Date]
**Owner:** [Product/Marketing contact]

---

## When you're up against [Competitor]
[1–2 sentences: typical situation]

## How we compare (at a glance)
| Dimension | Us | Them |
|-----------|-----|------|
| [e.g. Use case focus] | [Our position] | [Their position] |

## Where we win
- **[Differentiator 1]:** [One line + proof]
- **[Differentiator 2]:** [One line]

## Where they win (and how to respond)
- **They say / do [X]:** [Our counter or reframe]

## Top 3 objections and responses
1. **"They're cheaper."** → [Response]
2. **"They have [feature]."** → [Response]
3. **"We're already using them."** → [Response]

## One-liner (elevator pitch)
[One sentence: why us over them]

## Don't say
- [Avoid attacking; stay factual]

## Sources / next steps
- [Link to full Comp Analysis in ClickUp]
```

---

### Writing rules (both modes)

- Factual and defensible: no claims product/marketing wouldn't stand behind
- Acknowledge competitor strengths honestly; then explain our counter
- For battlecards: objection responses must be usable in a conversation
- For deep analysis: each gap rated by severity (sales-blocking vs. acceptable)
- Tone: confident, direct, Dig voice per writing-styles.md
- Tie back to ClickUp sources where available

### Output quality check

**Deep analysis:**
- [ ] Competitors clearly identified and scoped
- [ ] Feature comparison matrix uses consistent rating scale
- [ ] Differentiation distinguishes wins, parity, and gaps
- [ ] Each gap rated by severity
- [ ] Recommendations are actionable with rationale

**Battlecard:**
- [ ] At-a-glance comparison table is accurate and fair
- [ ] Differentiators are specific, not generic
- [ ] Objection responses are usable in a conversation
- [ ] One-liner is clear and memorable
- [ ] Sources listed for deeper intel

### Reference

Deep analysis feeds into roadmap planning and PRD Writer. Battlecards feed sales/CS
enablement. Competitive context lives in ClickUp (Product Wiki, Product Discovery
Comp Analysis) — always search there first.
