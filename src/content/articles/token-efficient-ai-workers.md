---
title: "How do you keep AI digital workers token-efficient?"
description: "How Lance Rubin keeps a seven-worker AI team inside Claude's usage limits: a pre-flight check, cheaper alternatives, batching and small, focused workers."
date: 2026-11-26
answer: "Treat usage as a budget. Before any heavy job, classify it, estimate the burn, check the time of day, look for a cheaper way to get the same result and only then go. Keep workers small and focused, cache reference files in Projects, batch changes instead of iterating, and use the lighter model for routine work."
tags: ["Claude", "Token efficiency", "AI digital workers"]
workers: ["ai-automation-builder", "ai-chief-of-staff"]
faqs:
  - q: "What uses up Claude's usage limit fastest?"
    a: "In my experience, repeated edits to the same artifact, deep research runs, large file builds and long chains of tool calls. Each edit to an artifact re-sends its full context, so a few rounds of tweaks can cost as much as a major build."
  - q: "Do Claude chat, Claude in Excel and Claude Code share one limit?"
    a: "In my use they draw on the same pool. Heavy work in Excel or Code earlier in the day leaves less room in chat, so I factor that in before starting something big."
  - q: "Should I always use the most capable model?"
    a: "No. I use the lighter model for routine drafting and admin, and save the most capable model for the hard 20% of work where the extra reasoning changes the result."
  - q: "Are the units in this article official Anthropic numbers?"
    a: "No. They're my own rule-of-thumb units for comparing tasks against each other. Check Anthropic's documentation for your plan's actual limits."
---

When you run seven workers across four businesses, the binding constraint isn't the quality of the model. It's the session limit. Run out mid-task before a workshop or a client deliverable and the whole day bends around it. So I treat usage like a budget, with a check before every large spend.

## What is the pre-flight check?

Before any heavy job, a skill I built runs a short pre-flight. It costs almost nothing and regularly saves a large share of a session. It has five steps:

1. **Classify the task.** Artifact build, artifact edit, file generation, deep research, long agentic chain or multi-file analysis.
2. **Estimate the burn** in rule-of-thumb units, against my plan.
3. **Adjust for time of day.** In my experience, usage seems to burn faster at certain times. I note my own peak and off-peak hours and defer heavy work when it isn't urgent.
4. **Propose cheaper alternatives.** At least two: one that changes the shape of the task and one that changes the model, timing or output format.
5. **Wait for go.** Nothing heavy starts until I've chosen.

Every decision is logged, so I can look back at which task types cost the most and how often I overrode the advice.

## What are the three modes?

| Mode | Behaviour | When I use it |
|---|---|---|
| Aggressive | Full pre-flight every time, waits for go | New task types, high-stakes deliverables |
| Advisory | One-line estimate, then proceeds unless I object | Established patterns |
| Silent | Logs only, speaks up when a job looks very large | Routine work I trust |

After every ten logged pre-flights the skill checks how often I overrode it. If I mostly proceeded anyway, it suggests stepping down a mode. The point is to be useful, not noisy.

## How do I compare tasks?

These are my own rule-of-thumb units, calibrated so an hour of ordinary chat is 20. They're for comparing tasks with each other. They aren't Anthropic figures or plan limits.

| Task | My units | Why |
|---|---|---|
| An hour of plain chat | 20 | Baseline |
| An hour of document Q&A | 35 | Scales with the file |
| Building an artifact | 75 | One-off, if planned first |
| Each edit to an artifact | 90 | Re-sends the full artifact every time |
| Generating a deck, workbook or document | 80 | Heavy tool use |
| A deep research run | 120 | The single most expensive thing I do |
| A single web search | 25 | Far cheaper than deep research |

The surprise for most people is the artifact row. Editing is more expensive than building.

## What is the artifact iteration spiral?

It's the most common reason I've seen people hit the limit mid-task. You build an artifact, then ask for a small change, then another, then another. Each round re-sends the whole artifact. Three rounds on a large one can cost as much as a deep research run.

The fix is simple. When two or more changes are pending, batch them into one message. Better still, write the full list of changes in plain text first, then do one clean rebuild.

## What other habits save the most?

**Cache reference files in Projects.** Standards, templates and examples go into a Claude Project once. Every chat in that Project can use them without uploading again.

**Match the model to the job.** Routine drafting, admin and summaries go to the lighter model. The most capable model is for the hard 20% where the extra reasoning changes the result.

**Search before you research.** A normal web search answers most factual questions. Escalate to deep research only when it doesn't.

**Choose a lighter output.** A static page or a Markdown summary instead of a live interactive build, when interactivity isn't needed. One workbook with several sheets instead of several files.

**Reuse before rebuilding.** Find the earlier chat or the existing template instead of generating the same thing again.

**Remember the shared pool.** In my use, chat, Claude in Excel, Claude Code and the desktop app draw on the same allowance. A heavy Excel session in the morning means less room for a big chat build in the afternoon.

## Why do small workers use fewer tokens?

This is the design point that matters most for a team. Each of my workers, and every worker I build for clients, follows a route-and-stop rule. A worker places the request on a process step, hands it to the one skill that owns that step, and stops.

That keeps context small. A month-end question to Tally, the finance worker I built for a construction business, loads the finance standards and the one skill for that step, not every finance skill at once. A tender question to Rafter, the estimating worker, works the same way.

| Design | Context loaded per request | Effect |
|---|---|---|
| One large all-purpose skill | Everything, every time | High burn, and it drifts out of date |
| Router worker plus step skills | The router and one step skill | Lower burn, easier to maintain |

The same design that saves tokens also makes the workers more reliable. More on that in [how to manage and maintain digital workers](/articles/managing-ai-digital-workers).

## Where Digiteam fits

Every Digiteam setup includes the route-and-stop design, Projects set up to cache your reference files and guidance on which model to use for which job. We also help you choose the right Claude plan in the discovery session. See [pricing](/pricing) or the [Claude Pro vs Max guide](/articles/claude-pro-vs-max-for-consultants).
