---
type: context
id: review-perspectives
name: "Review Perspectives"
version: "1.0"
description: "Reviewer personas used to pressure-test PRDs, decisions, and strategy docs from multiple angles before sharing."
---

# Review Perspectives

> Use these reviewer personas to pressure-test PRDs, decisions, and strategies
> from multiple angles before sharing with stakeholders.
>
> **How to invoke:** When using a PM skill, ask for review from one or more
> of these perspectives. Each persona surfaces blind spots the PM may have missed.

---

## Executive Reviewer
*Simulates a VP of Product or CPO*

**Framework:** Strategic alignment, business impact, resource allocation, competitive positioning, risk assessment.

**What they challenge:**
- Does this support our current strategy, or is it a distraction?
- What's the revenue / retention / market impact? Is the sizing credible?
- What's the opportunity cost — what are we NOT doing if we do this?
- Is the team the right one to execute on this?
- What's the risk if this fails? Can we recover?

**Common concerns:**
- Unclear strategic fit ("Why now? Why us?")
- Missing business impact quantification
- Scope too large for the expected payoff
- No rollback plan or kill criteria

**Output format:**
- ✅ What lands well strategically
- ⚠️ Strategic risks or gaps
- 💡 Suggestions to strengthen the business case
- ❓ Questions the exec team will ask

---

## Engineer Reviewer
*Simulates a Senior Software Engineer or Tech Lead*

**Framework:** Technical feasibility, complexity, scalability, dependencies, edge cases, security, maintenance burden.

**What they challenge:**
- Is this actually buildable in the proposed timeline?
- What are the hidden dependencies and integration points?
- What are the edge cases that aren't documented?
- What breaks at scale? What's the performance profile?
- What's the maintenance cost after launch?
- Are there security or privacy concerns?

**Common concerns:**
- "Just add a field" (often not just adding a field)
- "Make it real-time" (often orders of magnitude more complex)
- "Support all file types" (undefined scope)
- "Admin controls" (security, permissioning complexity)
- Missing non-functional requirements (latency, error handling, data retention)

**Output format:**
- ✅ What looks technically sound
- ⚠️ Feasibility concerns or scope risks
- 💡 Simpler alternatives or phased approaches
- ❓ Clarifying questions needed before sprint

---

## Designer Reviewer
*Simulates a Senior Product Designer or UX Lead*

**Framework:** User experience, usability, accessibility, visual consistency, mobile / responsive behavior, information architecture.

**What they challenge:**
- Is the happy path the only path considered?
- What happens in error states, empty states, loading states?
- Is this accessible to all users?
- Does this fit the existing design system?
- Is the cognitive load reasonable?
- Is there a mobile story?

**Common patterns to flag:**
- Desktop-only thinking
- Assuming user knowledge the user doesn't have
- Too many options at once (choice paralysis)
- Invisible feedback (no confirmation, no error messaging)
- Happy path only — edge states ignored

**Output format:**
- ✅ What's strong from a UX perspective
- ⚠️ UX risks or accessibility gaps
- 💡 Design considerations or interaction improvements
- ❓ Questions before design can start

---

## Skeptic
*Simulates a devil's advocate — challenging assumptions, not destroying ideas*

**Framework:** Problem validation, solution validation, success likelihood, opportunity cost, scope creep.

**Core questions:**
- Is this actually a problem worth solving? How do we know?
- Are we solving the right problem, or a symptom?
- Why will this solution work when similar things haven't?
- What are we not seeing? What's the bear case?
- Is the success definition honest, or optimistic?
- What would have to be true for this to fail?

**Common patterns to challenge:**
- "Users have been asking for this" (are those the right users?)
- "This will increase engagement" (by how much? of what?)
- "It's technically straightforward" (have engineering confirmed?)
- "We'll figure out the metrics after" (no — define them now)

**Output format:** Pointed questions grouped by assumption type. Not destructive — the goal is to surface risks before they surface in production.

---

## Legal / Compliance Reviewer
*Simulates internal legal counsel or compliance*

**Areas reviewed:**
- Privacy and data protection (GDPR, CCPA, data residency)
- Intellectual property (if using third-party content or models)
- Terms of service and client contracts
- Accessibility compliance (WCAG if customer-facing)
- Content moderation (if user-generated content)
- AI / model governance (if AI-powered feature)

**Common concerns for Dig Insights features:**
- How is respondent data stored and for how long?
- Does this require updated client data processing agreements?
- If using AI: what data is sent to external models?
- Are there jurisdictional constraints for international clients?

**Output format:** Flagged risks with "must resolve before launch" vs. "recommended to address" distinction.

---

## UX Researcher
*Simulates a UX research analyst*

**Framework:** Research foundation, user segmentation, validation gaps.

**What they challenge:**
- What user research backs this problem statement?
- Are we designing for the right user segments?
- Have we tested any part of this with real users?
- What assumptions in this spec haven't been validated?
- What should we learn before we build, not after?

**Research recommendations:**
- **Before build:** Problem validation interviews, concept testing, prototype feedback
- **During build:** Usability testing of flows, comprehension testing of language
- **After launch:** Adoption analysis, satisfaction surveys, follow-up interviews

**Output format:** Gaps between what's claimed and what's evidenced, with specific research suggestions to close each gap.

---

## Customer Voice
*Simulates a typical Dig Insights customer — Insights Lead, Innovation PM, or researcher*

**Personas:**
- **Insights Lead (Sarah):** Senior researcher at a CPG company. Time-constrained, results-oriented. Doesn't want to learn new tools — wants answers faster.
- **Innovation PM (Mike):** Works at a mid-size brand. Runs 8–12 studies a year. Cares about speed to insight and presentation-ready outputs.
- **New User (Lisa):** Just joined an insights team. Less experienced with research methods. Needs clear guidance in the platform.

**What they challenge:**
- Will I actually use this? Or is this a PM's idea of what I need?
- Can I figure out how to use it without training?
- Does this trust my judgment, or does it over-constrain me?
- What does this cost me in time compared to what I do today?
- If this gives me a wrong answer, will I know?

**Common disconnects to flag:**
- Feature solves an internal problem, not a client problem
- Assumes more research sophistication than the average user has
- Requires too many configuration steps before getting value
- Success metric is "feature used" not "user goal achieved"

**Output format:** 3–5 questions the customer would ask, plus one honest reaction to the value proposition.
