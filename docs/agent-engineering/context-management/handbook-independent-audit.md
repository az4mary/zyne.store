# Independent technical audit — Hannah Lindholm’s consultation handbook

**Auditor:** Morgan Ellis  
**Audit date:** December 18, 2026  
**Verdict:** **Conditional approval for expert consultation. Corrections required before adoption as an authoritative production standard.**

The handbook is a substantial, useful engineering reference. Its strongest contributions are the consultation routing matrix, separation of persistent state from working context, incremental execution protocol, and project-specific blueprints.

Its principal weakness is the confidence attached to certain recommendations. Vendor-specific behavior, benchmark findings, project targets and architectural preferences are sometimes presented with the same authority. That distinction matters when another agent uses the handbook to make production decisions.

| Audit dimension | Assessment |
|---|---|
| Authorship and version integrity | **Pass**, with Git identity qualification |
| Original mandate fulfillment | **Substantially fulfilled** |
| Research depth | **Substantial**, incompletely traceable |
| Markdown and internal navigation | **Pass** — static verification |
| Citation integrity | **Corrections required** |
| Technical accuracy | **Conditional pass** |
| Production and security readiness | **Corrections required** |
| Practical consultation usability | **Good**, with decision conflicts |

## 1. Provenance and landed changes

**ACTUAL — local Git inspection and authorized signed-in browser inspection.**

I accessed Hannah’s original Antigravity conversation through the supported background browser. The conversation identity, original assignment, expanded assignment, visible research activity and reported commit identifiers were available. I have omitted private conversation content from this report.

### Audited artifact

`E:\PROJECTS\GITHUB\az4mary\zyne.store\docs\agent-engineering\context-management\context-window-management-guide.md`

| Property | Verified result |
|---|---|
| Repository HEAD | `9005091391573faba2fbc7fc5568335da8f3b2dc` |
| Handbook Git blob | `c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220` |
| Git object size | 96,207 bytes |
| Physical lines | 781 |
| Numbered sections | 12, numbered 0–11 |
| Working copy versus HEAD | Identical blob |
| Index versus HEAD | No staged handbook difference |

### Git chronology

All four commits occurred on December 16, 2026, using the recorded UTC−06:00 offset.

| Commit | Time | Landed change |
|---|---:|---|
| `1773d1d` | 13:35 | Hannah-attributed original playbook, 596 additions |
| `da922db` | 15:28 | Hannah-attributed consultation upgrade, 561 additions and 376 deletions |
| `34fe513` | 22:53 | Clara-attributed relocation, zero content changes |
| `b104127` | 23:04 | Clara-attributed relocation into the current taxonomy, zero content changes |

The blob at `da922db` matches the current handbook exactly. The later reorganizations preserved Hannah’s content.

**Authorship qualification.** Lines 3–5 identify Hannah. Her conversation, the commit subjects and the landed content corroborate that attribution. Git records `az4mary` as author and committer, and both Hannah-attributed commits returned signature status `N`. Personal cryptographic authorship is therefore unverified.

The original expansion report described 782 lines. The landed file contains 781 physical lines. This is a minor reporting discrepancy.

## 2. Original mandate versus actual research

The original assignment requested two-level research where possible, followed by a practical start-to-finish context-management guide. The subsequent assignment expanded the role into consultation across different classes of complex projects.

The resulting handbook addresses both assignments.

| Research requirement | Evidence and assessment |
|---|---|
| Four original readings | All four appear at lines 756–763 and were independently opened. |
| Second-level research | Visible retrieval activity and 15 linked secondary documents or repositories in subsection 11A. |
| Expanded technical research | Visible additional searches and engineering-document retrievals, followed by the substantial second commit. |
| Cross-project consultation | Six-question intake, six project routes, six blueprints, consultation brief and five checklists. |
| Start-to-finish continuity | Initialization, repeated sessions, verification, handoffs and recovery are covered. |
| Avoiding degradation | Useful mitigations are provided. Guaranteed degradation-free execution remains unsupported. |

