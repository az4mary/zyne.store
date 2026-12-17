# Client Runtime Matrix & Portability Spec (Sole Volatility Sink)

> **Bi-Temporal Verification Header:**
> - `verified_as_of`: `2026-12-17`
> - `supersedes`: Pre-2026-12 limits (Claude Code `2%`/`16K`, pre-`v0.176.0` Codex descriptions, beta Skills API header)
> - `staleness_policy`: Re-verify on minor CLI/API releases or every 90 days. Never echo volatile caps/versions outside this file.
>
> **Scope & Contents:** Authoritative SSOT for client limits, versions, `skills-ref`, 8-client + API mechanics, and Tiers A/B/C.
> 1. [Open Governance & Core 6-Field Schema](#1-open-governance--core-6-field-schema)
> 2. [Verified 2026 Client Runtime Budgets & Truncation Ceilings](#2-verified-2026-client-runtime-budgets--truncation-ceilings)
> 3. [Cross-Platform Feature & Mechanics Matrix (8 Clients + API)](#3-cross-platform-feature--mechanics-matrix-8-clients--api)
> 4. [skills-ref Internals & Validator Divergence](#4-skills-ref-internals--validator-divergence)
> 5. [Three-Tier Portability & Graceful Degradation](#5-three-tier-portability--graceful-degradation)

---

## 1. Open Governance & Core 6-Field Schema

- **Governance (`2026-11-04`):** **Agent Skills, a Series of LF Projects, LLC** (AAIF; Apache-2.0 code/spec, CC-BY-4.0 docs). Small-spec TSC keeps extensions outside the 6-field core. **46** showcase clients; **78** `npx skills` targets (`vercel-labs/skills`, Node `>= 22.20`, archive cap **10 MiB** download / **25 MiB** extracted / **1,000 files**).
- **Layout:** `skill-name/` with exact `SKILL.md`, optional `scripts/`, `references/` (1 hop, TOC if `> 100L`), `assets/`, `agents/`, and authoring-only `evals/` (stripped on packaging).

| Field | Req | Hard Constraints | Portability Notes |
| :--- | :---: | :--- | :--- |
| `name` | Yes | 1–64 chars; lowercase alnum + `-`; no edge `-` or `--`; matches dir (NFKC). | ASCII verb-noun `^[a-z0-9]+(-[a-z0-9]+)*$`; API rejects `anthropic`/`claude`; VS Code fails on `/`, `:`, `.`. |
| `description` | Yes | 1–1,024 chars; non-empty; what + when. | Target `<= 400` chars; no `<`/`>`; no inline `---`; quote colons with `>-`. |
| `license` | No | SPDX ID or bundled file pointer. | Unvalidated by `skills-ref`. |
| `compatibility` | No | 1–500 chars; runtime/network prereqs. | Omit unless real prereqs exist. |
| `metadata` | No | Flat `dict[str, str]` (`author`, `version`). | Official extension point; no nested maps/booleans (`#514`). |
| `allowed-tools` | No | Space-separated string *(Experimental)*. | Fracture (`#144`): `strictyaml` rejects `[Read, Write]`; omit for Tier A. |

**Active Trackers:** Standard dir (`#15`/`#589`, `.agents/skills/`); invocation controls (`#105`, rejected by `skills-ref`); RFC 8615 `/.well-known/agent-skills/index.json` (`PR #254`, `$schema: 0.2.0`, `sha256`); composition & skew (`#100`/`#110`/`#46`).

---

## 2. Verified 2026 Client Runtime Budgets & Truncation Ceilings

| Client | Tier-1 Catalog Budget | Description Cap | Tier-2 Body / Read Cap | Compaction & Eviction |
| :--- | :--- | :--- | :--- | :--- |
| **`agentskills.io`** | ~50–100 tok/skill | **1,024 chars** | `< 500L` / `< 5,000` tok rec. | Exempt active `<skill_content>`. |
| **Claude Code** | **1% context** (`skillListingBudgetFraction` / `SLASH_COMMAND_TOOL_CHAR_BUDGET`) | **1,536 chars** (`description` + `when_to_use`; `skillListingMaxDescChars`) | `< 500L` rec.; **32** subagent preload; **6** inline stack | Overflow keeps names, drops **least-invoked** desc. Compaction retains **5,000 tok/skill** (**25,000 tok** total, LIFO, bottom truncated). |
| **Antigravity** | **20,000 tok shared** (skills, subagents, workflows, MCP; built-ins & 20K rules separate) | Name + path + desc count toward 20K | **800L / 45 KiB (46,080 B)**/read; **24 KB (24,000 B)** preload | Evicts **largest first** to **name-only**. Preload `> 24,000 B` **bottom-truncated** (warn `> 24 KB`). |
| **Codex (`v0.176.0+`)** | **2% context** (**8,000-char** fallback; up to **10,000 tok** `skills.max_context_tokens`) | **Omitted by default** (`omit_skill_descriptions = true`; `name` + path only) | No hard cap post-select | Shortens descriptions first (when enabled), then omits with warning. |
| **Skills API (GA)** | Fixed system order | **1,024 chars** strict | **Max 20 skills/req**; **30 MB** uncompressed/skill | Isolated container; **0 network**, **0 runtime installs**; **NOT ZDR/HIPAA eligible**. |
| **VS Code / Copilot** | Progressive catalog | **1,024 chars** | No hard cap (exp. `context: fork`) | Loads on match or `/skill-name`. |
| **Gemini CLI** | Startup prompt | Spec-compliant | `< 5,000` words rec. | **Mandatory UI consent gate** on `activate_skill`. |
| **OpenCode** | Dynamic catalog | Optional at runtime | Body + **<= 10** file paths | `allow`/`ask`/`deny` + MCP SHA-256 verification. |

**Front-Loading Law:** Put invariants & routing at the top of `SKILL.md` to survive Claude Code's `5,000`-tok compaction cap and Antigravity's `24,000 B` bottom truncation.

---

## 3. Cross-Platform Feature & Mechanics Matrix (8 Clients + API)

| Dimension | Claude Code | Skills API (GA) | Codex (`v0.176.0+`) | VS Code / Copilot | Gemini CLI | Antigravity | Cursor (Grok Build) | OpenCode |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Project Dir** | `.claude/skills/` *(symlink `.agents/`)* | `/v1/skills` | `.agents/skills/` (walks up) | `.github/`, `.claude/`, `.agents/` | `.agents/` > `.gemini/` | `.agents/skills/` (`.git`/`.jj`) + `skills.json` | `.agents/`, `.cursor/`, `.claude/`, `.codex/` *(TUI `.grok/`)* | `.opencode/` > `.agents/` > `.claude/` (`<= 6` lvls) |
| **User Dir** | `~/.claude/skills/` | Workspace | `~/.agents/`, `/etc/codex/` | `~/.copilot/`, `~/.agents/`, `~/.claude/` | `~/.agents/` > `~/.gemini/` | `~/.gemini/config/skills/` > `~/.agents/` | `~/.agents/` (shared), `~/.cursor/` | `~/.config/opencode/` > `~/.agents/` > `~/.claude/` |
| **Frontmatter** | **20 fields** (6 + 14 ext) | **6 core ONLY** *(crash on extras)* | Core + `agents/openai.yaml` | Core + `argument-hint`, `user-invocable`, `disable-model-invocation`, `context` | `name` + `description` req | `name` (opt), `description` (req), `disable-slash-command` | Core + `paths`, `disable-model-invocation`, `icon`, `color` | Core + `disable-model-invocation`, `metadata.opencode/autoinvoke` |
| **Trigger** | `/skill` (`<= 6`) | `container.skills` | `$skill`, `/skills`, `@skill` | `/skill` | `/skills` + auto | `/skill` | `/skill` | `@skill-id` (case-sensitive) |
| **Manual-Only** | `disable-model-invocation: true` | Omit | `openai.yaml` `allow_implicit_invocation: false` | `disable-model-invocation: true` | `/skills disable` | Manifest exclude | `disable-model-invocation: true` | `disable-model-invocation: true` |
| **Hide `/`** | `user-invocable: false` | N/A | N/A | `user-invocable: false` | N/A | `disable-slash-command: true` | N/A | N/A |
| **Precedence** | Ent > Personal > Project | `skill_id` + `version` | Both shown | Both shown | Workspace > User > Ext > Built-in | CLI > Repo personal > Workspace > Global > Built-in | Native > compat | Last registered wins |

- **Claude Code:** 14 extensions (`when_to_use`, `argument-hint`, `arguments`, `disable-model-invocation`, `user-invocable`, `disallowed-tools`, `model`, `effort`, `context: fork`, `agent`, `background` default `true`, `hooks`, `paths`, `shell`). Hooks cap: **1,024 hooks / 16,384 matcher chars** (overflow = **0** hooks). Bang-backtick inline shell syntax (2-min timeout) bypasses `PreToolUse`—guard via **`PreSkillShellCommand`** in settings/plugin or `"disableSkillShellExecution": true`. Symlink `.agents/skills/<name>` into `.claude/skills/`; nested subdir skills disable under sandbox. MCP Server Skills (`v2.1.331+`) strip 11 sensitive keys & inline shells. Controls: `skillOverrides`, `/skill-doctor`, `/context`, `/reload-skills`.
- **Skills API (GA), Managed Agents & Agent SDK:** `/v1/skills` (no beta header) requires `code_execution_20250825` + `container.skills` (pin `"skver_01..."` / `"20251013"`, never `"latest"`; mounts `/skills/{SKILL.md-name}/`). `DELETE /v1/skills/{id}` **cascades all versions**; sole-version delete = 400. Managed Agents (`managed-agents-2026-04-01` Beta) adds configurable network. Agent SDK is filesystem-only (`settingSources` explicit). Enterprise scanning covers `claude.ai`/Cowork only (not API/Console).
- **Codex (`v0.176.0+`), Copilot, Antigravity, Cursor & OpenCode:** Codex defaults `omit_skill_descriptions = true` (rely on verb-noun `name`, `agents/openai.yaml`, `[[skills.config]]`). Copilot local harness deprecated Feb 2027; `.prompt.md` deprecated; **`gh skill` (`v2.90.0+`)**. Antigravity supports `skills.json`, SemVer dirs, and Restricted Mode **gap** (loads workspace Markdown skills without trust). Cursor (Grok Build, Nov 2026) adds `/migrate-to-skills`. OpenCode enforces `*@sha256:*` MCP digests & managed `skill.use` deny policies.

---

## 4. `skills-ref` Internals & Validator Divergence

`skills-ref v0.1.0` (Python `>= 3.11`, `strictyaml >= 1.7.3`): rejects BOM / leading blank line; naive `split("---", 2)` breaks on inline `---`; `read_text()` lacks UTF-8 (Windows `cp1252` crash); `strictyaml` rejects flow `[a, b]`/`{a: b}` and flattens nested `metadata`; empty `compatibility: ""` passes; `prompt.py` writes `<location>` **unescaped** (malformed XML on `&`/`<`/`>`).

| Check | `skills-ref/validator.py` | Anthropic `quick_validate.py` | Portable Rule |
| :--- | :--- | :--- | :--- |
| **YAML / Delims** | `strictyaml` (no flow); naive `---` split | PyYAML (`1.0` float); LF-only regex (breaks CRLF) | UTF-8 no BOM, LF, quote versions, no inline `---`, omit/space `allowed-tools`. |
| **Name / Angles** | NFKC + dir match; allows `<`/`>` | ASCII `^[a-z0-9-]+$`; no dir match; **rejects `<`/`>`** | ASCII verb-noun matching dir, non-empty `description`, zero `<`/`>`. |

---

## 5. Three-Tier Portability & Graceful Degradation

1. **Tier A (Universal Core — Incl. API & `claude.ai`):** `.agents/skills/<verb-noun>/SKILL.md` (1 hop; symlink `.claude/skills/`), **strictly 6 core fields**, ASCII verb-noun `name`, `<= 450L` & `<= 20,000 B`, UTF-8 no BOM, LF, POSIX `/`, zero `<`/`>`/`---`.
2. **Tier B (Local Extensions — Blocked on API / `claude.ai` / `skills-ref`):** `disable-model-invocation: true` + `agents/openai.yaml` (`allow_implicit_invocation: false`), `user-invocable: false` + `disable-slash-command: true`, `paths`, `context: fork`. Strip Tier-B keys at build time before API/web upload (`Unexpected key(s)`).
3. **Tier C (Client-Only Traps):** Bang-backtick inline shell syntax, `${CLAUDE_*}`/`$ARGUMENTS`, `hooks`, `model`, `effort`, `shell`, VS Code `#file:`, OpenCode flat `.md`, Antigravity versioned dirs.

**Degradation Recipes:** Replace inline shell syntax with explicit shell steps; replace `${CLAUDE_SKILL_DIR}` with relative POSIX paths resolved against skill dir; replace `$ARGUMENTS` with *"use user target or ask"*; front-load invariants in top `150L` / `15 KB`.
