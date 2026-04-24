---
type: skill
id: user-interview
name: "User Interview"
version: "1.0"
description: "Two-mode skill: (1) Creates a structured user interview guide for a given research objective, or (2) Processes raw interview notes into structured insights, quotes, and product implications."
context: [dig-one-voice, writing-styles]
---

# User Interview

## Your Task: User Interview Support

This skill has two modes. Ask the PM which they need:

**Mode A — Create an interview guide:**
"I'm preparing to run user interviews. Help me create a guide."

**Mode B — Process interview notes:**
"I just finished an interview. Help me synthesize the notes."

---

## Mode A: Create an Interview Guide

### Step 1: Clarify the research objective

Ask:
- What decision will this research inform?
- What do you currently believe? (hypothesis to test or challenge)
- Who are you interviewing? (role, tenure, product usage level)
- How long is each session? (30 / 45 / 60 min)

### Step 2: Structure the guide

A good interview guide has 4 sections:

**Opening (5 min)**
- Thank them, explain purpose and format
- Confirm recording consent if applicable
- "Tell me about your role and how you use [product / category]"

**Context-setting (10 min)**
- Warm-up questions to understand their world
- Open-ended, no leading
- Goal: understand their workflow, priorities, and language before diving into the topic

**Core exploration (20–30 min)**
- 3–5 main topic areas, each with a primary question and 2–3 follow-up probes
- Follow the TEDW probe method: Tell me more / Examples / Details / Walk me through
- Never ask leading questions ("Don't you think X would be helpful?")
- Never ask hypothetical preference questions ("Would you use a feature that did X?" — answers are unreliable)
- Ask about past behavior: "Tell me about the last time you did X"

**Closing (5 min)**
- "Is there anything you expected me to ask that I didn't?"
- "If you could change one thing about [product / process], what would it be?"
- Thank them and explain next steps

### Output format (Mode A)

```markdown
# Interview Guide: [Research Topic]

**Research objective:** [What decision will this inform?]
**Hypothesis to challenge:** [What do we currently believe?]
**Session length:** [X min]

---

## Opening (5 min)
[Script for introductions, consent, warm-up]

## Context-Setting (10 min)
- [Question 1]
- [Question 2]
- [Question 3]

## Core Exploration ([X] min)

### Topic 1: [Topic Name]
**Primary question:** [Open-ended, non-leading]
**Probes:**
- Tell me more about that.
- Can you give me an example?
- Walk me through what happened.
- [Topic-specific probe]

### Topic 2: [Topic Name]
[Same structure]

## Closing (5 min)
- Is there anything you expected me to ask that I didn't?
- If you could change one thing about [X], what would it be?
```

---

## Mode B: Process Interview Notes

### Step 1: Extract raw observations

From the notes provided, extract discrete observations in the format:
"[User] [said / did / struggled with] [specific thing] in the context of [situation]"

Stay close to what actually happened — don't interpret yet.

### Step 2: Identify key moments

Flag:
- **Pain moments:** Where did the user express frustration or describe workarounds?
- **Delight moments:** Where did they express satisfaction or accomplishment?
- **Surprise moments:** What did the user say or do that was unexpected?
- **Verbatim quotes:** 3–5 direct quotes that are vivid and specific

### Step 3: Extract product implications

For each key finding:
- What is the underlying need? (job-to-be-done)
- What hypothesis does this generate or validate?
- What would we build or change if this is true?

### Step 4: Update synthesis

If other interview notes already exist in the project context, identify:
- New patterns this interview confirms
- New patterns this interview introduces
- Patterns this interview contradicts

### Output format (Mode B)

```markdown
# Interview Notes: [Date] — [User Role / Persona]

**Research topic:** [What this interview was about]
**Key context:** [User tenure, product usage level, segment]

---

## Key Moments

### Pain Points
- [Observation] — "[Direct quote if available]"

### Delight Moments
- [Observation] — "[Direct quote if available]"

### Surprises
- [What was unexpected and why it matters]

## Top Quotes
1. "[Quote]" — [context]
2. "[Quote]" — [context]
3. "[Quote]" — [context]

## Product Implications

| Finding | Underlying Need | Hypothesis | Confidence |
|---------|----------------|-----------|-----------|
| [finding] | [job-to-be-done] | [If we do X, then Y] | High/Med/Low |

## Pattern Updates

**Confirms:** [Existing themes this interview strengthens]
**New signal:** [New patterns introduced]
**Contradicts:** [Anything that challenges existing beliefs]
```

### Output quality check

**Mode A:**
- [ ] Guide opens with context-setting before diving into the topic
- [ ] Core questions are open-ended and non-leading
- [ ] No hypothetical preference questions ("would you use X?")
- [ ] TEDW probes included for each topic area

**Mode B:**
- [ ] Direct quotes captured verbatim, not paraphrased
- [ ] Pain points framed as underlying needs, not feature requests
- [ ] Patterns updated relative to prior research (if any exists)
- [ ] Product implications framed as hypotheses with confidence ratings
