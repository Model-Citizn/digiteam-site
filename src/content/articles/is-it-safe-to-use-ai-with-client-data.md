---
title: "Is it safe to put client data into an AI assistant in Australia?"
description: "General guidance for Australian advisors on the Privacy Act, APPs and confidentiality when using AI with client data, and the controls that matter."
date: 2026-11-26
answer: "It can be, if you set it up deliberately. Use an appropriate account, configure its privacy settings, share only the data each task needs, limit what connectors can reach and approve anything before it leaves. You also need to meet the Privacy Act and your professional confidentiality obligations. This article is general information, not legal advice."
tags: ["Privacy Act", "AI and client data", "Compliance"]
workers: ["ai-compliance-assistant"]
faqs:
  - q: "Does the Privacy Act apply to my use of AI?"
    a: "If your business is covered by the Privacy Act, the Australian Privacy Principles apply to personal information you handle, including information you put into AI tools. Some small businesses are exempt, but contracts and professional obligations often require the same care. Get advice for your situation."
  - q: "Can Anthropic train on my client data?"
    a: "Claude's privacy settings control whether your chats can be used to improve Anthropic's models, and the options depend on your plan. Check the current settings for your plan and set them deliberately."
  - q: "Does Digiteam store my client data?"
    a: "No. Your workers run inside your own Claude account and connect to your tools with your permission. We don't host your data."
  - q: "Is this legal advice?"
    a: "No. This is general information. Speak to a lawyer about your own obligations."
---

**General information only.** This isn't legal advice. Your obligations depend on your business, your clients and your contracts. Speak to a lawyer about your situation.

I'm a Chartered Accountant, and this is the question I get from almost every advisor who is serious about AI. The short version: the risk is manageable, but only if you make deliberate choices about how the AI is set up.

## Which rules apply?

Three layers usually apply to an Australian advisor.

1. **The Privacy Act 1988 and the Australian Privacy Principles (APPs).** If your business is covered, the APPs govern how you collect, use, disclose and secure personal information. Putting client information into an AI tool is a use, and potentially a disclosure, of that information. APP 6 (use and disclosure), APP 8 (cross-border disclosure) and APP 11 (security) are the ones to read first.
2. **Your professional obligations.** Chartered Accountants are bound by APES 110, which requires confidentiality of client information. Other professions have their own codes. Those obligations apply whatever the tool.
3. **Your contracts.** Engagement letters, NDAs and client data agreements may restrict where client data can go. Some clients will have their own AI policies.

## What about the small-business exemption?

Some businesses with annual turnover of $3 million or less are exempt from the Privacy Act. Don't build your AI practice on that exemption. It has exceptions, it doesn't override your professional or contractual obligations, and clients increasingly expect privacy-grade handling regardless. Privacy reform is also an active area, so check the current position.

## What controls actually reduce the risk?

| Control | What to do | Why it matters |
|---|---|---|
| Account type | Use a business-grade account you control, never a personal free account | You need control over settings, billing and access |
| Privacy settings | Check whether chats can be used to improve models and set it deliberately | This is the setting most people never look at |
| Data minimisation | Give each task only the data it needs; remove identifiers where you can | Less data in means less data at risk |
| Connector permissions | Connect only the mailboxes, folders and systems each worker needs | Limits what any one worker can reach |
| Approval before sending | Workers draft; you approve anything sent to a client or third party | Prevents an error leaving your business |
| Retention | Delete chats and files you no longer need | Reduces what is held over time |
| Client disclosure | Tell clients you use AI tools and how, in your engagement terms | Meets expectations and avoids surprises |

## Is cross-border disclosure a problem?

AI providers often process data outside Australia. Under APP 8, if you disclose personal information to an overseas recipient, you may remain accountable for how it is handled. Read your provider's terms on data processing and location, and record the basis on which you are comfortable using it. This is a question to take to a lawyer if you hold sensitive information.

## What should never go into an AI tool?

Even with good controls, some information deserves extra caution:

- Tax file numbers and government identifiers
- Health information and other sensitive information under the Privacy Act
- Information a client has asked you not to share
- Anything a contract says must stay within specified systems

If a task needs that information, ask whether it can be done with it removed or masked.

## How do Digiteam workers handle this?

Your workers run in your own Claude account. We don't host or hold your data. During setup we:

- Walk you through Claude's privacy settings and set them the way you want
- Connect only the tools each worker needs
- Build approval steps into each worker so nothing goes out without your sign-off
- Set up [Karen, the compliance worker](/team/ai-compliance-assistant), to flag privacy questions as you go

Karen is not a lawyer. It gives you a risk-rated first read and tells you when to get formal advice.

## Where Digiteam fits

Privacy and permissions are part of the build session, not an afterthought. See [how it works](/how-it-works), or book a call to talk through your situation before you commit.
