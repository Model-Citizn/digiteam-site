---
title: "How do you work out the ROI of an AI assistant?"
description: "A simple method for the ROI of an AI assistant: value of an hour × hours reclaimed × 4.33 weeks, with a worked example and a sensitivity table in AUD."
date: 2026-11-26
answer: "Multiply what an hour of your time is worth by the hours a week the AI assistant gives back, then by 4.33 to get a monthly value. Compare that with the cost. At $150 an hour and 9 hours a week, that is $5,846 a month, which covers a $3,000 setup in about 2.2 weeks. The hours figure is your own estimate."
tags: ["AI ROI", "Payback", "AI assistants"]
workers: ["ai-operations-assistant"]
faqs:
  - q: "What hourly rate should I use?"
    a: "Use what an hour of your time is worth: your billable rate if you would bill the reclaimed time, or the value of the work you would do instead of admin. Don't use raw salary cost."
  - q: "How many hours a week will an AI assistant save me?"
    a: "That depends on how much repeatable admin, research and drafting you hand over. Track a typical week before you start and use your own number. Test the result at a lower figure too."
  - q: "Why 4.33 weeks a month?"
    a: "52 weeks divided by 12 months is 4.33. It converts a weekly figure into an average monthly one."
---

Every AI vendor has an ROI claim. Here is the method I use, so you can run the numbers yourself with your own inputs. As a Chartered Accountant, I'd rather you trust the method than my headline.

## What's the formula?

The calculation has three inputs and one constant:

1. **Value of an hour of your time.** Your billable rate if you'd bill the reclaimed time, or the value of the work you'd do instead. Not your salary cost.
2. **Hours reclaimed per week.** Your estimate of how much time the assistant gives back.
3. **Cost.** What you pay for the assistant, including setup.
4. **Weeks per month: 4.33.** That's 52 weeks ÷ 12 months.

Monthly value = value of an hour × hours reclaimed per week × 4.33

Payback in weeks = cost ÷ (value of an hour × hours reclaimed per week)

## A worked example

Using the defaults on our [ROI calculator](/pricing):

| Input | Value |
|---|---|
| Value of an hour | $150 |
| Hours reclaimed per week | 9 |
| Weekly value | $150 × 9 = $1,350 |
| Monthly value | $1,350 × 4.33 = $5,846 |
| Annual value | $5,846 × 12 = $70,146 |
| Digiteam cost (excl GST) | $3,000 |
| Payback | $3,000 ÷ $1,350 = 2.2 weeks |

The Claude subscription is a separate monthly cost paid to Anthropic. Subtract it from the monthly value if you want a net figure.

## How sensitive is the result?

The hours figure drives everything. Here is monthly value and payback across a range of rates and hours, all against a $3,000 cost.

| Hours a week | $100/hr monthly value | $150/hr monthly value | $250/hr monthly value |
|---|---|---|---|
| 3 | $1,299 | $1,948 | $3,248 |
| 6 | $2,598 | $3,897 | $6,495 |
| 9 | $3,897 | $5,846 | $9,742 |
| 12 | $5,196 | $7,794 | $12,990 |

| Hours a week | $100/hr payback | $150/hr payback | $250/hr payback |
|---|---|---|---|
| 3 | 10.0 weeks | 6.7 weeks | 4.0 weeks |
| 6 | 5.0 weeks | 3.3 weeks | 2.0 weeks |
| 9 | 3.3 weeks | 2.2 weeks | 1.3 weeks |
| 12 | 2.5 weeks | 1.7 weeks | 1.0 weeks |

Even at the conservative end, 3 hours a week at $100 an hour, payback is about ten weeks.

## How do you estimate hours reclaimed honestly?

This is the number people inflate. To get a defensible figure:

1. **Track one normal week.** Log time spent on email triage, meeting prep, research, first drafts, formatting and chasing follow-ups.
2. **Mark what is repeatable.** Work that follows a pattern each time is what an AI assistant handles well.
3. **Assume you keep the review.** You still read and approve the output. Count only the time saved after your review.
4. **Haircut it.** Take your estimate and test the result at half. If it still pays back, the decision doesn't depend on optimism.

## What should the hourly rate really be?

Use the value of the time, not its cost. If you're a consultant billing $200 an hour and you'd fill reclaimed hours with client work, $200 is the right figure. If you wouldn't bill the hours, use the value of what you'd do instead: business development, strategic work, or simply not working evenings.

Don't use salary divided by hours. That measures what the time costs your employer, not what it's worth.

## Should you count the Claude subscription?

Yes, if you want a net figure. The subscription is a monthly cost paid to Anthropic, separate from the setup fee, and it continues after the project ends. Check Anthropic's pricing page for the current amount on the plan you choose, then subtract it from the monthly value.

For most people the subscription is small next to the monthly value of even a few reclaimed hours. Run it through the formula anyway, so the decision rests on the net number.

## What doesn't the formula capture?

Some benefits are real but hard to price:

- Walking into meetings prepared
- Compliance questions answered instead of parked
- Fewer follow-ups slipping
- Less context-switching

I leave those out of the calculation. If the numbers work without them, they're upside.

## Where Digiteam fits

Digiteam is $3,000 + GST for the whole three-month project. Try your own numbers in the [ROI calculator on the pricing page](/pricing), then see [how it works](/how-it-works).
