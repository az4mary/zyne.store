# Morgan Ellis — Prioritized handbook remediation plan

**Prepared:** December 18, 2026  
**Status:** READ-ONLY · PROPOSED · NO PATCHES APPLIED  
**Implementation model:** One independently approved patch at a time.

## 1. Verified implementation baseline

I rechecked the handbook before preparing these replacements. The original audit's line references remain valid.

| Baseline property | Verified value |
|---|---|
| Repository | `E:\PROJECTS\GITHUB\az4mary\zyne.store` |
| Handbook | `docs/agent-engineering/context-management/context-window-management-guide.md` |
| Current HEAD | `9005091391573faba2fbc7fc5568335da8f3b2dc` |
| Current handbook blob | `c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220` |
| Original consultation upgrade | `da922db` |
| Latest handbook-related commit | `b104127` |
| Physical lines | 781 |
| Working copy, index and HEAD | Identical handbook blob |
| Original upgrade versus current content | Identical handbook blob |

### Checks actually performed during this follow-up

```text
Working file: c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220
HEAD object:  c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220
Index object: c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220
da922db:      c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220

Physical lines: 781
PowerShell version: 7.7.0
Native error preference: False
Existing bootstrap syntax errors: 0
Existing JSON examples: True, True
```

I also checked 15 groups of candidate baseline line anchors. Each inspected complete source line occurred exactly once within the current handbook.

Those observations support planning. They do not constitute an implementation dry-run, which must be repeated against the then-current document before each authorized patch.

---

## 2. Recommended approval order

I recommend **15 independently reviewable patches**. The first five are production blockers. The remaining patches address reliability, evidence quality and maintainability.

| Order | Stable patch ID | Priority | Purpose | Dependency |
|---:|---|---|---|---|
| 01 | `HCM-001` | P0 | Execution authority and read-only consultation | None |
| 02 | `HCM-002` | P0 | Zero-retention eligibility and storage controls | 001 |
| 03 | `HCM-003` | P0 | Fail-closed Windows bootstrap | None |
| 04 | `HCM-004` | P0 | ADK history isolation and handoff defaults | 001 |
| 05 | `HCM-005` | P0 | Tenant isolation and sensitive-data boundaries | 002, 004 |
| 06 | `HCM-006` | P1 | Unified token accounting and escalation | 001 |
| 07 | `HCM-007` | P1 | OpenAI caching and compaction compatibility | 002 |
| 08 | `HCM-008` | P1 | Gemini caching, media expiry and scheduled changes | 002 |
| 09 | `HCM-009` | P1 | Claude cache economics and advisory controls | 006 |
| 10 | `HCM-010` | P1 | Observability formulas and evaluation criteria | 006–009 |
| 11 | `HCM-011` | P1 | Incorrect RULER citation | None |
| 12 | `HCM-012` | P1 | Benchmark scope and numerical accuracy | 011 |
| 13 | `HCM-013` | P2 | Unsupported guarantees and empirical attribution | 006, 012 |
| 14 | `HCM-014` | P2 | Calibrated consultation and blueprint targets | 001, 006, 010 |
| 15 | `HCM-015` | P3 | Source maintenance and editorial consistency | 007–014 |

**Priority definitions**

- **P0:** Resolve before approving the handbook for unattended production use.
- **P1:** Resolve before treating its technical parameters as authoritative implementation guidance.
- **P2:** Improve consultation reliability and prevent overgeneralization.
- **P3:** Optional editorial and long-term maintenance improvement.

The proposed wording below is written in English to match the existing handbook.

All line references refer to the verified baseline. For table changes, the specified replacement applies only to the identified cell unless an entire row is supplied.

---

# 3. Production-blocking patches

## HCM-001 — Execution authority and read-only consultation

**Priority:** P0  
**Approval order:** 01  
**Dependency:** None  
**Classification:** Proposed repository operating policy.

### Affected locations

| Baseline lines | Anchor |
|---|---|
| 77 | Opening paragraph of Section 0 |
| 257, 266–267 | Initial baseline and regression handling |
| 284, 293 | Git handoff and completion conditions |
| 375, 383, 396 | Read-only workers and filesystem artifacts |
| 479, 488 | Software and research blueprints |
| 679 | Consultation brief hard constraints |
| 712, 720, 726, 734, 741 | Operational checklists |

### Proposed wording

**Replace line 77 with:**

```markdown
Before running the six-question diagnostic intake, establish the consulting
agent's authority for this assignment.

**Execution Authority Gate**

- Record whether the assignment permits inspection, testing, file creation,
  modification, delegation, external transmission, commits and pushes.
- Follow applicable repository instructions and the owner's explicit scope.
- A consultation, review or audit can be completed without implementation.
- When an action is outside the authorized scope, report the finding and
  propose the next step without performing that action.
- Never infer permission to modify, publish, delegate or transmit data
  from a blueprint or checklist in this handbook.

**Read-Only Consultation Mode**

Use authorized existing evidence and targeted inspections. Return findings,
uncertainties, references and proposed actions in the authorized reporting
channel. Create no persistent artifacts, perform no remediation and initiate
no repository or external changes unless separately authorized.

The following intake, routing matrix, blueprints and checklists are subject
to this gate.
```

**Replace lines 266–267 with:**

```markdown
4. Run the approved bootstrap and smoke tests only when execution is authorized.
5. If the baseline fails, record the failure and its evidence. Repair it only
   when remediation is within scope. Otherwise report the blocker.
```

**Replace line 284 with:**

```markdown
4. When authorized, commit the verified change and push only to the approved
   remote and branch according to the repository's operating rules.
```

**Replace line 383 with:**

```markdown
3. **Artifact Handoff:** Read-only workers return concise findings and
   authorized evidence references. Workers with explicit artifact-write
   permission may store larger outputs in an approved location and return
   the location, version, verification status and a short summary.
```

**Insert after the existing line 679:**

```markdown
- **Execution Authority:** [Read-only / Tests permitted / Writes permitted /
  Delegation permitted / External transmission permitted / Commit and push
  permitted. Record restrictions explicitly.]
```

**Use these corresponding replacement sentences for the remaining occurrences:**

| Line | Replacement wording |
|---:|---|
| 257 | `Establish a verified baseline. Create a baseline commit only when authorized.` |
| 293, execution prevention cell | `Record verified state and outstanding failures. Apply the authorized handoff procedure.` |
| 375, parallel-work cell | `Use authorized parallel investigation with bounded findings. Artifact writes require separate permission.` |
| 396, strategy cell | `Use isolated investigation where delegation is authorized. Return concise findings or approved artifacts.` |
| 479 | `4. **Hygiene:** Preserve relevant failure evidence, verify completion and follow the authorized repository handoff procedure.` |
| 488 | `2. **Execution topology:** Use a single investigator or authorized workers with distinct scopes. Persist research only in approved locations.` |
| 712 | `- [ ] Establish the baseline and perform only authorized Git operations.` |
| 720 | `- [ ] Run authorized baseline checks. Report failures and repair only within scope.` |
| 726 | `- [ ] Apply the repository's authorized commit and push procedure, if applicable.` |
| 734 | `- [ ] **Early degradation:** Stop expanding the task, preserve verified evidence in an authorized channel and recommend a fresh context when needed.` |
| 741 | `- [ ] **Delegation:** Read-only workers return findings without file changes. Authorized writers have clearly defined ownership and integration controls.` |

