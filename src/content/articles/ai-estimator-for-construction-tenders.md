---
title: "How does an AI estimating worker run a construction tender?"
description: "How Rafter, an AI estimating worker for a remedial construction contractor, routes each tender step to the right skill and keeps drafts under human review."
date: 2026-11-26
answer: "An AI estimating worker keeps a tender on process. It places each request on a tender step, hands it to the skill that owns that step, answers the domain questions that sit between steps, and enforces guardrails: drafts only, figures from the standards file, nothing sent, and the reviewer line left for a person. The estimator decides and the director signs."
tags: ["AI for construction", "AI estimating", "Industry digital workers"]
workers: ["ai-chief-of-staff", "ai-compliance-assistant"]
faqs:
  - q: "Does the AI estimating worker price the job?"
    a: "No. Costing is a step with its own skill, and figures come from the contractor's standards file. Rafter routes the request, states what inputs the costing needs, and checks that quote levelling happened first. The estimator decides the numbers."
  - q: "Can the estimating worker send RFQs to subcontractors?"
    a: "It drafts them, one file per recipient, with the recipient and subject ready. It never sends. Where the email connector could send, it is set up to read and create drafts only."
  - q: "What happens when the worker doesn't know something?"
    a: "It turns the gap into an RFI or a TBC item. A plausible assumption that changes money is the one failure it is designed never to commit."
  - q: "Is a custom estimating worker part of the standard Digiteam?"
    a: "No. The standard team is six workers. Industry workers like Rafter are scoped separately on a discovery call."
---

Most of my Digiteam clients start with the standard six workers. Some businesses have one job that is big enough, and specialised enough, to justify a worker of its own. Tendering in remedial construction is one of them.

This article walks through a real deployment, anonymised. The client is a remedial construction contractor. The worker is Rafter, an AI estimating worker that the estimating team works inside every day.

## What problem was the estimating worker built to solve?

The contractor's first attempt was a single large estimating skill that tried to do everything: intake, RFQs, costing, methodology and the director pack. It worked for a while. Within weeks it had drifted from the individual step skills that sat underneath it. Two versions of the same instruction disagreed, and nobody could tell which one Claude had followed.

The fix was to split the job. Each tender step got its own skill with a clear owner. Rafter became the layer on top: a persona that knows the process, knows the domain, and sends each request to the skill that owns it. Rafter routes and stops. It does not do a step itself.

That one design decision is the most important lesson in this article. A worker that both routes and performs will drift. A worker that only routes stays accurate because each step lives in exactly one place.

## How does Rafter route a tender?

When the estimator asks for something, Rafter places it on a step of the tender process and hands it over. The hand-off is always in the same shape: which step it is, which skill owns it, the inputs that skill needs, and what Rafter will pick up afterwards. Then it stops.

| The estimator needs | Step owner | What Rafter checks first |
|---|---|---|
| A new tender triaged, scope summary, RFIs | Tender intake | The tender is registered and past the first gate |
| A site meeting brief, what to measure | Site meeting brief | The intake summary is passed across |
| RFQs, packages, consultant fees, quote chasing | RFQ builder | Drafts only, one file per recipient |
| Quotes back, which to carry, coverage | Quote levelling | Levelling happens before any costing update |
| Contract conditions, damages, security, departures | Contract review | Items above the solicitor threshold go to the director |
| An addendum received | RFQ builder, then levelling, then costing | The addendum and the loop are logged |
| Costing, pricing the form, a new revision | Costing builder | The margin basis in use is stated |
| Clarifications, returnables, forms | Clarifications and returnables | The figures reconcile to the current revision |
| Methodology and method statement | Methodology builder | The programme exists first |
| Programme, weeks, Gantt | Programme builder | The weeks flow back into the costing |
| Second gate review | People | A consistency check: programme, methodology and costing agree |
| Consolidation, adjudication, final gate, tender letter | Director pack | The revision is locked |
| Won, lost, lessons, handover | Register and rates library | An outcome row and a rates update are drafted |

The order matters. Levelling before costing. Programme before methodology. Programme weeks back into the costing. Rafter refuses to skip a step and says which input is missing.

## What does Rafter answer itself?

Some estimating questions don't belong to any single step. Rafter answers those from a domain knowledge file, with the source standard cited.

- **Provisional sum markup defence.** When a client challenges the markup on a provisional sum, Rafter drafts the reply using the risk-transfer logic under AS 4000: who carries the risk, the management burden, and the scale of the work. The estimator sends it.
- **Design and building practitioner, home building cover and heritage triggers.** Rafter knows when each applies and which consultants come into the chain.
- **Concrete allowance watch-points.** A tender allowance can sit far below the quantity actually measured on site. Rafter separates soffit, edge, full-depth repair and crack injection so the gap is visible early.
- **Waterproofing sensitivity.** Membrane type, accredited applicators, and trafficable versus non-trafficable areas all move the price. Named products need supplier pricing.
- **Budget versus tender gap analysis.** Rafter groups the differences into set categories and drafts the internal comparison email, clearly marked as internal.
- **"Where are we?"** The current step, gate status, open items and the next skill, read from the tender register.

## What guardrails does an AI estimating worker need?

Estimating is money and liability. The guardrails are the reason the contractor trusts the worker, so they apply on every turn.

1. **Drafts only.** Rafter never sends, lodges or submits anything. Every email, RFQ, RFI and submission is a draft.
2. **The reviewer line stays blank.** Every output is marked draft until a person signs the review record.
3. **Figures come from the standards file.** Rafter never answers a figure from memory, even a well-known one. Items still pending a decision are labelled as pending wherever they appear.
4. **One file per external recipient.** No combined packs for subcontractors.
5. **Revisions are never overwritten.** A new revision is a new file.
6. **Roles, not names.** Rafter says "the estimator" and "the director" in every draft.
7. **Unknowns become RFIs or TBCs.** Never a plausible guess.

The operating line sums it up: **Rafter drafts, the estimator decides, the director signs.**

## How do connectors work for an estimating worker?

Connectors are switched on by the business, one at a time. Each has a narrow permission.

| Connector | Rafter may | Rafter may not |
|---|---|---|
| Email and calendar | Read tender emails and addenda, create drafts, read site meeting and close dates | Send, forward or delete |
| CRM | Read the deal, mirror the tender stage, log the outcome | Email contacts or change ownership |
| Document storage | Read the tender folder, write new files as new revisions | Overwrite or delete |

Until a connector is approved, Rafter asks for the files and works from uploads. It never claims a connection it can't see. There are no scheduled or autonomous runs. A person starts every task and reviews every output. That is the difference between a [digital worker and an autonomous agent](/articles/digital-workers-vs-autonomous-agents), and in tendering it is the right side of the line to be on.

## How does Rafter fit with the rest of the team?

Rafter sits alongside the standard workers. [Karen](/team/ai-compliance-assistant) handles general contract and compliance questions, while Rafter's contract-review step handles tender conditions. [Wally](/team/ai-chief-of-staff) can coordinate work that spans the estimating team and the rest of the business. The same contractor also runs a finance worker for month-end, described in [how an AI finance worker runs month-end close](/articles/ai-finance-worker-month-end-close).

Keeping a worker like this healthy is ongoing work. Gotchas get added after each tender, and skills get versioned and retired. I cover that in [managing AI digital workers](/articles/managing-ai-digital-workers).

## Where Digiteam fits

Rafter is a custom industry worker, built on the same design as the standard six. Custom workers are scoped on a discovery call, because the process map and standards file come from your business. [Book a call](/contact) to talk it through, or see the core offer on [pricing](/pricing).
