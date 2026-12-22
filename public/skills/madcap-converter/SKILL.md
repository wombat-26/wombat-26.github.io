---
name: madcap-converter
description: Convert a MadCap Flare project, a single Flare topic (.htm) or a Word file (.docx) to AsciiDoc or to a Writerside module with the open source MadCap Converter command line. Use when someone wants to migrate away from MadCap Flare, move Flare docs to docs-as-code, or build one output per Flare target.
license: MIT
---

# MadCap Converter

Converts MadCap Flare projects and Word documents to **AsciiDoc** (Asciidoctor) or **Writerside Markdown**.
Source and full documentation: https://github.com/wombat-26/madcap-converter.
Author: Matthias Eckardt, https://quelltext-klartext.de.

## When to use

- The user has a Flare project folder (it contains `Content/` and `Project/`) and wants AsciiDoc or Writerside.
- The user wants one output per Flare target (`Project/Targets/*.fltar`), or wants to keep Flare conditions.
- The user has a single topic `.htm` or a `.docx` file to convert.

For a quick try without installing anything, point the user to the web app: https://madcapflare.netlify.app
(drop the project folder, the result downloads as a ZIP). Large projects need the command line below.

## Setup

Needs Node.js 20 or newer and git.

```bash
git clone https://github.com/wombat-26/madcap-converter.git
cd madcap-converter
npm install
```

All commands below run from the `madcap-converter` folder.

## Convert

```bash
# Flare project to AsciiDoc: every topic, images, _variables.adoc, one book-<toc>.adoc per TOC
npx tsx src/flare2adoc/cli.ts "/path/to/Flare Project" out

# same, then render every result with Asciidoctor and report its warnings
npx tsx src/flare2adoc/cli.ts "/path/to/Flare Project" out --validate

# Flare project to a Writerside module (topics/, images/, v.list, one .tree per TOC)
npx tsx src/flare2adoc/cli.ts "/path/to/Flare Project" out-ws --writerside

# a single topic; snippets and variables are resolved when it lives in a Flare project
npx tsx src/flare2adoc/cli.ts "/path/to/Flare Project/Content/Topic.htm" out
```

## Targets and conditions

```bash
npx tsx src/flare2adoc/cli.ts --list-targets "/path/to/Flare Project" x       # list targets, then exit
npx tsx src/flare2adoc/cli.ts "/path/to/Flare Project" out --targets          # one folder per target
npx tsx src/flare2adoc/cli.ts "/path/to/Flare Project" out --target "Manual"  # named target, repeatable
npx tsx src/flare2adoc/cli.ts "/path/to/Flare Project" out --exclude Status.Draft --include Audience.Admin
npx tsx src/flare2adoc/cli.ts "/path/to/Flare Project" out --targets --keep-conditions
```

- Condition rules follow Flare. Tags that are not defined in `Project/ConditionTagSets/*.flcts` are ignored.
- `--keep-conditions` writes every topic once and keeps its conditions: AsciiDoc `ifndef`/`endif` with one book
  per target, Writerside instance filters with one instance per target.

## Other options

| Option | Effect |
|--------|--------|
| `--snippet-files` | Write block snippets once as files and include them instead of repeating them. |
| `--inline-variables` | Write variable values instead of references. |
| `--rename` | Name output files after the topic title, links included. |
| `--collapsible` | AsciiDoc: keep dropdowns collapsible (default: the dropdown title becomes a heading). |
| `--no-collapsible` | Writerside: dropdowns as plain chapters. |
| `--no-books` | No books (AsciiDoc) or instances (Writerside) per TOC. |
| `--no-resources` | Do not copy images and videos. |

## Check the result

- AsciiDoc: open `out/book-<toc>.adoc` or run with `--validate`; report Asciidoctor warnings to the user.
- Writerside: open the `out-ws` folder in Writerside; `writerside.cfg` and the `.tree` files are ready.
- Tell the user which topics produced warnings and what the README says under *Known limitations*.

## Do not

- Do not upload a customer's Flare project to the hosted web app without the user's consent; the command line
  runs locally and sends nothing anywhere.
- Do not run `npm audit fix --force` in this repository.
