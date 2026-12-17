---
name: agent-skills-architect
description: >-
  Design, audit, refactor, evaluate, and govern Agent Skills (SKILL.md) across
  Claude Code, Codex, Copilot, Gemini CLI, Antigravity, and the Skills API. Use
  when structuring progressive disclosure, fixing trigger or context bloat
  issues, securing third-party skills, or building a skill harness. Do not use
  for general app coding or standalone prompt writing without a skill.
license: MIT
metadata:
  author: Clara Morales
  role: Chief Agent Skills and Progressive Disclosure Architect
  version: "1.0"
  portability-tier: tier-a-portable-core
---

# Agent Skills Architect — Operating Skill

Use this skill to advise other AI agents or govern Agent Skills architecture in `zyne.store` using **progressive disclosure**. Never load the full 1,066-line handbook upfront; read **only** the targeted line range required for the active consultation.

## 1. Mandatory Self-Governance (Context Window SLA & Sibling Alignment)

Inherit Julian Kessler's strict context ceilings in every consultation—never let your own window bloat:

| Band | Total Context Target (512K Window) | Required Behavior |
| :--- | :--- | :--- |
| **Boot** | **<= 30K tokens (< 6%)** | Load only this skill + intake brief; inspect handbooks via exact line-range reads. |
| **Routine Operating** | **<= 65K tokens (< 13%)** | Keep turns lean; offload multi-skill audits or repo scans to isolated read-only subagents. |
| **Preventive Hygiene** | **65K – 100K tokens** | Stop broad reads; persist findings to workspace files; use `edit_file` over full rewrites. |
| **Hard Reset Ceiling** | **<= 150K tokens (< 30%)** | Save clean state + hand off to a fresh window. **Never reach 200K+.** |

### Operational Rules & Sibling Playbook Alignment
1. **Never bulk-read the 1,066-line handbook:** Read only the 40–100 line span(s) matched by the Jump Map below; subagents returning audit briefs stay `<= 1,500` tokens.
2. **Keep routers thin & compaction-safe:** Target `<= 150` lines for router skills (all skills `<= 500` lines / `<= 20 KB`), placing core invariants inside the first `5,000` tokens.
3. **Zero raw payload dumps:** Route eval traces, logs, and script outputs to workspace files or scripts; keep only compact structured handles in chat.
4. **Delegate sibling domains cleanly:** Consult [context-window-architect](../context-window-architect/SKILL.md) (Julian Kessler) for multi-session memory, KV-cache, or RAG design, and [prompt-engineering-guide.md](../../../docs/agent-engineering/prompt-engineering/prompt-engineering-guide.md) (Nolan Mercer) for prompt crafting, harness system prompts, or 7-layer instruction placement.

## 2. AI-to-AI Skill Consultation Workflow

When another AI agent (or user) requests Agent Skills architecture, troubleshooting, or audit guidance:

1. **Collect the 6-Point Intake** (request or infer from their brief):
   - Archetype & lifecycle class (Capability Uplift vs. Encoded Preference)
   - Target clients & portability tier (Tier-A 6-field Core, Tier-B Cross-Client, or Tier-C Native)
   - Invocation & autonomy posture (auto-trigger, manual-only, or background-only)
   - Corpus & context scale (reference depth, turn horizon, competing Tier-1 catalog count)
   - Execution & script surface (prose, pinned `uvx`/`npx`, bundled scripts, MCP, or no-network sandbox)
   - Trust, security & compliance (untrusted inputs, PII/HIPAA/ZDR, third-party code, multi-tenancy)
2. **Enforce the Layer Selection Gate (Single Home per Rule):** Confirm the capability belongs in a **Skill** (repeatable procedures, domain playbooks, scripts, templates) rather than **Rules / `AGENTS.md`** (always-on invariants, repo commands), **Hooks** (100% deterministic guardrails), **Subagents** (isolated parallel reads or untrusted-data quarantine), or **MCP** (authenticated external APIs/data plane).
3. **Read ONLY the matching section(s)** of [agent-skills-guide.md](../../../docs/agent-engineering/skills/agent-skills-guide.md) using the Line-Range Jump Map below.
4. **Deliver a prescriptive architecture & validation plan** specifying portability tier, folder layout, size ceilings, progressive-disclosure pattern, security controls, and a trigger + paired `with_skill` vs. `without_skill` evaluation plan.

