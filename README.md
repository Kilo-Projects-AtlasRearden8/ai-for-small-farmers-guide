# AI for Small Farmers: A Beginner Manual

A plain-English, local-first beginner guide for small farmers who want to use
local AI on their own computer to keep animal, equipment, and crop records,
draft supplier emails, and read regulations. No subscription, no cloud account,
and no internet needed after you download the guide. Published by
**Asdale Dynamics, LLC**.

## Who this is for

Small-scale family farmers and homesteaders (roughly 5–50 head of livestock
plus mixed vegetable crops) with limited computer experience. If you currently
carry a pocket notebook to the barn and call the county extension office with
questions, this guide is written for you.

## What is inside

- `docs/getting-started.md` — what local AI is and how to install and run it on
  your own computer, step by step
- `docs/keeping-farm-records.md` — how to keep animal, equipment, and crop
  records, with printable log sheets
- `docs/drafting-emails-and-reading-regulations.md` — how to draft supplier
  emails and read government regulations with AI help
- `site/` — a static HTML version of this guide you can open in any browser
- `src/` and `test/` — a small offline record-log helper with automated tests

## Usage

```sh
# 1. Clone or download this folder, then open it
cd ai-for-small-farmers-guide

# 2. Read the beginner guide (any Markdown reader or text editor works)
open docs/getting-started.md

# 3. Open the static HTML site in your browser
open site/index.html

# 4. Run the automated tests for the record-log helper
npm test
```

If `open` is not available on your system, double-click `site/index.html` in
your file browser instead.

## Credit

This guide is published by **Asdale Dynamics, LLC** (Dylan Asdale, Indiana),
author of *The Massive AI Manual* and publisher of dylanasdale.github.io — AI
explained "like a friend would": plain English, step by step, never
condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE.
