---
title: Write plain-English patient prep instructions and front-desk answers
date: 2026-12-14
audience: Doctor's offices
description: How a doctor's office can turn the instructions it already gives on the phone into plain prep steps and front-desk answers, without pasting private patient information into a public AI tool.
---

> Never paste private patient health information into a public AI tool. That includes names, dates of birth, phone numbers, addresses, medical record numbers, diagnoses, medications, lab results, insurance numbers, and appointment details tied to a real person.

Use the office's general instructions, not a chart. If a sentence only makes sense with someone's private details in it, leave those details out.

## What the AI assistant is for

The front desk answers the same questions all week. What should I do before I come in? What do I bring? Where do I park? How early should I arrive?

An AI assistant can turn the office's own answers into shorter sentences. It should not invent medical advice, change a fasting rule, or rewrite a medication instruction. A clinician or the office manager reads the draft before it is posted, printed, or handed to anyone.

## Prep instructions

1. Start from the instruction staff already give on the phone.
2. Ask for short sentences and a list of what to bring and what to skip.
3. Keep times, fasting rules, and medication rules exactly as the office wrote them. Ask the assistant not to "improve" a clinical instruction.
4. Have the person who owns that instruction read it before it goes on the website, a portal, or a handout.

## Front-desk answers

Pick questions the phone staff hear most. Write the answer the office has already decided to give. Ask the assistant to make that answer easier to read, not different. If the office does not have a settled answer, do not ask the tool to invent one.

## Try this prompt

```
You are an AI assistant helping a doctor's office rewrite its own general instructions into plain English. Do not invent medical advice. Do not change times, fasting rules, or medication instructions. If I did not write a fact, leave a [blank].

If anything I paste looks like a real patient's private information (a name, date of birth, phone number, address, record number, diagnosis, medication list, lab result, or a specific appointment), stop and tell me to remove it before you draft anything.

Visit type: [visit type, with no patient name]
Our current prep instructions: [paste the office's general instructions]
Questions the front desk already answers: [question and the office's answer]

Write:
1. Prep steps in short sentences, as a list.
2. A short answer for each front-desk question, using only the answer I provided.
```

## Before anyone sees it

The person responsible for that visit type should read the draft next to the original instructions. If a clinical detail changed, put the original wording back.
