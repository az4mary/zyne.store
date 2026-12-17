# Complex Skill Patterns, Context Physics & Agentic CLIs

> **Scope:** Dual Sizing SLA, defeating Context Rot, Manus 6 KV-cache laws, 7 flagship production patterns, 2026 frontier craft, and self-contained agentic CLI laws. Defer all client runtime limits and versions to `references/client-runtime-matrix.md`.
>
> **Contents:**
> 1. [Dual Sizing SLA & Defeating Context Rot](#1-dual-sizing-sla--defeating-context-rot)
> 2. [KV-Cache Stability (Manus 6 Laws) & MCP Code Mode](#2-kv-cache-stability-manus-6-laws--mcp-code-mode)
> 3. [Flagship Benchmarks & Seven Production Patterns](#3-flagship-benchmarks--seven-production-patterns)
> 4. [Authoring Craft & 2026 Frontier Calibration](#4-authoring-craft--2026-frontier-calibration)
> 5. [Pinned Runners, Inline-Dep Scripts & Agentic CLI Laws](#5-pinned-runners-inline-dep-scripts--agentic-cli-laws)

---

## 1. Dual Sizing SLA & Defeating Context Rot

Align skill budgets with the workspace Context SLA (Boot `<= 30K`, Routine `<= 65K`, Preventive `65K–100K`, Hard Reset `<= 150K`) and client preload/compaction ceilings (`references/client-runtime-matrix.md`):

- **Thin Router / Advisory Skills (Default):** `<= 150–180L` (`<= 12 KB`, ~1.5K–2.5K tok) holding invariants, intake gate, semantic routing table, and gotchas.
- **Standalone Procedural Skills:** `<= 450–500L` and `<= 20 KB` hard upper ceiling.
- **Reference Modules (`references/*.md`):** Single-topic, 1 hop from skill root, `<= 250L` / `<= 12 KB` each, with a `<= 15L` Scope+TOC whenever `> 100L` (prevents `head -100` partial-read blindness). Load max 1–2 modules (`<= 8.1K` total footprint).

| Failure Mode / Law | How Skills Trigger It | Mandatory Countermeasure |
| :--- | :--- | :--- |
| **Context Poisoning** | Untrusted web/PR prose enters control flow or unverified state logs. | CaMeL Q-LLM or deterministic parser; verify E2E before mutating state. |
| **Context Distraction** | 900L `SKILL.md` or unbounded `stdout` pushes context past `65K–100K`. | Thin `SKILL.md` + bounded `stdout` (`--limit`, `--output FILE`); end checklist on 20+ steps. |
| **Context Confusion** | "God skill" merges unrelated domains, multi-topic refs, or 20+ raw MCP tools. | 1 job/skill; conditional load triggers; 10+ MCP tools use `defer_loading` or Code Mode. |
| **Context Clash** | Duplicating `AGENTS.md`/Rules or keeping deprecated rules inline. | Single Home per Rule; legacy rules in `<details>` or `[SUPERSEDED]`; 1 default + 1 escape. |
| **Lost in the Middle** | Burying invariants mid-file. | **U-Curve:** invariants & routing at **top**; output contract, checklist & stops at **bottom**. |
| **Chroma Context Rot** | One plausible distractor raises error across frontier models. | Split `references/` into MECE single-topic files; never bulk-read monoliths. |
| **NoLiMa Recall Cliff** | Zero lexical overlap drops recall `< 50%` at `32K`. | Concrete domain nouns, file formats, CLI names, and explicit routing tables. |
| **RULER / MRCR v2 / BABILong** | Multi-variable tracking collapses past `32K–128K` (10–20% effective use). | Externalize state (`feature_list.json`); offload counting/joins/validation to `scripts/`. |
| **Serialization Bloat (2x–4x)** | Repeated-key JSON/UUIDs or base64 blobs in references/outputs. | Compact Markdown tables; compact JSON/CSV/TSV; zero raw base64 dumps. |

---

## 2. KV-Cache Stability (Manus 6 Laws) & MCP Code Mode

Prompt-cache hit rate (**target `> 70%`**) drives 10x–20x input cost/latency savings:

1. **Static Byte-Identical Tier-1 Prefix:** Sort `<available_skills>` by `name`; zero timestamps, session IDs, or live counters; pre-filter disabled skills; keep API skill lists constant per session.
2. **Append-Only Tier-2 Activation:** Deliver activated `SKILL.md` as tool results or user turns—never splice into the system prompt mid-session (busts cache from token 0 and breaks preserved thinking).
3. **Mask, Don't Mutate Tools (+ MCP Code Mode):** With 10+ MCP tools, use `defer_loading: true`, logit masking, or **MCP Code Mode** (filesystem `./servers/` modules delivering up to **98.7%** token reduction, e.g., `150K -> 2K` tok).
4. **Zero-Row-Dump Reversible Handles:** Payloads `> 50` rows or `> 10 KB` write to `--output FILE` and emit `{path, row_count, schema, sample_rows}` to `stdout`.
5. **Preserve Error Traces & Protect Active Skills:** Set `exclude_tools: ["memory", "activate_skill"]` (`clear_tool_inputs: false`, `clear_at_least: 25000–50000`) and exempt `<skill_content>`. Keep concise error traces visible until fixed; offload passing logs.
6. **Break Few-Shot Self-Mimicry:** Isolate batch items (30 PRs, 40 files) in fresh subagents or explicit reset checkpoints so item #2 errors are not copied downstream.

---

## 3. Flagship Benchmarks & Seven Production Patterns

All 7 flagship skills in `anthropics/skills` stay `<= 486L` (`docx` 93L, `webapp-testing` 96L, `xlsx` 105L, `mcp-builder` 253L + 3,291L in 5 refs, `pptx` 272L, `pdf` 315L + 8 scripts, `skill-creator` 486L + 3 subagents) while scaling to thousands of lines.

1. **Thin Router + Targeted Jump/Routing Map:** `SKILL.md <= 150–180L` routing to single-topic `references/` or exact spans so irrelevant context stays unloaded.
2. **Gotcha-First Compressed Routers (`docx`, `xlsx`, `pptx`):** Open with 3–4 row `Task -> Approach` table, list preinstalled libs, and devote ~70% to silent footguns.
3. **1-Level-Deep Modular `references/`:** Direct 1-hop links from `SKILL.md` (zero `A -> B -> C` chains); `<= 15L` Scope+TOC if `> 100L`; `grep` hints for large schemas.
4. **Plan-Validate-Execute Dual-Track Pipelines (`pdf`):** Tiny probe script branches deterministically; emit JSON plan (`field_values.json`), validate deterministically, then mutate target.
5. **3-Tier Content + Diff-Schema + Fresh Visual QA:** (a) Grep leaked placeholders (`TODO`, `lorem`, `[insert`), (b) diff-baselined validator (`--original`) + formula recalc inspecting JSON `status` (never exit `0` alone), (c) sandbox-safe render (`soffice.py` + clear stale images + `pdftoppm`) reviewed by a **fresh subagent**.
6. **Phase-Gated Multi-SDK Routing + Allowlisted Live Hydration (`mcp-builder`):** Sequential phases with branch-only loads (never mix SDK versions) and optional `llms.txt`/`sitemap.xml` fetches restricted strictly to vetted first-party domains.
7. **Vendored Helpers, Forked Subagents & Multi-Env Orchestrators:**
   - **Vendor shared helpers** (`scripts/office/`) inside each skill (no cross-skill imports exist yet).
   - **Anthropic vs. Cognition Law:** Parallelize read-only audits/visual QA/CaMeL quarantine in fresh subagents (`<= 1,500`-tok briefs + Filesystem Artifact Bypass); serialize coupled code edits in one linear writer (or frozen-interface disjoint worktrees).
   - **Forked Subagent Guards:** Pass full context (zero history), set `background: false` for foreground edits/rewind, and add `<subagent_policy>` damping against spawning subagents for trivial edits.
   - **Multi-Env Fallbacks:** Degrade gracefully across full CLI, headless static HTML, and chat-only sandboxes.

---

## 4. Authoring Craft & 2026 Frontier Calibration

- **Grounding (Claude A / Claude B):** Draft from real solved sessions, postmortems, and PR reviews (Claude A); test in fresh zero-history sessions (Claude B) while reading execution traces for missed or over-read files.
- **Degrees of Freedom (Narrow Bridge vs. Open Field):** High freedom (heuristics + *why*) for advice/reviews; medium (parameterized templates) for reports; low (exact commands, pinned flags, validators) for fragile migrations/binaries/compliance.
- **Core Laws:** Delete what the model already knows; explain *why* over bare bans; give **1 default + max 1 escape hatch**; teach procedures over hardcoded instances; authorize `BLOCKED` / `"I don't know"`.
- **Six 2026 Frontier Calibration Rules:**
  1. **Retire Reasoning Scaffolds:** Never request `<thinking>`/`<brainstorm>` tags or custom `think` tools (rely on native adaptive thinking).
  2. **Zero Trailing Assistant Prefills:** Use Structured Outputs, tool enums, or user continuations (prefills return HTTP 400).
  3. **Eliminate Per-Tool Reviewers:** **+89% cost, 0% accuracy gain**—use one final objective completion gate.
  4. **Strip Emotional Pressure & Shout-Caps:** Zero accuracy gain; active overtriggering on frontier models.
  5. **Explicit Posture & Hygiene:** Default-to-action + reversibility gates for build skills; read-only `investigate-before-answering` for audits; parallel read batching; Scratch Cleanup; Anti-Test-Gaming.
  6. **Cross-Tier Validation:** Test across fast (clarity), balanced (efficiency), and frontier (zero micromanagement) tiers.
- **MCP & Hygiene:** Qualify MCP tools as `ServerName:tool_name`; keep one canonical term per concept; promote helper code repeated across 2+ traces into `scripts/`; copy read-only skills to writable staging before edits.

---

## 5. Pinned Runners, Inline-Dep Scripts & Agentic CLI Laws

- **Pinned Runners & Inline Deps:** Pin ephemeral tools (`uvx ruff@0.8.0`, `pipx run 'black==24.10.0'`, `npx eslint@9`, `deno run --allow-read npm:eslint@9`, `go run ...@vX.Y.Z`) and declare prereqs in `compatibility:`. Use Python **PEP 723** (`# /// script` + `uv run` / `uv lock --script`), Deno `npm:`/`jsr:`, Bun pinned imports, or Ruby `bundler/inline`. Hosted offline sandboxes (`references/client-runtime-matrix.md`) require stdlib or preinstalled packages only.
- **Ten Agentic CLI Laws ("Solve, Don't Defer"):**
  1. **TTY ban:** Never block on `input()`, `getpass()`, or `y/n`; accept flags, env vars, or `stdin`.
  2. **`--help`-first:** Compact syntax/flags/defaults/exit codes/examples; instruct agents not to bulk-read source.
  3. **Execute vs. Read phrasing:** *"Run `scripts/tool.py`"* (0 source tokens) vs. *"Read `scripts/tool.py`"*.
  4. **Solve, don't defer:** Catch expected OS/parse errors cleanly with actionable recovery text.
  5. **No voodoo constants:** Comment/justify every timeout, retry, or cap.
  6. **Structured `stdout`, diagnostic `stderr`:** Emit recursively key-sorted JSON/CSV/TSV to `stdout`; warnings to `stderr`.
  7. **Idempotency & strict enums:** Create-if-not-exists; reject invalid enums; clean stale temp files.
  8. **Safety & archive controls:** `--dry-run` / `--force`; safe Python `zipfile` + `defusedxml` (never raw `unzip`).
  9. **Distinct exit codes + JSON status:** Document exit codes (`0/1/2/3`) and explicitly parse JSON `status` fields.
  10. **Bounded output (Zero-Row-Dump):** Default JSON `stdout <= 1,500` tok, `--summary <= 60L`, `--output FILE` handle.
