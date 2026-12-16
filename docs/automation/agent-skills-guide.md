# Agent Skills — Operational Playbook

> **Author:** Clara Morales, Technical Documentation Architect  
> **Scope:** Task-oriented reference synthesized from the official [Agent Skills](https://agentskills.io/home) documentation (crawled up to 2 levels deep across all 9 site guides, the `agentskills/agentskills` repository, `skills-ref` validator source, client showcase registry, and `anthropics/skills`).  
> **Use this doc to:** Create, structure, validate, script, trigger-optimize, evaluate, and ship portable Agent Skills — or add Agent Skills support to an AI agent/client.

---

## Table of Contents

1. [Core Architecture & Progressive Disclosure](#1-core-architecture--progressive-disclosure)
2. [Format Specification (`SKILL.md` & Directory Layout)](#2-format-specification-skillmd--directory-layout)
   - [2.1 Directory Structure](#21-directory-structure)
   - [2.2 YAML Frontmatter Reference](#22-yaml-frontmatter-reference)
   - [2.3 Naming & Validation Rules (`skills-ref`)](#23-naming--validation-rules-skills-ref)
   - [2.4 File References & Path Resolution](#24-file-references--path-resolution)
3. [Quickstart: Creating & Testing a Skill](#3-quickstart-creating--testing-a-skill)
   - [3.1 Cross-Client Skill Locations](#31-cross-client-skill-locations)
   - [3.2 Copy-Paste Starter Template](#32-copy-paste-starter-template)
   - [3.3 Testing & Validation Workflow](#33-testing--validation-workflow)
4. [Authoring High-Performing Skill Instructions](#4-authoring-high-performing-skill-instructions)
   - [4.1 Grounding Skills in Real Expertise](#41-grounding-skills-in-real-expertise)
   - [4.2 Context Budget & Scope Discipline](#42-context-budget--scope-discipline)
   - [4.3 Calibrating Control](#43-calibrating-control)
   - [4.4 Five Reusable Instruction Patterns](#44-five-reusable-instruction-patterns)
5. [Using Commands & Bundling Scripts](#5-using-commands--bundling-scripts)
   - [5.1 One-Off Auto-Resolving Package Runners](#51-one-off-auto-resolving-package-runners)
   - [5.2 Self-Contained Scripts with Inline Dependencies](#52-self-contained-scripts-with-inline-dependencies)
   - [5.3 Designing Scripts for Agentic Execution](#53-designing-scripts-for-agentic-execution)
6. [Optimizing Skill Descriptions (Trigger Reliability)](#6-optimizing-skill-descriptions-trigger-reliability)
   - [6.1 Writing High-Recall, High-Precision Descriptions](#61-writing-high-recall-high-precision-descriptions)
   - [6.2 Building a 20-Query Trigger Eval Set](#62-building-a-20-query-trigger-eval-set)
   - [6.3 Running Trigger Evals & Avoiding Overfitting](#63-running-trigger-evals--avoiding-overfitting)
   - [6.4 The 5-Iteration Optimization Loop](#64-the-5-iteration-optimization-loop)
7. [Evaluating & Iterating on Output Quality](#7-evaluating--iterating-on-output-quality)
   - [7.1 Eval Workspace Layout & Test Cases](#71-eval-workspace-layout--test-cases)
   - [7.2 Clean-Context Runs, Timing & Baselines](#72-clean-context-runs-timing--baselines)
   - [7.3 Writing Assertions, Grading & Blind Comparison](#73-writing-assertions-grading--blind-comparison)
   - [7.4 Benchmarking, Pattern Analysis & Human Review](#74-benchmarking-pattern-analysis--human-review)
   - [7.5 The LLM-Assisted Iteration Loop](#75-the-llm-assisted-iteration-loop)
8. [Client Implementation Guide (Adding Skills Support to an Agent)](#8-client-implementation-guide-adding-skills-support-to-an-agent)
   - [8.1 Step 1 — Discovery, Precedence & Trust Gating](#81-step-1--discovery-precedence--trust-gating)
   - [8.2 Step 2 — Parsing & Lenient Validation](#82-step-2--parsing--lenient-validation)
   - [8.3 Step 3 — Disclosing the Skill Catalog](#83-step-3--disclosing-the-skill-catalog)
   - [8.4 Step 4 — Skill Activation & Resource Exposure](#84-step-4--skill-activation--resource-exposure)
   - [8.5 Step 5 — Context Lifecycle Management](#85-step-5--context-lifecycle-management)
9. [Task Execution Checklists for `zyne.store`](#9-task-execution-checklists-for-zynestore)
10. [Appendix: 2-Level Source Documentation Map & Ecosystem Clients](#10-appendix-2-level-source-documentation-map--ecosystem-clients)

---

## 1. Core Architecture & Progressive Disclosure

**Agent Skills** is an open, lightweight standard (originally developed by Anthropic and maintained openly at [agentskills.io](https://agentskills.io/home) / [github.com/agentskills/agentskills](https://github.com/agentskills/agentskills)) for packaging domain expertise, repeatable procedures, scripts, templates, and reference files into portable, version-controlled directories.

Every compliant agent loads skills via **three-tier progressive disclosure** so an agent can keep dozens of skills available without exhausting its context window upfront:

| Tier | Lifecycle Stage | What Loads Into Context | When It Loads | Target Token Budget |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1** | **Discovery (Catalog)** | `name` + `description` (+ optional path) | Session startup | ~50–100 tokens per skill |
| **Tier 2** | **Activation (Instructions)** | Full `SKILL.md` body | When the task matches the description (or user invokes explicitly) | **< 5,000 tokens** and **< 500 lines** (recommended) |
| **Tier 3** | **Execution (Resources)** | Specific files in `scripts/`, `references/`, `assets/` | On demand, only when referenced by `SKILL.md` for the current task | Varies per file |

**Operational takeaway:** Put routing signals in `description`, core step-by-step workflow and gotchas in `SKILL.md`, and deep domain references, large templates, or deterministic logic in subdirectories loaded only when needed.

---

## 2. Format Specification (`SKILL.md` & Directory Layout)

### 2.1 Directory Structure

At minimum, a skill is a directory containing a file named **exact-case** `SKILL.md`. Additional subdirectories are optional conventions:

```text
my-skill/
├── SKILL.md          # Required: YAML frontmatter + Markdown instructions
├── scripts/          # Optional: executable scripts (Python, Bash, TS/JS, Ruby, etc.)
├── references/       # Optional: focused on-demand documentation (REFERENCE.md, FORMS.md, domain docs)
├── assets/           # Optional: static templates, images/diagrams, lookup tables, schemas
└── evals/            # Optional (authoring): evals.json + test fixture files
```

### 2.2 YAML Frontmatter Reference

`SKILL.md` begins with YAML frontmatter enclosed by `---` delimiters, followed by a free-form Markdown body.

| Field | Required | Hard Constraints | Purpose & Guidance |
| :--- | :--- | :--- | :--- |
| `name` | **Yes** | 1–64 chars; lowercase Unicode letters/digits (`a-z`, `0-9`, i18n lowercase alphanumerics) + `-` only; no leading/trailing `-`; no `--`; **must match parent directory name** (NFKC-normalized). | Unique identifier for discovery, invocation, and collision resolution. |
| `description` | **Yes** | 1–1024 chars; non-empty. | Primary trigger mechanism. Must state **what** the skill does and **when** to use it, including user-intent keywords. |
| `license` | No | Short string. | SPDX identifier (e.g., `Apache-2.0`) or pointer to a bundled file (e.g., `Proprietary. LICENSE.txt has complete terms`). |
| `compatibility` | No | 1–500 chars if provided. | Include **only** when the skill has specific environment requirements (intended client, required CLIs like `git`/`docker`/`uv`, Python/Node versions, or network access). |
| `metadata` | No | Map of `string -> string` key-value pairs. | Safe namespace for extra properties not in the core spec (e.g., `author`, `version`). Use reasonably unique keys to avoid client collisions. |
| `allowed-tools` | No | Space-separated string *(Experimental)*. | Pre-approved tools the skill may run (e.g., `Bash(git:*) Bash(jq:*) Read`). Client support varies. |

> **Strict schema warning (`skills-ref`):** Only the 6 top-level fields above (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`) are valid in strict specification validation. Put any custom or client-specific attributes inside `metadata:` rather than adding arbitrary top-level YAML keys.

### 2.3 Naming & Validation Rules (`skills-ref`)

**Valid `name` examples:** `pdf-processing`, `data-analysis`, `code-review`, `roll-dice`  
**Invalid `name` examples:** `PDF-Processing` (uppercase), `-pdf` (leading hyphen), `pdf-` (trailing hyphen), `pdf--processing` (consecutive hyphens), `pdf_processing` (underscore), or mismatching folder name (`folder: pdf-tools`, `name: pdf-processing`).

Validate skills using the official reference CLI from [`agentskills/agentskills/tree/main/skills-ref`](https://github.com/agentskills/agentskills/tree/main/skills-ref) *(note: intended as a demonstration/reference tool, not a production runtime dependency)*:

```bash
# Validate directory structure, frontmatter fields, lengths, and name/folder match
skills-ref validate ./path/to/my-skill

# Output parsed properties as JSON
skills-ref read-properties ./path/to/my-skill

# Generate <available_skills> XML catalog block for system prompts
skills-ref to-prompt ./path/to/skill-a ./path/to/skill-b
```

**Python API equivalent:**

```python
from pathlib import Path
from skills_ref import validate, read_properties, to_prompt

errors = validate(Path("my-skill"))  # Returns empty list [] if valid
props = read_properties(Path("my-skill"))
xml_catalog = to_prompt([Path("skill-a"), Path("skill-b")])
```

### 2.4 File References & Path Resolution

- Always reference bundled files using **relative paths from the skill directory root** (e.g., `references/api-errors.md`, `scripts/extract.py`, `assets/report-template.md`).
- Keep file references **one level deep from `SKILL.md`** — avoid nested reference chains (`SKILL.md` → `references/a.md` → `references/b.md`).
- Tell the agent **when** to read each reference file conditionally (e.g., *"Read `references/api-errors.md` if the API returns a non-200 status"*) instead of a vague *"See `references/` for details."*
- Even inside `references/*.md`, script execution examples should use paths relative to the **skill root**, because agents run commands from the skill root (or resolve relative paths against the parent directory of `SKILL.md`).

---

## 3. Quickstart: Creating & Testing a Skill

### 3.1 Cross-Client Skill Locations

While the specification defines what goes *inside* a skill folder rather than where it lives, `.agents/skills/` is the cross-client interoperability convention supported across modern tools (VS Code / GitHub Copilot, Codex, Cursor, Gemini CLI, OpenCode, etc.):

| Scope | Cross-Client Path (Recommended) | Client-Native Examples | Precedence |
| :--- | :--- | :--- | :--- |
| **Project-level** (version-controlled with repo) | `<project>/.agents/skills/<skill-name>/SKILL.md` | `<project>/.<client>/skills/` (e.g., `.claude/skills/`) | **Overrides user-level** on name collision |
| **User-level** (personal across all projects) | `~/.agents/skills/<skill-name>/SKILL.md` | `~/.<client>/skills/` (e.g., `~/.claude/skills/`) | Fallback when not shadowed by project skill |

### 3.2 Copy-Paste Starter Template

Create `.agents/skills/<skill-name>/SKILL.md`:

```markdown
---
name: <skill-name>
description: >
  <Action-oriented summary of what this skill accomplishes>. Use this skill when
  the user asks to <primary user intents, file types, or workflows>, even if they
  don't explicitly mention "<domain keyword>".
license: Apache-2.0
metadata:
  author: <org-or-author>
  version: "1.0"
---

# <Skill Title>

## Workflow

1. <First concrete step or command>
2. <Second step; mention exact default tool/library>
3. <Validation step before finalizing>

## Available scripts (optional)

- **`scripts/<script-name>.py`** — <One-line description of what it does>

## References (optional)

- Read `references/<topic>.md` when <explicit trigger condition>.

## Gotchas

- <Concrete environment-specific pitfall that the agent would otherwise get wrong.>
```

### 3.3 Testing & Validation Workflow

1. **Create** `.agents/skills/<skill-name>/SKILL.md` (folder name must exactly match `name:`).
2. **Validate** frontmatter and structure (via `skills-ref validate` or the checklist in Section 9).
3. **Verify discovery** in your target client (for example, in VS Code Copilot Chat in **Agent** mode, type `/skills` to confirm the skill is listed).
4. **Smoke-test with a realistic prompt** that does not mention the skill name directly, and inspect the agent's execution trace to verify it activated `SKILL.md`, resolved relative paths cleanly, and followed the workflow.
5. **Note on model variability:** Tool-use reliability varies across models; if a model answers from memory instead of invoking commands or reading the skill, verify the model supports tool use cleanly or test with a stronger agent model.

---

## 4. Authoring High-Performing Skill Instructions

### 4.1 Grounding Skills in Real Expertise

Avoid asking an LLM to write a skill cold from generic training data — that produces filler advice (*"handle errors appropriately"*, *"follow best practices"*). Instead, ground skills in concrete artifacts:

1. **Extract from a hands-on session:** Complete a real task interactively with an agent first, then harvest:
   - The exact sequence of steps that worked.
   - Every correction you had to give the agent (*"use X instead of Y"*, *"watch out for Z"*).
   - Real input/output shapes.
   - Project-specific context the agent didn't already know.
2. **Synthesize from existing project artifacts:** Feed real internal runbooks, incident reports, API schemas, style guides, PR review comments, issue trackers, and git fix commits into the skill-drafting prompt.
3. **Refine with execution traces:** Run the draft on real tasks and read the **execution trace** (not just the final answer). Wasted steps usually indicate instructions that are too vague, irrelevant to the current task, or presenting too many unranked options.

### 4.2 Context Budget & Scope Discipline

- **Add what the agent lacks; omit what it knows.** Do not explain standard concepts (what a PDF is, how HTTP works). Test every paragraph against: *"Would the agent get this wrong without this line?"* If not, cut it.
- **Design coherent units.** Scope a skill like a well-factored function — neither too narrow (forcing 4 skills to load together with conflicting instructions) nor too broad (causing poor trigger precision). Example: *"Query database + format results"* is coherent; adding *"database cluster administration"* over-scopes it.
- **Aim for moderate detail.** Overly exhaustive playbooks cause agents to chase irrelevant branches. Concise stepwise guidance + one working example beats encyclopedic prose.
- **Enforce progressive disclosure.** Keep `SKILL.md` under **500 lines / ~5,000 tokens**. Push detailed lookup tables, error catalogs, or long templates into `references/` or `assets/` with explicit load triggers.

### 4.3 Calibrating Control

Match instruction rigidity to task fragility — most skills blend both:

| Task Fragility | Instruction Style | Technique |
| :--- | :--- | :--- |
| **Low fragility** (multiple valid approaches, e.g., code review, content synthesis) | **Flexible / Goal-oriented** | Explain *why* a goal matters and list inspection criteria; let the agent adapt to context. |
| **High fragility** (DB migrations, destructive ops, strict compliance formats) | **Prescriptive / Exact** | Specify exact commands, flags, order of operations, and explicit prohibitions (*"Do not modify flags"*). |

Two additional authoring rules:
- **Provide defaults, not menus.** Pick one primary library/approach and list a single escape hatch (*"Use `pdfplumber` for text extraction; fall back to `pdf2image` + `pytesseract` only for scanned PDFs"*), rather than listing 5 equal options.
- **Favor procedures over declarations.** Teach *how to solve the class of problem* (e.g., *"Read `references/schema.yaml`, join on `_id`, apply user filters, aggregate"*) rather than hardcoding one instance's answer.

### 4.4 Five Reusable Instruction Patterns

1. **Gotchas section (highest ROI):** Put concrete, counterintuitive environment facts directly in `SKILL.md` (e.g., soft-delete filters `WHERE deleted_at IS NULL`, inconsistent ID column names across services, `/health` vs. `/ready` semantics). Whenever an agent makes a mistake in practice, add the correction here.
2. **Concrete output templates:** Agents pattern-match templates far more reliably than prose descriptions. Inline short templates in `SKILL.md`; store long or conditional templates in `assets/`.
3. **Progress checklists for multi-step workflows:** Markdown `- [ ] Step N:` checklists prevent skipping dependent steps or validation gates.
4. **Validation loops:** Instruct the agent to **Edit → Run validator (script or reference checklist) → Read error → Fix → Repeat until passing** before finishing.
5. **Plan-Validate-Execute (for batch or destructive tasks):**
   1. Extract source-of-truth metadata (`analyze_form.py` → `form_fields.json`).
   2. Draft a structured plan (`field_values.json`).
   3. Validate the plan against the source of truth (`validate_fields.py`), emitting specific actionable errors listing valid options.
   4. Revise until validation passes.
   5. Execute the mutation (`fill_form.py`).

> **Signal to bundle a script:** If execution traces across test runs show the agent repeatedly writing the same helper code (charting, parsing, schema validation), extract it into a tested script in `scripts/`.

---

## 5. Using Commands & Bundling Scripts

### 5.1 One-Off Auto-Resolving Package Runners

If an existing CLI package already does the job cleanly with a few flags, invoke it directly in `SKILL.md` without creating a `scripts/` directory:

| Ecosystem | Runner | Example (Always Pin Versions) | Notes |
| :--- | :--- | :--- | :--- |
| **Python** | `uvx` *(recommended)* | `uvx ruff@0.8.0 check .` | Ships with `uv`; isolated env + aggressive caching. |
| **Python** | `pipx` | `pipx run 'black==24.10.0' .` | Mature alternative with broad OS package availability. |
| **Node.js** | `npx` | `npx eslint@9 --fix .` | Bundled with npm/Node.js; auto-downloads and caches. |
| **Bun** | `bunx` | `bunx eslint@9 --fix .` | Use only when target environment uses Bun. |
| **Deno** | `deno run` | `deno run --allow-read npm:eslint@9 -- --fix .` | Requires explicit permission flags; use `--` before tool args. |
| **Go** | `go run` | `go run golang.org/x/tools/cmd/goimports@v0.28.0 .` | Built into Go; pin version or `@latest`. |

**One-off command rules:**
- Always **pin versions** for reproducibility.
- Document runtime prerequisites in `SKILL.md` and/or frontmatter `compatibility:`.
- Once a command becomes complex enough to be error-prone, move it into a tested script in `scripts/`.

### 5.2 Self-Contained Scripts with Inline Dependencies

Bundle reusable scripts in `scripts/` that declare dependencies inline so the agent executes them in a single command without manual `pip install` / `npm install` steps:

- **Python ([PEP 723](https://peps.python.org/pep-0723/)) — run with `uv run scripts/extract.py` (or `pipx run`):**
  ```python
  # /// script
  # requires-python = ">=3.11"
  # dependencies = [
  #   "beautifulsoup4>=4.12,<5",
  # ]
  # ///
  from bs4 import BeautifulSoup
  ```
  *(Supports `uv lock --script` for full lockfile reproducibility.)*
- **Deno — run with `deno run scripts/extract.ts`:** Use `import * as cheerio from "npm:cheerio@1.0.0";` or `jsr:` specifiers (note: native `node-gyp` addons may not work; `--reload` refreshes cache).
- **Bun — run with `bun run scripts/extract.ts`:** Auto-installs versioned imports (`"cheerio@1.0.0"`) when no parent `node_modules/` exists.
- **Ruby — run with `ruby scripts/extract.rb`:** Use `require 'bundler/inline'` with a `gemfile do ... end` block and pinned versions (beware existing `Gemfile` / `BUNDLE_GEMFILE` interference).

### 5.3 Designing Scripts for Agentic Execution

Scripts invoked by AI agents operate under different constraints than human-interactive CLIs:

| Requirement | Rule | Why It Matters |
| :--- | :--- | :--- |
| **No interactive TTY prompts** | **Hard requirement.** Never block on `input()`, password prompts, or `y/n` confirmations. Accept all inputs via CLI flags, env vars, or `stdin`. | Agents run in non-interactive shells and will hang indefinitely. |
| **Concise `--help`** | Include usage syntax, flags, defaults, exit codes, and 1–2 examples. | `--help` is how the agent learns the CLI interface; keep it compact for the context window. |
| **Actionable error messages** | State what failed, what was expected, and valid options/usage. | Avoids wasted retry turns (*"Error: --format must be one of json, csv, table. Received: 'xml'"*). |
| **Structured `stdout`, diagnostic `stderr`** | Emit JSON, CSV, or TSV to `stdout`; send logs/progress/warnings to `stderr`. | Enables clean parsing and composability with `jq`/`awk`/scripts. |
| **Idempotency** | Prefer *"create if not exists"* over *"fail on duplicate"*. | Agents frequently retry commands after transient errors. |
| **Strict input validation** | Use closed enums/sets; reject ambiguity instead of silently guessing. | Prevents silent wrong-state mutations. |
| **Safety controls** | Support `--dry-run` for stateful/destructive operations and require explicit `--confirm` / `--force` for high-risk actions. | Lets agents preview and verify impact safely. |
| **Distinct exit codes** | Differentiate not-found, invalid args, auth failure, etc., and document them in `--help`. | Allows programmatic branching without scraping text. |
| **Predictable output size** | Summarize or paginate (`--limit`, `--offset`), or require `--output FILE` (with `-` to opt into `stdout`). | Agent harnesses routinely truncate tool output at 10–30K chars. |

---

## 6. Optimizing Skill Descriptions (Trigger Reliability)

Because Tier 1 only exposes `name` and `description`, triggering accuracy depends almost entirely on `description`. Note that agents often skip skills for trivial one-step requests they can solve natively — skills add the most trigger value on specialized formats, unfamiliar APIs, or domain workflows.

### 6.1 Writing High-Recall, High-Precision Descriptions

- **Use imperative phrasing:** *"Use this skill when..."* instead of passive *"This skill does..."*.
- **Focus on user intent, not internals:** Describe the user's goal, file types, and scenario rather than internal implementation steps.
- **Err on the side of being pushy:** Explicitly cover implicit requests (*"...even if the user doesn't explicitly mention 'CSV' or 'analysis'"*).
- **Stay concise and within the hard 1,024-character limit:** A few crisp sentences or one short paragraph.

### 6.2 Building a 20-Query Trigger Eval Set

Create `eval_queries.json` with **~20 realistic queries** (**8–10 `should_trigger: true`** and **8–10 `should_trigger: false`**):

```json
[
  {
    "query": "I've got a spreadsheet in ~/data/q4_results.xlsx with revenue in col C and expenses in col D — can you add a profit margin column and highlight anything under 10%?",
    "should_trigger": true
  },
  {
    "query": "can you write a python script that reads a csv and uploads each row to our postgres database",
    "should_trigger": false
  }
]
```

- **Should-trigger variety:** Vary formality (casual with typos vs. precise), explicitness (naming domain vs. indirect need), detail (terse vs. file paths + column names + backstory), and complexity (standalone vs. embedded in a multi-step task). Focus on **non-obvious matches** where wording makes the difference.
- **Should-not-trigger quality:** Use **near-misses** that share keywords/concepts (e.g., Excel formula editing or Postgres CSV ETL for a CSV-analysis skill), NOT irrelevant queries like *"What's the weather?"*.

### 6.3 Running Trigger Evals & Avoiding Overfitting

1. **Split the dataset 60/40:**
   - **Train set (~60%):** Guides description edits.
   - **Validation set (~40%):** Held out strictly to measure generalization.
   - Stratify both splits with proportional `true` and `false` labels, shuffle randomly, and **keep the split fixed** across iterations.
2. **Run each query 3+ times** (to account for model nondeterminism) and compute `trigger_rate = triggers / runs`:
   - `should_trigger: true` passes if `trigger_rate > 0.5` (default threshold).
   - `should_trigger: false` passes if `trigger_rate < 0.5`.
3. **Detect invocation from client logs/JSON output** (e.g., checking tool-use records for a `Skill` call or `SKILL.md` file read). Stop runs early if your client supports it once trigger/non-trigger is observable to save cost and time.

### 6.4 The 5-Iteration Optimization Loop

1. Evaluate current `description` on **both train and validation** sets.
2. Inspect **only train-set failures** (never leak validation queries into the revision prompt).
3. Revise `description` to **generalize**:
   - False negatives (`should_trigger` missed) → broaden scope or describe implicit scenarios.
   - False positives (`should_not_trigger` triggered) → tighten boundaries and clarify what the skill is *not* for.
   - **Never stuff literal keywords from failed train queries** — target the underlying category instead.
   - If incremental tweaks plateau, rewrite the description with a fresh structure.
   - Confirm length stays **≤ 1,024 characters**.
4. Repeat for up to ~5 iterations (or until train passes / gains plateau).
5. **Select the iteration with the highest validation pass rate** (often an earlier iteration than the final one).
6. Update `SKILL.md` and run a final sanity check on **5–10 brand-new unseen queries**.

> **Automation tip:** Anthropic's [`skill-creator`](https://github.com/anthropics/skills/tree/main/skills/skill-creator) skill automates train/val splitting, parallel trigger testing, LLM-proposed description revisions, and live HTML reporting.

---

## 7. Evaluating & Iterating on Output Quality

### 7.1 Eval Workspace Layout & Test Cases

Start with **2–3 realistic, varied test cases** (including at least one edge case) in `evals/evals.json` inside the skill folder, and store run artifacts in a sibling `<skill-name>-workspace/` directory:

```text
csv-analyzer/
├── SKILL.md
└── evals/
    ├── evals.json
    └── files/
        └── sales_2025.csv

csv-analyzer-workspace/
└── iteration-1/
    ├── eval-top-months-chart/
    │   ├── with_skill/
    │   │   ├── outputs/
    │   │   ├── timing.json
    │   │   └── grading.json
    │   └── without_skill/          # Or old_skill/ when upgrading an existing skill
    │       ├── outputs/
    │       ├── timing.json
    │       └── grading.json
    ├── feedback.json               # Human review notes
    └── benchmark.json              # Aggregated pass_rate, time_seconds, tokens, delta
```

`evals/evals.json` schema (add `assertions` *after* inspecting your first round of outputs):

```json
{
  "skill_name": "csv-analyzer",
  "evals": [
    {
      "id": 1,
      "prompt": "I have a CSV of monthly sales data in data/sales_2025.csv. Can you find the top 3 months by revenue and make a bar chart?",
      "expected_output": "A bar chart image showing the top 3 months by revenue, with labeled axes and values.",
      "files": ["evals/files/sales_2025.csv"],
      "assertions": [
        "The output includes a bar chart image file",
        "The chart shows exactly 3 months",
        "Both axes are labeled",
        "The chart title or caption mentions revenue"
      ]
    }
  ]
}
```

### 7.2 Clean-Context Runs, Timing & Baselines

- **Isolate every run** (fresh subagent or clean session) so no prior conversation state leaks into the test.
- **Run paired comparisons:** `with_skill/` vs. `without_skill/` (for new skills) or `old_skill/` from a pre-edit snapshot (for upgrades).
- **Capture `timing.json` immediately on completion** (`{"total_tokens": 84852, "duration_ms": 23332}`) so you can weigh quality gains against latency/token cost.

### 7.3 Writing Assertions, Grading & Blind Comparison

- **Good assertions** are verifiable, specific, and countable (*"The output file is valid JSON"*, *"Both axes are labeled"*, *"Includes at least 3 recommendations"*).
- **Avoid** vague assertions (*"Output is good"*) and brittle phrasing checks (*"Contains exact string 'Total Revenue: $X'"*). Leave holistic style/polish to human review.
- **Grade mechanically where possible** (verification scripts for JSON validity, file existence, row counts) and use an LLM grader for semantic checks, requiring **concrete quoted evidence** for every PASS in `grading.json`.
- **Blind comparison (for version A vs. B):** Show both outputs to an LLM judge without labels so it evaluates holistic organization, usability, and polish free of bias.

### 7.4 Benchmarking, Pattern Analysis & Human Review

Aggregate per-configuration metrics (`mean`, `stddev`, and `delta` for `pass_rate`, `time_seconds`, and `tokens`) into `benchmark.json`, then audit patterns:

| Observed Pattern | Diagnostic Meaning | Action |
| :--- | :--- | :--- |
| Assertion **always passes** both with & without skill | Model handles this natively; inflates scores | Remove or replace the assertion. |
| Assertion **always fails** both with & without skill | Broken/unverifiable assertion or impossible prompt | Fix the assertion or test case. |
| Passes **with skill**, fails **without** | True skill value | Study which instruction/script drove the gain and protect it. |
| High variance (`stddev`) across runs | Ambiguous instruction or flaky eval | Add a concrete example or tighten wording. |
| 3x time/token outlier | Unproductive loop in agent reasoning | Read the execution transcript to find and prune the bottleneck. |

Record actionable human feedback in `feedback.json` (empty string `""` = approved; specific defects for everything else).

### 7.5 The LLM-Assisted Iteration Loop

Feed **(1) current `SKILL.md` + (2) failed assertions + (3) human `feedback.json` + (4) execution transcripts** to an LLM with four strict instructions:
1. **Generalize** fixes rather than overfitting to the specific test fixture.
2. **Keep the skill lean** — prune rules that caused wasted steps; if pass rates plateau, test *removing* over-constraining rules.
3. **Explain the why** (reasoning-based instructions outperform rigid *"ALWAYS/NEVER"* rules).
4. **Bundle repeated work** — if runs independently re-implemented the same script, move it into `scripts/`.

Rerun in `iteration-<N+1>/`, re-grade, re-review, and stop once feedback is empty or gains plateau.

---

## 8. Client Implementation Guide (Adding Skills Support to an Agent)

If you are building or extending an AI agent harness to support the Agent Skills standard, implement this 5-step lifecycle:

### 8.1 Step 1 — Discovery, Precedence & Trust Gating

- **Scan paths (local agents):** Scan both client-native and cross-client directories across scopes:
  - Project: `<project>/.<client>/skills/` and `<project>/.agents/skills/` (optionally `.claude/skills/`, ancestor directories up to git root for monorepos, XDG config paths, and user-configured paths).
  - User: `~/.<client>/skills/` and `~/.agents/skills/`.
- **Scan rules:** Match subdirectories containing exact `SKILL.md`. Skip `.git/`, `node_modules/` (and optionally `.gitignore` entries). Enforce bounds (e.g., max depth **4–6**, max **2,000** directories).
- **Collision precedence:** **Project-level always overrides user-level.** Within the same scope, pick deterministic first-found or last-found and log a warning when shadowing occurs.
- **Trust gating:** Gate project-level skill discovery on an explicit folder trust check so freshly cloned untrusted repositories cannot silently inject instructions.
- **Cloud/sandboxed agents:** Project skills travel with the cloned repo; user/org skills must be provisioned via config repo, URL/package settings, or web UI upload; built-in skills ship as static deployment assets.

### 8.2 Step 2 — Parsing & Lenient Validation

- Extract YAML between opening/closing `---` delimiters; treat trimmed remainder as Markdown body.
- **Malformed YAML fallback:** Many cross-client skills contain unquoted colons in `description:` (e.g., `description: Use when: user asks about PDFs`). Implement a fallback that quotes or converts the value to a YAML block scalar before retrying.
- **Lenient client loading (unlike strict authoring validation):**
  - `name` mismatch with folder or > 64 chars → **warn, load anyway**.
  - Missing/empty `description` or unparseable YAML → **skip and log error**.
- **Minimum stored record:** `{ name, description, location }` (absolute path to `SKILL.md`), indexed in a map by `name`. Optionally load body lazily on activation to save memory and pick up live edits.

### 8.3 Step 3 — Disclosing the Skill Catalog

- Inject Tier-1 catalog (`name`, `description`, and `location` if using file-read activation) into either the **system prompt** or the **dedicated activation tool's description**. Example XML format:
  ```xml
  <available_skills>
    <skill>
      <name>pdf-processing</name>
      <description>Extract PDF text, fill forms, merge files. Use when handling PDFs.</description>
      <location>/home/user/.agents/skills/pdf-processing/SKILL.md</location>
    </skill>
  </available_skills>
  ```
- Include concise behavioral instructions explaining how to activate a skill (read `SKILL.md` via file-read tool, or call `activate_skill(name)`) and how to resolve relative paths against the skill directory.
- **Filtering:** Completely hide disabled, permission-denied, or `disable-model-invocation` skills from the catalog (never advertise a skill only to reject it on call).
- **Empty catalog:** If zero skills are discovered, omit the catalog block and do **not** register the skill activation tool.

### 8.4 Step 4 — Skill Activation & Resource Exposure

- **Model-driven activation:** Rely on model judgment over harness keyword matching, via either:
  - **File-read activation:** Model reads `SKILL.md` directly with its existing file-read tool.
  - **Dedicated tool (`activate_skill`):** Constrain `name` to an enum of valid discovered skill names; optionally strip YAML frontmatter or keep it (preserving `compatibility`), enforce permissions/consent, track analytics, and wrap output in structured tags:
    ```xml
    <skill_content name="pdf-processing">
    [SKILL.md body]

    Skill directory: /home/user/.agents/skills/pdf-processing
    Relative paths in this skill are relative to the skill directory.

    <skill_resources>
      <file>scripts/extract.py</file>
      <file>references/pdf-spec-summary.md</file>
    </skill_resources>
    </skill_content>
    ```
- **User-explicit activation:** Support `/skill-name` or `$skill-name` (ideally with autocomplete) so the harness injects skill content directly without waiting for model selection.
- **Resource enumeration:** List bundled files (capped for huge folders) without eagerly reading them.
- **Permission allowlisting:** Allowlist discovered skill directories in your file-read permission system so reading `references/` or `scripts/` does not spam confirmation dialogs.

### 8.5 Step 5 — Context Lifecycle Management

- **Protect from context compaction:** Exempt skill instructions (using tool-output flags or `<skill_content>` tags) from history pruning/summarization — silently losing active skill instructions mid-session degrades behavior with no visible error.
- **Deduplicate activations:** Track already-activated skills per session and skip duplicate re-injection.
- **Subagent delegation (optional):** For complex workflows, execute the skill in a dedicated subagent session and return only the summary to the main conversation.

---

## 9. Task Execution Checklists for `zyne.store`

### Checklist A — Creating a New Project Skill in `zyne.store`

- [ ] Place the skill at `.agents/skills/<skill-name>/SKILL.md` inside `zyne.store` (stays strictly inside the project workspace per `AGENTS.md` and works across compliant clients).
- [ ] Ensure `<skill-name>` is lowercase alphanumeric + single hyphens, ≤ 64 chars, and matches `name:` in YAML frontmatter identically.
- [ ] Write an imperative, intent-driven `description:` (≤ 1,024 chars) covering both explicit and implicit user requests.
- [ ] Use only the 6 spec frontmatter fields (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`).
- [ ] Keep `SKILL.md` concise (**< 500 lines / ~5,000 tokens**) with clear defaults, a `## Gotchas` section, and 1-level-deep relative links to `references/`, `scripts/`, or `assets/`.
- [ ] Make any bundled scripts non-interactive, `--help`-documented, structured-JSON/CSV stdout, with inline dependencies (PEP 723 / Deno / Bun) or pinned one-off runners (`uvx` / `npx`).
- [ ] Validate with `skills-ref validate .agents/skills/<skill-name>` (or verify all Section 2.2–2.3 constraints).
- [ ] Smoke-test on 2–3 real prompts (plus near-miss negative prompts), inspect traces, and refine gotchas.
- [ ] Commit and push changes to `origin` with agent name attribution per `AGENTS.md`.

### Checklist B — Auditing or Upgrading an Existing Skill

- [ ] Snapshot the current skill before editing (`old_skill/` baseline).
- [ ] Check `SKILL.md` line count (< 500) and move bulky tables/templates into `references/` or `assets/` with explicit load triggers.
- [ ] Build or refresh a 20-query trigger eval set (60/40 train/val, with near-miss negatives) and optimize `description:` over ≤ 5 iterations.
- [ ] Run paired `with_skill` vs. `old_skill` evals in isolated contexts, capture `timing.json`, grade `assertions` with evidence, and review `feedback.json`.
- [ ] Prune instructions that cause wasted trace steps; extract repeated agent-written helpers into `scripts/`.

---

## 10. Appendix: 2-Level Source Documentation Map & Ecosystem Clients

### Level 0 — Entry Point
- [Agent Skills Overview](https://agentskills.io/home) (`/home.md`) — Core concept, 3-stage progressive disclosure, directory layout, open governance.
- Machine-readable indices: [`/llms.txt`](https://agentskills.io/llms.txt), [`/llms-full.txt`](https://agentskills.io/llms-full.txt), and [`/.well-known/search?q={query}`](https://agentskills.io/.well-known/search?q=skills).

### Level 1 — Official `agentskills.io` Guides
1. [Specification](https://agentskills.io/specification) — Directory structure, YAML frontmatter schema, character/naming constraints, progressive disclosure, file references, validation.
2. [Client Showcase](https://agentskills.io/clients) — Directory of compliant agent products.
3. [Quickstart](https://agentskills.io/skill-creation/quickstart) — End-to-end `roll-dice` skill walkthrough in VS Code + GitHub Copilot.
4. [Best practices for skill creators](https://agentskills.io/skill-creation/best-practices) — Expertise extraction, context budgets, prescriptiveness calibration, 5 instruction patterns.
5. [Optimizing skill descriptions](https://agentskills.io/skill-creation/optimizing-descriptions) — Trigger eval design, near-misses, multi-run scripting, 60/40 train/val split, optimization loop.
6. [Evaluating skill output quality](https://agentskills.io/skill-creation/evaluating-skills) — `evals.json`, paired baseline runs, `timing.json`, assertions, `grading.json`, blind comparison, `benchmark.json`, `feedback.json`, iteration loop.
7. [Using scripts in skills](https://agentskills.io/skill-creation/using-scripts) — One-off runners (`uvx`, `pipx`, `npx`, `bunx`, `deno run`, `go run`), inline-dependency scripts (PEP 723, Deno, Bun, Ruby), agentic CLI design rules.
8. [How to add skills support to your agent](https://agentskills.io/client-implementation/adding-skills-support) — 5-step client integration lifecycle (discovery, parsing, disclosure, activation, context management).

### Level 2 — Linked Repositories & Reference Implementations Inspected
- [`agentskills/agentskills`](https://github.com/agentskills/agentskills) — Standard repository (Apache 2.0 code / CC-BY-4.0 docs), including `docs/clients.mdx` and `docs/snippets/clients.jsx`.
- [`agentskills/agentskills/tree/main/skills-ref`](https://github.com/agentskills/agentskills/tree/main/skills-ref) — Reference CLI (`validate`, `read-properties`, `to-prompt`), Python API, and strict validation logic (`validator.py`: NFKC normalization, `ALLOWED_FIELDS`, length and character checks).
- [`anthropics/skills`](https://github.com/anthropics/skills) — Reference open-source skill collection (`docx`, `pdf`, `pptx`, `xlsx`, template skill, and the automated [`skill-creator`](https://github.com/anthropics/skills/tree/main/skills/skill-creator) meta-skill).

### Ecosystem Clients Listed in Official Showcase (46 Clients)
Agentman, Amp, Autohand Code CLI, bub, ChatGPT & Codex, Claude, Claude Code, Command Code, Cursor, Databricks Genie Code, Deep Code, Emdash, Factory, fast-agent, Firebender, Gemini CLI, GitHub Copilot, Google AI Edge Gallery, Goose, Hermes Agent, Junie, Kiro, Laravel Boost, Letta, Mistral AI Vibe, Mux, nanobot, Ona, OpenClaw, OpenCode, OpenHands, pi, Piebald, Pulumi Neo, Qodo, Roo Code, Snowflake Cortex Code, Spring AI, Superconductor, Tabnine, TRAE, Vita, VS Code, VT Code, Workshop, ZeroClaw.
