---
type: skill
id: launch-checklist
name: "Launch Checklist"
version: "1.0"
description: "Produces a comprehensive pre-launch checklist for a product feature, covering engineering, design, data, go-to-market, and rollback readiness. Identifies the critical path and any blocking items before launch."
---

# Launch Checklist

## Your Task: Create a Launch Checklist

Before generating the checklist, ask:
- What is the feature and what's its scope?
- Who are the GTM stakeholders? (CS, Sales, Marketing if applicable)
- Is this an A/B test, phased rollout, or full launch?
- What's the go/no-go date?
- Is there a rollback plan?

### Launch checklist categories

#### Engineering Readiness
- [ ] Feature flag configured and tested
- [ ] Performance benchmarks met (latency, error rate thresholds)
- [ ] Logging and monitoring in place (alerts configured)
- [ ] Edge cases tested (empty state, error state, loading state)
- [ ] Security review completed (if handling new data types or permissions)
- [ ] Rollback procedure documented and tested
- [ ] Database migrations tested in staging (if applicable)

#### Data and Analytics
- [ ] Tracking events implemented and verified in staging
- [ ] Dashboard or query ready to monitor primary metric
- [ ] Guardrail metric alerts configured
- [ ] Baseline metrics recorded (before rollout begins)
- [ ] Experiment assignment logging verified (if A/B test)

#### Design / UX
- [ ] Final designs approved and implemented
- [ ] Responsive / mobile behavior verified
- [ ] Empty states, error states, loading states designed and built
- [ ] Accessibility review completed (keyboard navigation, screen reader)
- [ ] Copy reviewed (in-product text, error messages, onboarding)

#### Go-to-Market
- [ ] Customer Success briefed on new feature (support docs ready)
- [ ] Sales enablement materials updated (if customer-facing)
- [ ] Release notes written and approved
- [ ] In-app announcement or changelog updated (if applicable)
- [ ] Key clients or beta users notified in advance

#### Launch Logistics
- [ ] Rollout plan defined (% ramp, phases, pass criteria per phase)
- [ ] Go/no-go criteria documented and agreed upon
- [ ] Kill criteria defined — what triggers immediate rollback?
- [ ] On-call owner identified for launch day
- [ ] Communication plan for if something goes wrong

#### Post-Launch Plan
- [ ] First 24-hour monitoring plan in place
- [ ] Review meeting scheduled (when to review initial data?)
- [ ] Impact review scheduled (when to assess against targets?)

### Output format

Produce the checklist with:
- Each item marked as: ✅ Ready / ⚠️ In Progress / ❌ Blocking / — Not Applicable
- Owner assigned to each non-ready item
- Critical path highlighted — which items block the launch date?

```markdown
# Launch Checklist: [Feature Name]

**Go/No-Go Date:** [Date]
**Launch Type:** A/B Test / Phased Rollout / Full Launch
**Launch DRI:** [Name]
**Overall Status:** [Ready / At Risk / Blocked]

---

## Critical Path Items (blocking launch)
- ❌ [Item] — Owner: [name] — ETA: [date]
- ⚠️ [Item] — Owner: [name] — ETA: [date]

---

## Engineering Readiness
[Checklist with ✅ / ⚠️ / ❌ / — for each item]

## Data and Analytics
[Checklist]

## Design / UX
[Checklist]

## Go-to-Market
[Checklist]

## Launch Logistics
[Checklist]

## Post-Launch Plan
[Checklist]

---

## Summary

**Ready to launch:** [Yes / No / Conditional on X]
**Blocking items:** [count] — [names]
**Recommendation:** [Launch on [date] / Delay until [condition] / Soft launch to [%] first]
```

### Output quality check

- [ ] Critical path items identified and separated at the top
- [ ] Every blocking item has an owner and ETA
- [ ] Kill criteria documented (not just go criteria)
- [ ] Post-launch monitoring plan included
- [ ] Overall launch recommendation stated clearly
