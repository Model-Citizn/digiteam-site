---
title: "What does an eight-worker AI team look like in an agency?"
description: "How a marketing agency turned two batches of overlapping Claude skills into an eight-worker AI team with 64 skills, audit gates and planned check-ins."
date: 2026-11-26
answer: "In this agency, eight AI workers share 56 capability skills: a chief of staff, plus marketing, SEO, growth, tech, operations, QA and accounts. Each worker owns a lane and the chief of staff coordinates them. The team was built by auditing the agency's own skills, matching them to job descriptions, removing duplicates and deploying in stages."
tags: ["AI for agencies", "AI digital workers", "Industry digital workers"]
workers: ["ai-chief-of-staff", "ai-operations-assistant"]
faqs:
  - q: "Can an agency keep the skills it has already built?"
    a: "Yes. This agency's existing skills were the starting point. Each was assessed, fixed or merged, then assigned to a worker. Nothing was thrown away without a reason."
  - q: "Why start with the operations worker?"
    a: "Because inbox triage, meeting prep and scheduled briefs pay back from day one, and they show the founder how the workers behave before the creative workers go live."
  - q: "Should an agency run an outbound autonomous agent alongside its workers?"
    a: "This agency weighed it and preferred one system. If you add an agent, decide which worker owns that lane first, so you don't run two systems that overlap."
  - q: "How many workers does an agency need?"
    a: "It depends on the roles you have and want. This team has eight because the agency mapped eight roles. The standard Digiteam is six."
---

The standard Digiteam is six workers. A marketing agency I worked with ended up with eight, because it already had skills, roles and clients that didn't fit the standard shape. This is that deployment, anonymised.

## Where did the agency start?

The founder had already built a library of Claude skills, in two batches. That's a good problem to have. It also came with the usual issues:

- Skills overlapped, so two could fire for the same request.
- Some were oversized and tried to do several jobs.
- Creative outputs drifted between chats, because each chat started from a slightly different place.
- The founder was short on capacity, which is why the skills existed in the first place.

The brief was a team the agency could rely on every day, and eventually one it could offer to its own clients.

## How were the existing skills assessed?

Every skill went through the assessment rubric we use before any deployment. The rubric looks at four things:

| Test | What it catches |
|---|---|
| Triggers | Does the skill fire on the right requests, and only those? |
| Boundaries | Does it say what it won't do and where that work goes? |
| Gotchas | Does it record the failures already seen, so they don't repeat? |
| Scoping tests | Does it behave on edge cases and on requests that belong elsewhere? |

The output was a consolidated workbook: one row per skill, a verdict, and a recommended fix. The founder cross-checked it against the agency's own list so nothing went missing.

The assessment also showed which capabilities were already strong and which needed work, and that shaped what we built first.

## How do skills become workers?

A worker is a persona that owns a lane and coordinates a set of clean, non-overlapping skills. The design step decides which skills belong to which worker.

The agency's way in was job descriptions. The founder sent descriptions for the agency's current roles and the roles it wanted. We matched skills to those roles, removed duplicates and identified gaps. That produced the roster.

| Worker | Lane |
|---|---|
| Cleo, chief of staff | Routes work, sequences multi-step jobs, holds status across the team |
| Maya, marketing | Campaign and content work for clients |
| Sol, SEO | Search and content optimisation |
| Gus, growth | Pipeline and business development |
| Tess, tech | Builds, sites and integrations |
| Oli, operations | Inbox, meetings, briefings and admin |
| Remy, QA | Reviews creative and UX before it goes out |
| Ada, accounts | The agency's own financial admin |

The final library is 64 skills: 56 capability skills plus the 8 workers themselves. Each capability skill belongs to exactly one worker. A skill with no owner is a gap to fix, and an owner pointing at a skill that doesn't exist is a gap of a different kind. The audit gates check for both.

## Which worker went live first?

Oli, the operations worker. Inbox triage, meeting prep and scheduled daily and weekly briefs. It's the lowest-risk worker and it pays back immediately.

Scheduled briefs run through Claude's Cowork, which keeps a persistent workspace and runs tasks on a schedule. One practical catch: the computer running Cowork has to be on for scheduled tasks to fire. Small details like that are why the operating manual matters.

Once Oli was settled, Cleo took over coordination. Instead of the founder copying output between chats, the founder asks Cleo, and Cleo hands each piece to the right worker. Remy sits at the end of creative work, checking for the problems the founder had flagged, such as too many calls to action.

## How do you stop creative work drifting?

Drift was the founder's biggest frustration. The fix was to move design work out of chat and into Claude Design, with a design system per client. Each client's colours, type and components live in one place, with versions. Workers make targeted edits to a versioned design instead of regenerating it from a prompt.

## How was the team delivered?

The whole team came as one agency-branded Claude plugin, with three things alongside it:

1. **An operating manual in Word**, so the founder can edit it, add questions and extend it as the skills grow.
2. **A test case to run on day one**, so the founder sees every worker fire before relying on it.
3. **A team debate**, where several workers argue a problem from their own angles. It's the fastest way to see how the roles differ.

The deployment passed audit gates before and after it went live. Before: no skill lost content against the master library, and the deployed set matched the strategy, with no orphans. After: a smoke test confirming each worker fires in the live environment.

## What happens after go-live?

Deployment isn't the end. Workers are version-controlled and change as the agency uses them. We agreed check-ins at three, six and nine months to tune workers, add skills and retire ones that no longer earn their place. I cover that rhythm in [managing AI digital workers](/articles/managing-ai-digital-workers).

The founder also weighed adding a separate outbound agent that would prospect on its own. The question was the right one: where does that agent's lane end and the team's begin? The founder's preference was one system rather than two. The [difference between digital workers and autonomous agents](/articles/digital-workers-vs-autonomous-agents) is mostly about who starts each task and who approves the output, and that is worth settling before adding either.

The agency now presents the modular approach to its own clients. That's a strong signal the design is understandable, which matters as much as whether it works. With eight workers, the [token-efficient habits](/articles/token-efficient-ai-workers) matter too.

## Where Digiteam fits

The standard Digiteam is six workers, including [an operations worker](/team/ai-operations-assistant) and [a chief of staff](/team/ai-chief-of-staff). Larger or industry-specific rosters like this one are scoped on a discovery call. [Book a call](/contact), see [pricing](/pricing), or read more on the [results page](/case-studies).
