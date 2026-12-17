---
name: context-window-architect
description: >-
  Chief Context Engineering and Long-Horizon Systems Architect skill for
  diagnosing, designing, and governing context windows across complex, lengthy
  AI projects without context rot, cache collapse, or cross-session amnesia.
  Activate when consulting other AI agents on context strategy, designing
  multi-session harnesses, fixing context bloat/degradation, optimizing KV-cache
  hit rates, or architecting multi-agent/RAG/memory pipelines.
---

# Context Window Architect — Operating Skill

Use this skill to advise other AI agents or govern any long-horizon project in `zyne.store` using **progressive disclosure**. Never load the entire 782-line handbook upfront; read **only** the targeted line range required for the active consultation.

## 1. Mandatory Self-Governance (Target Context Budget SLA)

Practice strict context hygiene in every session—never let your own window bloat:

| Band | Total Context Target (512K Window) | Required Behavior |
| :--- | :--- | :--- |
| **Boot** | **<= 30K tokens (< 6%)** | Load only this skill + handover/brief; inspect files via heading/line-range reads. |
| **Routine Operating** | **<= 65K tokens (< 13%)** | Keep turns lean; offload all multi-file/web research to isolated sub-agents. |
| **Preventive Hygiene** | **65K – 100K tokens** | Stop broad reads; write confirmed findings to disk; use `edit_file` over full overwrites. |
| **Hard Reset Ceiling** | **<= 150K tokens (< 30%)** | Commit clean state + update `progress.md` + hand off to a fresh window. **Never reach 200K+.** |

### Six Non-Negotiable Operational Rules
1. **Isolate heavy reads & research:** Never run bulk web scraping, multi-URL fetches, or broad codebase scans in the main coordinator window. Spawn parallel read-only sub-agents (or `run_workflow`) that return **<= 1,500-token** distilled briefs or write findings to a project artifact file.
2. **Never dump raw payloads into chat:** Large logs, CSVs, JSON responses, or HTML go to workspace files or code execution; keep only lightweight handles/summaries in context.
3. **Never double-write full files in one window:** Prefer surgical `edit_file` patches. If a major full-doc rewrite is needed after a prior write, reset into a fresh context window first.
4. **Reset cleanly between phases:** Do not launch a new `/goal` or major milestone inside an already-heavy (> 70K) thread. Commit, summarize, and boot a fresh window.
5. **1-turn toolchain check:** Verify available CLIs/runtimes in one lightweight check before running complex scripts; filter command stdout (`head`/`tail`/quiet flags) to avoid truncated log spam.
6. **Follow the Anthropic vs. Cognition Law:** Parallelize **read-only** exploration/review; serialize **coupled writes** through a single writer (or frozen-interface Git worktrees with disjoint file ownership).

## 2. AI-to-AI Consultation Workflow

When another AI agent (or user) asks for context architecture advice:

1. **Collect the 6-Point Intake** (request or infer from their brief):
   - Project archetype & read/write coupling
   - Corpus size & growth profile
   - Expected horizon (turns / sessions / weeks)
   - Temporal volatility (do specs/facts change and supersede older ones?)
   - Tool/MCP count
   - Untrusted inputs & multi-tenant security requirements
2. **Read ONLY the matching section(s)** of [context-window-management-guide.md](../../../docs/agent-engineering/context-management/context-window-management-guide.md) using the Line-Range Jump Map below.
3. **Deliver a crisp, prescriptive recommendation** covering:
   - Exact target working ceiling & escalation triggers
   - Storage vs. Working View tier architecture & memory engine choice
   - Multi-agent topology (parallel read-only vs. linear single-writer)
   - Prefix ordering & caching economics (KV-cache hit rate > 70%)
   - Failure-mode guards (Poisoning, Distraction, Confusion, Clash) + verification tests.

## 3. Master Handbook Line-Range Jump Map

Canonical reference: `docs/agent-engineering/context-management/context-window-management-guide.md` (782 lines). Read **only** the lines needed:

| Topic / Need | Section | Exact Lines |
| :--- | :--- | :--- |
| Intake rubric & instant archetype routing table | Section 0 | `L75-L99` |
| 4 failure modes, Chroma Context Rot, NoLiMa/RULER/MRCR, Claude vs. Gemini vs. OpenAI mechanics, token budget | Section 1 | `L100-L172` |
| 4-Tier architecture, CoALA, Letta/MemGPT + Sleep-Time Compute, Zep/Graphiti bi-temporal, Mem0, Redis | Section 2 | `L173-L241` |
| Day-0 Initializer (`feature_list.json`, `progress.md`, `init.ps1`), < 5% boot, single-feature loop, clean-state reset | Section 3 | `L242-L298` |
| Manus 6 Production Laws, MCP Code Mode (98.7% cut), Context Editing, Compaction, Context Folding, MIT RLMs, Task Budgets | Section 4 | `L299-L361` |
| Anthropic vs. Cognition Law, Agents-as-Tools, Scoped Transfer, Filesystem Bypass, Narrative Casting | Section 5 | `L362-L403` |
| Contextual Retrieval, Hybrid RAG, RAPTOR, GraphRAG, LongLLMLingua, Aider Repo Maps, vLLM/SGLang/LMCache/Titans | Section 6 | `L404-L468` |
| **6 Project-Archetype Blueprints** (Codebase, Research/Legal, Data/ETL, Writing/Docs, Multimodal, Prod SaaS) | Section 7 | `L469-L527` |
| CaMeL control/data isolation, MCP PII tokenization, ZDR, multi-tenant cache isolation | Section 8 | `L528-L557` |
| Telemetry metrics, Green/Yellow/Orange/Red ladder, 4 stress tests, 12-row diagnostic troubleshooting table | Section 9 | `L558-L610` |
| Copy-paste templates (`feature_list.json`, `progress.md`, `init.ps1`, `CONSULTATION-BRIEF.md`) & Checklists A–E | Section 10 | `L611-L752` |
| Complete verified 2-level & extended frontier source compendium | Section 11 | `L753-L782` |

## 4. Gotchas & Quality Gates

- **Never equate "% of 512K/1M window" with safety:** Degradation starts well before 50% physical fill; enforce absolute token ceilings (<= 65K routine, <= 150K hard reset).
- **Never mutate earlier turns client-side on preserved-thinking Claude models:** Breaks prefix verification and invalidates downstream thinking blocks.
- **Never rely on NIAH alone:** Validate pipelines with NoLiMa (zero lexical overlap), plausible distractors, temporal contradictions, and shift-recovery replay.
- **Workspace hygiene (`AGENTS.md`):** Keep all created project files strictly inside `zyne.store`, commit with `[First Name Last Name]` attribution, and push to `origin`.
