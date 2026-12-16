# Getting Started with Local AI on the Farm

This guide walks you through running artificial intelligence on your own
computer, with no monthly subscription, no cloud account, and no internet
needed after the software is installed. It is written for small farmers and
homesteaders who are comfortable with a pocket notebook but new to AI. You do
not need to be a programmer, and you do not need a powerful computer.

## What "local AI" means

Most AI tools you hear about run on someone else's computer. When you type a
question into a web chatbot, your words travel over the internet to a company's
servers, are processed there, and an answer comes back. That works fine for
many people, but it means your data leaves your farm, you need an internet
connection to use it, and the service can change its price or rules at any
time.

Local AI is different. The AI model is a file that lives on your own computer.
A small program loads that file and runs it using your computer's own memory
and processor. Nothing you type is sent anywhere. Once the model file is
downloaded, you can unplug your internet cable and the AI will still work.

This matters on a farm. Barns and machine sheds often have spotty cell service,
and you should not have to pay a monthly fee just to look up a vaccination date
or draft an email to your feed supplier.

## What you can do with it

After working through this manual, you will be able to:

- Ask the AI to turn a few scribbled notes into a clean animal health record
- Draft polite, professional emails to seed, feed, and equipment suppliers
- Get a plain-English summary of a government regulation so you know what it
  actually asks of you
- Print out log sheets for animals, equipment, and crops to hang in the barn
  or machine shed

Everything in this guide is educational. It is not legal advice, and it is not
veterinary advice. When a regulation or animal health decision matters, check
with your county extension office, your veterinarian, or a qualified
professional.

## What you need

You need one computer. It can be Windows, macOS, or Linux. Any computer bought
in the last six or seven years will work fine. You will also need about 5 to 10
gigabytes of free disk space for the AI model file, and an internet connection
just once, to download the software and the model.

You do not need:

- A graphics card (AI models can run on your processor alone; it is slower but
  perfectly usable)
- A website or online account
- Programming experience

## Step 1: Install Ollama

Ollama is a free, open-source program that downloads and runs local AI models.
It is the simplest tool for beginners, and it is what this guide uses
throughout.

1. Go to ollama.com on your computer.
2. Click the download button for your operating system (Windows, Mac, or
   Linux).
3. Open the downloaded file and follow the installer prompts. On Windows and
   Mac, this is like installing any other program. On Linux, the installer
   will show you a terminal command to copy and paste.
4. When installation finishes, Ollama runs quietly in the background. You do
   not need to open a window to use it.

To check that it is working, open a terminal or command prompt and type:

```sh
ollama --version
```

You should see a version number printed back. If you see "command not found,"
restart your computer and try again, or visit the Ollama help page linked from
ollama.com.

## Step 2: Download an AI model

Ollama is the engine; the model is the brain. For this guide, we recommend
starting with a small, general-purpose model called `llama3.2`. It is about 2
gigabytes, runs well on ordinary computers, and is good at plain-English
writing, summarizing, and organizing notes.

In your terminal or command prompt, type:

```sh
ollama run llama3.2
```

The first time you run this, Ollama downloads the model file. That can take a
few minutes on a slow connection. After that, the model stays on your computer
and you never need to download it again unless you want to.

You will know the model is ready when your prompt changes to something like
`>>>`. Type a short test:

```
Say hello like a friendly neighbor.
```

The model should reply in a few seconds. Type `/bye` to exit.

If your computer is older or has very little memory, try a smaller model
instead:

```sh
ollama run phi3.5
```

`phi3.5` is even smaller (about 2 gigabytes) and works well for simple writing
tasks.

## Step 3: Write your first prompt

A prompt is just the question or instruction you type into the AI. Good
prompts for farm record keeping are specific and plain. Instead of "help me
with farm records," try:

```
Turn these barn notes into a clean record: cow Bessie, Jersey, born April 10
2023, vaccinated January 15 2026, due to breed again in November.
```

The AI will give you a formatted record you can copy into a notebook or print
out. Throughout this manual you will find ready-to-copy prompts for animals,
equipment, crops, supplier emails, and regulations. You can paste them exactly
as written, then fill in your own details.

## Keeping your data private

Because the model runs on your computer, your farm records never leave your
machine. Ollama does not create an account for you, does not ask for your
email, and does not phone home with what you type. If you ever want to remove
the AI completely, you can uninstall Ollama and delete the model file, and
nothing remains on any server.

Back up your records just like you would paper notebooks: copy your text files
to a USB drive or an external hard drive occasionally. The AI does not store
your records for you; it only helps you write and organize them.

## Common questions

Q: Do I have to leave my computer on all the time?
A: No. You only turn it on when you want to use the AI. When you close
Ollama, nothing runs in the background.

Q: Will this work on an old laptop?
A: Yes, if it was made in roughly the last six or seven years. Small models
like llama3.2 or phi3.5 run on the processor alone; they are slower on older
machines but still usable.

Q: Can I use this without any internet at all?
A: Yes, after you install Ollama and download the model once. The model file
stays on your computer forever unless you delete it.

Q: Does Ollama see what I type?
A: No. Everything runs on your own computer. Your words are not sent to any
company.

Q: What if I make a mistake in a record?
A: Fix it in your text file or on the next printout. The AI does not store
your records, so there is nothing to corrupt.

## Where to go next

Once Ollama is running, continue to the record-keeping guide:

- docs/keeping-farm-records.md — animal, equipment, and crop records with
  printable log sheets
- docs/drafting-emails-and-reading-regulations.md — supplier emails and
  regulation reading

Or open the static HTML version of this entire manual in your browser:

- site/index.html

## Quick-reference prompt card

Copy and paste these into Ollama (`ollama run llama3.2`), then fill in your own
details. All of them work offline on your own computer.

**Check that Ollama is ready:**
```
ollama --version
```

**Download and run a model:**
```
ollama run llama3.2
```

**Say hello to the AI (a good first test):**
```
Say hello like a friendly neighbor.
```

**Exit Ollama when you are done:**
```
/bye
```

## Plain-English glossary

- **Local AI:** AI that runs on your own computer instead of a company's server.
  Nothing you type leaves your machine.
- **Model:** The file (the "brain") that Ollama downloads and runs, such as
  `llama3.2` or `phi3.5`.
- **Prompt:** The question or instruction you type into the AI.
- **Ollama:** Free, open-source software that downloads and runs local AI
  models.
- **Terminal / command prompt:** The text window where you type commands such
  as `ollama run llama3.2`.

## Credit

Published by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.
