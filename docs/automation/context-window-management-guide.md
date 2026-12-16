# Context Window Management for Long-Horizon Projects — Operational Playbook

> **Author:** Hannah Lindholm, Principal AI Systems Architect  
> **Scope:** End-to-end operational reference synthesized up to 2 levels deep from [Anthropic Claude Context Windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) (plus Compaction, Context Editing, Task Budgets, Tool Context, Memory Tool, Prompt Caching, *Effective Context Engineering*, and *Effective Harnesses for Long-Running Agents*), [Google Developers Blog — ADK Context-Aware Multi-Agent Architecture](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) (plus `google/adk-python`), [Google AI Studio — Long Context](https://aistudio.google.com/docs/long-context) (plus Context Caching, Long Decode, and Token Counting), and [Redis — Context Window Management Developer Guide](https://redis.io/blog/context-window-management-llm-apps-developer-guide/) (plus Agent Memory Server, LangCache, and cited long-context/RAG research).  
> **Use this doc to:** Architect, run, and govern complex, lengthy AI-assisted projects and production multi-agent systems from kickoff to final delivery **without context rot, instruction drift, latency spirals, or cross-session amnesia**.

---

## Table of Contents

1. [Why Context Degrades & The Unified Mental Model](#1-why-context-degrades--the-unified-mental-model)
   - [1.1 Three Physical Failure Forces](#11-three-physical-failure-forces)
   - [1.2 The Compiler & Budget Thesis](#12-the-compiler--budget-thesis)
   - [1.3 Frontier Model Context Mechanics (Claude vs. Gemini)](#13-frontier-model-context-mechanics-claude-vs-gemini)
   - [1.4 Token Budget Accounting Model](#14-token-budget-accounting-model)
2. [Four-Tier Context Architecture (Separate Storage from Working View)](#2-four-tier-context-architecture-separate-storage-from-working-view)
   - [2.1 Architectural Overview & Pipeline](#21-architectural-overview--pipeline)
   - [2.2 Tier Breakdown & Lifecycle Rules](#22-tier-breakdown--lifecycle-rules)
   - [2.3 Long-Term Memory Taxonomy (CoALA) & Decay](#23-long-term-memory-taxonomy-coala--decay)
3. [Start-to-Finish Project Execution Protocol (Zero-Degradation Multi-Session Harness)](#3-start-to-finish-project-execution-protocol-zero-degradation-multi-session-harness)
   - [3.1 Phase 0 — Initializer Session (Day-0 Scaffolding)](#31-phase-0--initializer-session-day-0-scaffolding)
   - [3.2 Phase 1 — Session Boot Sequence (< 5% Context Warmup)](#32-phase-1--session-boot-sequence--5-context-warmup)
   - [3.3 Phase 2 — Single-Feature Incremental Execution Loop](#33-phase-2--single-feature-incremental-execution-loop)
   - [3.4 Phase 3 — Clean-State Handoff & Context Reset](#34-phase-3--clean-state-handoff--context-reset)
   - [3.5 Long-Horizon Failure Modes & Structural Fixes](#35-long-horizon-failure-modes--structural-fixes)
4. [In-Session Hygiene: Pruning, Context Editing, Compaction & Budgets](#4-in-session-hygiene-pruning-context-editing-compaction--budgets)
   - [4.1 Preventing Bloat at the Source (Prompts & Tools)](#41-preventing-bloat-at-the-source-prompts--tools)
   - [4.2 Surgical Context Editing (Tool & Thinking Clearing)](#42-surgical-context-editing-tool--thinking-clearing)
   - [4.3 Compaction Strategies Compared](#43-compaction-strategies-compared)
   - [4.4 Advisory Task Budgets & Effort Calibration](#44-advisory-task-budgets--effort-calibration)
5. [Multi-Agent Context Isolation & Handoff Engineering](#5-multi-agent-context-isolation--handoff-engineering)
   - [5.1 Preventing Context Explosions](#51-preventing-context-explosions)
   - [5.2 Agents-as-Tools vs. Scoped Agent Transfer](#52-agents-as-tools-vs-scoped-agent-transfer)
   - [5.3 Conversation Translation (Narrative Casting & Action Attribution)](#53-conversation-translation-narrative-casting--action-attribution)
   - [5.4 Choosing Compaction vs. Note-Taking vs. Sub-Agents](#54-choosing-compaction-vs-note-taking-vs-sub-agents)
6. [Long Context vs. RAG, Hybrid Retrieval & Caching Economics](#6-long-context-vs-rag-hybrid-retrieval--caching-economics)
   - [6.1 Direct Long Context vs. Hybrid RAG vs. JIT Agentic Search](#61-direct-long-context-vs-hybrid-rag-vs-jit-agentic-search)
   - [6.2 Static-to-Volatile Prefix Ordering & Query Placement](#62-static-to-volatile-prefix-ordering--query-placement)
   - [6.3 Prefix Caching (Gemini & Claude) and Semantic Caching (Redis)](#63-prefix-caching-gemini--claude-and-semantic-caching-redis)
   - [6.4 High-Precision RAG Infrastructure (Chunking, Hybrid Search & Indexing)](#64-high-precision-rag-infrastructure-chunking-hybrid-search--indexing)
7. [Observability, Guardrails & Degradation Diagnostics](#7-observability-guardrails--degradation-diagnostics)
   - [7.1 Pre-Flight Token Counting & Telemetry Metrics](#71-pre-flight-token-counting--telemetry-metrics)
   - [7.2 Degradation Thresholds & Escalation Ladder](#72-degradation-thresholds--escalation-ladder)
   - [7.3 Symptom-to-Root-Cause Diagnostic Table](#73-symptom-to-root-cause-diagnostic-table)
8. [Ready-to-Use Templates & Operational Checklists](#8-ready-to-use-templates--operational-checklists)
   - [8.1 Starter State Artifacts (`feature_list.json`, `progress.md`, `init.ps1`)](#81-starter-state-artifacts-feature_listjson-progressmd-initps1)
   - [8.2 Cache-Friendly Request Envelope Pattern](#82-cache-friendly-request-envelope-pattern)
   - [Checklist A — Day-0 Project Kickoff (Initializer)](#checklist-a--day-0-project-kickoff-initializer)
   - [Checklist B — Every-Session Shift Handoff (Start & End)](#checklist-b--every-session-shift-handoff-start--end)
   - [Checklist C — Mid-Session Context Hygiene & Emergency Recovery](#checklist-c--mid-session-context-hygiene--emergency-recovery)
   - [Checklist D — Production Multi-Agent & RAG Context Audit](#checklist-d--production-multi-agent--rag-context-audit)
9. [Appendix: 2-Level Source Documentation Map](#9-appendix-2-level-source-documentation-map)

---

## 1. Why Context Degrades & The Unified Mental Model

Modern frontier models advertise **1M–2M token context windows**. Treating that capacity as a dumping ground for raw logs, full repositories, and infinite chat history is the single fastest way to derail a complex project. Every major provider and infrastructure benchmark agrees on the same operational law: **context capacity is not the same as effective reasoning capacity**.

### 1.1 Three Physical Failure Forces

| Failure Force | Mechanism | Observed Production Impact |
| :--- | :--- | :--- |
| **1. Attention Dilution & Context Rot** | Transformer self-attention computes pairwise relationships across all `n` tokens (`O(n²)` interactions). Models also train disproportionately on shorter sequences and rely on positional interpolation at extreme lengths. | **Lost-in-the-Middle** (Liu et al., 2023): models attend strongly to start/end tokens and miss mid-context facts. **Effective context length** (RULER, 2024) is consistently shorter than advertised limits. Single-needle recall can reach ~99%, but multi-needle cross-document synthesis degrades sharply as irrelevant tokens accumulate. |
| **2. Cost & Latency Spirals** | Every turn re-sends prior turns, system prompts, tools, and unpruned tool outputs unless explicitly cached or pruned. | Benchmarks show **> 7× latency increases** by 15,000 words of unoptimized context. Retrieving 10 mediocre 500-token chunks instead of 3 crisp chunks adds 3,500 wasted input tokens per turn—compounding across hundreds of agent turns. |
| **3. Hard Limits & Truncation Cliffs** | Unbounded transcripts, raw JSON/CSV tool responses, preserved thinking blocks, and multimodal files eventually hit window or request-size ceilings. | Requests fail with HTTP `400 invalid_request_error` ("prompt is too long"), truncate mid-edit (`stop_reason: "model_context_window_exceeded"`), or leave half-finished code without documentation. |

### 1.2 The Compiler & Budget Thesis

Across Anthropic's *Effective Context Engineering*, Google ADK's production architecture, Gemini's long-context optimization model, and Redis's developer guide, a single unified discipline emerges:

1. **Context is a compiled view, not a mutable string buffer (ADK Thesis):** Never append everything directly into one monolithic prompt. Separate **durable storage** (Session event logs, Artifacts, Long-Term Memory, Git/files) from the ephemeral **Working Context** compiled for a single LLM call through explicit, ordered transformations.
2. **Minimize tokens while maximizing signal (Attention Budget):** Good context engineering means assembling **the smallest possible set of high-signal tokens** that maximize the probability of the exact behavior you want right now.
3. **Scope by default; retrieve just-in-time (JIT):** Every model turn and every sub-agent starts with the *minimum* required context and pulls deeper detail on demand via targeted search, file handles, artifacts, or memory queries.
4. **Never rely on a single context window for a multi-hour/multi-week project:** Design explicit external state artifacts and clean-state shift handoffs so session #40 performs at the exact same quality bar as session #1.

### 1.3 Frontier Model Context Mechanics (Claude vs. Gemini)

Knowing the exact token accounting rules of your model family prevents silent overflow and broken prompt caches:

| Dimension | Anthropic Claude (Messages API — 2026) | Google Gemini (Interactions / `generateContent` — 2026) |
| :--- | :--- | :--- |
| **Context Window** | **1M tokens default** on Claude Opus 4.6–5.5, Sonnet 4.6–5.5, Haiku 5.5, Fable/Mythos 5–5.2 (no beta header required; standard pricing except Haiku 5.5 > 100K surcharge). **200K** on earlier models. | **1M tokens (`1,048,576`)** on Gemini 4 (`gemini-4-neon`, `gemini-4-carbon`, `gemini-4-hydrogen`) and Gemini 3/2.5; up to 2M on legacy Pro tiers. |
| **Output Budget** | Up to **128K `max_tokens`** per request (1M-window models). Output + thinking + input all share the context window. | **Gemini 4:** Unified 1M window **shared across input, thinking, and output**. Default `max_output_tokens` is 64K (65,536); **Long Decode** raises output up to `1,048,576 - input` via sequential 64K hops (32K non-streaming on Carbon). **Gemini 3 / 2.5:** Separate 1M input + 64K output budgets. |
| **Thinking Token Retention** | **Preserved by default** on Opus 4.5+, Sonnet 4.6+, Haiku 5.5+, Fable/Mythos (carried into subsequent turns and billed as input). Earlier models auto-strip prior thinking after user turns. Tool-use loops require returning unmodified signed thinking blocks with tool results. | Thinking tokens (`total_thought_tokens`) share the output/window budget; tracked separately in `usage`. |
| **Overflow Behavior** | Input > window → HTTP `400 invalid_request_error`. On Claude 4.5+, if `input + max_tokens > window`, request is accepted and stops cleanly with `stop_reason: "model_context_window_exceeded"`. | On Gemini 4, if `input + max_output_tokens > 1,048,576`, API automatically caps output to remaining space (`1,048,576 - input`). |
| **Multimodal & Payload Limits** | Up to **600 images or PDF pages** per request (100 on 200K models); HTTP request-size limits may trigger before token limits. | Native text, PDF, image, audio, and video via **Files API** (upload once, pass lightweight URIs in fixed order across turns). Approx. 4 chars/token (~60–80 English words per 100 tokens). |
| **Cache Occupancy Rule** | `input_tokens + cache_read_input_tokens + cache_creation_input_tokens` **all count 1:1** toward the context window. Caching lowers price/TTFT, *not* window occupancy. | `total_cached_tokens` **counts 1:1** toward both context window size and standard TPM limits (and at discounted rate toward spend-based rate limits). |

### 1.4 Token Budget Accounting Model

Treat every LLM call like a financial budget divided into six explicit buckets. Track them separately so you immediately see which bucket is bloating:

```text
Total Working Context Budget (Target Operational Ceiling: <= 40–60% of physical window)
├── 1. Static Control Plane     [Fixed prefix: system prompt, persona, rules, schemas]       ~5–10%
├── 2. Tool Definitions         [Core active tools only; defer 10+ tools via tool search]    ~2–8%
├── 3. Grounding / Reference    [Cached docs, Files API URIs, or top-k hybrid RAG chunks]   ~15–30%
├── 4. Session Working Memory   [Compacted summary + last N verbatim turns + active files]  ~15–25%
├── 5. Active User Turn / Task  [Current objective placed at the END of the prompt]          ~2–5%
└── 6. Output & Thinking Margin [Reserved headroom for reasoning, tool calls, and code]     ~20–30%
```

> **Rule of Thumb:** Even on a 1M-token model, operate routine agentic turns inside a **working ceiling of 80K–200K tokens** (or lower for fast sub-tasks). Reserve the upper range (300K–800K+) deliberately for one-shot global synthesis passes (e.g., full-codebase audits, multi-hour video analysis, or many-shot in-context learning)—never for drifting 80-turn chat histories.

---

## 2. Four-Tier Context Architecture (Separate Storage from Working View)

To prevent degradation from start to finish, structure your project—whether run via interactive coding agents or deployed as a production multi-agent app—into **four distinct tiers**.

### 2.1 Architectural Overview & Pipeline

```mermaid
flowchart TD
    subgraph Durable["Durable External State (Source of Truth)"]
        S["Tier 1: Session and Event Log (Structured turns, tool traces, Git log)"]
        A["Tier 2: Artifact Store (Files, CSVs, PDFs, logs, repos)"]
        M["Tier 3: Long-Term Memory (Episodic, Procedural, Semantic / Vector + JSON)"]
    end

    subgraph Compiler["Context Compiler Pipeline (Ordered Passes)"]
        P1["1. Static Prefix Loader (static_instruction + core tools)"]
        P2["2. Selection and Filter (Drop noise, apply rules / compaction)"]
        P3["3. JIT and Proactive Retrieval (Handles, hybrid RAG, memory snippets)"]
        P4["4. Cache-Aware Assembly (Static -> Semi-static -> Volatile -> Query)"]
    end

    W["Tier 0: Working Context (Ephemeral Per-Call LLM Prompt)"]
    LLM["Frontier Model Invocation"]

    S --> P2
    A -->|"Lightweight Handles / Ephemeral Expansion"| P3
    M -->|"Reactive and Proactive Recall"| P3
    P1 --> P2 --> P3 --> P4 --> W --> LLM
    LLM -->|"New Events / Notes / Commits"| S
    LLM -->|"Write / Update Artifacts"| A
    LLM -->|"Extract Facts and Summaries"| M
```

### 2.2 Tier Breakdown & Lifecycle Rules

| Tier | Analogy | What Lives Here | Lifecycle & Operational Rule |
| :--- | :--- | :--- | :--- |
| **Tier 0: Working Context** | CPU L1 / Active RAM | Static instructions, active tools, compacted summary, last *N* turns, JIT-loaded file excerpts, current query. | **Ephemeral.** Rebuilt fresh per invocation via ordered processors. Thrown away after the call. Changes to prompt formatting never require migrating durable storage. |
| **Tier 1: Session & Event Log** | Transaction Journal | Chronological strongly-typed `Event` records (user turns, assistant replies, tool calls/results, control signals, errors), structured scratchpad variables, Git history. | **Durable per workflow/session.** Source of truth for observability, replay/time-travel debugging, and asynchronous session-layer compaction. |
| **Tier 2: Artifact Store** | Object / File Storage | Large datasets (5MB CSVs, raw API dumps, build logs, PDFs, videos, repository source files). | **Handle Pattern + Ephemeral Expansion.** Never paste raw multi-megabyte payloads into chat history. Expose only `{name, path, summary, version}` in working context; load raw bytes temporarily via tool (`LoadArtifactsTool` / targeted `read_file` ranges / `Files API`), then offload immediately once processed. |
| **Tier 3: Long-Term Memory** | Persistent Hard Drive | Cross-session knowledge: architectural decisions, user/client preferences, feature progress checklists, debugging playbooks, domain knowledge bases. | **Searchable, never permanently pinned in full.** Populated via structured extraction, summarization, or semantic vectorization. Accessed reactively (agent calls search/memory tool) or proactively (pre-processor injects top relevant snippets). |

### 2.3 Long-Term Memory Taxonomy (CoALA) & Decay

Drawing from the CoALA framework (as operationalized in Redis Agent Memory Server and ADK `MemoryService`), match your project's memory types to actual need instead of storing everything indiscriminately:

| Memory Type | What It Stores | Project Example | Recommended Storage Format |
| :--- | :--- | :--- | :--- |
| **Episodic** | Specific past events, completed milestones, and prior shift outcomes. | *"Session 14 migrated `auth.ts` and discovered OAuth callback fails on trailing slash."* | Append-only `progress.md`, Git commit history, timestamped vector entries. |
| **Procedural** | Learned workflows, operational runbooks, and tool usage recipes. | *"Always run `npm run lint` and Playwright smoke test before marking a feature passing."* | Versioned Agent Skills (`SKILL.md`), `AGENTS.md`, `init.sh`/`init.ps1`. |
| **Semantic** | Stable domain facts, schemas, API contracts, and business constraints. | *"Client SLA is 4h for Tier-1 accounts; database uses Postgres 16 with row-level security."* | Structured JSON/Markdown specs (`architecture.md`), hybrid vector + BM25 index. |

**Mandatory Memory Decay Controls (Anti-Pollution):**
Without forgetting rules, long-term memory degrades retrieval accuracy over time. Always implement at least one decay control:
1. **Recency Weighting:** Attach `updated_at` timestamps and score newer architectural/state memories higher than superseded ones.
2. **TTL / Eviction Policies:** Automatically expire transient scratchpads and stale session caches (e.g., Redis TTL/eviction policies).
3. **Supersede-on-Write:** When an architectural decision changes, explicitly mark the old entry `SUPERSEDED by ADR-012` (or overwrite structured state in JSON) rather than leaving conflicting facts in the retrieval index.

---

## 3. Start-to-Finish Project Execution Protocol (Zero-Degradation Multi-Session Harness)

Compaction alone is **not sufficient** for complex projects spanning dozens of hours or hundreds of tasks. Anthropic's long-running agent harness research uncovered two catastrophic failure modes even with frontier models and compaction:
1. **One-shotting:** The agent tries to build too much in a single window, hits context limits mid-implementation, and leaves undocumented, half-broken code.
2. **Premature victory:** A later session scans existing files, sees partial progress, and declares the project complete while skipping unbuilt edge cases or unverified flows.

Solve both by running your entire project as a **disciplined multi-shift engineering harness** where every new context window boots cleanly in under 5% of its token budget.

### 3.1 Phase 0 — Initializer Session (Day-0 Scaffolding)

Dedicate the **very first session** exclusively to creating the durable external scaffolding that every future session will rely on—*before* writing production features:

1. **Create `feature_list.json` (Structured Scope Contract):**
   - Expand the project specification into granular, testable end-to-end features (50–200+ items for large apps), each with explicit verification `steps` and `"passes": false`.
   - **Why JSON instead of Markdown?** Empirical harness testing shows models are far less likely to accidentally rewrite, drop, or corrupt structured JSON records compared to freeform Markdown checklists.
   - **Hard Invariant:** Embed a strict rule in your project prompt/rules: *"Never delete, weaken, or edit existing feature specifications in `feature_list.json`. Only flip `"passes": false` to `"passes": true` after verified end-to-end testing."*
2. **Create `progress.md` (Shift Handoff Log):**
   - A concise, reverse-chronological log capturing: last completed feature, current repo health, key decisions made, known blockers/gotchas, and exact next target.
3. **Create `init.sh` / `init.ps1` (Deterministic Environment Bootstrap):**
   - One command that starts services, runs migrations/builds, and executes a fast baseline smoke test. Eliminates 2,000–10,000 tokens of trial-and-error setup in every future session.
4. **Create `architecture.md` / `DECISIONS.md` (Stable Reference):**
   - Concise map of directory layout, data models, interfaces, and non-negotiable invariants (kept under ~3,000 tokens so it stays cheap to cache).
5. **Commit the Baseline to Git:**
   - Every future session now has a clean, inspectable `git log` and rollback safety net.

### 3.2 Phase 1 — Session Boot Sequence (< 5% Context Warmup)

Every subsequent session (or fresh context window after a reset) must execute the exact same 5-step boot routine before touching code:

1. **Verify working directory & branch:** `pwd` + `git status -sb`.
2. **Read shift handoff state:** Read `progress.md` + `git log --oneline -20`.
3. **Read active scope:** Inspect `feature_list.json` (or query only `passes == false` entries via script/filter if the list is huge).
4. **Run baseline verification:** Execute `init.ps1` / `init.sh` and run a core end-to-end smoke test.
5. **Heal before building:** If baseline functionality is broken, **fix the regression first** before picking up a new feature. Building new features on top of a broken baseline compounds context confusion exponentially.

### 3.3 Phase 2 — Single-Feature Incremental Execution Loop

1. **Lock scope to ONE feature (or one atomic milestone)** per working cycle.
2. **Navigate Just-in-Time (Progressive Disclosure):** Use `glob`, `grep`, directory listings, and targeted line-range reads rather than dumping entire folders into context. Metadata (folder paths, filenames, file sizes, timestamps) provides high-signal routing cues at near-zero token cost.
3. **Keep tool outputs lean:** Pipe verbose test runners, build logs, or database dumps through filters (`head`, `tail`, `--quiet`, error-only flags) or redirect full logs to a file in the project workspace and read only the failing slice.
4. **Verify end-to-end like a real user:** Unit tests and `curl` checks alone frequently miss UI/integration breakage. Use real browser automation, integration tests, or live CLI execution against every step listed in `feature_list.json`.
5. **Never mark a feature `passes: true` until every verification step passes.**

### 3.4 Phase 3 — Clean-State Handoff & Context Reset

End every feature milestone (or whenever context utilization crosses **~50–60%** of your working ceiling) with a clean-state commit and deliberate window reset:

1. **Leave the repository merge-ready:** Zero broken builds, zero stray debug artifacts, zero half-implemented files.
2. **Update `feature_list.json`:** Flip `"passes": true` only for verified features.
3. **Update `progress.md`:** Append a 5–10 line entry (completed feature ID, files touched, non-obvious gotchas discovered, exact next feature ID).
4. **Commit & push to Git** with a clear, descriptive message (so `git log` doubles as structured episodic memory).
5. **Start a fresh context window** for the next feature. A clean boot from structured artifacts beats a degraded 180K-token compacted session every time.

### 3.5 Long-Horizon Failure Modes & Structural Fixes

| Failure Mode | Why It Happens | Initializer (Day-0) Prevention | Execution-Session Prevention |
| :--- | :--- | :--- | :--- |
| **Premature project victory** | Agent sees partial app and assumes job is finished. | Author exhaustive `feature_list.json` with all items `"passes": false`. | Read `feature_list.json` at boot; work until zero required items remain `false`. |
| **One-shotting & mid-feature exhaustion** | Agent tries to implement 5 subsystems in one window and overflows. | Decompose spec into atomic, single-session features. | Enforce **one feature per cycle** + advisory `task_budget` / soft reset at 50–60% context. |
| **Broken/undocumented handoff state** | Session ends mid-edit with failing tests and no notes. | Initialize Git repo + `progress.md` template. | Boot with baseline smoke test; end only in a clean, tested, committed state + updated `progress.md`. |
| **False completion (untested bugs)** | Agent trusts code inspection or unit tests over real behavior. | Include explicit user-journey `steps` inside every JSON feature entry. | Require end-to-end execution (browser/CLI/API) before setting `"passes": true`. |
| **Bootstrap & exploration token waste** | Each new session re-discovers how to build, run, and test the repo. | Create deterministic `init.sh` / `init.ps1` + concise `architecture.md`. | Run `init` immediately at Step 4 of boot sequence. |

---

## 4. In-Session Hygiene: Pruning, Context Editing, Compaction & Budgets

When a single complex task *must* span many turns inside one session (e.g., deep debugging, multi-file refactoring, or live conversational workflows), apply a **four-layer defense** from lightest touch to heaviest.

### 4.1 Preventing Bloat at the Source (Prompts & Tools)

1. **System Prompt at the "Goldilocks Altitude":**
   - Avoid **too low** (brittle, bloated `if/else` decision trees hardcoded for every edge case).
   - Avoid **too high** (vague platitudes that assume unstated conventions).
   - Aim for **clear, direct heuristics** organized into clean XML tags or Markdown headers (`<background>`, `<instructions>`, `## Tool Guidance`, `## Output Schema`). Start minimal, test on real traces, and add instructions *only* to fix observed failure modes.
2. **Curated Canonical Few-Shot Examples:**
   - Replace sprawling lists of edge-case rules with 2–5 diverse, canonical examples. For LLMs, concrete examples carry higher behavioral signal per token than prose paragraphs.
3. **Tool Context Optimization Ladder (4 Steps — Anthropic):**

| Step | Technique | When to Adopt | Context & Cost Impact |
| :--- | :--- | :--- | :--- |
| **1** | **Prompt-cache stable tool definitions** | Day 1 (all agents) | Keeps tool tokens in window, but cuts repeated input cost by up to 90–95% (25% write markup pays back on hit #2). |
| **2** | **Tool Search (`defer_loading: true`)** | **10+ tools** (or large MCP catalogs) | Loads only lightweight discovery tool upfront; Claude/Gemini fetch schemas on demand without invalidating the static prefix cache. |
| **3** | **Programmatic Tool Calling** | Repetitive multi-step tool chains | Collapses 5–20 tool roundtrips into a single sandboxed script; intermediate payloads **never enter conversation history**. |
| **4** | **Server-Side Context Editing** | Long loops with bulky `tool_result`s | Automatically strips stale tool outputs and old thinking blocks once processed. |

> **Tool Design Rule:** Keep tool sets minimal and non-overlapping. If a human engineer cannot immediately decide which of two tools to call, an LLM will waste tokens guessing and retrying.

### 4.2 Surgical Context Editing (Tool & Thinking Clearing)

Before summarizing entire conversations, strip low-value tokens surgically. On Anthropic's Messages API (`anthropic-beta: context-management-2025-06-27`), context editing executes **server-side** while your client keeps the full unmodified transcript (preserving cryptographic thinking prefix integrity on preserved-thinking models):

1. **Tool Result Clearing (`clear_tool_uses_20250919`):**
   - Replaces oldest `tool_result` blocks in chronological order with a concise placeholder once the prompt crosses `trigger` (default: `100,000` input tokens, or configurable by `tool_uses`).
   - **`keep`** (default: `3` tool uses): preserves the most recent active tool pairs.
   - **`clear_at_least`**: **critical for prompt caching!** Clearing invalidates cached prompt prefixes downstream of the edit. Set `clear_at_least` high enough (e.g., `20,000–50,000` tokens) so you only pay a cache-rewrite penalty when reclaiming substantial space.
   - **`exclude_tools`**: protect critical state/skill/memory tools from ever being cleared (e.g., `["memory", "activate_skill"]`).
   - **`clear_tool_inputs`** (default `false`): keep `false` so the model still remembers *what* it queried without dragging the 20KB payload along.
   - *Async tool safety:* Tool calls answered with `status: "running"` (and their eventual results) are never cleared.
2. **Thinking Block Clearing (`clear_thinking_20251015`):**
   - Controls how many recent assistant turns retain internal thinking blocks (`keep: {type: "thinking_turns", value: N}` or `"all"`).
   - **Tradeoff:** Keeping thinking blocks (`"all"`) maximizes prompt cache hits; clearing older thinking (`value: 1` or `3`) reclaims window space on models that preserve thinking by default (Opus 4.5+, Sonnet 4.6+, Haiku 5.5+, Fable/Mythos).
   - **Ordering rule:** When combining both strategies in `edits`, **always list `clear_thinking_20251015` first**.
   - **Never mutate earlier turns client-side on preserved-thinking models:** Client-side history edits break server prefix verification and invalidate thinking blocks in every subsequent turn.
3. **Pair Context Editing with the Memory Tool:**
   - When both are active, Claude receives an automatic warning as context approaches the clearing threshold—giving it a chance to write critical findings into durable memory files *before* raw tool results are evicted.
4. **Protect Active Skill & Policy Injections:**
   - Never let pruning or compaction silently strip active `SKILL.md` instructions or workspace rules (`AGENTS.md`); exempt them via `exclude_tools`, dedicated XML tags (`<skill_content>`), or re-injection in the static prefix.

### 4.3 Compaction Strategies Compared

When conversation history itself—not just raw tool outputs—approaches your operational threshold, compact older turns into a high-fidelity structured summary:

| Strategy | Trigger & Mechanism | Pros | Limitations / Watch-Outs | Best Fit |
| :--- | :--- | :--- | :--- | :--- |
| **Claude Server-Side On-Demand Compaction** (`compact-2026-09-04`) | Application sends dedicated `compaction: {"type": "summarize"}` call; returns a single signed `compaction` block placed first in `messages`. | Full app control over timing; supports **keeping recent turns verbatim**, **preserved thinking**, and **background compaction** without pausing UX. | Must pass identical `system` & `tools`; cannot combine with `context_management` on the same call; fails if last turn has an unanswered tool call; must trigger *before* overflowing window. | Production long-running agent loops needing zero-pause compaction and exact control. |
| **Claude Threshold Compaction** | Single parameter on normal requests; API auto-compacts when input crosses token threshold. | Minimal integration code (one parameter). | Runs synchronously inside the triggering request; reinserted turns lose preserved thinking unless dropped (`prefix_mismatch_behavior: "drop_block"`). | Rapid rollout for standard multi-turn assistants. |
| **ADK Session-Layer Sliding-Window Compaction** | Asynchronous background LLM summarizer triggered by invocation threshold over `(compaction_interval, overlap_size)`; writes a `compaction` Event back into the Session. | Completely decouples compaction logic from agent code; downstream `contents` processor automatically renders compacted history; preserves raw audit trail. | Requires event-sourced session store and careful overlap tuning so boundary context is not clipped. | Event-driven multi-agent frameworks (Google ADK, LangGraph checkpointers). |
| **Custom / Client-Side Summarizer** | Your harness calls an LLM to summarize older turns and replaces history with a custom structured state block. | 100% model-agnostic (works identically across Gemini, Claude, OpenAI, local models); fully customizable schema. | Breaks native preserved-thinking prefix checks on Claude; requires maintaining summarization prompts and evals. | Cross-provider harnesses and intentional cross-window shift resets. |

**How to Tune Compaction Prompts (Anthropic Methodology):**
1. **Maximize Recall First:** Run your compaction prompt against real, messy multi-hour traces and ensure it preserves **architectural decisions, file paths, exact error traces, unresolved bugs, and verified constraints**.
2. **Prune for Precision Second:** Strip conversational filler, redundant retries, and superseded dead ends.
3. **Anchor Recent Working Set:** Always retain the **last 2–5 verbatim turns** and the **~5 most recently modified/referenced files** alongside the compacted summary so the model never suffers "post-compaction disorientation."

### 4.4 Advisory Task Budgets & Effort Calibration

- **Task Budgets (Claude `task-budgets-2026-03-13`):** Pass `output_config: { effort: "high", task_budget: { type: "tokens", total: 64000 } }`. The API injects a live token countdown across thinking, tool calls, tool results, and output so the model **self-regulates and wraps up gracefully** (committing progress and summarizing remaining work) instead of crashing mid-refactor.
- **Complement with `effort`:** `effort` controls reasoning depth *per step*; `task_budget` caps total spend across the *entire agentic loop*.
- **Gemini 4 Long Decode Discipline:** Default `max_output_tokens` is 64K. Only raise `max_output_tokens` above 65,536 (using `background: true` on the Interactions API or client `continuation_token` loops) for genuinely deep single-pass synthesis/reasoning tasks—never to compensate for an unbounded, meandering edit loop.

---

## 5. Multi-Agent Context Isolation & Handoff Engineering

### 5.1 Preventing Context Explosions

In a single-agent loop, context grows linearly with turns. In a naive multi-agent system where every sub-agent inherits the parent's full transcript and appends its own tool traces back to the parent, context grows **multiplicatively**—triggering immediate cost explosions and cross-task instruction conflicts.

**Golden Rule of Multi-Agent Context:** Every sub-agent runs inside an **isolated, clean working context** scoped strictly to its sub-task, and returns only a **condensed artifact or 1,000–2,000 token synthesis** to the coordinator.

### 5.2 Agents-as-Tools vs. Scoped Agent Transfer

Google ADK and Anthropic's multi-agent architecture converge on two clean delegation patterns:

| Pattern | Control Flow | What the Sub-Agent Sees | What Returns to Coordinator | Ideal Use Cases |
| :--- | :--- | :--- | :--- | :--- |
| **1. Agents as Tools (Isolated Workers)** | Coordinator calls specialist like a pure function; coordinator retains control. | **Zero ancestral chat history.** Only task-specific system prompt, tightly scoped brief, and explicit artifact handles. | Distilled summary (1K–2K tokens) or path to a written artifact/diff. Raw search logs stay quarantined inside the worker. | Parallel codebase exploration, research fan-out, test/QA runners, code review angles, document extraction. |
| **2. Agent Transfer (Scoped Hierarchy)** | Control hands off to a specialist agent that continues driving the session/user interaction. | Governed by explicit scoping knobs (e.g., ADK `include_contents="none"` for clean slate + constructed handoff prompt, vs. selective slice of session events). | Updated Session events and artifacts visible to the next transferred agent via the same compiler pipeline. | Multi-stage pipelines (Triage → Architect → Implementer → Verifier) where specialists talk directly to tools or users. |

### 5.3 Conversation Translation (Narrative Casting & Action Attribution)

Foundation models only understand three fixed roles: `system`, `user`, and `assistant`. They have **no native concept of "Assistant A vs. Assistant B."** If Agent B inherits raw `assistant` messages produced by Agent A, Agent B will hallucinate that *it* executed Agent A's actions or possesses Agent A's tools.

When transferring history between agents, apply **active handoff translation** (ADK pattern):
1. **Narrative Casting:** Re-cast prior agents' `assistant` messages as contextual narrative (e.g., converting to user/context framing tagged `[For context — ResearchAgent reported]: ...`) rather than raw `assistant` turns.
2. **Action Attribution:** Mark or summarize tool calls performed by upstream agents so the receiving agent relies on the verified *outcomes* without confusing tool ownership or re-running identical calls.

### 5.4 Choosing Compaction vs. Note-Taking vs. Sub-Agents

| Project / Task Characteristic | Primary Mechanism | Why It Wins |
| :--- | :--- | :--- |
| Deep conversational back-and-forth on a single thread | **Compaction + Context Editing** | Preserves dialogue continuity while shedding stale tool outputs and old turns. |
| Multi-session software engineering with clear milestones | **Structured Note-Taking + Git Harness** (`feature_list.json`, `progress.md`) | Survives unlimited context resets with zero summarization drift; deterministic verification. |
| Broad exploration, parallel research, or independent module work | **Isolated Sub-Agents (Agents as Tools)** | Quarantines 50K–200K tokens of noisy search/trial-and-error per worker; coordinator stays razor-sharp. |
| Multi-stage production app with distinct specialists | **Tiered ADK Compiler + Scoped Agent Transfer** | Enforces least-privilege context boundaries with narrative casting and shared durable Session/Artifact stores. |

---

## 6. Long Context vs. RAG, Hybrid Retrieval & Caching Economics

### 6.1 Direct Long Context vs. Hybrid RAG vs. JIT Agentic Search

Stop treating "Long Context vs. RAG" as a binary ideology. Choose by corpus size, change frequency, and query structure:

| Approach | Optimal Corpus / Workload | Strengths | Failure Modes |
| :--- | :--- | :--- | :--- |
| **Direct Long Context + Context Caching** | Fits comfortably inside 50K–500K tokens (a medium codebase, 10–40 PDFs, hours of native video/audio, many-shot in-context learning with 100s–1,000s of examples). | Global cross-document reasoning; zero chunk-boundary breakage; native multimodal audio/video/PDF understanding; skips vector infra complexity. | Expensive without caching; degrades on **multi-needle** extraction (for 100 distinct needles needing ~99% accuracy, send 100 cached queries instead of 1 mega-query). |
| **Hybrid RAG (Vector + BM25)** | Large or fast-growing enterprise knowledge bases (thousands to millions of documents, product catalogs, support tickets) exceeding window budgets. | Scales to billions of vectors at sub-second latency; keeps working context tiny (< 10K retrieved tokens); predictable per-query cost. | Poor chunking or noisy top-*k* (e.g., retrieving 10 mediocre docs instead of 3 strong ones) causes hallucinations and wasted tokens; misses global synthesis across unretrieved docs. |
| **JIT Agentic Search (`glob`, `grep`, SQL, File Handles)** | Dynamic workspaces, live repositories, databases, and structured file trees (Claude Code pattern). | Zero stale-index lag; progressive disclosure (folder names, timestamps, sizes guide exploration); reads only exact needed lines. | Higher multi-turn latency than pre-computed retrieval; requires crisp search tools and guardrails against wandering dead ends. |
| **Hybrid (Recommended for Complex Projects)** | Long-horizon engineering & production AI apps. | **Pin/cache** small high-signal static foundations (`architecture.md`, rules, core manuals) + **JIT search / Hybrid RAG** for dynamic files, docs, and long-term memory. | Requires disciplined prefix ordering so dynamic retrievals never invalidate static caches. |

### 6.2 Static-to-Volatile Prefix Ordering & Query Placement

Prefix caching (both Claude and Gemini) hashes your request **strictly from token 0 forward**. A single mutated timestamp, request ID, or dynamically reordered tool near the top of your prompt **destroys 100% of your cache hits downstream**.

Always assemble requests in **strictly increasing order of volatility**:

```text
[1. MOST STATIC — CACHED]   Model config / thinking_level (keep constant across turns)
[2. MOST STATIC — CACHED]   System prompt / static_instruction (immutable rules & identity)
[3. MOST STATIC — CACHED]   Non-deferred Tool definitions (fixed alphabetical/canonical order)
[4. SEMI-STATIC — CACHED]   Shared reference docs / Files API URIs (ALWAYS in identical order!)
[5. SEMI-STATIC — CACHED]   Compacted summary & stable prior conversation turns
---------------------------------- CACHE BOUNDARY ----------------------------------
[6. VOLATILE — UNCACHED]    Dynamic tool search results / JIT file reads / RAG chunks
[7. VOLATILE — UNCACHED]    Per-request metadata (current timestamp, request ID, live metrics)
[8. VOLATILE — UNCACHED]    Current User Query / Immediate Task Instruction  <-- PUT AT END!
```

> **Why put the Query at the End?** Both Google AI Studio's Long Context FAQ and Lost-in-the-Middle research confirm that placing the active question/instruction **at the very end** (after all long reference context) delivers both **highest retrieval/reasoning accuracy** and **maximum prefix cache reuse** across consecutive queries against the same corpus.

### 6.3 Prefix Caching (Gemini & Claude) and Semantic Caching (Redis)

Combine **provider-level prefix caching** (reusing KV attention tensors inside one session/corpus) with **application-level semantic caching** (skipping the LLM entirely for equivalent user intents):

| Caching Layer | Mechanism & Thresholds | Economics & TTL | Key Operational Gotchas |
| :--- | :--- | :--- | :--- |
| **Gemini Implicit Caching** (Default on Gemini 2.5+) | Automatic prefix match; zero setup code, zero storage fees. **4,096-token floor** on Gemini 4 & 3 (2,048 on 2.5). | **95% input discount** on Gemini 4 (all tiers); **90% discount** on Gemini 3.8/3.6 Flash & 3.1 Pro Standard/Priority (80% Flex/Batch). Best-effort TTL up to 24h RAM (12h encrypted SSD on Gemini 4). **Pricing update Jan 12, 2027:** Gemini 4 cache writes become `1.25×` base input in exchange for a guaranteed **5-minute minimum TTL** (opt-out supported). | Every Gemini 4 call recomputes a **trailing 2,050-token window** at full input rates. No explicit caches on Gemini 4 / Interactions API (use Gemini 3 / 2.5 `generateContent` for custom-TTL explicit caches). Group shared-prefix queries close in time; monitor `total_cached_tokens / total_input_tokens`. |
| **Claude Prompt Caching** | Opt-in via top-level `cache_control: {"type": "ephemeral"}` (automatic sliding breakpoint) or explicit block breakpoints. Always on in Managed Agents. | **5-minute or 1-hour TTL.** Cache writes carry a **25% markup** (`1.25×`), paying back on the **2nd cache hit** with steep read discounts. | Cached tokens still count **1:1 toward context window size**. Check `cache_read_input_tokens` vs `cache_creation_input_tokens` in `usage`. Tool clearing invalidates downstream cache—always pair with `clear_at_least`. |
| **Semantic Caching** (e.g., Redis LangCache) | Embeds incoming query and checks vector similarity against cached completions (e.g., *"What's your refund policy?"* ≈ *"How do I return an item?"*). | Cuts redundant LLM inference spend by **up to 73%** and serves cache hits **up to 15× faster**. | Requires tuning similarity thresholds per domain (stricter for transactional/legal queries; looser for FAQ) and invalidating entries when underlying knowledge changes. |

### 6.4 High-Precision RAG Infrastructure (Chunking, Hybrid Search & Indexing)

When your project includes a retrieval pipeline (Redis developer guide best practices):
1. **Smart Chunking (Highest-ROI Lever):** Split documents along semantic/structural boundaries (headers, paragraphs, functions) with strategic boundary overlap rather than blind fixed-character cuts. A/B test chunk sizes (`512` vs `1,024` tokens) and top-*k* (`3` vs `5` vs `10`)—fewer high-precision chunks beat more mediocre chunks in both latency and accuracy.
2. **Hybrid Retrieval + Reciprocal Rank Fusion (RRF):** Combine **vector search** (conceptual/semantic similarity) with **BM25 full-text search** (exact identifiers, error codes, SKUs, function names). Fuse rankings via RRF.
3. **Match Retrieval Mode to Query Type:** Exploratory search queries tolerate higher recall/lower precision; transactional or code-generation queries demand high precision and strict metadata filters.
4. **Low-Latency In-Memory Serving:** Multi-step agents execute *multiple* memory/RAG lookups per user turn, so retrieval latency compounds. Use an in-memory vector + full-text engine (e.g., Redis Query Engine with **HNSW** for fast ANN or **FLAT** for exact small-set recall; Redis 8 vector quantization & dimensionality reduction; Redis benchmarks show 90% precision at ~200ms median on 1B vectors and < 1ms short-term state reads).

---

## 7. Observability, Guardrails & Degradation Diagnostics

*"You cannot optimize what you do not measure."* Instrument context health from Day 1 so degradation is caught numerically before it manifests as silent hallucinations.

### 7.1 Pre-Flight Token Counting & Telemetry Metrics

- **Pre-Flight Token Counting:**
  - **Claude:** Call the Token Counting API before dispatching heavy turns. It supports `context_management` preview, returning both `original_input_tokens` and post-edit `input_tokens`.
  - **Gemini:** Call `client.models.count_tokens(...)` before sending large multimodal/code payloads; inspect `usage` (`total_input_tokens`, `total_output_tokens`, `total_thought_tokens`, `total_cached_tokens`, `total_tool_use_tokens`).
- **Six Core Production Metrics to Log Per Turn:**

| Category | Metric | Formula / Definition | Healthy Target |
| :--- | :--- | :--- | :--- |
| **Budget** | **Working Window Utilization** | `total_input_tokens / target_working_ceiling` | `< 60%` routine; trigger hygiene at `70%` |
| **Economics** | **Prefix Cache Hit Rate** | `cached_read_tokens / total_input_tokens` | `> 70%` on multi-turn & repeated-corpus loops |
| **Performance** | **TTFT & Step Latency** | Time-to-first-token & end-to-end tool+LLM turn time | Flat across turns 1..N (no upward drift) |
| **Hygiene** | **Compaction / Prune Efficiency** | `tokens_reclaimed / compaction_events` | High reclaim per cache-break (`clear_at_least` met) |
| **RAG Input** | **Context Precision & Recall** (RAGAS) | Share of retrieved chunks actually needed / share of needed facts retrieved | Precision `> 0.80`, Recall `> 0.85` |
| **Output** | **Faithfulness & Answer Relevancy** (RAGAS) | Claims grounded in context / direct alignment to user task | Faithfulness `> 0.90` (zero ungrounded drift) |

### 7.2 Degradation Thresholds & Escalation Ladder

Enforce automated thresholds across both human-steered coding sessions and autonomous agent loops:

| Context Fill Level (of Working Ceiling) | State | Mandatory Action |
| :--- | :--- | :--- |
| **0% – 50%** | **Green (Peak Fidelity)** | Operate normally. Maintain JIT reads, static prefix order, and filtered tool output. |
| **50% – 70%** | **Yellow (Preventive Hygiene)** | Trigger surgical pruning (`clear_tool_uses`, `clear_thinking`). Offload any large artifacts to disk/store. Write key architectural findings to `progress.md` or memory files. |
| **70% – 85%** | **Orange (Compact or Handoff)** | Finish the current atomic sub-step; either run **server-side/session compaction** (keeping last 3–5 turns + active files) OR execute a **clean-state Git commit + `progress.md` update + fresh context reset**. |
| **> 85%** | **Red (Hard Stop — No New Features)** | **Do not start new edits.** Immediately persist state to disk/memory, commit or stash cleanly, summarize remaining work, and start a fresh window. |

### 7.3 Symptom-to-Root-Cause Diagnostic Table

| Observed Degradation Symptom | Most Likely Context Root Cause | Immediate Corrective Action |
| :--- | :--- | :--- |
| Agent forgets workspace rules or style conventions mid-session | Rules buried in middle of long transcript or dropped during naive compaction | Move immutable rules to top static prefix (`static_instruction`); exempt rules/skills from pruning. |
| Agent repeats a failed fix or re-reads the same files 3+ times | Raw error/tool loops polluted attention; working memory exceeded effective length | Clear stale tool outputs, summarize confirmed findings into `progress.md`, reset window. |
| Prompt cache hit rate suddenly drops from 85% to < 10% | Dynamic timestamp/ID injected before static docs, file URI order changed, or tool definitions mutated | Audit prefix byte-for-byte from token 0; move all volatile fields after cache boundary; use `defer_loading` for dynamic tools. |
| Sub-agent hallucinates doing work that the parent or another agent did | Raw `assistant` turns passed directly across agent handoff | Apply **Narrative Casting** (`[For context]: Agent A reported...`) + **Action Attribution**, or switch to `include_contents="none"`. |
| Multi-needle query misses 20% of items in a 400K-token doc | Multi-needle recall drop in single massive pass | Cache the corpus prefix once, then fan out focused single-needle queries (or hybrid RAG + cached verification). |
| Claude API rejects request with thinking-block / prefix error | Client modified earlier turns on a preserved-thinking model or dropped thinking signature during tool cycle | Never mutate earlier turns client-side; use server-side context editing/compaction and always pass unmodified signed thinking blocks with tool results. |
| Latency spikes 5×–10× while quality drops | Unfiltered RAG retrieving too many noisy chunks or huge raw JSON/CSV dumped into history | Cut top-*k* (e.g., 10 → 3–5), enable hybrid BM25+vector RRF, replace raw payloads with artifact handles + ephemeral expansion. |

---

## 8. Ready-to-Use Templates & Operational Checklists

### 8.1 Starter State Artifacts (`feature_list.json`, `progress.md`, `init.ps1`)

Drop these three lightweight files into any complex project root (or project subfolder inside `zyne.store`) during **Phase 0**:

**1. `feature_list.json` (Immutable Spec Contract — flip `"passes"` only after E2E verification):**
```json
[
  {
    "id": "FEAT-001",
    "category": "functional",
    "priority": 1,
    "description": "User can submit intake form and receive validated confirmation state",
    "steps": [
      "Start local server via init script",
      "Navigate to /intake in browser and fill all required fields",
      "Submit form and verify HTTP 200 response and persisted record",
      "Reload page and verify state survives refresh with zero console errors"
    ],
    "passes": false
  }
]
```

**2. `progress.md` (Shift Handoff Log — Keep < 150 lines; archive older blocks to `progress-archive.md`):**
```markdown
# Project Progress Log

## Current State Snapshot
- **Branch / Last Verified Commit:** `main` @ `<short-sha>`
- **Health:** Smoke tests passing (`init.ps1` green)
- **Active Next Target:** `FEAT-002` — Payment webhook idempotency
- **Non-Negotiable Invariants:** Never mutate `feature_list.json` specs; keep static prefix immutable.

## Shift Log (Newest First)
### Shift 04 — 2026-12-16
- **Completed & Verified:** `FEAT-001` (E2E browser verified; `"passes": true`)
- **Files Changed:** `src/intake.js`, `tests/intake.e2e.spec.js`
- **Decisions & Gotchas:** API requires trailing-slash-free callback URL; mocked webhook secret lives in `.env.test`.
- **Next Action:** Implement `FEAT-002` starting at `src/webhooks/stripe.js`.
```

**3. `init.ps1` (Deterministic Windows Bootstrap & Smoke Test):**
```powershell
# init.ps1 — Deterministic project boot & baseline verification
$ErrorActionPreference = "Stop"
Write-Host "[1/3] Checking git & toolchain..."
git status -sb
node -v

Write-Host "[2/3] Running build / typecheck..."
npm run build

Write-Host "[3/3] Running baseline smoke test..."
npm run test:smoke
Write-Host "Baseline GREEN. Ready for single-feature work."
```

### 8.2 Cache-Friendly Request Envelope Pattern

When authoring production prompts or agent pipelines (Claude or Gemini), enforce this exact structural ordering in code:

```json
{
  "prefix_static": [
    "1. Fixed model params & thinking_level",
    "2. Immutable static_instruction (role, hard rules, output contract)",
    "3. Fixed non-deferred tool schemas (alphabetized; defer 10+ tools via tool_search)",
    "4. Shared Files API URIs / core reference docs (fixed order across turns)"
  ],
  "prefix_semi_static": [
    "5. Signed compaction block or compacted session summary",
    "6. Recent N verbatim turns (untouched for cache continuity)"
  ],
  "suffix_volatile": [
    "7. Ephemeral artifact expansion / JIT file excerpts / top-k hybrid RAG chunks",
    "8. Dynamic runtime metadata (timestamp, request_id, current token budget)",
    "9. Immediate user query or single-feature objective (ALWAYS LAST)"
  ]
}
```

---

### Checklist A — Day-0 Project Kickoff (Initializer)

- [ ] Define your project's **working context ceiling** (e.g., 100K–150K tokens) and model-specific constraints (shared vs. separate output budget, preserved-thinking defaults, caching floor).
- [ ] Create `feature_list.json` expanding the full project spec into atomic, E2E-testable features all initialized to `"passes": false`.
- [ ] Create `progress.md` and `architecture.md` (< 3,000 tokens) inside the project workspace.
- [ ] Create deterministic `init.ps1` / `init.sh` that starts the environment and runs a fast smoke test.
- [ ] Partition heavy assets (logs, CSVs, media, raw dumps) into an external artifact pattern—never pasted inline into prompts.
- [ ] Configure pre-flight token counting and logging for `utilization`, `cache_hit_rate`, `latency`, and `compaction_events`.
- [ ] Create initial baseline Git commit and push to `origin`.

### Checklist B — Every-Session Shift Handoff (Start & End)

**Session Start (< 5% Context Budget):**
- [ ] Confirm workspace & branch (`pwd`, `git status -sb`).
- [ ] Read `progress.md` and `git log --oneline -20`.
- [ ] Read `feature_list.json` and pick **one** highest-priority `"passes": false` feature.
- [ ] Run `init.ps1` / `init.sh` + baseline smoke test; **fix any existing regression before starting new work**.

**Session End (Clean-State Gate):**
- [ ] Verify the completed feature **end-to-end** against every step in `feature_list.json`.
- [ ] Flip `"passes": true` only after E2E verification passes; never alter or delete other feature specs.
- [ ] Remove any temporary files or debug clutter; confirm clean build/tests.
- [ ] Append concise shift summary + next target to `progress.md` (archiving old entries if > 150 lines).
- [ ] Commit with clear agent-attributed message (per `AGENTS.md`) and push to `origin`.
- [ ] Close and start a fresh context window for the next feature.

### Checklist C — Mid-Session Context Hygiene & Emergency Recovery

- [ ] **At ~50% working ceiling:** Stop dumping whole files; switch strictly to targeted `grep`/line-range reads and filtered command outputs.
- [ ] **At ~65–70% working ceiling:** Persist non-obvious discoveries to `progress.md` / memory files; enable or trigger surgical tool-result / thinking-block clearing (with `clear_at_least` protecting cache efficiency) or delegate noisy exploration to an isolated sub-agent.
- [ ] **At ~75–80% working ceiling:** Finish only the current atomic step. Trigger **on-demand server-side compaction** (if staying in-thread) OR execute **Checklist B Session End** and boot a fresh window.
- [ ] **If degradation appears early** (repeated errors, ignored rules, hallucinated file contents): Do **not** argue with the model across 10 more turns—extract ground truth into `progress.md`, commit/stash cleanly, and immediately reset into a clean window.

### Checklist D — Production Multi-Agent & RAG Context Audit

- [ ] **Storage vs. View:** Durable state lives in structured Session events, Artifacts, and Memory—not raw concatenated prompt strings.
- [ ] **Prefix Stability:** Static instructions, tools, and Files API URIs sit before all volatile metadata, timestamps, and user queries; user query is placed **last**.
- [ ] **Tool Budget:** Tools ≥ 10 use `defer_loading: true` + Tool Search; repetitive multi-tool chains use Programmatic Tool Calling; stale tool results are pruned server-side with `exclude_tools` protecting memory/skills.
- [ ] **Multi-Agent Scoping:** Workers default to isolated contexts (`Agents as Tools` or `include_contents="none"`); cross-agent handoffs use Narrative Casting and Action Attribution; workers return ≤ 2,000-token summaries.
- [ ] **Retrieval & Memory:** RAG uses semantic/structural chunking + Hybrid (vector + BM25 + RRF) with RAGAS evaluation; long-term memory enforces timestamps/recency scoring and TTL/eviction decay.
- [ ] **Dual Caching:** Provider prefix caching (`total_cached_tokens / total_input_tokens > 70%`) paired with Semantic Caching (e.g., Redis LangCache) for recurring equivalent user intents.

---

## 9. Appendix: 2-Level Source Documentation Map

### Level 1 — Primary Sources Requested & Synthesized

1. **Anthropic — Context Windows:** [platform.claude.com/docs/en/build-with-claude/context-windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) (`.md`) — 1M vs. 200K model capacities, 128K `max_tokens`, thinking token preservation by model class, cryptographic thinking signatures in tool loops, `<budget:token_budget>` / `<system_warning>`, cache occupancy accounting, and `model_context_window_exceeded` overflow semantics.
2. **Google Developers Blog — Architecting Efficient Context-Aware Multi-Agent Framework for Production (Hangfei Lin, Dec 4, 2025):** [developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) — ADK "context as a compiled view" thesis, 4-tier model (Working Context, Session/Events, Memory, Artifacts), ordered LLM Flow processor pipelines, session-layer async compaction, `static_instruction`, handle pattern + ephemeral expansion (`LoadArtifactsTool`), reactive vs. proactive memory recall, Agents-as-Tools vs. scoped Agent Transfer (`include_contents`), Narrative Casting, and Action Attribution.
3. **Google AI Studio — Long Context:** [aistudio.google.com/docs/long-context](https://aistudio.google.com/docs/long-context) (`.md`) — Gemini 4 unified 1M-token (`1,048,576`) shared input/thinking/output window vs. Gemini 3/2.5 separate budgets, many-shot in-context learning (Kalamang translation benchmark), native text/video/audio long-context use cases, Files API + implicit caching, single-needle (~99%) vs. multi-needle retrieval tradeoff, and end-of-prompt query placement.
4. **Redis — Context Window Management for LLM Applications: Speed & Cost Optimization (Jim Allen Wallace, Feb 17 / Nov 13, 2026):** [redis.io/blog/context-window-management-llm-apps-developer-guide/](https://redis.io/blog/context-window-management-llm-apps-developer-guide/) (`.md`) — Latency/cost scaling (> 7× latency at 15K words), lost-in-the-middle & effective context length, token budget framework, chunking + hybrid vector/BM25/RRF retrieval, RAGAS monitoring & A/B testing, HNSW vs. FLAT vector search, in-memory billion-scale benchmarks, Redis 8 vector optimizations, LangCache, and Agent Memory Server.

### Level 2 — Linked Documentation, Engineering Guides, Repositories & Papers Inspected

**From Source 1 (Anthropic Platform & Engineering):**
- [Compaction Overview](https://platform.claude.com/docs/en/build-with-claude/compaction) & [Compaction on Demand](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand) (`compact-2026-09-04` beta, signed `compaction` blocks, keeping recent turns & preserved thinking, background compaction, comparison vs. threshold and custom summarizers).
- [Context Editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) (`context-management-2025-06-27` beta, `clear_tool_uses_20250919`, `clear_thinking_20251015`, `trigger`/`keep`/`clear_at_least`/`exclude_tools`/`clear_tool_inputs`, ordering rules, prompt-cache interaction, preserved-thinking prefix integrity, Token Counting preview, pairing with Memory Tool).
- [Manage Tool Context](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context) (4-step ladder: Prompt Caching, Tool Search `defer_loading: true`, Programmatic Tool Calling, Context Editing).
- [Memory Tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) (client-side file memory, JIT retrieval, and the Multisession Software Development Pattern).
- [Task Budgets](https://platform.claude.com/docs/en/build-with-claude/task-budgets) (`task-budgets-2026-03-13` beta, advisory loop token countdown + `effort` pairing).
- [Prompt Caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (automatic vs. explicit `cache_control` breakpoints, 5-min / 1-hour TTLs, 25% write markup, ZDR eligibility).
- [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (attention budget & `n²` pairwise scaling, Goldilocks system-prompt altitude, canonical few-shot examples, JIT agentic search & progressive disclosure, compaction recall-then-precision tuning, structured note-taking, isolated sub-agents).
- [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) (Initializer + Incremental Coding Agent two-part harness, JSON `feature_list.json`, `claude-progress.txt`, `init.sh`, Git clean-state commits, mandatory end-to-end verification, 4 failure modes & solutions).

**From Source 2 (Google ADK Ecosystem):**
- [`google/adk-python`](https://github.com/google/adk-python) — ADK 2.0 Workflow Runtime (graph-based execution flows, routing, fan-out/fan-in, state management), Task API for structured multi-agent delegation, and model-agnostic multi-language ecosystem (`adk-python`, `adk-java`, `adk-js`, `adk-go`, `adk-kotlin`).

**From Source 3 (Google AI Studio / Gemini Docs):**
- [Context Caching](https://aistudio.google.com/docs/caching) (implicit caching 4,096-token floor, 95% Gemini 4 / 90% Gemini 3 discount, trailing 2,050-token recompute window, 24h RAM / 12h SSD best-effort TTL, upcoming Jan 12, 2027 1.25× write + 5-min guaranteed TTL update, static-to-volatile prefix ordering, Files API reuse, explicit caching on Gemini 3/2.5).
- [Long Decode](https://aistudio.google.com/docs/long-decode) (extending `max_output_tokens` from 64K up to unified 1M window via background sequential hops or client `continuation_token`).
- [Understand and Count Tokens](https://aistudio.google.com/docs/tokens) (`count_tokens` pre-flight estimation, multi-turn `previous_interaction_id` usage fields, ~4 chars/token rule).

**From Source 4 (Redis AI Infrastructure & Cited Research):**
- [Build AI Agents with Short-Term & Long-Term Memory in Redis](https://redis.io/blog/build-smarter-ai-agents-manage-short-term-and-long-term-memory-with-redis/) (CoALA Episodic/Procedural/Semantic taxonomy, short-term RAM vs. long-term hard drive, summarization/vectorization/extraction, hybrid retrieval, memory decay via recency weighting + TTL/eviction, LangGraph checkpointers, Relevance AI 2s → 10ms benchmark).
- [Redis LangCache](https://redis.io/docs/latest/develop/ai/langcache/) (vector-powered semantic caching, similarity threshold tuning, up to 73% cost reduction & 15× faster cache hits).
- Cited Foundational Papers: *Lost in the Middle* ([arXiv:2307.03172](https://arxiv.org/abs/2307.03172)), *RAGAS* ([arXiv:2309.15217](https://arxiv.org/abs/2309.15217)), *CoALA* ([arXiv:2309.02427](https://arxiv.org/pdf/2309.02427)), *MemGPT* ([arXiv:2310.08560](https://arxiv.org/abs/2310.08560)), *Many-Shot In-Context Learning* ([arXiv:2404.11018](https://arxiv.org/pdf/2404.11018)), *Effective Context Length / RULER* ([arXiv:2411.03538](https://arxiv.org/abs/2411.03538)), *Long-Context Latency Scaling* ([arXiv:2601.11564](https://arxiv.org/html/2601.11564v1)).