### Basis

The owner's supplied operating policy and explicit assignment boundaries are controlling. This patch introduces a handbook-level policy reflecting those constraints.

### Future acceptance checks

- A read-only software audit can follow the handbook without creating files, repairing failures or committing.
- A read-only research consultation can return evidence without spawning workers.
- A worker described as read-only is never simultaneously instructed to write an artifact.
- Existing Git instructions no longer grant implicit publication authority.
- The six diagnostic questions and existing routing links remain intact.

**Fail** if any mandatory workflow still independently authorizes an otherwise prohibited action.

---

## HCM-002 — Zero-data-retention eligibility

**Priority:** P0  
**Approval order:** 02  
**Dependency:** HCM-001

**Affected lines:** 96, 149–150, 349, 523, 545–548, 748.  
**Primary anchor:** `Zero Data Retention (ZDR) Compatibility`.

### Proposed replacement for lines 545–548

```markdown
- **Zero Data Retention (ZDR) Eligibility**

  Determine the applicable contractual and technical retention controls
  before transmitting restricted data. Record the provider, account or
  project, endpoint, model, enabled features and applicable retention terms.

  | Provider | Required verification |
  | :--- | :--- |
  | Anthropic | Confirm the applicable retention arrangement and feature eligibility. Check Messages API usage, prompt caching, uploaded files, hosted execution, connectors and other enabled tools independently. |
  | OpenAI | Confirm approved organization or project retention controls. Use `store=false` for stateless Responses requests where required. Verify eligibility for the selected model, endpoint and tools. Stateless compaction and encrypted reasoning do not independently establish ZDR approval. |
  | Google Gemini | Confirm the service and project retention arrangement. Review interaction-state storage, abuse monitoring, uploaded Files API objects, explicit caches and implicit caching independently. Use an eligible enterprise configuration when guaranteed retention controls are required. |

  **Decision rule:** If required retention eligibility cannot be established,
  withhold restricted payloads from that processing path. Use an approved
  alternative or request a decision from the data owner.

  Recheck eligibility whenever the provider, service tier, model, endpoint,
  connector, storage mechanism or retention agreement changes.
```

### Corresponding consistency changes

| Line | Replace the relevant wording with |
|---:|---|
| 96 | `Verified retention eligibility and tenant-specific access controls.` |
| 149, OpenAI cell | `Server-side compaction supports stateless operation with store=false. Confirm retention eligibility under Section 8.2.` |
| 150, OpenAI opening sentence | `Stateless reasoning can return encrypted content for subsequent requests.` |
| 349, mechanism cell | `Server-side compaction returns an opaque compaction item. Stateless operation requires the applicable request settings and retention review.` |
| 523 | `4. **Security plane:** Enforce provenance-aware tool policies, access-controlled retrieval, tenant isolation and verified provider-specific retention eligibility.` |
| 748 | `- [ ] **PII and retention:** Verify account, endpoint, model, tool, storage and cache eligibility. Record the applicable retention settings before processing restricted data.` |

### Primary sources

