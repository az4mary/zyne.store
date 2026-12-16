# LLMGrader & LiveSynthesis — Operational Playbook

> **Author:** Marcus Reid, Technical Documentation & AI Workflow Analyst  
> **Scope:** Task-oriented reference synthesized from the official [LLMGrader](https://www.llmgrader.com/) documentation and its companion platform [LiveSynthesis](https://llmgraderlive.com/) (crawled up to 2 levels deep across the overview, 10-step grading guide, AI/hardware/privacy guide, accounting walkthrough transcript, browser WebAssembly client, and all 6 LiveSynthesis role, AI, and URL-embedding guides).  
> **Use this doc to:** Configure local, institutional, or cloud AI providers; run end-to-end instructor-reviewed grading, password-protected PDF feedback, Common Theme Analysis, and Course Progress tracking in LLMGrader; facilitate real-time group response and AI synthesis sessions in LiveSynthesis; generate pre-filled LMS/workshop launch links; and execute privacy-first AI assessment or workshop workflows.

---

## Table of Contents

1. [Platform Ecosystem & Deployment Matrix](#1-platform-ecosystem--deployment-matrix)
   - [1.1 Two-Product Architecture](#11-two-product-architecture)
   - [1.2 Browser Version vs. Desktop Version (LLMGrader)](#12-browser-version-vs-desktop-version-llmgrader)
   - [1.3 Licensing, Governance & Support](#13-licensing-governance--support)
2. [AI Provider Architecture, Privacy & Hardware Sizing](#2-ai-provider-architecture-privacy--hardware-sizing)
   - [2.1 Core Human-in-the-Loop Principle](#21-core-human-in-the-loop-principle)
   - [2.2 Privacy & Data-Flow Boundaries](#22-privacy--data-flow-boundaries)
   - [2.3 AI Provider & Deployment Options](#23-ai-provider--deployment-options)
   - [2.4 Local Hardware Sizing Guide (Ollama Desktop)](#24-local-hardware-sizing-guide-ollama-desktop)
   - [2.5 Pre-Rollout Model Evaluation & Policy Compliance](#25-pre-rollout-model-evaluation--policy-compliance)
3. [LLMGrader — 10-Step Assessment & Learning Insights Workflow](#3-llmgrader--10-step-assessment--learning-insights-workflow)
   - [3.1 Workflow Overview & Progression Model](#31-workflow-overview--progression-model)
   - [3.2 Step-by-Step Execution Reference](#32-step-by-step-execution-reference)
   - [3.3 LMS Integration & Data Formats](#33-lms-integration--data-formats)
   - [3.4 Operational Limits & Guardrails](#34-operational-limits--guardrails)
   - [3.5 LLMGrader Troubleshooting Reference](#35-llmgrader-troubleshooting-reference)
4. [LiveSynthesis by LLMGrader — Real-Time Session Playbook](#4-livesynthesis-by-llmgrader--real-time-session-playbook)
   - [4.1 Core Live Cycle & Four Primary Use Cases](#41-core-live-cycle--four-primary-use-cases)
   - [4.2 Role & Permission Matrix](#42-role--permission-matrix)
   - [4.3 7-Step Live Session Runbook](#43-7-step-live-session-runbook)
   - [4.4 AI Synthesis Modes, Privacy Review & Custom Presets](#44-ai-synthesis-modes-privacy-review--custom-presets)
   - [4.5 Data Persistence & Recovery Architecture](#45-data-persistence--recovery-architecture)
   - [4.6 LiveSynthesis Troubleshooting Reference](#46-livesynthesis-troubleshooting-reference)
5. [Pre-Filled Launch URLs & LMS / Web Embedding](#5-pre-filled-launch-urls--lms--web-embedding)
   - [5.1 Hosted Client Endpoints & Query Parameters](#51-hosted-client-endpoints--query-parameters)
   - [5.2 Copy-Paste URL Templates](#52-copy-paste-url-templates)
   - [5.3 Link Security & Privacy Hygiene](#53-link-security--privacy-hygiene)
6. [Task Execution Checklists](#6-task-execution-checklists)
   - [Checklist A — First-Time Sandbox Pilot (Accounting Demo)](#checklist-a--first-time-sandbox-pilot-accounting-demo)
   - [Checklist B — Running a Production Grading & Feedback Cycle](#checklist-b--running-a-production-grading--feedback-cycle)
   - [Checklist C — Hosting a LiveSynthesis Class, Workshop, or Presentation Feedback Session](#checklist-c--hosting-a-livesynthesis-class-workshop-or-presentation-feedback-session)
   - [Checklist D — Deploying a Privacy-First Local or Institutional AI Endpoint](#checklist-d--deploying-a-privacy-first-local-or-institutional-ai-endpoint)
   - [Checklist E — Applying LLMGrader & LiveSynthesis in `zyne.store` Client Work](#checklist-e--applying-llmgrader--livesynthesis-in-zynestore-client-work)
7. [Appendix: 2-Level Source Documentation Map](#7-appendix-2-level-source-documentation-map)

---

## 1. Platform Ecosystem & Deployment Matrix

### 1.1 Two-Product Architecture

**LLMGrader** (`llmgrader.com`) is a two-product educational technology suite built by university educators and software developers (**Sanjay Srivastava**, **Peter Molnar**, and **Yusen Xia**) around a single philosophy: *"Grading is only the first step."* Both applications can operate independently or hand off data from live collection to structured grading:

| Product | Domain & Launch URL | Mode | Primary Operational Purpose |
| :--- | :--- | :--- | :--- |
| **LLMGrader** | [llmgrader.com](https://www.llmgrader.com/) · [Browser App](https://llmgrader.com/Application/) | **Asynchronous** (Post-submission assessment) | Instructor-reviewed grading, Grading Guidance regrade passes, individual password-protected PDF feedback generation, Grade Summary, Common Theme Analysis, and longitudinal Course Progress tracking. |
| **LiveSynthesis by LLMGrader** | [llmgraderlive.com](https://llmgraderlive.com/) | **Synchronous** (Real-time group interaction) | Live classroom/workshop Q&A, iterative participant responses, private instructional-team messaging, optional AI-assisted real-time synthesis, and direct **quiz export to LLMGrader**. |

**Cross-product handoff:** Run a live quiz or concept-check session in **LiveSynthesis**, capture every participant's reasoning (including equations or code), and export the selected session material from the moderator's **History** tab directly into **LLMGrader** for structured rubric grading and individualized PDF feedback.

### 1.2 Browser Version vs. Desktop Version (LLMGrader)

The LLMGrader browser version is a client-side **Avalonia UI / .NET WebAssembly** application (`https://llmgrader.com/Application/`) that executes inside the user's browser without retaining application data on `LLMGrader.com`.

| Capability | Browser Version | Desktop Version |
| :--- | :--- | :--- |
| **Installation** | None — runs in browser via .NET WebAssembly | Installed desktop app (request access via `llmgrader@outlook.com`) |
| **Supported Devices** | Windows/Mac computers, laptops, and tablets *(not suitable for cell phones — shows a phone-warning gate due to workspace density)* | Windows / macOS desktop or laptop |
| **Local Ollama Models** | Not directly supported (requires cloud provider or HTTPS institutional endpoint) | **Supported** — connects directly to Ollama on the same machine |
| **Cloud & Institutional Endpoints** | Supported (OpenRouter, OpenAI, Anthropic, or HTTPS Ollama-compatible endpoint with CORS) | Supported (Local Ollama, OpenRouter, OpenAI, Anthropic, Custom Endpoints) |
| **Storage & Course Folders** | Explicit browser file selection/download; `LLMGrader.com` retains **no** application data | Organized local **course folders** (validated to prevent mixing courses/sections) |
| **Course Progress (Longitudinal)** | Not available (single-assessment scope) | **Supported** — compares saved assessments and Common Theme analyses across dates |
| **Best Fit** | Rapid trials, tablet/laptop flexibility, zero-install pilots, institutional HTTPS endpoints | Maximum local privacy, full-term longitudinal analytics, organized multi-quiz records |

### 1.3 Licensing, Governance & Support

- **Cost:** LLMGrader is **free for educational use** (underlying third-party cloud LLM API usage is billed directly by the chosen provider; local Ollama has no per-request cloud charge).
- **Desktop Access, Institutional Deployment & Custom LMS Support:** Contact `llmgrader@outlook.com` to request desktop builds, discuss institutional deployment behind a firewall, or request import/export support for LMS platforms beyond D2L Brightspace.
- **Compliance Responsibility:** Both LLMGrader and LiveSynthesis provide privacy-preserving options and workflow controls, but **do not** certify whether a given cloud vendor or AI use complies with a specific institution's policies. Operators must verify local AI, FERPA/student-data, vendor-approval, and disclosure requirements before live use.

---

## 2. AI Provider Architecture, Privacy & Hardware Sizing

### 2.1 Core Human-in-the-Loop Principle

Both products enforce strict human governance:

- **LLMGrader:** *"The AI proposes. The instructor decides."* Every score, individualized feedback comment, Common Theme Analysis, and Course Progress interpretation is a draft that must be reviewed, optionally edited, and explicitly approved by the instructor.
- **LiveSynthesis:** *"The AI is not the participant, grader, or decision-maker."* Questions, responses, messaging, attendance, and session history function **100% without an LLM**. When AI synthesis is invoked, the moderator inspects the redacted payload beforehand, edits the draft for omissions/hallucinations/lost minority views, and chooses whether to share it.

### 2.2 Privacy & Data-Flow Boundaries

| Data Element | Sent to LLMGrader AI Model? | Sent to LiveSynthesis AI Model? | Operational Control |
| :--- | :--- | :--- | :--- |
| **Student / Participant Names & Identifiers** | **No** — stripped/anonymized before LLM calls | **Redacted/Flagged** — Privacy Review is enabled by default to warn/redact identifying details & email-shaped strings | Always inspect the Privacy Review screen; remind participants not to put emails/names inside answer text. |
| **Questions, Solutions, Rubrics & Answer Text** | **Yes** — sent to the chosen local, institutional, or cloud model | **Yes** (only when synthesis is triggered) — scoped to current question or full session | Choose Local Ollama or an institutional firewall endpoint to keep all content off public clouds. |
| **Application & Session Records** | Stored only on user's machine (browser downloads or desktop course folder); `LLMGrader.com` retains none | Moderator's local output folder is the permanent record; server recovery copies are **encrypted and short-lived** | Back up local course/session folders using your organization's standard storage policy. |

### 2.3 AI Provider & Deployment Options

| Option | Availability | Privacy Profile | Cost Profile | Key Configuration & Caveats |
| :--- | :--- | :--- | :--- | :--- |
| **Local Ollama (Desktop)** | LLMGrader Desktop & LiveSynthesis Desktop | **Maximum local privacy** — nothing leaves the instructor's computer | No per-request cloud charge (hardware cost only) | Run Ollama locally; match model size to RAM/VRAM (see Section 2.4). |
| **Institutional / Custom Endpoint** | Browser & Desktop (both apps) | **Institutional control** — stays behind university/corporate firewall under local retention & audit policies | Institutional hosting cost | Must be Ollama/compatible API. **For Browser Version:** server **must permit CORS** for the LLMGrader website origin and **must use HTTPS** when accessed from HTTPS. Supply model-discovery and chat endpoints (+ API key if required). |
| **OpenRouter** | Browser & Desktop (both apps) | Cloud intermediary + downstream model provider | Single API key; offers **free**, low-cost, and frontier models | Free models may have lower rate limits, variable availability, or lower quality. Review both OpenRouter's and the underlying model provider's data policies. |
| **OpenAI / Anthropic** | Browser & Desktop (both apps) | Third-party cloud provider | Direct pay-as-you-go API billing | Strong for complex, multilingual, or high-context tasks. Review retention/training policies and enforce API spending limits. |
| **Ollama Cloud** | Cloud option (distinct from local Ollama) | Third-party cloud provider | **Paid only — no free cloud tier** (pay-as-you-go or subscription) | Separate from local Ollama. Verify current rates at [ollama.com/pricing](https://ollama.com/pricing) before enabling. |
| **External Approved AI (Copy/Paste)** | LiveSynthesis Moderator `History` tab | **Zero API-key / provider config** in app; data only goes to user's chosen external tool | Existing institutional or personal subscription | Use **Copy Anonymized Session Text** to review/edit redacted text and paste into ChatGPT, Gemini, Claude, or an approved enterprise AI. Best for shorter sessions; built-in workflow scales better for large groups. |
| **No AI** | LiveSynthesis (full live features) | **Maximum** — no LLM transmission | Zero model cost | Collect responses, manage messaging, track attendance, share responses manually, and export history without configuring any LLM. |

### 2.4 Local Hardware Sizing Guide (Ollama Desktop)

Use these official starting ranges when planning local Ollama deployments. Memory must accommodate the **model weights + OS + LLMGrader + active context window + temporary working space**. Quantization reduces memory footprint with potential speed/quality tradeoffs.

| Hardware Tier | Practical Local Model Size (Quantized) | Realistic Workload Fit |
| :--- | :--- | :--- |
| **Apple Silicon Mac — 16 GB unified memory** | **3B–4B** | Routine question/rubric drafting and concise short-answer grading |
| **Apple Silicon Mac — 24–32 GB unified memory** | **7B–14B** | Short/medium-length grading, feedback drafting, Common Theme Analysis |
| **Apple Silicon Mac — 64 GB+ unified memory** | **20B–30B** | Complex rubrics, nuanced feedback, multi-quiz Course Progress analysis *(speed varies by context length)* |
| **Gaming PC — 8 GB VRAM** | **3B–8B** | Most practical baseline for routine local grading tasks |
| **Gaming PC — 16–24 GB VRAM** | **12B–27B** | High-quality local grading, Common Theme Analysis, and nuanced feedback *(architecture/context dependent)* |
| **Gaming PC — 32 GB VRAM** | **27B–30B** | Capable local models suitable for demanding grading and class-wide analysis |

> **Operational rule of thumb:** Local models perform best when questions, solutions, rubrics, and student responses fit comfortably inside the context window and the instructor supplies explicit grading guidance. Escalate to a larger local model, an institutional endpoint, or an approved frontier cloud model for long essays, heavy multilingual synthesis, or highly complex reasoning.

### 2.5 Pre-Rollout Model Evaluation & Policy Compliance

Before grading a full cohort or facilitating a high-stakes session:
1. **Benchmark on a representative sample** (strong, partial, weak, and edge-case answers) using the chosen model.
2. **Score the model across 6 dimensions:** grading accuracy, consistency across similar answers, preservation of nuance/minority perspectives, response latency, context-window capacity, and tone/appropriateness of student feedback.
3. **Verify institutional compliance:** confirm approved vendor lists, student-data/privacy rules, retention/no-training settings, API spend caps, and whether student/participant AI disclosure is required.

---

## 3. LLMGrader — 10-Step Assessment & Learning Insights Workflow

### 3.1 Workflow Overview & Progression Model

LLMGrader links grading directly to instructional decision-making in a 5-stage evidence pipeline:

```text
Student Responses (+ Question, Solution, Rubric)
  └─▶ Instructor-Reviewed Grading (Draft score & feedback → Edit/Regrade → Approve)
        └─▶ Conceptual Understanding (Grade Summary + Common Theme Analysis)
              └─▶ Development Over Time (Desktop Course Progress across dates)
                    └─▶ Instructional Action (Password-protected PDFs + targeted follow-up teaching)
```

### 3.2 Step-by-Step Execution Reference

| Step | Action | Operational Details & Best Practices |
| :--- | :--- | :--- |
| **1. Choose & Test AI Provider** | Open **Settings** → pick provider (Local Ollama on desktop, OpenRouter, OpenAI, Anthropic, or Custom Endpoint) → enter API key if required → click **Refresh Models / Check Provider** → select model → **save in preferences**. | Verify custom browser endpoints allow the LLMGrader origin (CORS) and serve over **HTTPS** if LLMGrader is opened via HTTPS. |
| **2. Create the Quiz** | Select **Create a new quiz** → enter course metadata, quiz info, question count, and points per question. | **Desktop:** Select or create a dedicated **course folder**. LLMGrader validates that the folder does not mix assessments from different courses or sections. *(Tip: Load the built-in 2-question, 10-student fictional **accounting demo** to learn the workflow first.)* |
| **3. Add Questions, Solutions & Rubrics** | Enter the **exact wording** students received, expected solution, point value, and question-specific rubric. | Use the optional **Chat Panel** to draft/refine wording, double-check solutions, design rubrics, and generate stronger/weaker sample answers. Review all AI-drafted assessment materials before finalizing. |
| **4. Import Student Answers** | Import responses only **after** the quiz structure is complete. | Use either the **guided two-step D2L Brightspace workflow** or **LLMGrader CSV** format. Verify imported student count and question count before running grading. |
| **5. Grade & Review Results** | Run grading on **one answer**, **one question**, or the **remaining quiz**. | LLMGrader transmits question, solution, rubric, base prompts, and **anonymized** response text. Navigate across students/questions, monitor progress indicators, and review/edit every proposed score and comment. |
| **6. Refine with Grading Guidance** | Open **Grading Guidance** whenever a deduction, emphasis, or interpretation needs adjustment. | Tell the model specifically what it missed or how to adjust emphasis/detail. **Grading Guidance supplements** the existing rubric without rewriting the underlying grading standard. Save guidance → regrade current answer → edit directly if needed → save approved result. |
| **7. Generate Student Feedback PDFs** | Generate individual feedback files after approving grades/comments. | Creates one readable **PDF per student** containing question, solution, student answer, grade, and approved feedback. Supports **per-student password protection**, displays generated passwords, bundles PDFs into a **ZIP**, and integrates passwords into the supported **D2L workflow**. |
| **8. Grade Summary & Common Theme Analysis** | Open **Grade Summary** to inspect normalized scores, student totals, and per-question statistics (individual or whole-class view). Then run **Common Theme Analysis**. | Common Theme Analysis surfaces **class-wide strengths**, **recurring misconceptions**, **incomplete explanations**, and concrete **areas for instructional follow-up**. |
| **9. Course Progress (Desktop Only)** | Point **Course Progress** at the course folder containing multiple saved quizzes (e.g., the 5-assessment accounting demo). | Compares quantitative score trends and conceptual development across dates. Conceptual tracking reads each quiz's Common Theme Analysis—and can generate missing analyses automatically after confirming answers are graded. |
| **10. Save & Export** | Save the quiz record before closing; export deliverables. | Exports include **LLMGrader CSV**, **D2L-compatible grade files**, and **individual student PDF feedback ZIPs**. Browser files download directly to local disk; desktop files persist in the course folder. |

### 3.3 LMS Integration & Data Formats

- **D2L Brightspace (Native Guided Support):** Supports quizzes, discussions, assignments, two-step answer imports, password-protected feedback distribution, and D2L-compatible grade file exports.
- **LLMGrader CSV Format:** Portable import/export format usable with any LMS or standalone spreadsheet (e.g., Canvas, Blackboard, Moodle, or LiveSynthesis quiz exports).
- **LiveSynthesis Export:** Export live quiz responses directly from LiveSynthesis's `History` tab into LLMGrader.
- **Other LMS Platforms:** Email `llmgrader@outlook.com` to request native import/export templates for additional learning management systems.

### 3.4 Operational Limits & Guardrails

- **Batch Grading Cap:** **1,000 answers maximum per single grading operation** (prevents accidental overload on local hardware or runaway cloud API charges). Split larger cohorts across multiple runs.
- **Device Constraint (Browser):** Do not run LLMGrader grading sessions on mobile phones; use a desktop, laptop, or tablet for charts, tables, and file-picker reliability.
- **Folder Hygiene (Desktop):** Keep **one course + one term + one section + one student group** per folder so Course Progress matches assessments cleanly.

### 3.5 LLMGrader Troubleshooting Reference

| Symptom | Root Cause / Resolution |
| :--- | :--- |
| **No models appear in Settings** | Verify selected provider/endpoint URL, API key (if required), and network connectivity, then click **Refresh Models / Check Provider**. For browser custom endpoints, verify HTTPS and CORS headers permitting `https://llmgrader.com` / `https://www.llmgrader.com`. |
| **Grading cannot start** | Confirm **all five** prerequisites are populated for the target item: question wording, solution, point value, rubric, and imported student answer. |
| **Course Progress does not match quizzes** | Verify all saved quiz files live in a **single folder** and share the same course, term, section, and student group metadata. Ensure answers are graded before running conceptual progress analysis. |
| **Browser cannot access a file or clipboard** | Accept the browser's file/clipboard permission prompt, or use the in-app file-selection dialog and Paste controls (the browser app includes a built-in `filePickerFallback.js`). |
| **Browser app stops unexpectedly (`.NET runtime already exited`)** | Reload the browser tab (`https://llmgrader.com/Application/`), allow WebAssembly initialization to complete, and re-open your saved local quiz file. |

---

## 4. LiveSynthesis by LLMGrader — Real-Time Session Playbook

### 4.1 Core Live Cycle & Four Primary Use Cases

LiveSynthesis turns live group input into an iterative, visible conversation loop—usable synchronously during class/meetings or asynchronously afterward via saved session history:

```text
Moderator poses open-ended question
  └─▶ Every participant submits (& can revise) independently on PC/Mac/Tablet/Phone
        └─▶ Moderator reviews live responses & private questions (with optional Assistant)
              └─▶ Optional AI Synthesis (with Privacy Review + Moderator edit)
                    └─▶ Share synthesis with group → Pose targeted follow-up question
```

| Use Case | Goal | Recommended Question Style & Handoff |
| :--- | :--- | :--- |
| **1. Concept Check** | Diagnose understanding vs. misconceptions in real time | Ask reasoning questions (*"Why can a profitable business still run out of cash?"* instead of *"What is the definition?"*). Synthesize, clarify gaps, and pose a focused follow-up. |
| **2. Brainstorming & Planning** | Capture every voice before fast speakers anchor the room | Ask open proposals (*"What is one change that would make this process easier?"*). Preserve minority/edge-case ideas alongside recurring themes to drive prioritization. |
| **3. Live Quiz** | Collect individual answers and reasoning (supports equations & code) | Run timed/controlled response windows, save session, and **export responses from History to LLMGrader** for rubric grading and PDF feedback. |
| **4. Presentation Feedback** | Measure audience takeaways after a seminar, pitch, or talk | Ask what was useful and what still needs clarification. Synthesize live for Q&A or review afterward to shape follow-up materials. |

### 4.2 Role & Permission Matrix

| Capability | Moderator / Instructor | Moderator Assistant | Participant (PC/Mac/Tablet or Mobile) |
| :--- | :--- | :--- | :--- |
| **Launch Client** | [Moderator App](https://llmgraderlive.com/Moderator/?v=20261021-wwwroot-fixed&port=23655&server=wss%3A%2F%2Fllmgraderlive.com%2FLLMGIServer%2F) | [Assistant App](https://llmgraderlive.com/Assistant/?v=20261021-wwwroot-fixed&port=23655&server=wss%3A%2F%2Fllmgraderlive.com%2FLLMGIServer%2F) *(includes Presenter Mode)* | [Desktop/Tablet App](https://llmgraderlive.com/Participant/?v=20261021-wwwroot-fixed&port=23655&server=wss%3A%2F%2Fllmgraderlive.com%2FLLMGIServer%2F) · [Mobile App](https://llmgraderlive.com/Mobile/?v=20261021-wwwroot-fixed&port=23655&server=wss%3A%2F%2Fllmgraderlive.com%2FLLMGIServer%2F) |
| **Credentials Required** | Moderator account + password (issued by server admin) | Assistant ID + password (created/enabled by moderator) + moderator account | Moderator ID + participant name/email/group ID (+ session password if enabled) |
| **Create / Start / Finish Session** | **Yes** (must connect first to open lobby) | No | No (waits in lobby; auto-admitted on Start) |
| **Send Questions & Control Floor** | **Yes** (allow, pause, stop, time responses) | View only (receives full context even if joining late) | Submit & revise own responses while open |
| **View Responses & Identities** | **Yes** (Latest Response & All Responses views) | **Yes** (monitors questions, responses, connected list) | Own answers/revisions + only what moderator explicitly shares |
| **Messaging** | Private replies + Public (`Send to All`) | Private replies + Public (`Send to All`) — **labeled as instructional team**, mirrored in moderator history | Private questions to instructional team + read public messages & shared syntheses |
| **LLM Config, Presets, Files & History** | **Yes** (exclusive control) | **No** (isolated for security & focus) | **No** (no permanent history or file export) |

### 4.3 7-Step Live Session Runbook

1. **Connect the Moderator (Open the Lobby):**
   - Launch Moderator app → accept Terms & Privacy Notice → enter moderator account name and password → select **Connect**.
   - Connecting opens the waiting lobby so participants and enabled assistants can join ahead of time (without exposing the session yet). Manage assistant credentials on the **Login** tab before continuing.
2. **Complete the 5-Step Guided Session Setup:**
   - **Steps 1–2:** Enter course/group, section, and a **unique session name** (duplicates are blocked to prevent overwriting local records), and choose the **local output folder**.
   - **Step 3:** Click **Continue to Setup Participants** → configure participant access mode (open vs. password/roster) and optional roster.
   - **Step 4:** Click **Continue to Step 4** → choose **one** AI mode: *(a) No LLM*, *(b) External approved AI by copy/paste*, or *(c) Configured LLM in LiveSynthesis*.
   - **Step 5:** Click **Continue to Step 5** → configure Preferences (API-key controls appear **only** for configured LLM; save preferences to persist provider, model, appearance, and presets to your moderator account) → click **Continue to Live Session**.
3. **Admit Participants & Assistants:**
   - Browser users connect directly via `llmgraderlive.com` (no manual host/port entry needed).
   - Participants enter moderator ID, their own name/email/group ID, and optional session password; they wait until the session starts.
   - Enabled assistants sign in with moderator-created credentials; late-arriving assistants automatically receive prior session context.
4. **Start Session & Pace Questions:**
   - Click **Start Session** (participant and assistant screens update automatically).
   - Enter and send the first question. Use response controls to **allow, pause, stop, or time** responses.
   - Participants can edit and re-submit while open; revisions update their response history rather than creating duplicate participants. Toggle **Latest Response** (one current answer per person) vs. **All Responses** (full revision history).
5. **Manage Live Messages & Assistants:**
   - Watch the **Messages** tab, latest-message highlight, and **raised-hand indicator**.
   - Always verify the selected recipient displayed above the compose box before choosing **Send Privately** vs. **Send to All**.
   - **Assistant escalation rule:** Assistants handle procedural/clarifying questions directly and send public clarifications only when useful to everyone, but **must escalate** grading, policy, or accommodation decisions to the moderator—and must never copy participant text/identities into outside services.
6. **Synthesize Responses (Optional — Live or Post-Session):**
   - Open **LLM Panel** → select scope (**current question** or **entire session**) → choose a built-in or custom preset → inspect/edit the visible prompt.
   - Review the **Privacy Review** screen showing exact text to be transmitted; redact or revise any flagged identifying material, cancel, or deliberately proceed.
   - Inspect the draft output for omissions, invented claims, false consensus, or dropped minority views; edit directly; click **Send to Participants** only when accurate. *(The **edited** version is saved in local history.)*
7. **Save, Finish, Export & Quit:**
   - Click **Save** periodically during the session (captures questions, responses, messages, and edited syntheses).
   - Click **Finish Session** when the activity concludes (participants see waiting state).
   - Use **Start New Session** to return to setup (confirming a new session clears live displays).
   - Use **History** to preview local records, copy anonymized text, save copies, or **export quiz data for LLMGrader**.
   - Click **Quit** when done for the day (disconnects participants while preserving moderator access to local history).

### 4.4 AI Synthesis Modes, Privacy Review & Custom Presets

- **Built-in Synthesis Presets:**
  1. **Summarize responses** — rapid thematic overview of class/group thinking.
  2. **Points of agreement** — shared understanding and consensus patterns.
  3. **Points of disagreement / different perspectives** — divergent approaches, edge cases, and minority views.
- **Custom Presets (Presets Tab):**
  - Define a clear **preset name**, optional **moderator-facing prompt**, and exact **LLM output instructions**.
  - Scope each preset to **every course** or **only the current course** entered in Session Setup.
  - Click **Save My Presets** to store them in server preferences; click **Load My Presets** to refresh presets for the active course.
- **External AI Without API Keys (`Copy Anonymized Session Text`):**
  - In the moderator **History** tab, click **Copy Anonymized Session Text** to open a review dialog where known participant identifiers are replaced where possible and email-shaped strings are removed.
  - Edit out any remaining sensitive details, paste into ChatGPT, Gemini, Claude, or an institution-approved AI tool, then refine and paste the synthesis back into the session or follow-up materials.
- **Privacy Review Reminder:** Automated privacy detection is an **aid, not a guarantee**. Instruct participants upfront not to embed emails or personal identifiers inside answer prose.

### 4.5 Data Persistence & Recovery Architecture

- **Permanent Record:** Stored exclusively in the **moderator's local output folder** (readable offline in **History** without a server connection).
- **Server Recovery Copies:** Encrypted and **short-lived** for active session resilience only; never rely on the server as an archive.
- **Participant Storage:** Participants have no permanent history or export function; moderators must share takeaways explicitly if participants need a copy.

### 4.6 LiveSynthesis Troubleshooting Reference

| Symptom | Root Cause / Resolution |
| :--- | :--- |
| **Unable to connect** | Confirm the **moderator has already connected** first (opening the lobby) and verify exact spelling of the moderator account/identifier. |
| **"Waiting for the moderator"** | Normal connected lobby state — the moderator has not clicked **Start Session** yet or is configuring the next session. Wait for automatic admission. |
| **No LLM model selected** | In Preferences/Settings, pick a provider and model, then explicitly confirm with **Use Selected Model**. *(Note: LLM is optional for collecting responses and messaging.)* |
| **Session name already exists** | Duplicate names are rejected to protect existing local records. Enter a new unique session name (e.g., append date/section suffix). |
| **Mobile pinch-to-zoom blocked on phone** | Open the mobile browser's **Settings → Accessibility** and enable **force/allow zoom** on websites. Use the lightweight **Participant: Mobile Phone** link for small screens. |

---

## 5. Pre-Filled Launch URLs & LMS / Web Embedding

Place pre-filled LiveSynthesis links inside an LMS (Canvas, D2L Brightspace, Blackboard, Moodle), course syllabus, calendar invite, or workshop landing page to eliminate typing and connection mistakes.

### 5.1 Hosted Client Endpoints & Query Parameters

| Client Role | Base URL | Default WebSocket Server |
| :--- | :--- | :--- |
| **Moderator** | `https://llmgraderlive.com/Moderator/` | `wss://llmgraderlive.com/LLMGIServer/` (port `23655`) |
| **Participant (PC/Mac/Tablet)** | `https://llmgraderlive.com/Participant/` | `wss://llmgraderlive.com/LLMGIServer/` (port `23655`) |
| **Participant (Mobile Phone)** | `https://llmgraderlive.com/Mobile/` | `wss://llmgraderlive.com/LLMGIServer/` (port `23655`) |
| **Assistant (+ Presenter Mode)** | `https://llmgraderlive.com/Assistant/` | `wss://llmgraderlive.com/LLMGIServer/` (port `23655`) |

| Parameter | Purpose | When Needed |
| :--- | :--- | :--- |
| `moderator` | Pre-fills the moderator's account/email identifier | Recommended for all Participant, Assistant, and Moderator links |
| `identity` | Pre-fills a participant or assistant email/identifier | Assistant links (or individualized participant links) |
| `presenter` | Set `presenter=true` to launch the Assistant directly in **Presenter Mode** | Classroom projection / stage display setups |
| `host` | Alternate/local server hostname | Self-hosted or alternate server deployments only |
| `port` | Server port (default `23655`) | Self-hosted or alternate server deployments only |
| `server` | Full `ws://` or `wss://` WebSocket endpoint URL | Self-hosted or alternate server deployments only |

### 5.2 Copy-Paste URL Templates

```text
# Participant (PC, Mac, or Tablet) — participant still enters own identity & optional password
https://llmgraderlive.com/Participant/?moderator=instructor@school.edu

# Participant (Mobile Phone lightweight layout)
https://llmgraderlive.com/Mobile/?moderator=instructor@school.edu

# Assistant opening directly in Presenter Mode
https://llmgraderlive.com/Assistant/?moderator=instructor@school.edu&identity=assistant@school.edu&presenter=true

# Moderator quick-login bookmark
https://llmgraderlive.com/Moderator/?moderator=instructor@school.edu
```

### 5.3 Link Security & Privacy Hygiene

- **Never put secrets in URLs:** Query parameters are **strictly** for non-secret connection details. Never embed session passwords, assistant passwords, or LLM API keys in a link.
- **Protect moderator email visibility:** Email addresses placed in URLs appear in browser history, bookmarks, and LMS access logs. Publish pre-filled links only on **authenticated/private class or client pages** whenever the moderator's email address is not intended to be public.
- **URL encoding:** Readable email addresses work directly; modern browsers encode special characters automatically when opened.

---

## 6. Task Execution Checklists

### Checklist A — First-Time Sandbox Pilot (Accounting Demo)

- [ ] Open [LLMGrader Browser Version](https://llmgrader.com/Application/) on a desktop, laptop, or tablet (avoid mobile phones) and review Terms of Use & Privacy Notice.
- [ ] Configure a low-friction test provider in **Settings** (e.g., OpenRouter free/low-cost model, OpenAI/Anthropic test key with spend cap, or Local Ollama if testing desktop) and click **Refresh Models / Check Provider**.
- [ ] Load the built-in **fictional accounting demo** (2 questions, 10 fictional students in LLMGrader CSV format).
- [ ] Practice using the **Chat Panel** to critique a question or refine a rubric.
- [ ] Run a grading pass on one answer, then one question; test **Grading Guidance** to regrade with added emphasis and manually edit a comment.
- [ ] Generate sample **password-protected PDF feedback files** (ZIP) and verify password display + PDF formatting.
- [ ] Run **Grade Summary** and **Common Theme Analysis** to inspect class-level diagnostics.
- [ ] *(Desktop only)* Load the 5-assessment accounting demo folder into **Course Progress** to verify longitudinal trend charts and conceptual progression.

### Checklist B — Running a Production Grading & Feedback Cycle

- [ ] Verify institutional policy approval for the chosen AI provider (local Ollama vs. firewall endpoint vs. approved cloud vendor) and confirm student disclosure requirements.
- [ ] Create the quiz with exact student-facing wording, verified solutions, point values, and rubrics. *(Desktop: assign to the dedicated single-course/term/section folder.)*
- [ ] Import student responses via the **two-step D2L workflow** or **LLMGrader CSV**; verify exact student & question counts and split into batches if total answers exceed **1,000**.
- [ ] Run grading and **review/approve every score and feedback comment** (use **Grading Guidance** for systematic calibration passes rather than mutating the base rubric mid-stream).
- [ ] Export **password-protected PDF feedback ZIP** + student password mapping (or D2L package) and **grade export file** (CSV or D2L).
- [ ] Run **Grade Summary** and **Common Theme Analysis** to draft next-class remediation notes.
- [ ] Save the local quiz record before closing the browser tab or desktop app.

### Checklist C — Hosting a LiveSynthesis Class, Workshop, or Presentation Feedback Session

- [ ] Choose the session's AI mode ahead of time: **No AI**, **External Copy/Paste** (zero API setup), or **Configured LLM** (and test `Use Selected Model` + any **Custom Presets** before participants arrive).
- [ ] Publish pre-filled **Participant (PC/Mac/Tablet)** and **Mobile Phone** launch URLs inside the private LMS page, invite, or slide deck (verify no passwords or API keys are in URLs).
- [ ] Connect as **Moderator** first to open the waiting lobby; configure and enable any **Moderator Assistants** (provide `presenter=true` link if projecting a Presenter screen).
- [ ] Complete the 5-step guided Session Setup with a **unique session name** and confirmed **local output folder**.
- [ ] Brief participants not to include personal identifiers/emails in answer text and explain whether AI synthesis is active.
- [ ] Start session → pose reasoning-focused questions → manage open/pause/stop response windows → coordinate private replies with assistants using the raised-hand indicator.
- [ ] Before any AI synthesis, inspect the **Privacy Review** screen, redact flagged identifiers, and edit the draft synthesis before clicking **Send to Participants**.
- [ ] Click **Save** during the session, **Finish Session** at the end, export quiz responses to LLMGrader (if applicable) from **History**, and click **Quit** to disconnect participants cleanly.

### Checklist D — Deploying a Privacy-First Local or Institutional AI Endpoint

- [ ] **For Local Desktop (Single Instructor):** Install Ollama on a machine matching Section 2.4 sizing (e.g., 24–32 GB Mac for 7B–14B models, or 16–24 GB VRAM PC for 12B–27B models), pull candidate quantized models, and benchmark on 5–10 representative answers for accuracy, nuance, and latency.
- [ ] **For Institutional Firewall Endpoint (Multi-Instructor / Browser Access):** Deploy an Ollama-compatible server behind the organization's firewall with logging, access control, and zero-training/retention policies.
- [ ] Configure **HTTPS** on the endpoint (mandatory when accessed from HTTPS `llmgrader.com` or `llmgraderlive.com`).
- [ ] Configure **CORS** response headers allowing the LLMGrader / LiveSynthesis website origins.
- [ ] Verify both **model-discovery** and **chat** endpoint paths from **Settings → Refresh Models / Check Provider** before onboarding instructors.

### Checklist E — Applying LLMGrader & LiveSynthesis in `zyne.store` Client Work

- [ ] **Executive Workshops & Presentation Feedback:** Use **LiveSynthesis** (`Presentation Feedback` or `Brainstorming and Planning` flow) during SMB executive briefings or client discovery workshops to collect anonymous/structured stakeholder input in real time, surface minority risks, and share an edited synthesis immediately (using either `No AI` or `Copy Anonymized Session Text` into an approved model).
- [ ] **Client Training & Certification Advisory:** Recommend **LLMGrader** for educational, coaching, or corporate-training clients who need human-in-the-loop short-answer grading, password-protected PDF learner reports, and cohort-level misconception tracking without handing student PII to public clouds.
- [ ] **AI Integration Blueprint Pattern:** Reuse LLMGrader's **three-tier AI deployment matrix** (Local Ollama hardware sizing → Institutional HTTPS/CORS Gateway → Cloud/OpenRouter fallback) and **Privacy Review + Human Approval** architecture as a concrete reference pattern in `zyne.store` *AI Integration and Delivery Optimization Reports*.

---

## 7. Appendix: 2-Level Source Documentation Map

### Level 0 — Entry Point
- [LLMGrader Homepage](https://www.llmgrader.com/) — Product positioning (*"Grading is only the first step"*), 6-stage workflow overview, 5-step evidence progression, AI deployment overview (Local, Institutional, Cloud), Browser vs. Desktop comparison, accounting video overview, LiveSynthesis cross-link, creators (Sanjay Srivastava, Peter Molnar, Yusen Xia), and contact (`llmgrader@outlook.com`).

### Level 1 — Direct Links Inspected from `llmgrader.com`
1. [How to Use LLMGrader](https://www.llmgrader.com/how-to.html) — Detailed 10-step guide covering provider setup, quiz creation, Chat Panel refinement, D2L/CSV import (1,000-answer cap), grading & review, Grading Guidance, password-protected PDF feedback ZIPs, Grade Summary & Common Theme Analysis, Desktop Course Progress, saving/exporting, and troubleshooting.
2. [AI Models, Privacy, Hardware & Cost Guide](https://www.llmgrader.com/ai-guide.html) — Instructor-led AI philosophy, data anonymization boundaries, Local Ollama vs. Institutional Endpoint vs. Cloud (OpenRouter, OpenAI, Anthropic, Ollama Cloud paid-only note), Apple Silicon & Gaming PC VRAM sizing ranges, and responsible evaluation/policy compliance.
3. [Accounting Walkthrough Transcript](https://www.llmgrader.com/llmgrader-accounting-walkthrough-transcript.txt) — Full narration of the 2-question, 10-student accounting demo covering CSV/D2L formats, Grading Guidance, Common Theme Analysis, Course Progress, and password-protected PDFs.
4. [LLMGrader Browser Version](https://llmgrader.com/Application/) (`index.html` & `main.js`) — Client-side Avalonia UI / .NET WebAssembly runtime architecture, mobile phone warning dialog (desktop/laptop/tablet requirement), file-picker fallback, and runtime error handling.
5. [LiveSynthesis by LLMGrader](https://llmgraderlive.com/) — Companion real-time platform overview, 4 use-case flows (Concept Check, Brainstorming & Planning, Quiz → LLMGrader export, Presentation Feedback), role launch links (`Moderator/`, `Participant/`, `Mobile/`, `Assistant/`), and optional AI/copy-paste architecture.

### Level 2 — Direct Links Inspected from Level 1 Pages
1. [LiveSynthesis: How to Use It](https://llmgraderlive.com/how-to-use.html) — 7-step operational mechanics from lobby connection through 5-step guided setup, response controls, messaging, LLM synthesis, saving/finishing/quitting, and connection troubleshooting.
2. [LiveSynthesis: Moderator Guide](https://llmgraderlive.com/moderator-guide.html) — Session setup sequence, question design guidance, Latest vs. All Responses views, assistant delegation, Privacy Review gate, built-in & custom presets (`Save My Presets` / `Load My Presets`), and local vs. encrypted temporary server storage.
3. [LiveSynthesis: Participant Guide](https://llmgraderlive.com/participant-guide.html) — Desktop/tablet vs. lightweight mobile client, mobile pinch-to-zoom accessibility tip, waiting lobby, editable response revisions, multi-question history, private messaging, and end-of-session behavior.
4. [LiveSynthesis: Moderator Assistant Guide](https://llmgraderlive.com/assistant-guide.html) — Moderator-issued credentials, late-join context sync, strict permission boundaries (no LLM/file/history/session-lifecycle control), private vs. public reply verification, instructional-team identity masking, and large-class escalation rules.
5. [LiveSynthesis: Role of AI Guide](https://llmgraderlive.com/ai-guide.html) — Comparative breakdown of No AI, Copy Anonymized Session Text (external ChatGPT/Gemini/Claude without API keys), Cloud models, OpenRouter, Institution-approved models, Local desktop models, Custom providers, cost drivers, and Ollama Cloud paid-tier notice.
6. [LiveSynthesis: Advanced Usage (Pre-Filled Links)](https://llmgraderlive.com/advanced-usage.html) — URL templates and query parameters (`moderator`, `identity`, `presenter=true`, `host`, `port=23655`, `server=wss://llmgraderlive.com/LLMGIServer/`) plus strict URL security and email-visibility hygiene.
7. External pricing reference noted in both AI guides: [Ollama Pricing](https://ollama.com/pricing) (distinguishing free local Ollama from paid Ollama Cloud tiers).
