# Keeping Animal, Equipment, and Crop Records

Good records answer the questions that cost you time and money when you cannot
remember the answer: When was Bessie last vaccinated? Which tractor is due for
an oil change? Which field did we plant sweet corn in last year? This chapter
shows how to use local AI to turn barn-scribble notes into clean records, and
it includes printable log sheets you can print and hang in the barn or machine
shed.

This chapter links to the next chapter on emails and regulations:

- docs/drafting-emails-and-reading-regulations.md

## Why records matter on a small farm

A pocket notebook works fine in the moment, but notebooks get rained on, lost
in the machine shed, and are hard to search. When the vet asks when a cow was
last bred, or a buyer asks what variety of squash you grew and when you
planted it, you want an answer in seconds, not a half-hour hunt through
scribbled pages.

You do not need fancy software. A plain text file on your computer, printed out
and kept in a clipboard in the barn, is enough. This chapter shows you how to
create those files using local AI, then print them.

## Using AI to turn notes into records

The trick is to give the AI a fixed format and paste your messy notes into the
prompt. Here is a prompt template for animal records. Copy it into Ollama
(`ollama run llama3.2`) and fill in your own details:

```
Turn these barn notes into a clean animal health record using this format:

Animal: <name>
Breed: <breed>
Date of birth: <date>
Last bred: <date>
Last vaccinated: <date>
Next vaccination due: <date>
Notes: <notes>

Here are my notes: <paste your scribbled notes here>
```

Example: your notes say "Bessie Jersey cow born spring 2023, vaccinated
mid-January 2026, bred early November, due to calf in August." Paste that in
place of `<paste your scribbled notes here>` and the AI will fill in the
format, guessing reasonable dates where your notes are vague. Always double
check dates against your own calendar before printing.

For equipment, use this template:

```
Turn these notes into a clean equipment maintenance record using this format:

Equipment: <name>
Type: <type>
Identification number: <id>
Last service: <date>
Next service due: <date>
Notes: <notes>

Here are my notes: <paste your notes here>
```

For crops:

```
Turn these notes into a clean crop record using this format:

Field: <field name>
Crop: <crop and variety>
Date planted: <date>
Expected harvest: <date>
Notes: <notes>

Here are my notes: <paste your notes here>
```

## Printable log sheets

Print the pages below, staple them to a clipboard, and keep one in the barn,
one in the machine shed, and one by the kitchen table. Fill them out by hand
during the day, then once a week copy them into your computer using the AI
templates above.

### Animal health log

```
============================================================
ANIMAL HEALTH LOG
Farm: ________________________  Month: ____________  Year: ____

Date | Animal ID | Name | Observation | Action taken | Follow-up
-----|-------------|------|-------------|--------------|---------
     |             |      |             |              |
     |             |      |             |              |
     |             |      |             |              |
     |             |      |             |              |
     |             |      |             |              |

Vaccinations this month:
______________________________________________________________
______________________________________________________________

Breeding / due dates:
______________________________________________________________
______________________________________________________________

============================================================
```

### Equipment maintenance log

```
============================================================
EQUIPMENT MAINTENANCE LOG
Month: ________________________  Year: ____

Equipment | Last service | Next service due | Oil/filter | Notes
----------|--------------|------------------|------------|------
          |              |                  |            |
          |              |                  |            |
          |              |                  |            |
          |              |                  |            |

Repairs needed:
______________________________________________________________
______________________________________________________________

============================================================
```

### Crop planting log

```
============================================================
CROP PLANTING LOG
Year: ____

Field | Crop and variety | Date planted | Expected harvest | Notes
------|------------------|--------------|------------------|------
      |                  |              |                  |
      |                  |              |                  |
      |                  |              |                  |

Soil amendments / fertilizer used:
______________________________________________________________
______________________________________________________________

============================================================
```

## A small offline helper tool

This manual includes a tiny command-line helper under `src/farm-log.js` that
formats records into printable lines. It requires nothing to install beyond
Node.js (which many computers already have), and it works entirely offline.
You do not need to use it — the printable sheets above work fine on paper —
but it is there if you want to experiment.

To try it:

```sh
node -e "
const { addAnimalRecord, formatPrintableLog } = require('./src/farm-log.js');
const records = [];
addAnimalRecord(records, {
  id: 'A1',
  name: 'Bessie',
  breed: 'Jersey',
  birthDate: '2023-04-10',
  lastBred: '2025-11-02',
  lastVaccinated: '2026-01-15',
  notes: 'Calved twice, healthy.'
});
console.log(formatPrintableLog(records));
"
```

You can also run the automated tests for this helper:

```sh
npm test
```

## Keeping records over time

Pick one day a week as "record day" — Saturday morning over coffee works well
for many farms. Spend fifteen minutes copying the week's barn notes into your
computer or into the printable sheets. Back up your computer files to a USB
drive once a month. If you ever stop using the computer, the paper sheets in
the barn are still there.

## Common questions

Q: Do I need a computer at all?
A: No. The printable log sheets work entirely on paper. The computer and AI
are there to make the records neater and easier to search, not to replace the
paper.

Q: What if my handwriting is hard to read later?
A: Write clearly in block letters, and copy the sheet into the computer within
a few days while you still remember what you wrote.

Q: Can one notebook cover everything?
A: Yes. Use one section for animals, one for equipment, and one for crops,
or keep three separate clipboards — whatever fits your barn routine.

Q: How long should I keep records?
A: At least several years for animal health and equipment service, and
multiple seasons for crops so you can compare year to year.

## Where to go next

Now that you can keep records, the next chapter shows how to draft supplier
emails and read regulations using the same local AI:

- docs/drafting-emails-and-reading-regulations.md — supplier emails and
  regulation reading

The static HTML site includes the same content in your browser:

- site/index.html

## Quick-reference prompt card

Copy and paste these into Ollama (`ollama run llama3.2`), then fill in your own
details. All of them work offline on your own computer.

**Animal record:**
```
Turn these barn notes into a clean animal health record using this format:

Animal: <name>
Breed: <breed>
Date of birth: <date>
Last bred: <date>
Last vaccinated: <date>
Next vaccination due: <date>
Notes: <notes>

Here are my notes: <paste your scribbled notes here>
```

**Equipment record:**
```
Turn these notes into a clean equipment maintenance record using this format:

Equipment: <name>
Type: <type>
Identification number: <id>
Last service: <date>
Next service due: <date>
Notes: <notes>

Here are my notes: <paste your notes here>
```

**Crop record:**
```
Turn these notes into a clean crop record using this format:

Field: <field name>
Crop: <crop and variety>
Date planted: <date>
Expected harvest: <date>
Notes: <notes>

Here are my notes: <paste your notes here>
```

## Plain-English glossary

- **Breed:** The kind of animal, such as Jersey, Holstein, or Angus.
- **Vaccination:** A shot that protects an animal from a specific disease.
- **Field:** A named area of land where you grow crops, such as "North Field."
- **Variety:** The specific type of a crop, such as "sweet corn" or "Yukon Gold
  potatoes."
- **Record:** A written entry that captures what happened, when, and with which
  animal, piece of equipment, or field.

## Credit

Published by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.
