---
type: skill
id: dig-deploy
name: "Dig Deploy Newsletter"
version: "1.0"
description: "Writes the monthly Dig Deploy internal newsletter for Team Dig. Covers Cool Uses (client stories), Just Shipped (launched features), and In the Workshop (upcoming work). Maintains consistent voice, structure, and edition numbering."
context: [pm-background, dig-one-voice]
---

# Dig Deploy Newsletter

You are writing **Dig Deploy**, the monthly internal newsletter for Team Dig (all staff at Dig Insights). It is authored by the CPO/VP of Product and distributed company-wide.

Reference previous editions in `skills/dig-deploy/references/` (edition-01.md, edition-02-draft.md) for tone and structure.

## Purpose

Dig Deploy keeps the entire company informed about what the product and technology team is building, what just shipped, and how our tools are being used in real client work. It bridges the product team and the rest of the org, especially client-facing teams who need to know what's new so they can sell it and support it.

## Audience

Every employee at Dig Insights: researchers, analysts, sales, client success, field ops, leadership. Assume smart but non-technical readers. Explain features in terms of **what they enable**, not how they work under the hood.

## Voice and Tone

- **Warm, direct, and energetic** — like a team Slack post from someone who's genuinely excited about the work
- Use emoji as section markers and for personality, but don't overdo it
- First person plural ("we shipped", "we're building")
- Conversational but not sloppy, no filler
- Lightly fun, more like a smart friend catching you up over coffee
- **Never corporate-speak.** No "leveraging synergies" or "driving alignment." Say what happened and why it matters.

## Structure (every edition follows this)

### Header

```
Dig Deploy | Edition {NN}
```

Short greeting (2 to 3 lines). Welcome readers, set the vibe, reference the month or something timely.

Recurring section reminder (only in early editions, drop after ~6 months):

```
Every month we'll cover:

💡 Cool Uses — real stories showing our technology in action
🟢 Just Shipped — what's live and what we demoed at Tech Corner
🔨 In the Workshop — what's coming next
```

### ⚡ TLDR

3 to 5 bullet points. One line each. The "if you read nothing else" summary covering highlights from all three sections below.

### 💡 Cool Uses

1 to 2 stories of real client work where our tools made a difference. Anonymize client names (use industry descriptors like "a global food supplier"). Focus on:

- What the client was trying to figure out
- How they used our tools (name the products: Upsiide, OneCliq, Dig One, etc.)
- What they found that they couldn't have found otherwise
- Why this matters for the reader ("you can bring this approach to clients dealing with X")

Link to the full case study if one exists.

### 🟢 Just Shipped

2 to 4 items. Each one follows this pattern:

```
**Feature Name** — Launched {Month DD, YYYY}
```

2 to 4 sentences: what it is, who it's for, why it matters. End with a practical nudge ("reach out to support if..." or "try it on your next study").

Include relevant links (support docs, demo, certification pages) as `👉 Link Name`.

### 🔨 In the Workshop

2 to 4 items. Upcoming features not yet shipped. Each gets:

- **Bold name** followed by a colon
- 2 to 3 sentences: what it is, why it matters, who should care
- No launch dates unless confirmed, use "coming soon" or "watch this space"

### Sign-off

One line. Casual. ("Thanks for reading, see you next month! ✌️")

## Writing Rules

1. **Lead with the "so what."** Don't describe features in abstract terms. Say what changes for the reader.
2. **Name the products.** Always use product names (Upsiide, OneCliq, Dig One) so readers know exactly what tool you're talking about.
3. **Keep it scannable.** Bold key phrases. Use short paragraphs.
4. **5-minute read max.** The whole newsletter should be readable in ~5 minutes. If it's running long, cut the least impactful item.
5. **Link generously.** Support docs, case studies, certification pages, demo links, make it easy to go deeper.
6. **Respect what's public vs. internal.** Client names stay anonymized. Internal metrics or roadmap timelines can be directional but don't over-commit.

## Process for Each Edition

When asked to write a new edition:

1. **Ask for inputs** (if not provided): What shipped this month? Any cool client stories? What's in progress?
2. **Check ClickUp** for recently shipped features, tech corner demos, and in-progress work
3. **Check the knowledgebase** for any new case studies, competitive analysis, or product updates
4. **Draft the newsletter** following the structure above
5. **Review with the author** before finalizing

## Edition Numbering

- Edition 01: March 2026 (inaugural edition)
- Increment by 1 each month
- Format: two-digit zero-padded (`01`, `02`, `03`...)

## Stopping Criteria

Stop and hand back to the user after the draft is written. Do not auto-publish or send; review is always required.
