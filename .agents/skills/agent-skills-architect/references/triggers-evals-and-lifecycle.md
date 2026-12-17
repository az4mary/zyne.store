# Trigger Engineering, Output Evals & Skill Lifecycle

> **Scope:** Calm high-recall descriptions, 20-query 60/40 trigger evals, NoLiMa & Chroma distractors, paired blind output evals, deletion-first pruning, distribution, and 15 diagnostics. Defer all client limits and CLI versions to `references/client-runtime-matrix.md`.
>
> **Contents:**
> 1. [Verb-Noun Naming & Calm High-Recall Descriptions](#1-verb-noun-naming--calm-high-recall-descriptions)
> 2. [Stratified 60/40 Trigger Evals, NoLiMa & Chroma Distractors](#2-stratified-6040-trigger-evals-nolima--chroma-distractors)
> 3. [Paired Output Evals, Grading Triad & Telemetry](#3-paired-output-evals-grading-triad--telemetry)
> 4. [Deletion-First Pruning, Packaging & Distribution](#4-deletion-first-pruning-packaging--distribution)
> 5. [Symptom-to-Root-Cause Diagnostic Matrix (15 Failure Modes)](#5-symptom-to-root-cause-diagnostic-matrix-15-failure-modes)

---

## 1. Verb-Noun Naming & Calm High-Recall Descriptions

Because some clients omit descriptions by default or evict oversized entries to name-only (`references/client-runtime-matrix.md`), engineer both `name` and `description`:

1. **Verb-Noun `name` Portability:** Use a self-descriptive ASCII kebab-case `verb-noun` or gerund slug (`audit-sql-migrations`, `processing-pdfs`)—never vague nouns (`helper`, `utils`, `release`, `data`).
2. **Recall Breadth vs. Frontier Anti-Overtriggering:**
   - **Include:** Calm 3rd-person summary of *what* it does, concrete positive triggers, implicit indirect intents (*"even when the user does not name the tool"*), file formats, and **1 concise negative boundary** (*"Do not use for..."*).
   - **Exclude:** Shout-caps, exclamation stacks, 1st/2nd-person voice (*"I can help..."*), implementation steps, angle brackets (`<`/`>`), and inline `---`.
3. **Front-Load Within Target Ceiling:** Keep `description` in **250–400 chars** (`<= 400` hard target for Tier-1 resilience across client budgets in `references/client-runtime-matrix.md`). Wrap multi-line YAML in `description: >-` or double quotes to prevent colon parse errors.

---

## 2. Stratified 60/40 Trigger Evals, NoLiMa & Chroma Distractors

Build `evals/trigger_queries.json` (template: `assets/trigger-queries-template.json`) with **~20 realistic, messy prompts** (`8–10` `should_trigger: true`, `8–10` `should_trigger: false`):

- **NoLiMa Semantic Stress Test:** At least **4–5 positive queries** share **zero overlapping keywords** with `name`/`description` (indirect intents, typos, real file paths, multi-step tasks—never trivial one-liners).
- **Chroma Near-Miss Distractors:** Negatives are **hard near-misses** sharing vocabulary/formats with competing skills. Test against a **multi-skill distractor catalog** (e.g., 6 sibling skills) in **both** full-catalog (`name + description`) and **name-only** modes.

### Overfitting Prevention & 5-Iteration Loop
1. **Fixed 60/40 Stratified Split:** Partition into **60% train** (6 pos + 6 neg) and **40% held-out validation** (4 pos + 4 neg), fixed `seed=42`.
2. **Holdout Hygiene Gate:** Freeze `SKILL.md` `description` **before** running the held-out validation worker—never leak validation prompts into edits.
3. **Multi-Run Sampling (`>= 3` trials/query):** Compute `trigger_rate = triggers / runs`; `true` passes at `> 0.5`, `false` at `< 0.5`. Inspect early stream tool-call/read events on CLI harnesses to abort trials quickly.
4. **Up to 5 Iterations:** Feed **only train failures** + `SKILL.md` to broaden intent categories (false negatives) or sharpen scope boundaries (false positives)—never keyword-stuff literal train words.
5. **Selection:** Pick the iteration with the **highest held-out validation pass rate**, then sanity-check on 5–10 unseen prompts.

---

## 3. Paired Output Evals, Grading Triad & Telemetry

Create **2–3+ realistic tasks** (`evals/evals.json`; template: `assets/evals-template.json`) covering real `without_skill` failures + edge cases. Keep ephemeral outputs strictly in-repo (`evals/.tmp/`) and delete before committing.

- **Clean-Context Paired Isolation (Anthropic Law):** Run `with_skill` and baseline (`without_skill` or `old_skill`) in **parallel fresh zero-history workers**—never mix in one thread.
- **Immediate Telemetry (`timing.json`):** Capture `total_tokens` and `duration_ms` alongside outputs.
- **Subagent Grading Triad:** (1) **Grader** runs mechanical checks first (JSON/schema/exit codes), then semantic assertions with **verbatim quoted evidence** in `grading.json`. (2) **Comparator** performs **blind A/B review** on anonymized outputs. (3) **Analyzer** aggregates `mean +/- stddev` and `delta` into `benchmark.json`.

| Benchmark Pattern | Diagnostic Meaning | Corrective Action |
| :--- | :--- | :--- |
| **Always passes** both | Base model solves natively | Tighten/drop assertion; if all pass, prune skill. |
| **Always fails** both | Broken assertion or fixture | Fix assertion criteria or fixture. |
| **Passes with, fails without** | Real measurable uplift | Protect driving rule/script from regression. |
| **High variance (`stddev`)** | Ambiguous wording or flaky check | Add example, lower freedom, or tighten validator. |
| **3x time/token outlier** | Retry loop or oversized read | Inspect trace; add gotcha, cap `stdout`, or extract `scripts/`. |

**Six Core Telemetry Metrics:** (1) `val_pass_rate >= 90%`, (2) 0 unintended Tier-1 evictions (`references/client-runtime-matrix.md`), (3) KV-cache hit rate `> 70%` with 0 prefix invalidation, (4) `with_skill - without_skill > +10–15%` for Capability Uplift, (5) `< 2x–3x` token/latency overhead, (6) compaction survival past turn 40.

---

## 4. Deletion-First Pruning, Packaging & Distribution

- **Four Iteration Rules:** Feed `SKILL.md` + failed assertions + feedback + traces: (1) **generalize** (no fixture overfit), (2) **prune** wasted-step rules, (3) **explain why** (no shout-caps), (4) **bundle repeated helper code** into `scripts/`. Validate across fast, balanced, and frontier tiers.
- **Deletion-First Upgrade Protocol:** On every major model upgrade, re-run paired evals; strip obsolete scaffolds (`<thinking>`, prefills, per-tool reviewers, shout-caps); audit `AGENTS.md`/Rules overlap; **retire/archive Capability Uplift skills whose delta collapses to `~0%`** while keeping verified **Encoded Preference** skills.
- **Packaging & Distribution:** `.skill` zip strips `__pycache__`, `node_modules`, `*.pyc`, `.DS_Store`, root `evals/`, and Tier-B keys for strict API uploads (`references/client-runtime-matrix.md`). **`npx skills` + `skills-lock.json` v2** stores canonical `.agents/skills/<name>` + symlinks (or `--copy` on Windows), pinning Git `commit` SHA + SHA-256 `computedHash` (POSIX `/`, LF, sorted UTF-8 paths); enforce `npx skills sync --frozen-lockfile` in CI. Also supported: `gh skill` (`preview`, `install --pin <sha>`, `publish --dry-run`), npm `npx skills sync` (`metadata.internal: true`), `.claude-plugin/marketplace.json`, and RFC 8615 `/.well-known/agent-skills/index.json`. Avoid user-global installs for shared workflows (mid-session version skew).

---

## 5. Symptom-to-Root-Cause Diagnostic Matrix (15 Failure Modes)

Check exact client thresholds in `references/client-runtime-matrix.md`:

| # | Symptom | Likely Root Cause | Verified Fix |
| :--- | :--- | :--- | :--- |
| **1** | Missing from catalog / `/` menu | `---` not line 1, BOM, CRLF, bad `name`, missing symlink | UTF-8 no BOM, LF; `node scripts/audit_skill.mjs <target_dir> --strict`; symlink `.agents/skills/<name>`. |
| **2** | `Unexpected key(s)` upload crash | Tier-B/C keys sent to strict 6-field validator/API | Restrict to 6 core fields or strip Tier-B keys at build time. |
| **3** | `skills-ref` YAML parse failure | Flow array `[a, b]`, inline `---`, or locale decode bug | Omit/space-delimit `allowed-tools`; drop inline `---`; quote with `>-`. |
| **4** | Never triggers on name-only client | Description omitted or evicted; vague `name` | Use verb-noun slug; compress `description <= 400` chars. |
| **5** | Overtriggers on frontier models | Shout-caps or catch-all description | Calm 3rd-person + 1 negative exclusion; verify 60/40 set. |
| **6** | Misses implicit requests | Implementation-focused/1st-person desc; catalog drop | Front-load explicit + implicit intents in 3rd person; prune catalog. |
| **7** | Bottom-half rules ignored | Lost in Middle, preload truncation, compaction cap | Compress `SKILL.md`; U-Curve front-load; split `references/`. |
| **8** | `references/` rules missed | Multi-hop chains, missing TOC `> 100L`, vague link | Flatten to 1 hop; add `<= 15L` Scope+TOC; conditional triggers. |
| **9** | Literal client syntax in output | Tier-C inline shell or client vars on other clients | Portable shell steps + relative POSIX `/` paths. |
| **10** | Script hangs / truncates output | TTY prompt, sandbox hang, unbounded `stdout` | Remove TTY prompts; sandbox wrappers; Zero-Row-Dump `--output FILE`. |
| **11** | False pass despite errors | Exit `0` with JSON error, or generator self-approval | Parse JSON `status`; fresh-subagent verification/visual QA. |
| **12** | KV-cache collapses (`< 30%`) | Dynamic/unsorted Tier-1, prompt splicing, mutating API list | Deterministic sort; append-only Tier-2; freeze session skill list. |
| **13** | Forgets rules on turn 35+ | Compaction pruned `<skill_content>` or hit cap | Exempt `activate_skill`; externalize `progress.md`; Re-Read on Resume. |
| **14** | Forked skill misses context/rewind | Zero history, background default, omits project docs | Pass context explicitly; set foreground for edits; skip fork on guides. |
| **15** | Security hook bypassed | Inline shell skips `PreToolUse`, hook cap, Restricted Mode | Use inline-shell hook/kill switch; trim hooks; audit before trust. |