The browser research trail exposed six search entries in the original pass and fifteen in the expansion pass, alongside fetching and reading operations. Early retrieval failures were visible, followed by alternative retrieval activity.

That evidence supports genuine research effort. It cannot establish that every named publication was completely read or independently validated.

The four starting sources are legitimate and relevant.

- [Anthropic — Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Google Developers — Context-aware multi-agent architecture, December 4, 2025](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/)
- [Google — Long context](https://aistudio.google.com/docs/long-context)
- [Redis — Context window management, February 17, 2026](https://redis.io/blog/context-window-management-llm-apps-developer-guide/)

The significant shortcoming is the absence of claim-level research provenance. The document lists many sophisticated technologies without attaching individual supporting sources to their operational claims.

## 3. Structural and citation integrity

**ACTUAL — static Markdown extraction, link resolution, JSON validation and PowerShell syntax parsing.**

| Check | Observed result |
|---|---:|
| Headings outside fenced examples | 67 |
| Internal fragment references | 79 |
| Unresolved internal fragments | **0** |
| Duplicate normalized heading identifiers | **0** |
| Table-of-contents links | 61 |
| Consultation routing links | 17 |
| Additional checklist link | 1 |
| Markdown tables | 16 |
| Table rows, including headers and delimiters | 133 |
| Inconsistent column counts | **0** |
| Fenced examples | 8 balanced pairs |
| External hyperlinks | 29 distinct URLs |
| External destinations returning readable content | 29 |
| JSON examples passing `Test-Json` | 2/2 |
| PowerShell parser errors | 0 |

The jump map is structurally sound. All six project profiles connect to their intended blueprints and supporting technical sections. The five checklists and full numbered section sequence are reachable.

This was static heading normalization and resolution. I did not render the repository through GitHub to test browser scrolling.

### Confirmed citation defect

**Line 781 — RULER is linked to the wrong paper.**

The handbook points to [arXiv:2411.03538 — Long Context RAG Performance of Large Language Models](https://arxiv.org/abs/2411.03538).

The intended Hsieh et al. paper is [arXiv:2404.06654 — RULER: What's the Real Context Size of Your Long-Context Language Models?](https://arxiv.org/abs/2404.06654).

Both destinations are real publications. The existing citation can therefore pass an ordinary link checker while misleading a reader.

### Citation coverage defect

Lines 767–781 name OpenAI platform features, Manus, Cognition, LangGraph, Mem0, Graphiti, RLMs, CaMeL, several serving engines and multiple benchmarks without sufficient direct links.

All 29 external Markdown hyperlinks are concentrated in Section 11. There are no external links in the preceding operational sections.

A document calling its source collection *verified* should provide direct references for material claims, especially prices, API parameters, benchmark figures and security guarantees.

## 4. Priority findings

### P1 — Correct before production reliance

#### F01. Zero-data-retention guidance is incomplete

**Lines 149–150, 349, 523, 545–548 and 748.**

The checklist risks implying that setting `store=false` establishes zero data retention.

OpenAI requires approval and organization or project-level data controls. Server-side compaction supports stateless operation, but that does not independently establish eligibility for every workload.

Google distinguishes Interactions API state storage, abuse monitoring, uploaded Files API objects, explicit caches and implicit caches. Its documentation directs workloads requiring guaranteed zero retention toward the appropriate enterprise offering.

Anthropic separately identifies supported and unsupported features. For example, prompt caching is eligible, while its Files API and certain hosted execution features have different retention behavior.

**Required correction:** Introduce a provider-and-feature eligibility matrix covering account approval, endpoint, model, storage, tools, uploaded files, caches and deletion obligations. Require verification before transmitting regulated data.

Sources — [OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data), [OpenAI compaction](https://developers.openai.com/api/docs/guides/compaction), [Google ZDR](https://aistudio.google.com/docs/zdr), [Anthropic retention eligibility](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention).

#### F02. The Windows bootstrap can incorrectly declare success

**Lines 652–665.**

The example sets `$ErrorActionPreference = "Stop"` and then invokes native commands including Git, Node and npm. It finishes by unconditionally printing a successful baseline message.

Observed static validation:

```text
ps1 parse errors=0
nativeErr=False
```

In the inspected PowerShell environment, `$PSNativeCommandUseErrorActionPreference` was false. A native executable returning a nonzero exit code can consequently leave the script running until its success message.

**Required correction:** Specify supported PowerShell versions and require explicit native-command exit validation before reporting success.

The script was parsed only. I did not execute its build, smoke-test or repository commands.

Source — [Microsoft PowerShell preference variables](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables?view=powershell-7.4).

#### F03. ADK handoff defaults can unintentionally disclose history

**Lines 381–382 and 742.**

The handbook describes a history-free handoff as the default pattern. ADK’s actual `include_contents` default is `'default'`, which supplies relevant conversation history. The `'none'` setting must be selected explicitly.

This is consequential when coordinating workers across clients, privilege levels or sensitive tasks.

**Required correction:** Separate the recommended isolation configuration from the SDK default. Require explicit history selection and a verified handoff contract.

Sources — [Google ADK LLM agents](https://google.github.io/adk-docs/agents/llm-agents/), [Google's original architecture article](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/).

#### F04. Consultation workflows lack an explicit authority gate

**Lines 263–267, 279–285, 383, 479, 488, 582, 712, 720–726 and 734–741.**

The handbook frequently directs agents to repair regressions, create files, delegate, commit, push or stash as ordinary lifecycle steps.

Those actions can conflict with a consultation’s scope. Even the phrase *read-only sub-agents* is paired with instructions to write filesystem artifacts.

**Required correction:** Add a preliminary authority check covering permitted reads, writes, delegation, external transmission, testing, repository operations and irreversible actions. Supply a separate observation-only recovery procedure.

The present audit is a direct example of why this matters.

### P2 — Material reliability and cost corrections

#### F05. Working-budget rules conflict internally

**Lines 160–166, 279, 292, 567, 577–582 and 731–734.**

The document mixes physical-window capacity, target working ceiling, input occupancy, reserved output and reset thresholds.

The six budget ranges add to **59% at their minima and 108% at their maxima**. They cannot safely be selected independently.

Multiple competing triggers also appear.

| Location | Prescribed trigger |
|---|---|
| Line 279 | Handoff at 50–65% of target |
| Line 292 | Reset at 55–65% |
| Line 567 | Routine below 60%, hygiene at 70% |
| Lines 579–582 | Hygiene at 50%, compaction at 70%, hard stop above 85% |
| Lines 731–734 | Pruning around 65–70%, compaction around 75–80% |

**Required correction:** Define one accounting model, one denominator per metric, a separate output reserve, and a single escalation table with explicit boundary conditions.

These percentages are proposed operating targets. No reviewed vendor documentation establishes them as universal reliability thresholds.

#### F06. OpenAI caching guidance requires model-specific qualification

**Lines 150–151, 349, 433–453, 521, 598 and 687.**

The named features are genuine. Several qualifications are missing.

| Claim | Independent verification |
|---|---|
| 1,024-token caching minimum | Applies to GPT-5.6 and later. Earlier settings vary. |
| `comparison_response_id` | Supported for eligible Responses API models, with best-effort diagnostics. |
| Inline `configuration_update` | Supported on eligible GPT-6 and later models. |
| 50–90% read discounts | Incomplete. Some current models have a 0.05× read rate. |
| Cache-write economics | GPT-5.6 and later have documented write charges, including 1.25× for the default 30-minute lifetime. |
| Universal prefix ordering | GPT-6.2 onward handles top-level Responses `instructions` after input, with specific caching consequences. |
| Pruning after compaction | Appropriate for stateless input-array replay. The documentation advises against manually pruning `previous_response_id` chains. |

**Required correction:** Add model-generation and API compatibility columns, write costs, retention settings and a fallback when diagnostics are unavailable.

Sources — [OpenAI prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching), [Prompt cache diagnostics](https://developers.openai.com/api/docs/guides/prompt-caching/diagnostics), [Compaction](https://developers.openai.com/api/docs/guides/compaction).

#### F07. Cache economics and media lifetime require clearer conditions

**Lines 151, 307, 321, 410, 451–454 and 510–515.**

Google's published Gemini 4 figures check out substantially. Its 4,096-token floor, 95% cached-input discount, trailing 2,050-token recomputation and announced January 12, 2027 cache-write change are documented.

However, the current implicit cache remains opportunistic. Identical URI ordering increases eligibility without guaranteeing a hit. Uploaded Gemini Files API objects also expire after 48 hours.

Anthropic's standard five-minute write multiplier is 1.25× and its one-hour multiplier is 2×. At the ordinary 0.1× read rate, a five-minute write plus one complete cache hit costs 1.35× versus 2× uncached. The handbook's shared “hit #2” formulation obscures the distinction between requests and hits.

**Required correction:** Model write cost, read cost, reuse probability, expiry and re-upload behavior separately.

Sources — [Gemini caching](https://aistudio.google.com/docs/caching), [Gemini Files API](https://aistudio.google.com/docs/files), [Anthropic caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching).

## 5. Coverage across all twelve numbered sections

**Evidence classification**

- **Vendor** denotes documented platform behavior.
- **Empirical** denotes results from a particular study or evaluation.
- **Target** denotes a proposed engineering operating threshold.
- **Inference** denotes architectural advice extrapolated from evidence.

| Section and lines | Independent assessment |
|---|---|
| **0 · Intake and routing, 75–98** | **Target / inference.** Excellent consulting entry point. The 200K and 2M corpus boundaries, 15-turn boundary and ten-tool threshold require calibration. Add authorization and provider eligibility before selecting a blueprint. |
| **1 · Degradation and mechanics, 100–171** | **Empirical / vendor.** Strong central principle that capacity and effective reasoning differ. Benchmark scope, model-specific caching and the six-bucket arithmetic need correction. |
| **2 · Memory architecture, 173–240** | **Inference / empirical.** The four-tier architecture is supported by [Google's compiled-context design](https://developers.googleblog.com/architecting-efficient-context-aware-multi-agent-framework-for-production/) and [MemGPT](https://arxiv.org/abs/2310.08560). Claims of eliminating memory decay or guaranteeing deterministic rollback at lines 226–230 exceed the evidence. Git cannot recover every external side effect. |
| **3 · Multi-session harness, 242–297** | **Empirical / target.** Initialization, feature lists, one-feature execution and E2E gates align with [Anthropic's harness experiments](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents). The five-percent boot target, 2K–10K savings and categorical superiority over a 180K compacted thread are insufficiently established. |
| **4 · Hygiene and compaction, 299–360** | **Vendor / inference.** Claude editing defaults and ordering are supported. Append-only histories and cache-first optimization should yield to safety, correctness and retention constraints. Task budgets remain advisory. [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing), [Task budgets](https://platform.claude.com/docs/en/build-with-claude/task-budgets). |
| **5 · Multi-agent architecture, 362–402** | **Empirical / inference.** Parallel investigation with serialized coupled writes is sensible. The supporting Anthropic evaluation is workload-specific. Correct the ADK default and clarify filesystem permissions. [Anthropic multi-agent research](https://www.anthropic.com/engineering/multi-agent-research-system). |
| **6 · Retrieval and caching, 404–467** | **Vendor / empirical.** Contextual retrieval and structural navigation are valuable. Cache economics require model qualification. Neural-memory experiments should remain clearly identified as research. [Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval), [Titans](https://arxiv.org/abs/2501.00663). |
| **7 · Six blueprints, 469–526** | **Target / inference.** All six routes lead to usable workflows. Fixed worker counts, row limits and token ceilings are starting assumptions. The media workflow needs expiry handling, and the SaaS workflow needs privacy-first routing. |
| **8 · Security, 528–556** | **Research / vendor.** Provenance, capability checks, pre-retrieval authorization and tenant scoping are strong recommendations. ZDR and security guarantees require qualification. [CaMeL](https://arxiv.org/abs/2503.18813). |
| **9 · Observability, 558–609** | **Target / empirical.** Useful metrics and recovery tests. RAGAS precision is ranking-sensitive, and correction rate alone cannot establish semantic false-hit frequency. [Ragas context precision](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/), [Context recall](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/). |
| **10 · Templates, 611–751** | **Static validation.** JSON examples parse and the PowerShell example is syntactically valid. The bootstrap exit handling is unsafe for a completion gate. The request envelope is conceptual JSON and requires provider-specific translation. |
| **11 · Sources, 753–781** | **Citation audit.** All 29 linked destinations returned readable content. One confirmed paper mismatch and significant missing links prevent full traceability. |

### High-impact numerical claims

| Handbook claim | Finding |
|---|---|
| **18 models**, line 122 | Supported by [Chroma Context Rot, July 14, 2025](https://www.trychroma.com/research/context-rot). The shuffled-haystack observation is supported. Its causal explanation remains an interpretation. |
| **Below 50% at 32K**, line 123 | [NoLiMa](https://arxiv.org/abs/2502.05167) reports 11 of 13 tested models below half their short-context baseline. The paper uses minimal lexical overlap. |
| **10–20% effective utilization**, line 125 | Supported within the evaluated [BABILong](https://arxiv.org/abs/2406.10149) tasks. Avoid projecting that range onto every current model. |
| **30–60 point MRCR drops**, line 126 | Insufficiently specified. The handbook needs named models, needle counts, context bins and baseline comparisons. [Google model-card results](https://deepmind.google/models/model-cards/gemini-3-5-flash-lite/) demonstrate substantial model variation. |
| **Approximately 50% direct answering**, line 127 | [LongBench v2](https://arxiv.org/abs/2412.15204) reports 50.1% for its best direct-answer model and 57.7% for o1-preview. |
| **Over 7× latency at 15,000 words**, line 128 | The [cited study](https://arxiv.org/html/2601.11564v1) reports a 719.64% increase for one 70B configuration. Other architectures behaved differently. This cannot establish a universal API latency multiplier. |
| **90%+ memory savings**, line 228 | The [Mem0 paper](https://arxiv.org/abs/2504.19413) reports over 90% token-cost savings in its comparison. Workload-specific. |
| **90% precision at 200 ms over 1B vectors**, line 229 | Traceable to the [Redis engineering guide](https://redis.io/blog/context-window-management-llm-apps-developer-guide/). This is vendor benchmark evidence, not an application SLA. |
| **150K → 2K, 98.7% reduction**, line 324 | Supported by [Anthropic's MCP example](https://www.anthropic.com/engineering/code-execution-with-mcp). It describes a particular tool-loading scenario. |
| **90.2% improvement, 80% variance, 4×/15× tokens**, lines 373–374 | All are traceable to [Anthropic's June 2025 research](https://www.anthropic.com/engineering/multi-agent-research-system). They represent different measurements and should remain distinguished. |
| **49% and 67% retrieval improvements**, line 411 | Supported by [Anthropic](https://www.anthropic.com/engineering/contextual-retrieval) for relative reductions in retrieval failures under its evaluation setup. |
| **73% cost reduction and 15× speed**, line 454 | Supported as upper-bound vendor claims in the [Redis guide](https://redis.io/blog/context-window-management-llm-apps-developer-guide/). |
| **600/100 media limits**, line 510 | Confirmed for the relevant Claude API request categories. Request payload size and platform also constrain actual use. [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support), [Vision](https://platform.claude.com/docs/en/build-with-claude/vision). |
| **70% cache hits, 0.80/0.85/0.90 RAG thresholds, below 1% false hits**, lines 566–573 | Proposed operational acceptance targets. No universal pass thresholds were established by the reviewed sources. |

### Additional platform checks

The following advanced features should be retained, with their applicability documented.

- **Claude:** Current model documentation supports the listed 1M-context and 128K-output configurations. The 4.5-and-later overflow distinction is documented. The on-demand compaction beta header and signed-block workflow are real. [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [On-demand compaction](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand).
- **Gemini:** The unified 1,048,576-token Gemini 4 budget, 65,536-token default generation and sequential long-decode behavior are documented. Earlier Gemini 3/2.5 accounting differs. [Long decode](https://aistudio.google.com/docs/long-decode), [Long context](https://aistudio.google.com/docs/long-context).
- **ADK:** `compaction_interval` and `overlap_size` are legitimate configuration parameters. The interval concerns completed invocations and requires the associated overlap setting. [ADK compaction](https://google.github.io/adk-docs/context/compaction/).
- **Recursive language models:** The underlying research supports processing inputs far beyond native windows using an external environment and recursive calls. Its evaluations do not guarantee the same savings or accuracy for arbitrary projects. [Original RLM paper](https://arxiv.org/abs/2512.24601).

## 6. Two realistic consultation walkthroughs

Both exercises are **DRY-RUN reasoning**. They involved no implementation, delegation, artifact creation or customer-data processing.

### Consultation A — Interrupted software migration

**Situation.** A team has a large, changing repository, a 200K-token model, a multi-week migration and a baseline failure reported by another agent. The owner authorizes diagnosis only.

**Handbook route:** Section 0, line 91 → Blueprint 1, lines 473–480 → Sections 3 and 6.2 → Checklist B.

1. Classify the migration as coupled work with volatile dependencies.
2. Select a provisional 100K working ceiling within the handbook's suggested range.
3. Inspect only authorized verification evidence, relevant changes, interfaces and targeted source excerpts.
4. Treat the reported regression as unverified until supporting evidence is available.
5. Preserve an in-chat handoff listing established facts, missing evidence and the next authorized diagnostic.

**Constraint encountered.** Assume current input occupancy is 63,000 tokens.

```text
63,000 / 100,000 target = 63%
63,000 / 200,000 physical = 31.5%
```

Line 279 suggests handoff, line 580 places the session in yellow, and line 733 defers compaction until approximately 75–80%.

The handbook also recommends repairing the baseline and committing changes. Those actions exceed the owner's authority grant.

**Consultation decision:** Stop expanding the investigation, consolidate verified evidence in the response and recommend a clean continuation if further investigation is required. Record the regression as unresolved. No repair, commit or push is justified.

**Result:** Useful routing and diagnostic structure. The authority gate and threshold conflict require independent judgment.

### Consultation B — Multi-tenant research over sensitive documents

**Situation.** A customer-service platform must answer questions across 5,000 changing PDFs. It has a strict retention requirement, multiple tenants, uncertain provider eligibility and a low-latency objective.

**Handbook route:** Section 0, lines 92 and 96 → Blueprints 2 and 6 → Sections 6.1, 8 and 9 → Checklist E.

1. Select retrieval over wholesale document loading.
2. Require effective-date metadata and a contradiction ledger.
3. Apply tenant and document permissions before retrieval.
4. Separate untrusted document extraction from privileged operations.
5. Establish provider eligibility before considering uploads, caching or persistent conversations.
6. Evaluate answers against labeled authorized evidence, including superseded documents and permitted tenant boundaries.

For a provisional 64K working ceiling and 44K input:

```text
44,000 / 64,000 = 68.75%
```

This warrants preventive hygiene under the handbook's escalation ladder.

**Conflicting constraint.** The media blueprint recommends reusable uploads and the production blueprint recommends caching. The customer's retention requirement may prohibit those mechanisms.

**Consultation decision:** Withhold approval for external uploads and persistent caching until retention eligibility is established. Recommend an authorized retrieval architecture with minimized excerpts, independently enforced access controls and measured latency. Keep uncertain or contradictory answers explicitly unresolved.

The original CaMeL research reports 77% task completion with its security guarantees in its AgentDojo evaluation, compared with 84% for the undefended system. That is evidence for the architectural approach, with a measurable capability trade-off. [CaMeL research](https://arxiv.org/abs/2503.18813).

**Result:** The handbook provides a strong architectural starting point. Its current checklist does not independently settle the retention decision.

## 7. Reproducible audit trail

All Git inspections used the authorized repository as the working directory.

Representative executed checks:

```powershell
git --no-optional-locks status --short -- "docs/agent-engineering/context-management/context-window-management-guide.md"
git log --follow -6 --format="%h %aI %an | %cn %s" --numstat -- "$p"
git rev-parse HEAD
git hash-object -- "$p"
git rev-parse "HEAD:$p"
git rev-parse "da922db:docs/automation/context-window-management-guide.md"
git ls-files --stage -- "$p"
git diff --cached --stat HEAD -- "$p"
```

Here `$p` was the supplied repository-relative handbook path.

Selected observed results:

```text
Scoped Git status: exit 0, empty output
Index comparison: exit 0, empty diff
HEAD: 9005091391573faba2fbc7fc5568335da8f3b2dc

Working file: c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220
HEAD object:  c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220
da922db:      c2d42d49ccdf6839c4c3a413a2faa90ccbd4a220

JSON 617–631: True
JSON 685–701: True
PowerShell parse errors: 0
```

### Execution limitations and failures

- Initial sandboxed Git status returned exit 128 with `fatal: this operation must be run in a work tree`. A diagnostic attempt also returned `fatal: cannot come back to cwd: Permission denied`. The normally approved, read-only scoped status operation subsequently succeeded.
- Two intermediate PowerShell line-selection expressions failed with array-expression errors. Correctly formed selections subsequently returned the relevant lines.
- Two combined historical-content inspection commands returned exit 1 without diagnostic output. Separate Git object and historical line-count checks successfully established the original 596-line version.
- Two intermediate web-result processing attempts encountered a result-format error. The returned sources were subsequently processed successfully.
- The working-tree cleanliness finding applies exclusively to the handbook. I make no claim about unrelated repository changes.
- No live provider requests, production workloads, benchmark reruns, bootstrap execution or exploit reproduction were performed.

**Read-only boundary maintained.** No handbook changes, remediation, commits, pushes, publication, additional agents or messages to other agents. Expert Contracts were excluded.

## 8. Final disposition

I recommend retaining Hannah’s handbook as the project's consultation reference, subject to the following correction order.

| Priority | Required correction |
|---|---|
| 1 | Establish provider-specific retention eligibility and an authorization gate. |
| 2 | Correct the Windows bootstrap's native-command failure handling. |
| 3 | Correct ADK history defaults and model-specific OpenAI caching behavior. |
| 4 | Reconcile working-ceiling arithmetic and escalation thresholds. |
| 5 | Repair the RULER citation and add claim-level primary references. |
| 6 | Label benchmark results, project targets and architectural inferences consistently. |
| 7 | Add a dated platform compatibility and revalidation record. |

**Final judgment:** Hannah completed the central research and consultation assignment to a meaningful technical standard. The document is suitable for an experienced advisor who verifies its assumptions. Its current wording is insufficiently precise for unattended production adoption or compliance-sensitive decisions.

No corrections were applied as part of this audit.

---

**Context — pre-final-report snapshot, not a live meter**

The owner-supplied PowerShell script executed successfully against this exact audit thread. Exit code `0`.

**Context: 104,159/258,400 (40.3%); last recorded call timestamp: December 18, 2026, 08:21:26 AM, as returned by PowerShell; reset recommendation: no immediate reset required. Use a fresh thread for any separately authorized remediation.**