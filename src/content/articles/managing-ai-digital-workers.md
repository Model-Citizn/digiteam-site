---
title: "How do you manage and maintain AI digital workers?"
description: "AI digital workers need version control, testing and check-ins. How Lance Rubin designs, audits, deploys and maintains worker teams for himself and clients."
date: 2026-11-26
answer: "Treat each worker as a version-controlled asset, not a one-off setup. Decide worker boundaries in a design phase, test every skill against a rubric, check integrity and roster before deployment, smoke-test after, and fix the skill rather than the output. Review at three, six and nine months, and keep a change log so you know what changed and why."
tags: ["AI digital workers", "Governance", "Claude"]
workers: ["ai-chief-of-staff", "ai-automation-builder"]
faqs:
  - q: "How often do AI digital workers need updating?"
    a: "Little and often. Every new failure pattern goes into the relevant skill's gotchas section when it happens. On top of that, I review client teams at three, six and nine months."
  - q: "What happens when a worker gives a bad answer?"
    a: "Fix the skill, not the output. Find which skill fired, why it went wrong, and update its instructions or gotchas so it doesn't happen again. Manually patching the output just guarantees the same mistake next time."
  - q: "Who maintains the workers after handover?"
    a: "The client does. During the project we show them how to edit skills and add new ones. Months two and three include a monthly check-in, then the client runs it, with check-ins available after."
  - q: "How do you stop skills overlapping?"
    a: "An assessment against a rubric, then consolidation. Overlapping or oversized skills get merged or split, and every skill is assigned to exactly one worker."
---

The biggest misconception about AI workers is that deployment is the finish line. It's the start. A worker that isn't used, checked and improved drifts, and a team of drifting workers is worse than none. Here is how I manage my own seven and the teams I build for clients.

## Why treat workers as version-controlled assets?

Each worker is a set of written skills: instructions, examples, boundaries and a growing list of gotchas. Those files change. They get edited when something fails, extended when the work grows, and retired when they're replaced.

So I treat them the way I treat a financial model. Every skill has a version and a change log. A new version never silently overwrites the old one. When a skill is retired, the change log says what replaced it and why.

## How do you decide what each worker does?

In a design phase, before anything is built. The design phase answers questions that are hard to fix later:

- How many skills belong in one worker, and when should a job become its own worker?
- Which worker owns each step of a process?
- How do workers hand off to each other, and who coordinates?

For a marketing agency, that meant matching skills to job descriptions for its current and planned roles. The result was an eight-worker team with a chief of staff, Cleo, coordinating Maya, Sol, Gus, Tess, Oli, Remy and Ada. More in the [agency case study](/articles/ai-team-for-a-marketing-agency).

## How do you test a skill before it's used?

Every skill is assessed against the same rubric:

| Test | Question it answers |
|---|---|
| Triggers | Does the skill fire on the phrases and situations it should, and only those? |
| Boundaries | Does it say clearly what it won't do and which skill does that instead? |
| Gotchas | Does it record the known failure patterns, so they aren't repeated? |
| Scoping | Is it the right size, or is it overlapping another skill or trying to do too much? |

The agency's library came in two batches with overlaps and some oversized skills. Each one got a verdict and a recommended fix in a consolidated workbook. Duplicates were removed and every remaining skill was assigned to one worker.

## What checks run before and after deployment?

Three gates, every time:

**1. Integrity.** Each skill's word count and checksum is compared with the last known-good master copy. Any skill whose content shrank is flagged. This catches truncation and accidental edits, which happen more than you'd think when files are copied between tools.

**2. Conformance.** The deployed set is reconciled against the deployment strategy: the expected number of skills and workers, the roster, and which worker owns which skill. Orphan skills that no worker owns are flagged, and so are workers that claim skills that don't exist.

**3. Smoke test.** Once live, each worker is asked to do a real task, to confirm it fires and hands off correctly. A worker's own description of its team isn't trusted as the roster of record. The strategy document is.

These gates check structure and integrity. Quality scoring is a separate assessment.

## What did the monolith teach us?

For a construction contractor's estimating team, an earlier version put all the estimating knowledge into one large skill. It answered domain questions and also tried to perform each step of the tender process. Within weeks it had drifted out of step with the dedicated skills for those steps. Two sources of truth meant two different answers.

The fix was to split it. Rafter, the estimating worker, now routes each request to the one skill that owns that step and stops. It keeps the domain knowledge and project history, and it enforces the guardrails. When we later built Tally, the finance worker for the same business, it followed the same pattern from day one. Both are covered in the [estimator](/articles/ai-estimator-for-construction-tenders) and [finance worker](/articles/ai-finance-worker-month-end-close) case studies.

The general lesson: a router worker plus small step skills is easier to maintain, cheaper to run and far less likely to drift. See [token-efficient AI workers](/articles/token-efficient-ai-workers) for the cost side.

## What do you do when a worker gets something wrong?

Fix the skill, not the output. When a hand-off fails, or a worker produces something I have to redo, I trace which skill fired and why. Then I update its instructions or add a gotcha.

Patching the output by hand feels faster. It isn't. The same mistake comes back next week, and the next person to use the worker hits it too.

## What does ongoing maintenance look like?

| When | What happens | Who |
|---|---|---|
| Every failure | Add a gotcha or fix the instruction; log the change | Whoever finds it |
| Monthly, months 2–3 | Check-in: tune workers, add capabilities | Digiteam with the client |
| 3, 6 and 9 months | Review: retire, merge or split skills as the work changes | Client, with a check-in available |
| Every change | New version, change log entry, integrity check | The skill owner |

## Who owns the workers after handover?

The client. The workers run in the client's own Claude account. During the project we show them how to edit skills and create new ones, starting with a client-specific skill they build themselves. The fractional CFO firm I worked with now builds its own client-specific skills.

That ownership is the point. A worker team that only its builder can maintain becomes a dependency. One the client can maintain becomes an asset.

## Where Digiteam fits

Every Digiteam setup includes the design phase, the rubric assessment, the three deployment gates and monthly check-ins through month three. At handover you get a team you own and the know-how to keep it sharp. See [how it works](/how-it-works).
