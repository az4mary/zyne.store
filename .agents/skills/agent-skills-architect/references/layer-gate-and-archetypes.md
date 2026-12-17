# Layer Gate, Intake & Complex Skill Archetypes

> **Scope:** Six-point intake, Single-Home-per-Rule Layer Gate, routing matrix, and six complex blueprints (B1–B6). Defer all client limits and CLI versions to `references/client-runtime-matrix.md`.
>
> **Contents:**
> 1. [Six-Point Intake & Skill Taxonomy](#1-six-point-intake--skill-taxonomy)
> 2. [Single-Home-per-Rule Layer Selection Gate (7 Layers + MCP)](#2-single-home-per-rule-layer-selection-gate-7-layers--mcp)
> 3. [Instant Consultation Routing Matrix](#3-instant-consultation-routing-matrix)
> 4. [Six Complex Skill Archetype Blueprints (B1–B6)](#4-six-complex-skill-archetype-blueprints-b1b6)
> 5. [AI-to-AI Consultation Brief Format](#5-ai-to-ai-consultation-brief-format)

---

## 1. Six-Point Intake & Skill Taxonomy

Run this intake before drafting any `SKILL.md`—wrong layer placement degrades agent performance.

1. **Archetype & Category:** Thin advisory router, script-heavy pipeline, multi-phase workflow, codebase/QA playbook, regulated/untrusted-input workflow, or cross-client package; **Capability Uplift** vs. **Encoded Preference**.
2. **Target Clients & Portability Tier:** Single native client (Tier C), local dual-layer extensions (Tier B), or universal 6-field surfaces incl. hosted APIs and `skills-ref` (Tier A; `references/client-runtime-matrix.md`).
3. **Invocation Posture:** Auto + manual, **manual-only** (destructive/side-effect ops), or **background-only** (silent reference).
4. **Corpus & Horizon Scale:** Total docs (`< 150L` vs. `150–500L` vs. `500–5,000+L`), turns (`< 15` vs. `15–100+` multi-session), and competing Tier-1 catalog count.
5. **Execution & Tool Surface:** Prose-only, pinned ephemeral runners (`uvx`/`npx`), bundled `scripts/`, MCP servers (10+ tools need `defer_loading` or MCP Code Mode), or offline containers.
6. **Trust & Compliance:** Untrusted inputs (forked PRs, emails, web pages, uploads), PII/HIPAA/ZDR rules, third-party scripts, or multi-tenant isolation.

| Category | Definition & Examples | Durability | Eval Role |
| :--- | :--- | :--- | :--- |
| **Capability Uplift** | Workarounds base models fail natively (coordinate PDF forms, complex OOXML). | **Temporary:** Absorbed by newer frontier models. | **Retirement detector:** Prune when `without_skill` matches `with_skill` (`delta ~ 0%`). |
| **Encoded Preference** | Proprietary team SOPs, rubrics, or API sequences (release notes, NDA review). | **Durable:** Persists with the org workflow. | **Regression guard:** Verifies workflow fidelity across upgrades. |

**Forward Trajectory ("Skill to Specification"):** As models advance, declarative rubrics and executable evals become the durable core while imperative micro-steps shrink.

---

## 2. Single-Home-per-Rule Layer Selection Gate (7 Layers + MCP)

| Layer | Load Timing | Determinism & Compaction | Single Authoritative Home | Never Put in a Skill Instead |
| :--- | :--- | :--- | :--- | :--- |
| **1. System Instructions** | Session start; static prefix. | Probabilistic; never compacted. | Global persona, tone, universal safety, output schema. | Redefining global identity or safety policy. |
| **2. Root File (`AGENTS.md` / `CLAUDE.md`)** | Every boot (`< 200L` / `< 2K` tok). | Probabilistic; re-read on compaction. | Repo topology, build/test commands, Git workflow, workspace boundary. | Task SOPs in `AGENTS.md` or copying `AGENTS.md` into skills. |
| **3. Subdirectory Docs** | Lazy on subtree edit. | Probabilistic; reloads on touch. | Module-local invariants, legacy folder quirks. | Global skill for one folder's rules. |
| **4. Rules (Global / Glob)** | Boot or file-glob match. | Probabilistic; re-injected on compaction. | Always-on invariants on matching files. | Probabilistic skill activation for mandatory compliance rules. |
| **5. Agent Skills (`SKILL.md`)** | Tier-1 boot; Tier-2 on demand; Tier-3 JIT. | Probabilistic prose + deterministic scripts; compaction-exempt. | **Repeatable procedures, domain playbooks, rubrics, bundled scripts, templates, gotchas.** | Security sandboxes, deterministic blocks (Hooks), or API auth (MCP). |
| **6. Subagents** | Metadata at boot; isolated child window. | Autonomous loop returning bounded summary. | Parallel read-only audits, noisy logs, disjoint worktrees, CaMeL quarantine. | Multi-agent teams before testing single-agent + Skills (~15x vs ~4x tok). |
| **7. Hooks** | Lifecycle events (near-zero LLM cost). | **100% deterministic**; bypasses compaction. | Hard blocks (secrets, destructive shell, inline shell guard), auto-lint, audit logs. | Prose requests where 100% enforcement is required. |
| **8. MCP Servers** | Static schemas, `defer_loading`, or Code Mode. | Deterministic API/tool calls. | **Authenticated external APIs & live data/actions.** | Re-implementing external API auth; MCP is *hands*, Skills are *know-how*. |

**Three Layer Laws:** (1) **Single Home per Rule**—reference sibling layers concisely instead of duplicating (prevents Context Clash). (2) **Codebase Adaptation Over Blanket Bans**—match surrounding module conventions. (3) **Skills Are Not a Security Sandbox**—never store keys, tokens, or raw PII in skill files.

---

## 3. Instant Consultation Routing Matrix

| Consulting Need | Primary Blueprint & Module | `SKILL.md` Target | Non-Negotiable Safeguards |
| :--- | :--- | :--- | :--- |
| **Thin domain / AI-to-AI advisory** | B2 + `references/complex-patterns-and-context.md` | `<= 150L` (`<= 12 KB`) | No bulk handbook reads; 1-hop single-topic `references/`; calm negative boundary. |
| **Script/CLI or binary pipeline** | B1 + `references/complex-patterns-and-context.md` | `<= 350L` (`<= 20 KB`) | Zero TTY prompts; `--help`-first; Zero-Row-Dump; inspect JSON `status`. |
| **Multi-phase workflow (>20 turns)** | B3 + `references/complex-patterns-and-context.md` | `<= 250L` | Externalize state (`feature_list.json`/`progress.md`); front-load invariants; reset `<= 150K` tok. |
| **Cross-client distributable skill** | B6 + `references/client-runtime-matrix.md` | `<= 450L` (`<= 20 KB`) | Tier-A 6-field core; verb-noun `name`; POSIX `/`; zero Tier-C core reliance. |
| **Trigger, bloat, or output defects** | `references/triggers-evals-and-lifecycle.md` | Prune `<= 450L` | Strip shout-caps; 20-query 60/40 NoLiMa + Chroma; paired blind A/B; prune ~0%-delta uplift. |
| **Third-party audit / regulated data** | B5 + `references/security-and-audit-rubric.md` | `<= 300L` | 3-layer CaMeL + `--fenced-view`; ban shell/remote loaders; pin SHAs; verify ZDR/HIPAA in `references/client-runtime-matrix.md`. |
| **Compliant agent harness build** | `references/security-and-audit-rubric.md` + `references/client-runtime-matrix.md` | N/A | Sorted Tier-1 catalog; escape `<location>` XML; Workspace Trust; compaction exemption; `enum` tool. |

---

## 4. Six Complex Skill Archetype Blueprints (B1–B6)

- **B1 — Tooling & Script-Heavy Automation:** *Use:* PDF/Office, ETL, charts, binary transforms, complex CLIs. *Layout:* Gotcha-first `SKILL.md` (`<= 350L`, `<= 20 KB`) + inline-dep `scripts/` (stdlib for offline API) + vendored validators. *Controls:* `--help`-first; Plan-Validate-Execute JSON plans; TTY ban; Zero-Row-Dump (`> 50` rows / `> 10 KB` to `--output FILE`); inspect JSON `status`; safe `zipfile` + `defusedxml`. *Risk:* Truncated `stdout`, stale temp clobbering, TTY hangs.
- **B2 — Deep Domain Knowledge & AI-to-AI Advisory:** *Use:* Architecture consultants, legal/compliance rubrics, `600–5,000+L` docs. *Layout:* Thin Router `SKILL.md` (`<= 150–180L`, `<= 12 KB`) with Context SLA, 6-Point Intake, Semantic Routing Table to 1-hop MECE `references/*.md` (`<= 250L`, `<= 12 KB`, `<= 15L` Scope+TOC if `> 100L`). *Controls:* Load max 1–2 refs (defeats Chroma Context Rot); read-only posture; explicit negative boundary. *Risk:* Bulk-reading monoliths and blowing Boot SLA.
- **B3 — Multi-Phase Long-Horizon Workflows & Releases:** *Use:* 20–100+ turn builds, releases, migrations. *Layout:* Phase-gated `SKILL.md` (`<= 250L`) with phase-exit gates + `feature_list.json` / `progress.md < 150L`. *Controls:* Front-load invariants in top `150L` (`references/client-runtime-matrix.md`); *"Re-Read on Resume"* rule; clean reset `< 150K` tok; manual-only guard for deploys. *Risk:* Compaction amnesia or one-shotting 10 phases.
- **B4 — Codebase, Framework, Migration & QA Automation:** *Use:* Playwright E2E, upgrades, multi-file audits, visual QA. *Layout:* ASCII decision tree `SKILL.md` (`<= 200L`) + black-box wrapper in `scripts/` + `assets/` examples + fresh-subagent verification. *Controls:* **Anthropic vs. Cognition Law** (parallel read-only audits/visual QA `<= 1,500`-tok briefs + Filesystem Artifact Bypass; linear single writer for coupled edits); `<subagent_policy>` damping; Scratch Cleanup; Anti-Test-Gaming. *Risk:* Eager subagent sprawl or generator confirmation bias.
- **B5 — Regulated, Enterprise & Untrusted-Input Skills:** *Use:* Forked PRs, uploads, emails, web pages, PII/HIPAA/multi-tenant. *Layout:* Narrow `SKILL.md` (`<= 300L`) + **CaMeL Control/Data Separation** (zero-tool Q-LLM or static parser before P-LLM) + MCP boundary PII tokenization. *Controls:* Check ZDR/HIPAA eligibility in `references/client-runtime-matrix.md`; ban blanket shell & remote loaders; `--network none` + `:ro` skill mounts; manual-only + HITL on side effects; `tenant_id + ACL_hash` caches. *Risk:* Indirect prompt injection or non-ZDR compliance breach.
- **B6 — Cross-Client Distributable & Marketplace Skills:** *Use:* Open-source SDKs, multi-IDE enterprise catalogs. *Layout:* `.agents/skills/<verb-noun>/SKILL.md` (1 hop, `<= 450L`, `<= 20 KB`, LF, UTF-8 no BOM) + Tier-A 6-field frontmatter + optional `agents/openai.yaml` + vendored helpers + lockfile pinning. *Controls:* Zero Tier-C core reliance; strip Tier-B keys for strict API/web builds; dual validator CI (`references/client-runtime-matrix.md`); pin commit SHAs. *Risk:* API upload crashes, unexpanded client syntax, or name-only trigger loss.

---

## 5. AI-to-AI Consultation Brief Format

Collect: `Consulting Agent/Project`, `Skill Goal & Category` (Uplift vs. Preference), `Target Clients & Portability Tier` (A/B/C), `Invocation Posture` (Auto / Manual-Only / Background-Only), `Corpus & Horizon Scale` (lines, turns, catalog count), `Execution & Tool Surface` (prose / pinned CLI / `scripts/` / MCP count), `Trust & Compliance` (trusted / untrusted CaMeL / PII-ZDR-HIPAA / multi-tenant), and `Decision or Symptom`.
