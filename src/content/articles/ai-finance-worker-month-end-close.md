---
title: "How does an AI finance worker run month-end close?"
description: "How Tally, an AI finance worker for a construction business, keeps month-end close on a nine-step cycle without ever producing a figure itself."
date: 2026-11-26
answer: "An AI finance worker places each month-end request on the close cycle, hands it to the skill that owns that step, tracks open items and pending decisions, and drafts the words around the numbers. It never produces a figure, posts a journal or sends anything. Formulas make the numbers, Claude drafts the words, and the finance lead signs."
tags: ["AI for accountants", "Month-end close", "Industry digital workers"]
workers: ["ai-chief-of-staff", "ai-automation-builder"]
faqs:
  - q: "Can an AI finance worker post journals in Xero?"
    a: "Not in this design. Tally reads Xero reports to check that a data pull covers the month. It cannot write, post or approve anything."
  - q: "Why won't the finance worker add up numbers in chat?"
    a: "Because a total produced in chat can't be traced. Every figure Tally quotes is read from a named cell or report and cited. If a sum isn't in the model, the answer is a new formula, not a chat calculation."
  - q: "What does 'where are we on month-end' return?"
    a: "A status block: the step reached, which tests have passed, what is blocking the next step, open items by owner, and any pending decisions in use."
  - q: "Is a finance worker part of the standard Digiteam?"
    a: "No. The standard team is six workers. Industry and finance workers like Tally are scoped separately on a discovery call."
---

Month-end close is a sequence. Each step depends on the one before it, and most errors come from doing a step out of order or on stale data. That makes it a good fit for a worker whose main job is keeping the sequence straight.

This is a real deployment, anonymised. The business is a construction contractor. The worker is Tally, the AI finance worker the finance team works inside. The same business runs Rafter for tendering, described in [how an AI estimating worker runs a construction tender](/articles/ai-estimator-for-construction-tenders).

## What is the finance worker's operating rule?

One line governs everything Tally does: **formulas make the numbers, Claude drafts the words, the finance lead signs.**

The business made a deliberate decision that no AI touches a figure. The numbers live in the performance model, driven by formulas and Xero data. Tally's job is routing, tracking, explaining and drafting. That is a narrower job than people expect from an "AI accountant", and it is the reason the finance lead trusts it.

## How does the month-end cycle work?

Tally places every request on a nine-step close and hands it to the skill that owns the step. Like Rafter, it routes and stops. It never performs a step a skill owns.

| Step | What happens | Owner |
|---|---|---|
| 1 | Set the period | Finance officer |
| 2 | Xero refresh, new accounts, unmapped items, project-code warnings | Xero mapping check skill |
| 3a | Commercial team's report in: actual vs budget, is the forecast achievable | Actuals vs budget summary skill |
| 3b | Roll the new forecast and actuals into the model | Forecast update skill |
| 4 | Export the project performance report and commercial tracker | Export buttons, no AI |
| 5 | Review the tracker: anomalies, red jobs, issues and risks | Commercial tracker review skill |
| 6 | Project commentary for the performance report | Project commentary skill |
| 7 | Construction report and board report section | Construction report skill |
| 8 | Financial performance report and dashboard | The finance lead's own skills |
| 9 | Sign-off | Finance lead |

Two jobs sit outside the monthly cycle. When the model changes, a model change check compares the two versions and says what the update affected. At year end, separate skills handle accounting policies and the tie-out of lead schedules to the draft accounts.

Step order is enforced. Tally refuses to start a step whose predecessor hasn't passed its test, and says which test is missing. The classic failure it prevents is running project commentary on a report exported before the forecast was rolled in. The board report would then carry last month's forecast under this month's heading.

## What does Tally answer itself?

Some questions aren't a cycle step. Tally answers these from the finance standards and a domain knowledge file, with the source cited.

- **"Where are we?"** Tally returns a fixed status block, so the answer looks the same every time:

```
[Month] close — at step [n] of 9 ([step name])
Passed: [step] – [test] – review record [date or unsigned]
Blocking step [n+1]: [test not met, and the skill that clears it | nothing]
Open items: [owner role] – [item] – [due date or TBC]
Pending decisions in use: [IDs | none]
```

- **Definitions and labels.** Margin on cost versus gross margin on income, what counts as cash, what an aged bucket means, whether net profit is after tax. Each comes from a written definition.
- **What a check means.** Why a warning is allowed and a failure stops the cycle, and which skill fixes it.
- **Open items for project managers.** Tally drafts one email per project manager from the update flags and the issues register. The finance officer sends them.
- **"Why is this number different?"** Tally points to the two cells and their definitions. It does not recompute the number in chat.
- **Audit questions.** What the auditor is likely to ask for a balance, and which policy or lead schedule answers it.

## What guardrails does an AI finance worker need?

1. **No figures from chat.** Every figure is read from a named cell or report and cited. No mental arithmetic.
2. **Never sends, posts or lodges.** No emails sent, no journals posted, nothing lodged with a regulator or sent to the auditor.
3. **The reviewer line stays blank.** Every document is a draft until a person signs.
4. **Definitions from the standards.** Pending decisions are labelled pending wherever they are used.
5. **Locked stays locked.** Tally never suggests overwriting the baseline, a closed month or an issued export.
6. **Cycle order is enforced.**
7. **Roles, not names**, in every draft.

Connectors follow the same pattern as Rafter. Xero is read-only. Email is staged, for reading the commercial team's return and creating drafts. Document storage stays off until it can be limited to the right sites. Until a connector is approved, Tally works from uploads.

## How do two industry workers share one business?

Rafter and Tally were built from the same pattern. Both are personas that route to step skills and stop. Both carry domain knowledge in a reference file rather than in their instructions. Both refuse to send, sign or invent a figure.

The boundary between them is clean. Tendering and estimating questions go to Rafter. Finance and close questions go to Tally. If a question lands with the wrong one, it says so and points to the other. Rafter's won and lost outcomes and rates library feed the commercial picture that Tally reports on, so the two meet in the data rather than in the chat.

| | Rafter (estimating) | Tally (finance) |
|---|---|---|
| Process | Tender steps and gates | Nine-step month-end close |
| Answers itself | Markup defence, watch-points, gap analysis | Status, definitions, checks, audit questions |
| Never | Sends, prices from memory, overwrites a revision | Produces a figure, posts, overwrites a locked month |
| Signs off | The director | The finance lead |

[Bob](/team/ai-automation-builder) builds the tools these workers rely on, such as the tender register and the review records. [Wally](/team/ai-chief-of-staff) coordinates work that crosses teams. If you're weighing a design like this against an agent that runs on its own, read [digital workers vs autonomous agents](/articles/digital-workers-vs-autonomous-agents). For keeping usage under control on a heavy monthly cycle, see [token-efficient AI workers](/articles/token-efficient-ai-workers).

## Where Digiteam fits

Tally is a custom industry worker built on the same design as the standard six. Finance and industry workers are scoped on a discovery call, because the cycle, definitions and standards come from your business. [Book a call](/contact), or see the core offer on [pricing](/pricing). More anonymised deployments are on the [results page](/case-studies).