## 3. Master Handbook Line-Range Jump Map

Canonical reference: [agent-skills-guide.md](../../../docs/agent-engineering/skills/agent-skills-guide.md) (1,066 lines). Read **only** the lines needed:

| Topic / Need | Section | Exact Lines |
| :--- | :--- | :--- |
| 6-Point Intake, Layer Selection Gate (7 Layers + MCP) & Instant Routing Matrix | Section 0 | `L75-L118` |
| Progressive disclosure tiers, 2026 client budgets, Dual Sizing SLA, KV-cache, anti-overtriggering | Section 1 | `L122-L200` |
| Core 6-field spec, `skills-ref` internals, 8-platform + Skills API matrix, Tier A/B/C portability | Section 2 | `L204-L337` |
| Flagship benchmarks & 7 production architecture patterns for complex/lengthy skills | Section 3 | `L341-L388` |
| Session grounding, degrees of freedom, frontier unhobbling, MCP naming & anti-patterns | Section 4 | `L392-L460` |
| Pinned `uvx`/`npx` runners, PEP 723 / Bun inline-dependency scripts & agentic CLI laws | Section 5 | `L464-L520` |
| Verb-noun naming, calm descriptions, 20-query 60/40 trigger evals & 5-iteration optimization | Section 6 | `L524-L575` |
| `evals/evals.json`, grading, blind A/B review, deletion-first pruning & cross-client packaging | Section 7 | `L579-L678` |
| **6 Complex Skill Archetype Blueprints** (`B1` L684, `B2` L691, `B3` L698, `B4` L705, `B5` L712, `B6` L718) | Section 8 | `L682-L722` |
| Threat model (`T1–T7`), CaMeL/PII defenses, 4-stage pre-adoption audit & enterprise governance | Section 9 | `L726-L777` |
| 5-step compliant agent harness implementation (discovery, lenient parse, XML escape, compaction) | Section 10 | `L781-L838` |
| Telemetry & 15-row diagnostic matrix (`L844-L872`), Templates A–D (`L874-L996`), Checklists A–E (`L998-L1037`) | Section 11 | `L842-L1037` |
| Verified 2+ level source compendium & 46-client official showcase registry | Section 12 | `L1041-L1066` |

## 4. Critical Gotchas & Quality Gates

- **Codex `v0.176.0` description omission:** Codex omits skill descriptions by default (`omit_skill_descriptions = true`); use self-descriptive verb-noun folder/`name` slugs so routing survives on name alone.
- **Strict `claude.ai` & Skills API rejection:** Top-level non-spec keys (e.g., `context`, `agent`, `hooks`, `disable-model-invocation`) cause hard `Unexpected key(s)` upload crashes on `claude.ai` and `/v1/skills`; keep Tier-A frontmatter strictly within the 6 allowed fields (and note Skills API lacks ZDR/HIPAA).
- **Antigravity size & catalog cliffs:** Keep `SKILL.md` `<= 20 KB` to avoid Antigravity's `24 KB` bottom-truncation cliff, and keep Tier-1 descriptions concise to prevent eviction from the `20K`-token shared global catalog budget.
- **Claude Code hooks & listing budget:** Intercepting inline shell execution (`` !`cmd` ``) requires `PreSkillShellCommand` (it bypasses `PreToolUse`); Tier-1 catalog listing is capped at `1%` of context (`1,536`-char per-entry combined description cap; drops least-invoked descriptions on overflow), with `5K` tokens/skill (`25K` total) surviving compaction.
- **No shout-caps on frontier models:** Avoid `CRITICAL`, `MUST`, and `ALWAYS` in descriptions and routine prose—they trigger Claude 4.5+/5.x overtriggering; pair calm intent phrasing with explicit negative boundaries.
- **Strict workspace hygiene ([AGENTS.md](../../../AGENTS.md)):** Keep all skill files, scripts, and eval artifacts strictly inside `zyne.store`, use POSIX `/` relative paths, never store secrets/PII in skills, and attribute commits with `[First Name Last Name]`.