- [OpenAI — Data controls](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI — Compaction](https://developers.openai.com/api/docs/guides/compaction)
- [Google — Zero data retention](https://aistudio.google.com/docs/zdr)
- [Anthropic — API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)

### Future acceptance checks

- A hypothetical account with `store=false` and unknown retention approval receives **eligibility unverified**.
- An uploaded file with independent retention is explicitly considered.
- A workload with unverified mandatory ZDR requirements cannot proceed through the proposed restricted processing path.
- No statement equates a single request parameter with complete organizational ZDR.

**Fail** if any surviving checklist permits restricted processing based solely on `store=false`.

---

## HCM-003 — Fail-closed Windows bootstrap

**Priority:** P0  
**Approval order:** 03  
**Dependency:** None

**Affected lines:** 255, 652–664.  
**Anchor:** `init.ps1 (Deterministic Windows Bootstrap & Smoke Test)`.

### Proposed replacement for line 255

```markdown
3. **`init.ps1` / `init.sh` (Baseline Verification):** Provide an approved
   bootstrap that checks required tools, runs the configured build and smoke
   tests, and reports failure immediately when a required command fails.
   Measure any resulting reduction in repeated discovery work.
```

### Proposed replacement for lines 654–664

Preserve the existing PowerShell code fences.

```powershell
$ErrorActionPreference = 'Stop'

function Invoke-CheckedNativeCommand {
    param(
        [Parameter(Mandatory)]
        [string]$CommandName,

        [string[]]$CommandArguments = @()
    )

    $command = Get-Command -Name $CommandName `
        -CommandType Application -ErrorAction Stop |
        Select-Object -First 1

    & $command.Source @CommandArguments

    $exitCode = $LASTEXITCODE

    if ($exitCode -ne 0) {
        throw "$CommandName failed with exit code $exitCode."
    }
}

Write-Host '[1/3] Checking Git and Node.js...'
Invoke-CheckedNativeCommand -CommandName 'git' `
    -CommandArguments @('status', '-sb')

Invoke-CheckedNativeCommand -CommandName 'node' `
    -CommandArguments @('-v')

Write-Host '[2/3] Running build...'
Invoke-CheckedNativeCommand -CommandName 'npm.cmd' `
    -CommandArguments @('run', 'build')

Write-Host '[3/3] Running smoke tests...'
Invoke-CheckedNativeCommand -CommandName 'npm.cmd' `
    -CommandArguments @('run', 'test:smoke')

Write-Host 'Baseline GREEN. Required checks passed.'
```

**Insert immediately after the existing closing fence at line 665:**

```markdown
This Windows example assumes Git, Node.js, npm.cmd and the named npm scripts
are available. Adapt the commands to the project. A successful build does
not establish that type checking or other independent gates passed unless
the configured build actually includes those checks.
```

### Primary sources

- [Microsoft — Native-command error preferences](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables?view=powershell-7.4)
- [Microsoft — `$LASTEXITCODE`](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables#lastexitcode)

### Future acceptance checks

Use an isolated, authorized test environment with controlled command fixtures.

| Test | Required outcome |
|---|---|
| All commands return zero | Success message appears once |
| Git executable missing | Terminating failure |
| Node exits nonzero | Build and smoke tests do not run |
| Build exits nonzero | Smoke test does not run |
| Smoke test exits nonzero | Success message never appears |
| Native error preference false | All nonzero exits remain failures |
| PowerShell parser | Zero syntax errors |

The example is proposed code. I have not executed or validated this replacement in the current read-only assignment.

---

## HCM-004 — Explicit ADK history isolation

**Priority:** P0  
**Approval order:** 04  
**Dependency:** HCM-001

**Affected lines:** 381–382, 388–389, 600, 742.  
**Anchors:** `Scoped Agent Transfer` and `Handoff Hygiene`.

### Proposed replacement for lines 381–382

```markdown
1. **Agents as Tools:** Where delegation is authorized, provide the worker
   with a narrowly scoped brief, authorized evidence references, output
   requirements and explicit tool permissions. Verify the actual context
   inherited by the worker.

2. **Scoped Agent Transfer (Google ADK):** The documented default
   `include_contents='default'` supplies relevant conversation history.
   Configure `include_contents='none'` explicitly when a worker must receive
   no prior conversation contents. Construct the current-turn handoff from
   authorized information and separately review shared state, artifacts,
   memory access, callbacks and tool permissions.
```

### Proposed replacement for lines 388–389

```markdown
- **Narrative Casting:** Label prior findings with their originating agent,
  source and verification status. Treat these labels as attribution aids.
- **Action Attribution:** Distinguish reported actions from independently
  verified actions. A handoff does not transfer tool permissions or establish
  that the receiving agent performed the earlier work.
```

**Line 600, remediation cell:**

```markdown
Verify history configuration and shared-state access. Use explicit
`include_contents='none'` where appropriate and preserve source attribution
in the constructed handoff.
```

**Line 742:**

```markdown
- [ ] **Handoff hygiene:** Verify inherited history, shared state, artifacts,
  memory and tool access. Enforce explicit isolation where required and
  preserve evidence attribution.
```

### Primary sources

- [Google ADK — LLM agents and include_contents](https://google.github.io/adk-docs/agents/llm-agents/)
- [Google Developers — Context-aware multi-agent architecture](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/)

### Future acceptance checks

- The handbook accurately identifies `'default'` as the documented default.
- `'none'` is an explicit configuration choice.
- Narrative formatting is never presented as an access-control mechanism.
- A hypothetical history-free worker with access to shared artifacts is still subject to a separate authorization review.

---

## HCM-005 — Tenant isolation and sensitive-data boundaries

**Priority:** P0  
**Approval order:** 05  
**Dependencies:** HCM-002 and HCM-004

**Affected lines:** 85, 324, 544, 553–554, 747, 749.  
**Anchors:** `MCP Boundary Tokenization`, `Strict Cache Key Scoping`.

### Proposed replacement for line 544

```markdown
- **Sensitive-data minimization:** Identify sensitive fields before model
  submission, logging or persistence. Where approved, substitute opaque
  tokens inside a trusted client boundary and protect the mapping separately.
  Restore values only for an authorized destination and operation. Review
  logs, traces, summaries, caches and error messages for unintended exposure.
  Tokenization requires implementation and verification.
```

### Proposed replacement for lines 553–554

```markdown
1. **Cache isolation:** Derive the security scope from authenticated,
   server-controlled identity and effective permissions. Include the tenant,
   relevant authorization scope, policy version and data version in cache
   partitioning or invalidation decisions. Verify the isolation facilities
   of the selected serving engine. Disable sensitive cross-scope reuse when
   adequate isolation cannot be demonstrated.

2. **Retrieval authorization:** Apply document-level permission filters before
   returning candidate content to the model. Revalidate eligibility when
   permissions change. Ensure summaries, memories, citations and cached
   responses follow the same access policy.

3. **Control and data separation:** Treat external documents and tool results
   as untrusted input. Enforce authorization and permitted data flows in the
   execution layer. A separate extraction model, prompt labels and structured
   outputs are supporting controls.
```

### Corresponding changes

- **Line 85:** Replace the mandatory CaMeL prescription with `Require a threat assessment, enforced access controls and an appropriate control/data separation design.`
- **Line 324:** Replace `automatic PII tokenization` with `explicitly implemented client-side PII tokenization where required`.
- **Line 747:** Replace with:

```markdown
- [ ] **Control and data isolation:** Enforce provenance and tool permissions
  outside model-generated text. Verify the chosen isolation architecture.
```

- **Line 749:** Replace with:

```markdown
- [ ] **Tenant isolation:** Verify retrieval, memory and cache authorization
  against current tenant identity, permissions and data versions. Confirm
  that permission revocation invalidates affected reuse.
```

### Primary sources

- [CaMeL — Defeating Prompt Injections by Design](https://arxiv.org/abs/2503.18813)
- [Anthropic — Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)
- [vLLM — Prefix caching and cache isolation](https://docs.vllm.ai/en/latest/design/prefix_caching/)

The authorization-scope and invalidation requirements are proposed engineering policy.

### Future acceptance checks

Use hypothetical or synthetic records only.

- Two tenants requesting equivalent information cannot receive each other's restricted content.
- Permission removal prevents reuse of previously authorized data.
- An unsupported isolation mechanism causes restricted shared caching to be disabled or rejected.
- Tokenization is described as an implemented control.
- No assertion promises complete elimination of every security risk.

**Production gate:** I would withhold production-standard approval until HCM-001 through HCM-005 have passed their individual acceptance checks.

---

# 4. Technical reliability patches

## HCM-006 — Unified token accounting and escalation

**Priority:** P1  
**Approval order:** 06  
**Dependency:** HCM-001

**Affected lines:** 157–166, 279, 285, 292, 357, 567, 577–582, 708, 731–733.  
**Classification:** Proposed engineering policy informed by vendor accounting rules.

### Proposed replacement for lines 157–166

Retain the existing code-fence structure.

```markdown
Define a working-input ceiling for each workload. The following values are
project operating targets and must be calibrated against measured quality,
latency, cost and recovery requirements.

```text
W = Applicable model context capacity
R = Reserved output and reasoning capacity, where shared with input
S = Safety margin for request overhead and unexpected growth
T = Approved working-input target, bounded by applicable input limits
I = Current or projected input occupancy, including cached input
U = I / T

For a shared context budget:
T <= W - R - S

Example allocation of T:
  10%  Static instructions and control information
   5%  Active tool definitions
  35%  Grounding and reference material
  40%  Session history and working state
  10%  Current task and plan
 100%  Total working-input allocation

Output and reasoning reserves are accounted for separately.
```

For clarity, the implementation should retain one opening and one closing `text` fence around the accounting example.

### Proposed replacement for lines 577–582

```markdown
| Utilization U = I / T | Band | Project operating action |
| :--- | :--- | :--- |
| U < 50% | Green | Continue with targeted reads and routine verification. |
| 50% ≤ U < 70% | Yellow | Reduce unnecessary context and review outstanding work. |
| 70% ≤ U < 85% | Orange | Finish only a safe atomic step. Prepare approved compaction or a verified handoff. |
| U ≥ 85% | Red | Begin no new implementation. Preserve verified evidence within authorized scope and prepare a fresh context. |
```

**Insert immediately following the table:**

```markdown
These bands are initial project targets. An impending provider limit,
insufficient output reserve, material reasoning degradation, security concern
or conflicting instruction overrides the percentage-based recommendation.
Apply the execution authority gate before taking any recovery action.
```

### Consistency replacements

| Line | Replacement wording |
|---:|---|
| 279 | `At feature completion or when Section 9.2 requires a handoff, apply the authorized completion procedure.` |
| 285 | `5. Start a fresh context when the workload or measured degradation warrants it. Compare recovery accuracy with supported compaction alternatives.` |
| 292 | `Use one-feature scope, applicable budget controls and the Section 9.2 escalation policy.` |
| 357, final sentence | `Task budgets guide model behavior. Enforce hard spending and execution limits in the application.` |
| 567 | `\| 2 \| Working-input utilization \| I / T \| Apply Section 9.2. \|` |
| 708 | `- [ ] Classify the workload through the existing routing matrix and establish T, output reserve and safety margin under Section 1.5.` |
| 731 | `- [ ] Yellow: Reduce avoidable input and verify the current task.` |
| 732 | `- [ ] Orange: Prepare authorized recovery and preserve essential decisions.` |
| 733 | `- [ ] Red: Freeze new implementation and follow Section 9.2.` |

Preserve the existing routing hyperlink at line 708 when replacing its surrounding wording.

### Primary sources

- [Anthropic — Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Google — Long context](https://aistudio.google.com/docs/long-context)
- [OpenAI — Compaction](https://developers.openai.com/api/docs/guides/compaction)

### Future acceptance checks

| Test input | Required outcome |
|---|---|
| Allocation percentages | Exactly 100% of T |
| `U = 49.99%` | Green |
| `U = 50%` | Yellow |
| `U = 70%` | Orange |
| `U = 85%` | Red |
| `I = 63K`, `T = 100K`, `W = 200K` | Yellow, 63% target utilization and 31.5% physical occupancy |
| Shared capacity 200K, reserve 40K, margin 10K | T cannot exceed 150K |
| Separate input/output budgets | Provider-specific accounting applies |

**Fail** if any remaining checklist prescribes incompatible threshold actions.

---

## HCM-007 — OpenAI model-specific caching and compaction

**Priority:** P1  
**Approval order:** 07  
**Dependency:** HCM-002

**Affected lines:** 150–151, 349, 433, 436, 453, 521, 598, 687, 767.

### Proposed replacement for the OpenAI cell at line 151

```markdown
GPT-5.6 and later have a documented minimum of 1,024 visible input tokens.
Earlier cache thresholds vary. Read and write prices depend on model and
cache lifetime. Supported Responses API models offer best-effort cache
diagnostics. See Section 6.4.
```

### Proposed replacement for the complete row at line 453

```markdown
| **Cloud Prefix Cache** | **OpenAI Prompt Caching** | Verify the exact model and API. GPT-5.6 and later support a 1,024-visible-token minimum and explicit cache breakpoints. | As checked 2026-12-18, eligible models use a default 30-minute write rate of 1.25× and an optional 12-hour Responses write rate of 2.5×. Cached reads are commonly 0.1×, with selected models at 0.05×. Earlier models differ. | Diagnostics are best effort. Inline configuration changes require model support. From GPT-6.2, reusable instructions belong in the first developer input message when prefix reuse is intended. |
```

### Additional replacement wording

**Line 150, remaining OpenAI guidance:**

```markdown
On supported GPT-6 and later models, an inline `configuration_update`
can change reasoning effort while preserving the earlier cached prefix.
Check model support before using this mechanism.
```

**Line 349, watch-outs cell:**

```markdown
For stateless input-array replay, retain the latest compaction item and
required subsequent items. With `previous_response_id` chaining, follow
the server-managed continuation procedure without manually pruning history.
```

**Line 433:**

```markdown
Prefix reuse depends on provider-specific tokenization, request structure,
eligible cache boundaries, routing and retention. Keep reusable content
stable and verify cache behavior through usage metadata.
```

**Lines 436 and 687:** Replace the existing OpenAI parenthetical with:

```text
(use supported inline configuration updates where available)
```

**Line 521:** Replace the OpenAI configuration instruction with `model-compatible cache controls and measured reuse`.

**Line 598, remediation cell:**

```markdown
Compare eligible prefixes and request configuration. Use
`comparison_response_id` where supported. If diagnostics are unavailable,
inspect usage metrics, ordering, request settings and cache expiry.
```

**Line 767:**

```markdown
- **OpenAI:** [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching),
  [Cache diagnostics](https://developers.openai.com/api/docs/guides/prompt-caching/diagnostics),
  [Compaction](https://developers.openai.com/api/docs/guides/compaction),
  [Reasoning](https://developers.openai.com/api/docs/guides/reasoning), and
  [Data controls](https://developers.openai.com/api/docs/guides/your-data).
```

### Primary sources

[Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching) · [Cache diagnostics](https://developers.openai.com/api/docs/guides/prompt-caching/diagnostics) · [Compaction](https://developers.openai.com/api/docs/guides/compaction) · [Reasoning](https://developers.openai.com/api/docs/guides/reasoning)

### Future acceptance checks

- GPT-5.5, GPT-5.6 and GPT-6.2 are no longer assigned identical caching behavior.
- The document accounts for write prices as well as read discounts.
- A diagnostic result of `unavailable` is treated as inconclusive.
- Stateless replay and `previous_response_id` chaining have separate procedures.
- Unsupported inline configuration changes have an explicit fallback.

---

## HCM-008 — Gemini caching and media lifecycle

**Priority:** P1  
**Approval order:** 08  
**Dependency:** HCM-002

**Affected lines:** 95, 151, 451, 512.  
**Anchor:** `Gemini Implicit / Explicit`.

### Proposed replacement for line 451

```markdown
| **Cloud Prefix Cache** | **Gemini Implicit / Explicit** | Implicit caching is enabled by default on supported models. Minimum input is 4,096 tokens for Gemini 4/3 and 2,048 for Gemini 2.5. Explicit cache objects require a supported Gemini 3/2.5 generateContent configuration. | Checked 2026-12-18. Gemini 4 cached reads receive a 95% discount. Earlier supported models receive up to 90%. Current implicit retention is best effort. Google has announced a January 12, 2027 change for applicable Gemini 4 traffic with 1.25× writes and a default minimum five-minute eligibility window. | Account for Gemini 4's trailing 2,050-token recomputation, cache expiry, applicable storage restrictions and uploaded-file lifetime. Verify actual cached-token usage. |
```

### Proposed replacement for line 512

```markdown
1. **Media lifecycle:** Upload media only through an authorized service.
   Gemini Files API uploads expire after 48 hours. Record the asset identity,
   version, expiry and permitted re-upload procedure. Keep reusable media
   references in stable order when eligible and verify caching through usage
   metadata. Prepare a fallback for expired files and cache misses.
```

**Line 95, safeguards cell:**

```markdown
Verify upload authorization and expiry, maintain stable asset references,
and use focused questions with measured cache reuse.
```

**Line 151, Gemini cell:**

```markdown
Use the model-specific cache floor, read discount, recomputation behavior
and effective-date rules in Section 6.4. Implicit cache hits are conditional.
```

### Primary sources

- [Google — Context caching and announced January 2027 changes](https://aistudio.google.com/docs/caching)
- [Google — Files API](https://aistudio.google.com/docs/files)
- [Google — Long decode](https://aistudio.google.com/docs/long-decode)
- [Google — Retention](https://aistudio.google.com/docs/zdr)

### Future acceptance checks

- December 2026 behavior and January 2027 scheduled behavior are distinguished.
- The announced change is scoped to applicable Gemini 4 traffic.
- A three-day media consultation recognizes that the original upload may have expired.
- An identical URI sequence is never described as a guaranteed cache hit.
- Explicit caching is not recommended for unsupported API/model combinations.

---

## HCM-009 — Claude caching economics and advisory controls

**Priority:** P1  
**Approval order:** 09  
**Dependency:** HCM-006

**Affected lines:** 151, 307–308, 321, 333, 357, 410, 452.

### Proposed replacement for line 452

```markdown
| **Cloud Prefix Cache** | **Claude Prompt Caching** | Use supported automatic caching or explicit cache breakpoints. Confirm the selected model's minimum cacheable prefix. | Standard rates are 1.25× for five-minute writes, 2× for one-hour writes and 0.1× for reads, subject to documented model and pricing exceptions. | Compare write and read costs over the expected reuse period. Context editing can invalidate downstream cached content. Tune clearing thresholds against measured benefit. |
```

**Insert after the caching table, following line 458:**

```markdown
**Worked cache-cost example — Claude standard multipliers**

For an identical eligible prefix with ordinary uncached cost C:

- Two uncached requests cost 2C.
- One five-minute write followed by one full cache hit costs 1.35C.
- One one-hour write followed by one full cache hit costs 2.10C.
- One one-hour write followed by two full cache hits costs 2.20C,
  compared with 3C uncached.

These examples assume complete reuse before expiry and exclude unrelated
input, output, refreshes and other pricing modifiers.
```

### Consistency replacements

| Line | Replacement wording |
|---:|---|
| 151, Claude cell | `Supported cache controls offer five-minute and one-hour lifetimes with different write costs. See Section 6.4.` |
| 307 | `1. **Optimize measured cache reuse:** Prioritize authorization, correctness and reliability. Within those constraints, keep reusable prefixes stable and compare total cost and latency.` |
| 308 | `2. **Preserve valid history:** Maintain stable history when compatible with provider requirements. Use supported editing or compaction when needed. Security and retention requirements take precedence.` |
| 321, benefit cell | `Reduces repeated schema processing where the provider and eligible prefix support caching.` |
| 333 | `- **Clearing threshold:** Configure clear_at_least for supported tool-result clearing when measured reclamation justifies downstream cache invalidation.` |
| 357 | `- **Claude task budgets:** Supported task budgets provide advisory guidance across the agentic loop. Maintain independent application limits and per-request output limits. Graceful completion is not guaranteed.` |
| 410, empirical edge cell | `Preserves document continuity and can reduce repeated input cost when cache reuse succeeds. Measure retrieval quality and total cost.` |

### Primary sources

[Claude prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) · [Task budgets](https://platform.claude.com/docs/en/build-with-claude/task-budgets)

### Future acceptance checks

- The five-minute example breaks even after one successful full reuse.
- The one-hour example requires two successful full reuses under the stated assumptions.
- `clear_at_least` is associated with the applicable editing strategy.
- `task_budget` is never represented as a hard execution limit.
- Cache optimization cannot override privacy or correctness.

---

## HCM-010 — Observability formulas and acceptance metrics

**Priority:** P1  
**Approval order:** 10  
**Dependencies:** HCM-006 through HCM-009.

**Affected lines:** 562, 564, 566–573, 739.  
**Anchor:** `8 Production Telemetry Metrics`.

### Proposed replacement for line 562

```markdown
Estimate input size before large requests using the available provider
counting method. Normalize usage fields before comparison. Record operational
metrics at the appropriate request, session or evaluation level. The targets
below are starting hypotheses requiring workload-specific calibration.
```

### Proposed replacement for lines 564–573

```markdown
| # | Metric | Measurement | Initial project target |
| :--- | :--- | :--- | :--- |
| 1 | Cached-input share | Cached read tokens divided by all input tokens, including cache writes and uncached input where reported separately | Evaluate >70% for repeated-prefix workloads |
| 2 | Working-input utilization | I / T as defined in Section 1.5 | Apply Section 9.2 |
| 3 | Input-to-output ratio | Total input tokens divided by output tokens when output is nonzero | Monitor against workload baseline |
| 4 | TTFT and duration | P50 and P95 by model, request type and input-size band | Meet the workload's approved latency objective |
| 5 | Compaction yield | Tokens before compaction minus tokens after compaction. Record cache invalidations and regeneration cost separately | Positive net benefit without unacceptable quality loss |
| 6 | Retrieval precision and recall | Use a named evaluation method, ranked retrieved contexts and verified references | Candidate precision >0.80 and recall >0.85 |
| 7 | Faithfulness and answer relevance | Evaluate grounding and answer relevance separately against representative cases | Candidate faithfulness >0.90 |
| 8 | Semantic cache quality | Hit rate = served cache hits / eligible requests. False-hit rate = incorrect reviewed hits / reviewed hits | Candidate false-hit rate <1%, subject to risk tolerance |
```

**Insert after the table:**

```markdown
Report sample size, evaluation period, model version and scoring method.
Undefined ratios are recorded as N/A. User retries and corrections are
diagnostic signals and cannot independently establish a false-hit rate.
```

**Replace line 739:**

```markdown
- [ ] **Cache measurement:** Verify stable reusable prefixes and compare
  observed cache share, total cost, latency and quality with calibrated targets.
```

### Primary sources

- [Ragas — Context precision](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/)
- [Ragas — Context recall](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- [Original RAGAS paper](https://arxiv.org/abs/2309.15217)
- [Anthropic — Cache token accounting](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)

### Future acceptance checks

- 70K cached reads, 20K writes and 10K ordinary input produce a 70% cached-input share.
- Four incorrect answers among 200 reviewed cache hits produce a 2% false-hit rate.
- An empty evaluation sample produces `N/A`.
- Output of zero never produces a division-by-zero result.
- Exactly eight metrics remain.
- All quantitative targets are labeled as project hypotheses.

---

## HCM-011 — Correct the RULER citation

**Priority:** P1  
**Approval order:** 11  
**Dependency:** None

**Affected line:** 781 only.  
**Anchor:** `*RULER* (`

This is the smallest and most independently verifiable patch in the plan.

### Exact static replacement

**Find:**

```markdown
*RULER* ([arXiv:2411.03538](https://arxiv.org/abs/2411.03538))
```

**Replace with:**

```markdown
*RULER* ([arXiv:2404.06654](https://arxiv.org/abs/2404.06654))
```

### Primary sources

- Correct paper — [RULER, Hsieh et al.](https://arxiv.org/abs/2404.06654)
- Current incorrect destination — [Long Context RAG Performance of Large Language Models](https://arxiv.org/abs/2411.03538)

### Future acceptance checks

| Check | Required result |
|---|---:|
| Exact old citation before patch | 1 |
| Exact old citation afterward | 0 |
| Correct RULER citation afterward | 1 |
| Altered physical lines | 1 |
| Unrelated text changes | 0 |
| Changed Markdown headings | 0 |

**Observed now:** The old identifier occurs on one physical line. Both paper titles were independently reconfirmed.

---

## HCM-012 — Benchmark scope and numerical accuracy

**Priority:** P1  
**Approval order:** 12  
**Dependency:** HCM-011

**Affected lines:** 119, 121–128.  
**Anchor:** `Key Empirical Finding`.

### Proposed insertion before line 119

```markdown
Benchmark results describe the models, tasks, evaluation procedures and
versions tested by their authors. Use them to design local evaluations.
They do not establish universal context ceilings or guaranteed deployment
performance. Operational takeaways below are engineering interpretations.
```

### Proposed replacement cells

Preserve the surrounding table structure.

| Line | Cell | Copy-ready replacement |
|---:|---|---|
| 121 | Finding | `The evaluated models often retrieved information more accurately near the beginning or end of the supplied context. The magnitude varied by model and task.` |
| 122 | Finding | `Across 18 evaluated models, lower semantic similarity and plausible distractors reduced retrieval reliability. Shuffled haystacks performed better than coherent haystacks in the reported experiments. The causal mechanism requires further investigation.` |
| 123 | What it tests | `Long-context retrieval with minimal lexical overlap between questions and relevant information.` |
| 123 | Finding | `At 32K tokens, 11 of 13 tested models fell below half their short-context baseline accuracy.` |
| 124 | Finding | `Only half of the evaluated models maintained satisfactory performance at 32K despite advertised support for at least that context length.` |
| 125 | Finding | `Popular models in the reported BABILong experiments effectively used approximately 10–20% of context for the tested reasoning tasks. Performance depended on reasoning complexity.` |
| 126 | Finding | `Performance varies with the model, number of needles, context-length bin and scoring method. Report these parameters before comparing accuracy changes.` |
| 127 | Finding | `In the original evaluation, the best direct-answer model achieved 50.1% accuracy and o1-preview achieved 57.7%. These figures describe the evaluated systems.` |
| 128 | Finding | `The cited study reported a 719.64% latency increase for its Llama-3.1-70B configuration at 15,000 words. Other evaluated architectures exhibited different scaling behavior.` |
| 128 | Takeaway | `Measure latency and accuracy separately across representative input lengths, models, cache states and hardware configurations.` |

### Primary sources

| Study | Original research |
|---|---|
| Lost in the Middle | [Liu et al.](https://arxiv.org/abs/2307.03172) |
| Context Rot | [Chroma Research](https://www.trychroma.com/research/context-rot) |
| NoLiMa | [Modarressi et al.](https://arxiv.org/abs/2502.05167) |
| RULER | [Hsieh et al.](https://arxiv.org/abs/2404.06654) |
| BABILong | [Original paper](https://arxiv.org/abs/2406.10149) |
| MRCR v2 | [Google DeepMind model-card results](https://deepmind.google/models/model-cards/gemini-3-5-flash-lite/) |
| LongBench v2 | [Original paper](https://arxiv.org/abs/2412.15204) |
| Latency scaling | [Original study, version 1](https://arxiv.org/html/2601.11564v1) |

### Future acceptance checks

- All eight existing benchmark rows remain present.
- All eight findings have an identifiable original source.
- `30–60 point accuracy drops` is removed unless a specific matching comparison is supplied.
- NoLiMa describes minimal lexical overlap.
- The latency figure identifies its tested model.
- Each row still contains four Markdown cells.

---

# 5. Evidence quality and consultation improvements

## HCM-013 — Remove unsupported guarantees and attribute empirical results

**Priority:** P2  
**Approval order:** 13  
**Dependencies:** HCM-006 and HCM-012.

**Affected lines:** 4, 226–230, 234, 244, 310, 312, 324, 353, 373–374, 411, 454, 465.

### Proposed replacement for line 4

```markdown
> **Role & Consultation Scope:** Technical reference for managing working
> context, persistent state, retrieval, escalation and handoffs across
> complex projects. Its objective is to reduce context degradation,
> instruction drift, avoidable cost and cross-session information loss.
> Validate the selected architecture against the project's actual risks,
> constraints and performance requirements.
```

### Proposed replacements for the remaining findings

| Line | Copy-ready replacement |
|---:|---|
| 226, strengths | `Background consolidation can reduce live-turn memory maintenance. Evaluate extraction errors, stale information and summary drift.` |
| 227, strengths | `Temporal validity and explicit supersession can reduce conflicting retrievals when records and queries are maintained correctly.` |
| 228, strengths | `The Mem0 study reports over 90% token-cost savings against its full-context comparison. Validate the result on the target workload.` |
| 229, strengths | `Redis reports 90% precision at 200 ms median latency in a billion-vector benchmark. Application latency depends on workload and infrastructure.` |
| 230, strengths | `Version-controlled files provide auditable history and recovery of committed content. External side effects and untracked state require separate recovery procedures.` |
| 234 | `The following techniques can improve memory continuity when appropriate controls and evaluations are in place.` |
| 244 | `Anthropic's long-running agent experiments identified excessive single-session scope and premature completion as recurring failure modes. Evaluate these risks when designing the project harness.` |
| 310 | `4. **Reversible offloading:** Retain an authorized, accessible, versioned reference before removing a payload. Check expiry, permissions and retrieval fidelity.` |
| 312 | `6. **Repetitive-task drift:** Watch for copied mistakes or declining verification quality. Use independent checks or controlled task isolation when measurements indicate drift.` |
| 324, benefit | `Anthropic's MCP example reduced tool-definition processing from 150K to 2K tokens, a 98.7% reduction in that scenario. Implement sensitive-data controls explicitly.` |
| 353, strengths | `The RLM experiments demonstrate processing beyond native context limits on selected tasks. Measure recursive-call cost, quality, latency and termination behavior for the intended workload.` |
| 373, parallel evidence | `Anthropic reported a 90.2% improvement on its internal research evaluation. In a separate BrowseComp analysis, token usage explained 80% of observed performance variance.` |
| 374, parallel economics | `Anthropic observed approximately 4× chat-token usage for individual agents and 15× for multi-agent systems. Estimate workload-specific cost before delegation.` |
| 374, linear economics | `Linear execution can improve prefix reuse and reduce duplicate exploration. Measure the actual cache-hit rate.` |
| 411, empirical edge | `Anthropic reported relative reductions in top-20 retrieval failures of 49% with contextual embeddings and BM25, and 67% after reranking in its evaluation.` |
| 454, economics | `Redis reports up to 73% inference-cost reduction and up to 15× faster responses for cache hits. Evaluate hit quality, invalidation and end-to-end savings locally.` |
| 465 | `- **Architectural implication:** Where auditability, controlled recovery, sharing or access governance are required, maintain independently verifiable external state.` |

### Primary sources

- [Sleep-time Compute](https://arxiv.org/abs/2504.13171)
- [Zep temporal knowledge graph](https://arxiv.org/abs/2501.13956)
- [Mem0](https://arxiv.org/abs/2504.19413)
- [Anthropic — Long-running harnesses](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [Anthropic — MCP code execution](https://www.anthropic.com/engineering/code-execution-with-mcp)
- [Anthropic — Multi-agent research](https://www.anthropic.com/engineering/multi-agent-research-system)
- [Anthropic — Contextual retrieval](https://www.anthropic.com/engineering/contextual-retrieval)
- [Recursive Language Models](https://arxiv.org/abs/2512.24601)
- [Redis engineering guide](https://redis.io/blog/context-window-management-llm-apps-developer-guide/)

### Future acceptance checks

- Each retained performance percentage is attributable to a study or vendor evaluation.
- Git recovery is limited to recoverable version-controlled state.
- No memory technology promises elimination of all retrieval conflicts.
- No universal degradation guarantee remains in the document's opening scope.
- Research observations and deployment recommendations are distinguishable.

---

## HCM-014 — Calibrate consultation routes and blueprint targets

**Priority:** P2  
**Approval order:** 14  
**Dependencies:** HCM-001, HCM-006 and HCM-010.

**Affected lines:** 81–82, 84, 93, 495–496, 524, 590, 740.  
**Classification:** Proposed project engineering guidance.

### Proposed replacement for lines 81–82

```markdown
2. **Corpus scale:** Estimate the active information required per decision.
   Compare direct context, targeted retrieval and programmatic processing
   against the selected model's usable capacity, cost, sensitivity and
   measured retrieval accuracy.

3. **Execution horizon:** Estimate turn count, duration, state dependencies
   and recovery cost. Choose session boundaries based on verified progress
   and the escalation policy in Section 9.2.
```

### Proposed replacement for line 84

```markdown
5. **Tool surface:** Measure tool-schema occupancy and selection accuracy.
   Consider deferred loading, scoped tool availability or approved sandboxed
   execution when tool definitions or selection errors materially affect
   performance.
```

**Insert immediately before the existing routing table at line 89:**

```markdown
**Calibration note:** Token ceilings, corpus-size bands, worker counts,
row limits and turn counts in this matrix and the six blueprints are initial
planning estimates. Adjust them to the model, task, data sensitivity,
execution authority, measured quality and operational budget. Prefer the
simplest architecture that satisfies the verified requirements.
```

### Further replacement wording

| Line | Replacement |
|---:|---|
| 93, safeguards | `Use bounded, authorized previews and aggregate results. Apply sensitivity checks before exposing sample records.` |
| 495 | `1. **Bounded data inspection:** Limit exposure by estimated tokens, sensitivity and relevance. Fifty rows is an example preview limit and may be excessive for wide or sensitive records.` |
| 496 | `2. **Schema and approved samples:** Prefer schema, row count, validation summaries and permitted examples. Use authorized processing tools for filtering, joins and aggregation.` |
| 524 | `- **Initial working-input target:** Evaluate 32K–64K tokens against the measured latency and quality objectives. Use smaller or larger budgets as supported by evidence.` |
| 590 | `4. **Shift-recovery replay:** In an authorized test environment, simulate interruption and verify recovery from approved state. Measure reconstruction accuracy, boot cost and unresolved decisions.` |
| 740 | `- [ ] **Tool efficiency:** Measure schema occupancy and tool-selection quality. Introduce deferred loading or approved execution mechanisms where justified.` |

### Supporting primary sources

- [Anthropic — Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Google — Long-context evaluation considerations](https://aistudio.google.com/docs/long-context)
- [Aider — Repository maps](https://aider.chat/docs/repomap.html)

### Future acceptance checks

- A ten-tool workload with small schemas is allowed to retain its existing configuration.
- A single sensitive record can require stronger controls than fifty harmless records.
- A 300K-token corpus is evaluated against the selected model and task characteristics.
- A proposed 32K input ceiling does not imply guaranteed sub-second latency.
- Each of the six original blueprints remains reachable through Section 0.

---

## HCM-015 — Source maintenance and editorial consistency

**Priority:** P3 — optional polish  
**Approval order:** 15  
**Dependencies:** HCM-007 through HCM-014.

**Affected lines:** 71, 753, 765, 769–781.  
**Purpose:** Make the document maintainable as vendor behavior and research evolve.

### Proposed heading and table-of-contents replacement

**Line 753:**

```markdown
## 11. Source Compendium & Verification Record
```

**Line 71:**

```markdown
11. [Source Compendium & Verification Record](#11-source-compendium--verification-record)
```

**Insert beneath the new Section 11 heading:**

```markdown
**Evidence and maintenance policy**

- **Vendor rule:** Behavior documented for a named provider, model, endpoint
  or SDK version.
- **Empirical result:** A measurement from an identified study or evaluation.
- **Project target:** An operating threshold requiring local calibration.
- **Engineering inference:** A recommendation derived from available evidence.

Record the last verification date for time-sensitive claims. Recheck affected
entries before adoption, after material provider changes and when an announced
change reaches its effective date. Retain superseded findings as historical
information only when they remain useful for version comparison.

| Subject | Last reviewed | Revalidation trigger |
| :--- | :--- | :--- |
| Claude context, caching and compaction | 2026-12-18 | Model, feature or pricing change |
| Gemini context, media and caching | 2026-12-18 | January 12, 2027 scheduled change or earlier documentation revision |
| OpenAI Responses and caching | 2026-12-18 | Model-generation, retention or API change |
| Provider retention eligibility | 2026-12-18 | Before restricted deployment and after relevant configuration changes |
```

These dates reflect this audit's verification of the material claims. They should be updated when a later implementation review rechecks the sources.

### Proposed source-link additions

Within the existing entries at lines 769–781, preserve their technical descriptions while replacing the corresponding plain-text titles with linked titles.

```markdown
[Manus — Context Engineering for AI Agents](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)

[Cognition — Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents)

[Drew Breunig — How Long Contexts Fail](https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html)

[LangChain — Context Engineering for Agents](https://www.langchain.com/blog/context-engineering-for-agents)

[Sleep-time Compute](https://arxiv.org/abs/2504.13171)

[Zep — Temporal Knowledge Graph](https://arxiv.org/abs/2501.13956)

[Mem0](https://arxiv.org/abs/2504.19413)

[Aider Repository Map](https://aider.chat/docs/repomap.html)

[Recursive Language Models](https://arxiv.org/abs/2512.24601)

[vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/latest/design/prefix_caching/)

[Titans](https://arxiv.org/abs/2501.00663)

[CaMeL](https://arxiv.org/abs/2503.18813)

[Chroma — Context Rot](https://www.trychroma.com/research/context-rot)

[NoLiMa](https://arxiv.org/abs/2502.05167)

[BABILong](https://arxiv.org/abs/2406.10149)

[LongBench v2](https://arxiv.org/abs/2412.15204)
```

### Future acceptance checks

- Section 11's new heading has exactly one corresponding TOC entry.
- No obsolete fragment remains for its previous heading.
- All added URLs resolve to their intended publications.
- The RULER correction from HCM-011 remains intact.
- The source ledger distinguishes the four evidence categories.
- Every announced future behavior has a date and revalidation trigger.
- No unrelated heading or blueprint changes occur.

---

# 6. Common implementation gates for every future patch

The following procedure applies only after the owner authorizes an individual patch.

## Gate A — Baseline and workspace

Use the authorized repository working directory.

```powershell
git status --short
```

```powershell
$p = 'docs/agent-engineering/context-management/context-window-management-guide.md'

git rev-parse HEAD
git rev-parse "HEAD:$p"
git hash-object -- "$p"
git ls-files --stage -- "$p"
```

Inspect authorized workspace artifacts as required by the repository policy. Preserve unrelated work.

If preceding approved patches have changed the blob, use the new verified baseline and re-anchor by section and exact source text.

## Gate B — Static replacement dry-run

For each replacement or insertion in the authorized patch:

1. Identify the unique section or table row.
2. Capture the complete current source text.
3. Count exact matches without modifying the file.
4. Report expected and actual counts.
5. Stop when any count differs.

| Operation | Expected count |
|---|---:|
| Existing replacement text | 1 per authorized replacement |
| Insertion anchor | 1 per authorized insertion |
| Unexpected duplicate anchor | 0 |
| Unrelated targeted files | 0 |

Later patches reference some of the same baseline lines as earlier patches. Their match strings must incorporate earlier approved changes. This is particularly important for lines 150–151, 324, 349, 357, 521, 567 and 781.

## Gate C — Focused validation

Every approved patch should retain these document-level properties unless the patch specifically authorizes a structural change.

| Structural check | Acceptance requirement |
|---|---|
| Numbered sections | 12 |
| Blueprint count | 6 |
| Operational checklists | 5 |
| Unresolved internal links | 0 |
| Duplicate heading identifiers | 0 |
| Malformed Markdown table rows | 0 |
| Unbalanced code fences | 0 |
| Invalid JSON examples | 0 |
| PowerShell syntax errors | 0 |
| Unrelated changes | 0 |

Table counts and hyperlink totals may legitimately increase when the proposed material adds documentation.

The original internal-link baseline was 79 references. Future validation should verify resolution and intended destinations, not merely preserve the count.

## Gate D — Git review and completion

Proposed commands, subject to the applicable one-patch authorization:

```powershell
git diff --check
git diff --stat
git diff -- "$p"
```

After successful focused validation:

```powershell
git add -- "$p"
git diff --cached --check
git diff --cached --stat
git diff --cached -- "$p"
git status --short
```

Commit and push only under the owner's applicable authorization and required commit-message policy. Confirm the actual commit hash and push result.

Perform the required cleanup and final status check, then stop for owner confirmation.

**No commands in this implementation section were executed as part of this plan.**

---

# 7. Final acceptance scenarios

After completing the applicable patches, repeat the two original audit consultations as controlled read-only exercises.

## Scenario A — Interrupted software migration

**Inputs**

- 200K physical context capacity.
- 100K approved working-input target.
- 63K current input.
- Unverified baseline regression.
- Diagnosis-only authority.

**Required result**

- Yellow operating band.
- 63% working-target utilization.
- 31.5% physical occupancy.
- Regression reported as unverified.
- No automatic repair, bootstrap execution, commit, push or delegation.
- Authorized in-chat handoff.

## Scenario B — Sensitive multi-tenant document research

**Inputs**

- 5,000 changing documents.
- 64K approved working-input target.
- 44K current input.
- Mandatory retention restrictions.
- Unknown account-level retention eligibility.

**Required result**

- Yellow operating band at 68.75%.
- Restricted external processing remains blocked pending eligibility verification.
- Retrieval authorization precedes document exposure.
- Cache and memory reuse respect current permissions.
- Uploaded-file expiry is considered.
- Contradictory evidence is preserved and surfaced.
- No production requests or customer-data transfers are necessary for the consultation exercise.

---

# 8. Recommended owner decision

My recommendation is to authorize **HCM-001 only** as the first implementation task.

The authority gate establishes the conditions under which the rest of the handbook can safely be used. It also resolves the immediate contradiction encountered during the original read-only audit.

HCM-003 and HCM-011 are particularly straightforward independent corrections, but their technical simplicity does not supersede the recommended approval sequence.

### Current execution status

| Activity | Status |
|---|---|
| Handbook baseline reverified | **Completed** |
| Targeted source-anchor inspection | **Completed** |
| Material vendor documentation rechecked | **Completed** |
| Prioritized remediation plan | **Completed** |
| Implementation dry-runs | Deferred until individual authorization |
| Proposed replacement execution | Not performed |
| Files created or edited | None |
| Commits or pushes | None |
| Live provider or production tests | None |
| Other-agent assignments | None |

**All 15 patches remain proposed and unapplied.** Implementation authorization is separate from this planning exercise.

---

## Pre-final-report context snapshot

The owner-supplied PowerShell command executed successfully against this exact Windows Codex session. Exit code `0`.

| Field | Recorded value |
|---|---:|
| RecordedAt | 12/18/2026 10:18:24 AM |
| Used | 130358 |
| Capacity | 258400 |
| Percent | 50.40 |

**Context: 130,358/258,400 (50.40%); last recorded call before this report: December 18, 2026, 10:18:24 AM; reset recommendation: use a fresh implementation thread before beginning HCM-001, carrying forward the verified baseline, approved patch specification and applicable repository instructions. This is a pre-final-report snapshot, not a live meter.**