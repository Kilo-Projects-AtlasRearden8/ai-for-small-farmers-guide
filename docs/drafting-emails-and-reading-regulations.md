# Drafting Supplier Emails and Reading Regulations

This chapter shows how to use local AI to write clear, polite emails to seed,
feed, and equipment suppliers, and how to turn government regulations into
plain English you can act on. It builds on the record-keeping habits in the
previous chapter:

- docs/keeping-farm-records.md — animal, equipment, and crop records

## Drafting supplier emails

You do not need to be a good writer to send a professional supplier email. You
just need to tell the AI who you are, what you want, and when you need it.
Here is a template you can copy into Ollama (`ollama run llama3.2`):

```
Write a short, polite email from a small farmer to a supplier. Use plain
English. Include:

- My name: <your name>
- My farm: <farm name>
- What I want to order or ask about: <item or question>
- Quantity or size: <quantity>
- When I need it: <date>
- How I will pay or pick it up: <payment or pickup>
- My phone number: <phone>
- My email: <email>

Keep it under 150 words and end with a simple thank-you.
```

Example filled in:

- My name: Dylan Asdale
- My farm: Asdale Family Farm
- What I want to order or ask about: 40 bags of 16% dairy feed
- Quantity or size: 50-pound bags
- When I need it: before Friday, March 13
- How I will pay or pick it up: I will pick it up and pay by check
- My phone number: (555) 123-4567
- My email: dylan@example.com

The AI will produce a draft like this:

```
Subject: Dairy feed order — pickup before March 13

Dear Asdale Feed & Seed,

My name is Dylan Asdale from Asdale Family Farm. I would like to order 40
bags of 16% dairy feed in 50-pound bags, and I would like to pick them up
before Friday, March 13. I will pay by check at pickup.

You can reach me at (555) 123-4567 or dylan@example.com.

Thank you,

Dylan Asdale
```

Always read the draft carefully before sending. Check that prices, quantities,
and dates are right, and remove any personal information you do not want to
share. The AI might invent a supplier name or address if you do not give it
one, so fill in those details yourself.

You can use the same pattern for:

- Asking for a price quote on hay or seed
- Requesting a repair visit for equipment
- Canceling or rescheduling a delivery
- Introducing yourself to a new supplier

## Reading regulations with AI

Government regulations are written in formal language that is hard to read.
Local AI can summarize them in plain English, but it can also miss details or
misstate a rule. Always treat an AI summary as a starting point, and confirm
anything important with your county extension office, your veterinarian, or a
qualified professional.

Use this template:

```
Summarize this regulation in plain English for a small farmer. Explain:
1. Who this rule applies to
2. What the farmer must do
3. Important dates or deadlines
4. Penalties, if any, written plainly

Paste the regulation text below:
<paste regulation text here>
```

Example: you copy a page of USDA livestock transport rules into the prompt.
The AI might answer:

- Who it applies to: Farmers moving cattle, sheep, or goats across state
  lines.
- What you must do: Use an approved trailer, keep animals separated by
  species, and carry a health certificate signed by a veterinarian within 30
  days of travel.
- Deadlines: Health certificates expire after 30 days; renew before each trip.
- Penalties: Fines can apply if animals are transported without paperwork.

The AI summary tells you what to look for, but you should still read the
original regulation or call your extension office before you load the trailer.

Regulations you might look up include:

- Livestock transport and health certificates
- Pesticide application and record keeping
- Egg grading and sales rules at farmers markets
- Cottage food laws for home-baked goods
- Raw milk sales rules in your state

Your state department of agriculture and your county extension office are the
best places to find the exact rules that apply to your farm.

## What AI should not do here

This guide is educational, not legal advice. Do not use AI output as a
substitute for a lawyer, a veterinarian, or a government inspector. When money,
animal health, or legal compliance is at stake, verify with a qualified
professional.

Also, never paste private information you want to keep secret — although local
AI runs on your own computer, it is still good habit to treat drafts as
working papers, not final documents.

## Printable email draft sheet

Print this and keep it by the computer so you always have the information the
AI needs:

```
Supplier email worksheet
Date: ______________
Supplier: _________________________________________________
Contact person: ___________________________________________
Phone: ____________________  Email: _______________________

I am ordering / asking about: _______________________________
Quantity / size: ____________________________________________
I need it by: _____________________________________________
I will pay by / pick up: ___________________________________
My farm name: _____________________________________________
My phone: ____________________  My email: __________________

Special notes: ____________________________________________
____________________________________________________________
```

## Common questions

Q: Can the AI write the whole email for me?
A: It can write a draft, but you should read it and fill in real prices,
dates, and addresses before sending. Treat it as a first draft, not a final
message.

Q: What if the AI gets a regulation wrong?
A: It can. Always confirm deadlines, penalties, and requirements with your
county extension office or the original regulation text.

Q: Can I use these prompts with any AI model?
A: Yes. The templates work with any local model, though smaller models may
give shorter answers.

Q: Is this legal advice?
A: No. It is educational only. When money, animal health, or legal
compliance is at stake, talk to a qualified professional.

## Where to go next

You now have the full manual: local AI setup, farm records, supplier emails,
and regulation reading. The static HTML site contains the same content and is
easy to print page by page:

- site/index.html

## Quick-reference prompt card

Copy and paste these into Ollama (`ollama run llama3.2`), then fill in your own
details. All of them work offline on your own computer.

**Supplier email:**
```
Write a short, polite email from a small farmer to a supplier. Use plain
English. Include:

- My name: <your name>
- My farm: <farm name>
- What I want to order or ask about: <item or question>
- Quantity or size: <quantity>
- When I need it: <date>
- How I will pay or pick it up: <payment or pickup>
- My phone number: <phone>
- My email: <email>

Keep it under 150 words and end with a simple thank-you.
```

**Read a regulation:**
```
Summarize this regulation in plain English for a small farmer. Explain:
1. Who this rule applies to
2. What the farmer must do
3. Important dates or deadlines
4. Penalties, if any, written plainly

Paste the regulation text below:
<paste regulation text here>
```

## Plain-English glossary

- **Regulation:** A rule written by a government agency that tells you what you
  must or must not do.
- **Extension office:** Your local county office that helps farmers with
  questions about crops, animals, and regulations. Often free to call or visit.
- **Health certificate:** A paper signed by a veterinarian stating an animal is
  healthy enough to move or sell.
- **Supplier:** A business you buy feed, seed, equipment, or other farm
  supplies from.
- **Penalty:** A fine or other consequence for breaking a rule.

## Credit

Published by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.
