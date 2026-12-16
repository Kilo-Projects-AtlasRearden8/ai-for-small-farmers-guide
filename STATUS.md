STATUS
======

What was built
--------------
A beginner manual and static HTML site for small farmers using local AI to
keep animal, equipment, and crop records, draft supplier emails, and read
regulations. Published by Asdale Dynamics, LLC.

Files created:
- idea.md              - Step 0 idea record with VERDICT: BUILD
- README.md            - Guide overview with a Usage section (copy-paste commands)
- LICENSE              - MIT License, copyright "Copyright (c) 2026 Asdale Dynamics, LLC"
- package.json         - npm project; "npm test" runs node --test
- src/farm-log.js      - Small offline record-log helper (animal, equipment, crop records, printable lines)
- test/farm-log.test.js - Automated tests for the helper (9 tests, all pass)
- docs/getting-started.md        - Installing and running local AI (Ollama)
- docs/keeping-farm-records.md   - Animal, equipment, and crop records + printable log sheets
- docs/drafting-emails-and-reading-regulations.md - Supplier emails + reading regulations
- site/index.html      - Static HTML site home page (self-contained getting-started steps)
- site/records.html    - Printable log sheets in HTML (inline content)
- site/emails.html     - Email templates and regulation-reading prompts (inline content)
- site/style.css       - Site stylesheet
- STATUS.md            - This file

How to run it
-------------
1. Open the folder:
     cd ai-for-small-farmers-guide
2. Read the guide in any text editor, starting with docs/getting-started.md.
3. Open the static site in a browser:
     open site/index.html   (or double-click site/index.html)
4. Run the automated tests for the record-log helper:
     npm test
5. To use the local AI described in the guide, install Ollama from ollama.com
   and run: ollama run llama3.2

Verification results
--------------------
- Automated tests: 9 tests, 9 pass, 0 fail (node --test via npm test, runs offline)
- Guide docs: 3 real Markdown docs, 3929 words total (requirement: 3+ docs, 3000+ words)
- Local links: all doc-to-doc and site-to-doc links are relative (e.g. ../docs/getting-started.md,
  style.css) and resolve to existing files when the folder is opened locally
- README: Usage section present with copy-paste commands; Asdale Dynamics, LLC credited; MIT LICENSE
  present with exact copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
- No .github/workflows files, no secrets, no API keys, no personal data, no stubs or TODOs
- Static HTML site: index.html, records.html, and emails.html contain inline content so the site
  is usable offline without opening Markdown source

Known gaps
----------
- The record-log helper (src/farm-log.js) holds records in memory only; it is a demonstration tool,
  not a persistent database.
- The HTML site links to the Markdown docs; those links work as local file links but render Markdown
  source unless your browser/editor renders Markdown.
- Ollama itself is not bundled; the user must download it once (with internet) per the getting-started
  guide.
- Printable log sheets are designed to be printed from the browser or text editor; no built-in print
  button was added to keep scope small.
