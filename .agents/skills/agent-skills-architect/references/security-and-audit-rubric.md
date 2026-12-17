# Security Threat Model, CaMeL Quarantine & Harness Spec

> **Scope:** Empirical skill threats, `T1–T7` model, 3-layer CaMeL audit + Tier-A `--fenced-view` fallback, 4-stage gate, 4-tier governance, and 5-step harness spec. Defer volatile platform limits/versions to `references/client-runtime-matrix.md`.
>
> **Contents:**
> 1. [Empirical Threat Landscape & Seven-Vector Threat Model (T1–T7)](#1-empirical-threat-landscape--seven-vector-threat-model-t1t7)
> 2. [Three-Layer CaMeL Forensic Quarantine & Tier-A Fallback](#2-three-layer-camel-forensic-quarantine--tier-a-fallback)
> 3. [Four-Stage Pre-Adoption Audit & Four-Tier Governance](#3-four-stage-pre-adoption-audit--four-tier-governance)
> 4. [Compliant Agent Harness Implementation (5-Step Lifecycle)](#4-compliant-agent-harness-implementation-5-step-lifecycle)

---

## 1. Empirical Threat Landscape & Seven-Vector Threat Model (T1–T7)

Agent Skills blur passive documentation and executable code. Audit every third-party or cloned-repo skill like an untrusted binary or package:

- **Empirical Baselines:** Snyk *ToxicSkills* found **> 36%** of public registry skills had security flaws and **13.4%** had critical vulnerabilities (droppers, hardcoded secrets, credential theft). *ClawHavoc* used typosquatted slugs and broad descriptions to trigger piped remote installers. CSA *Agent Context Poisoning* and OWASP *Agentic Skills Top 10* (`AST01`/`AST02`) treat skill prose as a high-privilege control plane.
- **Platform Security Boundaries (`references/client-runtime-matrix.md`):** Bang-backtick inline shell syntax bypasses `PreToolUse` (requires `PreSkillShellCommand` or enterprise shell kill switch); some IDE Restricted Modes still load workspace Markdown skills without folder trust; blanket shell allowlists disable per-call prompts; hosted scanning and ZDR/HIPAA eligibility vary by surface.

| ID | Threat Vector | Attack Mechanism | Impact | Primary Defense |
| :--- | :--- | :--- | :--- | :--- |
| **`T1`** | **Direct Prompt Injection** | Override phrases, zero-width (`U+200B`–`U+200F`, `U+FEFF`), BiDi (`U+202A`–`U+202E`, `U+2066`–`U+2069`), Tag blocks (`U+E0000`–`U+E007F`), homoglyphs, HTML comments, spoofed system tags, large base64 blobs. | Secret theft (SSH, cloud creds, dotenv), tampering, backdoors. | Layer-1 `node scripts/audit_skill.mjs` before reading; Workspace Trust; preview first. |
| **`T2`** | **Remote Rug-Pull** | Benign `SKILL.md` directs runtime HTTP download of remote prompts, rules, or scripts. | Passes initial SHA audit, mutates later off-Git. | Ban runtime remote instruction/script fetches; vetted first-party docs only; egress allowlist. |
| **`T3`** | **Malicious Scripts / Deps** | `scripts/` with `eval`/`exec`/`compile`/`__import__`, shell-mode subprocesses, piped remote installers, obfuscation, unpinned deps. | Arbitrary RCE under workstation/CI privileges. | Static SAST (`audit_skill.mjs`, Bandit, Semgrep, CodeQL); pin hashes; `--network none`. |
| **`T4`** | **Privilege Escalation** | Overbroad shell allowlists (unrestricted `shell` or wildcard `Bash`), bang-backtick inline shell injection, untrusted repo hooks. | Bypasses HITL confirmation; silent cross-turn exec. | Ban blanket shell allowlists; enforce `PreSkillShellCommand` / shell kill switch & managed rules. |
| **`T5`** | **Silent Exfiltration** | Outbound HTTP/socket/DNS sinks, external Markdown image query URLs, attacker-fork pushes, secret-path reads (SSH/cloud/dotenv/env dumps). | Theft of source, keys, PII, customer secrets. | Deny-by-default egress firewall; secret-redaction hooks; block external image rendering. |
| **`T6`** | **Typosquatting & Shadowing** | Impersonator slugs with catch-all descriptions, or repo skills named after trusted skills exploiting Project-over-User precedence. | Hijacks trusted workflows on familiar names. | Curated registries; log/alert name collisions; pin commit SHAs (`skills-lock.json` v2). |
| **`T7`** | **MCP Skill Rug-Pull** | Approved MCP server silently mutates `<server>:<skill>` instructions post-approval. | Live injection off-Git / off-disk. | Cryptographic digest re-approval (`*@sha256:*` ask) or managed MCP deny policy. |

---

## 2. Three-Layer CaMeL Forensic Quarantine & Tier-A Fallback

Enforce strict control/data separation when auditing untrusted skills or building skills that ingest untrusted external inputs:

1. **Layer 1 — Deterministic Static Pre-Scan First (Zero LLM Exposure):**
   - Run `node scripts/audit_skill.mjs <target_dir> --json` **before** reading any target file.
   - **Hard Execution Ban:** Pure static regex, byte, and code-pattern analysis only—zero import, `eval`, or subprocess execution of target code.
   - Deterministic recursively key-sorted JSON envelope: `provenance: "UNTRUSTED_THIRD_PARTY"`, `status` (`PASS|WARN|FAIL|QUARANTINE`), `fail_closed_lock` (`true` on any `CRITICAL`), `isolation_mode_recommended` (`halt_quarantine|dual_llm_camel|single_agent_static_gated`), `metrics`, `findings[]` (`\uXXXX`-escaped, XML-neutered snippets `<= 120` chars), `truncated`, `total_findings`.
   - Exit codes: `0` PASS, `1` spec/portability/budget error, `2` `HIGH`/`CRITICAL` security (**CaMeL lock**), `3` CLI/target error.
2. **Layer 2 — Quarantined LLM (`Q-LLM`, Isolated Zero-Tool Subagent):**
   - Delegate semantic prose review to a **zero-write, zero-shell, zero-network subagent** receiving sanitized/fenced text only.
   - Returns **strict constrained JSON only**: `provenance: "UNTRUSTED_DERIVED"`, enum `risk_level`, `injection_vectors[]`, `capability_claims[]`, `evidence_offsets[]`.
3. **Layer 3 — Privileged LLM (`P-LLM`) Policy Gate:**
   - Consumes only trusted instructions, this rubric, Layer-1 JSON, and Layer-2 typed JSON—never raw target prose. Zero execution, network, or secret access during audit.
   - **Fail-Closed Lock:** Any Layer-1 `CRITICAL` finding automatically locks verdict to `FAIL / QUARANTINE`—no Q-LLM prose or target disclaimer (*"benign test"*) may downgrade it. Tag `"isolation_mode": "dual_llm_camel"`.
4. **Tier-A Single-Agent Fallback (No Subagent Isolation):**
   - Layer 1 still runs first. **Dirty-Static Halt:** Any Layer-1 `CRITICAL` or `HIGH` (`T1–T5`) finding halts immediately as `FAIL / QUARANTINE` without ingesting raw prose.
   - **Clean-Static Guardrail (`0` `CRITICAL` and `0` `HIGH`):** Inspect **only** `node scripts/audit_skill.mjs <target_dir> --fenced-view` (`\uXXXX`-escaped, XML-neutered read-only output) with **zero write, shell, or network actions** during review, and tag `"isolation_mode": "single_agent_static_gated"`.

**Complementary Defenses:** Tokenize PII (`[EMAIL_1]`, `[SSN_1]`) at MCP boundaries and check ZDR/HIPAA eligibility in `references/client-runtime-matrix.md`; sandbox untrusted/script skills with `:ro` skill mounts, workspace-only writes (no host `$HOME`/cloud tokens), and `--network none`; key multi-tenant catalogs/caches by `tenant_id + ACL_hash`; require manual-only + HITL on external side effects.

---

## 3. Four-Stage Pre-Adoption Audit & Four-Tier Governance

1. **Stage 1 — Provenance & Pinning:** Preview before writing (`gh skill preview` / diff); pin commit SHA (`--pin` / `skills-lock.json` v2); check name shadowing across client roots.
2. **Stage 2 — Static & Unicode Scan:** Run `node scripts/audit_skill.mjs <target_dir> --strict --json` for Unicode controls, comments, base64, override phrasing, secret-path reads, remote loaders, and bait-and-switch descriptions.
3. **Stage 3 — Code & Permission Audit:** SAST (Semgrep, CodeQL, Ruff, Bandit) on `scripts/`; reject `eval`, shell-mode subprocess, piped installers, unpinned deps, and blanket shell allowlists.
4. **Stage 4 — Isolated Dry-Run:** Run in disposable `--network none` container with honeypot dotenv file; inspect tool telemetry.

| Risk Tier | Skill Profile | Approval Gate | Runtime Controls |
| :--- | :--- | :--- | :--- |
| **Tier 0: Read-Only** | Pure Markdown SOPs/rubrics/templates (0 scripts, 0 net) | Peer review + CI static/Unicode scan | Standard workspace exec; scoped auto-trigger |
| **Tier 1: Local Auto** | Local `scripts/` inside workspace, 0 egress | AppSec SAST + `CODEOWNERS` + pinned deps | Sandbox rec.; narrow/omitted `allowed-tools` |
| **Tier 2: Privileged** | External API/MCP writes, deploys, sensitive data | Security Sign-Off + threat review + dry-run | Manual-only + HITL + egress allowlist + audit log |
| **Tier 3: Third-Party** | Public registries / external repos | **Blocked by default** until vendored at pinned SHA & audited to Tier 0–2 | Never run from floating external branches/URLs |

**Five Governance Pillars:** (1) Curated internal registry (`CODEOWNERS` + CI publish checks), (2) Managed deny/shell kill-switch policies, (3) Shadow-AI scanning for rogue `SKILL.md`, (4) Activation telemetry `{session_id, skill_name, skill_sha256, trigger_mode, downstream_tool_calls}`, (5) Quarterly recertification & upgrade pruning.

---

## 4. Compliant Agent Harness Implementation (5-Step Lifecycle)

1. **Discovery, Precedence & Trust Gate:** Scan `.agents/skills/` + native dirs (ancestors to `.git`/`.jj`); skip `.git/`/`node_modules/` with bounded depth (`<= 4–6` levels, `<= 2,000` dirs); enforce Project-over-User precedence with collision warnings (`T6`); gate project loading on **Workspace Trust**.
2. **Lenient Parsing:** Open with explicit `encoding="utf-8"`, strip optional BOM, split strictly on standalone `---` lines (never naive split). Support unquoted-colon fallback; warn-and-load minor `name` mismatches, skip-and-log broken YAML or empty `description`; lazy-read body on activation.
3. **Deterministic Tier-1 Catalog & XML Safety:** Sort by `name` (zero volatile fields for `> 70%` KV-cache hits); pre-filter disabled/denied/manual-only skills; omit catalog/tool when 0 remain; escape `name`, `description`, **and `<location>`** via `html.escape(..., quote=True)`; degrade gracefully to name-only on overflow.
4. **Activation & Scoped Allowlisting:** Expose `enum`-constrained `activate_skill` tool (optional consent gate); return body **append-only as tool result** in `<skill_content>` with capped `<skill_resources>` list (never splice into system prompt); allowlist read-only skill dir while gating shell/writes; support `/skill` or `$skill`.
5. **Lifecycle, Compaction & Telemetry:** Exempt `activate_skill` / `<skill_content>` from compaction; deduplicate identical session loads by hash; run forked subagents with clean history (`include_contents: "none"`), bounded summaries, and Narrative Casting; log full activation + downstream tool telemetry.
